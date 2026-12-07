'use strict';
// Loads the inline <script> of warcardgame.html into a vm context with a tiny fake DOM and fake timers.
// No npm dependencies: node:vm, node:fs and node:path only.

const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

// WAR_HTML points the suite at another copy of the page (tests\mutate.js uses it for mutants).
const HTML_PATH = process.env.WAR_HTML ? path.resolve(process.env.WAR_HTML) : path.join(__dirname, '..', 'warcardgame.html');

// Pull the one inline script out of the page, keeping its line offset so stack traces and coverage
// point at warcardgame.html lines.
function extractScript(html) {
  const open = html.indexOf('<script>');
  const close = html.indexOf('</script>', open);
  if (open < 0 || close < 0) throw new Error('no inline <script> in warcardgame.html');
  const start = open + '<script>'.length;
  const lineOffset = html.slice(0, start).split('\n').length - 1;
  // V8 coverage maps character offsets onto the file on disk, so blank out everything outside the
  // script (keeping newlines) instead of using lineOffset: offsets then match warcardgame.html exactly.
  const blank = s => s.replace(/[^\n]/g, ' ');
  const padded = blank(html.slice(0, start)) + html.slice(start, close) + blank(html.slice(close));
  return { code: html.slice(start, close), lineOffset, padded };
}

class FakeClassList {
  constructor() { this.set = new Set(); }
  add(...c) { c.forEach(x => this.set.add(x)); }
  remove(...c) { c.forEach(x => this.set.delete(x)); }
  contains(c) { return this.set.has(c); }
  toggle(c, force) {
    const on = force === undefined ? !this.set.has(c) : !!force;
    if (on) this.set.add(c); else this.set.delete(c);
    return on;
  }
}

class FakeElement {
  constructor(doc, id = '', tag = 'div') {
    this.doc = doc;
    this.id = id;
    this.tagName = tag.toUpperCase();
    this.attrs = {};
    // setProperty stores custom properties (the deal animation's --deal) on the object itself
    this.style = { setProperty(k, v) { this[k] = String(v); } };
    this.classList = new FakeClassList();
    this.className = '';
    this.textContent = '';
    this.children = [];
    this.listeners = {};
    this.disabled = false;
    this.inert = false;
    this.value = '';
    this._html = '';
    this.card = null;   // the first .card element inside, when innerHTML holds one
    this.cards = [];    // every .card element inside
    this.parent = null;
  }
  get innerHTML() { return this._html; }
  set innerHTML(v) {
    this._html = String(v);
    this.children = [];
    // one fake element per .card in the markup; .card is the first
    this.cards = (this._html.match(/class="card[ "]/g) || []).map(() => new FakeElement(this.doc, '', 'div'));
    this.card = this.cards[0] || null;
  }
  setAttribute(k, v) { this.attrs[k] = String(v); }
  getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; }
  appendChild(el) { this.children.push(el); return el; }
  addEventListener(type, fn) { (this.listeners[type] = this.listeners[type] || []).push(fn); }
  // Bubbles up the parent chain (set only where the script listens on an ancestor). Returns false
  // when a listener called preventDefault().
  dispatch(type, init = {}) {
    let prevented = false;
    const e = Object.assign({ type, target: this, preventDefault() { prevented = true; } }, init);
    for (let el = this; el; el = el.parent) for (const fn of el.listeners[type] || []) fn(e);
    return !prevented;
  }
  focus() { this.doc.activeElement = this; }
}

// Ids the script touches. 'table' gets a few children so showGameOver can mark them inert.
const IDS = ['table', 'p1-count', 'p2-count', 'round-num', 'war-count', 'p1-stack', 'p2-stack', 'p1-stack-label',
  'p2-stack-label', 'p1-card-slot', 'p2-card-slot', 'war-pile', 'message', 'btn-flip', 'btn-new',
  'btn-auto', 'speed-slider', 'speed-value', 'game-over', 'go-title', 'go-subtitle', 'go-rounds', 'go-rounds-word',
  'go-reason', 'go-stats', 'go-tally', 'btn-again', 'rules-menu', 'rules-name', 'rules-select', 'fair-note', 'rules-text',
  'btn-sound'];

function makeDocument() {
  const doc = { activeElement: null };
  const byId = {};
  for (const id of IDS) byId[id] = new FakeElement(doc, id, id.startsWith('btn-') ? 'button' : 'div');
  byId['speed-slider'].value = '5';
  byId['rules-select'].value = 'standard';
  byId['game-over'].style.display = 'none';
  byId['btn-again'].parent = byId['game-over'];
  byId.table.children = [new FakeElement(doc, 'scores'), new FakeElement(doc, 'play-area'),
    new FakeElement(doc, 'controls'), new FakeElement(doc, 'auto-row'), byId['rules-menu'], byId['game-over']];
  doc.activeElement = null;
  doc.getElementById = id => byId[id] || null;
  doc.createElement = tag => new FakeElement(doc, '', tag);
  doc.querySelector = sel => {
    const m = /^#([\w-]+) \.card$/.exec(sel);
    if (!m) throw new Error('fake querySelector does not handle: ' + sel);
    return byId[m[1]] ? byId[m[1]].card : null;
  };
  doc.querySelectorAll = sel => {
    const m = /^#([\w-]+) \.card$/.exec(sel);
    if (!m) throw new Error('fake querySelectorAll does not handle: ' + sel);
    return byId[m[1]] ? byId[m[1]].cards : [];
  };
  return { doc, byId };
}

// A fake clock: pending timeouts run only when the test calls tick() or runAll().
function makeTimers() {
  let nextId = 1;
  const pending = new Map();
  return {
    pending,
    setTimeout(fn, ms) { const id = nextId++; pending.set(id, { fn, ms }); return id; },
    clearTimeout(id) { pending.delete(id); },
  };
}

// A fake Web Audio API (B19, B20). log.contexts holds every AudioContext made, each with its noise buffers
// and buffer sources; log.bursts() reads the sources back as plain bursts. A context starts 'suspended' at
// currentTime 10, so a start time that ignores currentTime shows. Its sampleRate is small to keep tests fast.
function makeAudio() {
  const log = { contexts: [] };
  // An AudioParam that records its [method, value, time] calls
  const param = value => {
    const calls = [];
    return {
      value, calls,
      setValueAtTime(v, t) { calls.push(['set', v, t]); },
      linearRampToValueAtTime(v, t) { calls.push(['lin', v, t]); },
      exponentialRampToValueAtTime(v, t) { calls.push(['exp', v, t]); },
    };
  };
  const node = fields => ({ ...fields, to: null, connect(n) { this.to = n; return n; } });
  class FakeAudioContext {
    constructor() {
      this.state = 'suspended';
      this.currentTime = 10;
      this.sampleRate = 4000;
      this.destination = { name: 'destination' };
      this.buffers = [];
      this.sources = [];
      this.resumes = 0;
      log.contexts.push(this);
    }
    resume() { this.resumes++; this.state = 'running'; return Promise.resolve(); }
    createBuffer(channels, length, rate) {
      const data = Array.from({ length: channels }, () => new Float32Array(length));
      const buf = { channels, length, rate, getChannelData: c => data[c] };
      this.buffers.push(buf);
      return buf;
    }
    createGain() { return node({ type: 'gain', gain: param(1) }); }
    createBiquadFilter() { return node({ type: 'lowpass', frequency: param(350), Q: param(1) }); }
    createBufferSource() {
      const src = node({ buffer: null, started: null, offset: null, stopped: null,
        start(t, off) { this.started = t; this.offset = off; }, stop(t) { this.stopped = t; } });
      this.sources.push(src);
      return src;
    }
  }
  // Every buffer source of every context as { noise, offset, start, stop, filter, gain, out }: noise
  // which of the context's buffers it plays, by the order they were made ('hiss', then 'grit'); filter its filter node's type, Q and frequency calls
  // (null when the source feeds no filter); gain the gain node's calls after it; out whether that gain
  // node feeds the destination
  log.bursts = () => log.contexts.flatMap(c => c.sources.map(s => {
    const f = s.to && s.to.frequency ? s.to : null, g = f && f.to && f.to.gain ? f.to : null;
    return {
      noise: ['hiss', 'grit'][c.buffers.indexOf(s.buffer)], offset: s.offset, start: s.started, stop: s.stopped,
      filter: f && { type: f.type, q: f.Q.value, freq: f.frequency.calls },
      gain: g && g.gain.calls, out: !!g && g.to === c.destination,
    };
  }));
  return { log, FakeAudioContext };
}

// Small seeded PRNG (mulberry32) so shuffles are repeatable.
function seeded(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6D2B79F5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Load a fresh game. opts.seed seeds Math.random before the script's own newGame() runs; opts.rules
// (fields of the page's RULES) applies before a second deal from the same seed.
function loadGame(opts = {}) {
  const html = fs.readFileSync(opts.htmlPath || HTML_PATH, 'utf8');
  const { padded } = extractScript(html);
  const { doc, byId } = makeDocument();
  const timers = makeTimers();
  // opts.audio: true (default) gives window.AudioContext, 'webkit' only the old webkitAudioContext,
  // false no Web Audio at all
  const audio = makeAudio();
  const audioMode = opts.audio === undefined ? true : opts.audio;
  const win = audioMode === 'webkit' ? { webkitAudioContext: audio.FakeAudioContext }
    : audioMode ? { AudioContext: audio.FakeAudioContext } : {};
  const ctx = vm.createContext({
    document: doc,
    window: win,
    setTimeout: timers.setTimeout,
    clearTimeout: timers.clearTimeout,
    console,
  });
  if (opts.seed !== undefined) {
    ctx.__rand = seeded(opts.seed);
    vm.runInContext('Math.random = __rand;', ctx);
  }
  new vm.Script(padded, { filename: opts.htmlPath || HTML_PATH }).runInContext(ctx);
  // opts.rules overrides fields of the page's RULES, then deals again from the same seed
  if (opts.rules) {
    ctx.__rules = opts.rules;
    if (opts.seed !== undefined) {
      ctx.__rand = seeded(opts.seed);
      vm.runInContext('Math.random = __rand;', ctx);
    }
    vm.runInContext('Object.assign(RULES, __rules); newGame();', ctx);
  }

  const run = src => vm.runInContext(src, ctx);
  const game = {
    ctx, doc, el: byId, timers, run, audio: audio.log,
    get p1() { return run('p1'); },
    get p2() { return run('p2'); },
    get state() { return JSON.parse(run('JSON.stringify({ round, busy, over, auto, timer, p1: p1.length, p2: p2.length })')); },
    // Cards as short strings such as 'A♠' or '10♥'.
    card(s) { return run(`(() => { const r = ${JSON.stringify(s.slice(0, -1))}, u = ${JSON.stringify(s.slice(-1))};
      return { rank: r, suit: u, val: RANK_VAL[r] }; })()`); },
    // Replace both decks; ranks only ('A','10') get spades, or give full 'K♥'.
    setDecks(a, b) {
      const conv = x => (/[♠♥♦♣]$/.test(x) ? x : x + '♠');
      ctx.__a = a.map(conv); ctx.__b = b.map(conv);
      run(`p1 = __a.map(s => ({ rank: s.slice(0, -1), suit: s.slice(-1), val: RANK_VAL[s.slice(0, -1)] }));
           p2 = __b.map(s => ({ rank: s.slice(0, -1), suit: s.slice(-1), val: RANK_VAL[s.slice(0, -1)] }));
           updateCounts();`);
    },
    total() { return run('p1.length + p2.length'); },
    // A click as a browser does it: nothing happens on a disabled button.
    click(id) { const e = byId[id]; if (!e.disabled) e.dispatch('click'); },
    // Pick a rule set in the menu as a browser does: set the select's value, then fire 'change'.
    pickRules(key) { byId['rules-select'].value = key; byId['rules-select'].dispatch('change'); },
    key(id, key, extra = {}) { return byId[id].dispatch('keydown', Object.assign({ key }, extra)); },
    // Enter on a focused button as Chromium does it: each keydown, key-repeats included, clicks the
    // button unless a keydown listener calls preventDefault().
    pressEnter(id, extra = {}) {
      const e = byId[id];
      if (game.key(id, 'Enter', extra) && !e.disabled) e.dispatch('click');
    },
    // Run the one pending timeout (the script only ever keeps one). Returns false when none is pending.
    tick() {
      const first = timers.pending.keys().next();
      if (first.done) return false;
      const { fn } = timers.pending.get(first.value);
      timers.pending.delete(first.value);
      fn();
      return true;
    },
    // Run timeouts until none is left or the limit is hit. Returns how many ran.
    runAll(limit = 100000) { let n = 0; while (n < limit && game.tick()) n++; return n; },
    message() { return byId.message.innerHTML; },
  };
  return game;
}

module.exports = { loadGame, seeded, HTML_PATH };

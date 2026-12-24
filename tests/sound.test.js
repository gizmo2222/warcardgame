'use strict';
// B19: opt-in sound. Off by default and never saved; the AudioContext is made by the first switch-on.
// B20: the three sounds (flip, war cue, game end) are layered bursts of filtered hiss and paper-like grit
// shaped by gain envelopes, not musical tones, each over within 0.3 s.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { loadGame, HTML_PATH } = require('./harness');

const html = fs.readFileSync(HTML_PATH, 'utf8');

const T0 = 10;   // the fake context's currentTime
const r = x => Math.round(x * 1e6) / 1e6;
const rel = calls => calls.map(([m, v, t]) => [m, v, r(t - T0)]);
// The bursts played so far, times rounded and made relative to T0
const bursts = g => g.audio.bursts().map(b => ({ ...b, offset: r(b.offset), start: r(b.start - T0),
  stop: r(b.stop - T0), filter: b.filter && { ...b.filter, freq: rel(b.filter.freq) }, gain: b.gain && rel(b.gain) }));
// The burst a [start, ms, attack ms, hold ms, noise, filter, Hz, to Hz, Q, peak] entry should give on the
// first play: the noise read from its start time on, the filter swept from Hz to to Hz, the gain
// 0 -> peak over the attack, held to hold ms, -> 0.001 at the end
const burst = (at, ms, attack, hold, noise, type, hz, toHz, q, peak) => {
  const end = r(at + ms / 1000);
  return { noise, offset: r(at), start: r(at), stop: end,
    filter: { type, q, freq: [['set', hz, r(at)], ['exp', toHz, end]] },
    gain: [['set', 0, r(at)], ['lin', peak, r(at + attack / 1000)], ['set', peak, r(at + hold / 1000)], ['exp', 0.001, end]],
    out: true };
};
// One card landing: crack, paper rattle, table thump; the deck squared on the table
const slap = (at, p) => [burst(at, 110, 1, 8, 'hiss', 'lowpass', 5000, 1400, 0.6, 0.4 * p),
  burst(at, 90, 1, 18, 'grit', 'bandpass', 2200, 1300, 0.8, 0.8 * p), burst(at, 100, 2, 6, 'hiss', 'lowpass', 240, 160, 0.9, 0.4 * p)];
const tap = at => [burst(at, 45, 1, 3, 'hiss', 'bandpass', 900, 600, 1.2, 0.45), burst(at, 45, 1, 3, 'hiss', 'lowpass', 300, 200, 0.9, 0.4)];
const TICK = [burst(0, 70, 45, 45, 'hiss', 'bandpass', 1500, 4500, 0.7, 0.18), ...slap(0.05, 1)];
const WAR = [...slap(0, 0.8), ...slap(0.09, 0.9), ...slap(0.18, 1.2)];
const WIN = [burst(0, 200, 120, 150, 'grit', 'bandpass', 700, 1600, 0.7, 1.2),
  burst(0, 200, 120, 150, 'hiss', 'lowpass', 1200, 2500, 0.6, 0.12), ...tap(0.2), ...tap(0.25)];
const LOSS = [burst(0, 260, 8, 60, 'grit', 'bandpass', 1600, 600, 0.7, 1.1), burst(0, 260, 8, 60, 'hiss', 'lowpass', 2200, 700, 0.6, 0.1)];
const DRAW = [...slap(0, 1), ...slap(0.035, 1)];
const speed = (g, v) => { g.el['speed-slider'].value = String(v); g.el['speed-slider'].dispatch('input'); };
const switchState = g => [g.el['btn-sound'].getAttribute('aria-pressed'), g.el['btn-sound'].textContent];

test('sound is off by default: no context at load or while a whole game plays', () => {
  assert.match(html, /<button id="btn-sound" aria-pressed="false">Sound: off<\/button>/);
  const g = loadGame({ seed: 191 });
  assert.equal(g.el['btn-sound'].getAttribute('aria-pressed'), null, 'load leaves the markup\'s state alone');
  assert.equal(g.run('sound'), false);
  assert.equal(g.audio.contexts.length, 0);
  g.click('btn-auto');
  g.runAll();
  assert.equal(g.state.over, true);
  assert.equal(g.audio.contexts.length, 0);
});

test('the switch toggles its label and aria-pressed; the first switch-on makes and resumes the context', () => {
  const g = loadGame({ seed: 192 });
  g.click('btn-sound');
  assert.deepEqual(switchState(g), ['true', 'Sound: on']);
  assert.equal(g.audio.contexts.length, 1);
  const ac = g.audio.contexts[0];
  assert.equal(ac.state, 'running');
  assert.equal(ac.resumes, 1);
  g.click('btn-sound');
  assert.deepEqual(switchState(g), ['false', 'Sound: off']);
  // on again while running: the same context, no second resume
  g.click('btn-sound');
  assert.deepEqual(switchState(g), ['true', 'Sound: on']);
  assert.equal(g.audio.contexts.length, 1);
  assert.equal(ac.resumes, 1);
  // the browser suspended it meanwhile: the next switch-on resumes it
  g.click('btn-sound');
  ac.state = 'suspended';
  g.click('btn-sound');
  assert.equal(ac.resumes, 2);
  assert.equal(ac.state, 'running');
});

test('switching off while suspended does not resume the context', () => {
  const g = loadGame({ seed: 193 });
  g.click('btn-sound');
  const ac = g.audio.contexts[0];
  ac.state = 'suspended';
  g.click('btn-sound');
  assert.equal(ac.resumes, 1);
  assert.equal(ac.state, 'suspended');
});

test('the first switch-on makes one second each of seeded hiss and grit, without touching Math.random', () => {
  const g = loadGame({ seed: 190 });
  g.click('btn-sound');
  g.click('btn-sound');
  g.click('btn-sound');
  const ac = g.audio.contexts[0];
  assert.equal(ac.buffers.length, 2, 'made once, not per switch-on or per sound');
  for (const buf of ac.buffers) assert.deepEqual([buf.channels, buf.length, buf.rate], [1, 4000, 4000]);
  const [hiss, grit] = ac.buffers.map(b => b.getChannelData(0));
  // Park-Miller from 1, scaled to -1..1; grit continues the same stream, each value to the 9th power
  let s = 1;
  const next = () => { s = s * 16807 % 2147483647; return s / 1073741823.5 - 1; };
  const want = [0, 1, 2, 3].map(() => Math.fround(next()));
  for (let i = 4; i < 4000; i++) next();
  const wantGrit = [0, 1, 2, 3].map(() => Math.fround(next() ** 9));
  assert.deepEqual([...hiss.slice(0, 4)], want);
  assert.deepEqual([...grit.slice(0, 4)], wantGrit);
  for (const d of [hiss, grit]) {
    assert.ok(d.every(v => v >= -1 && v <= 1));
    assert.notEqual(d[d.length - 1], 0, 'filled to the end');
    assert.ok(Math.abs(d.reduce((a, v) => a + v, 0) / d.length) < 0.05, 'centred on 0');
  }
  // grit is sparse: most samples near silent, a few sharp crackles
  assert.ok(grit.filter(v => Math.abs(v) < 0.01).length > 2000);
  assert.ok(grit.some(v => Math.abs(v) > 0.9));
  // the deal after switching sound on is the deal without it
  const quiet = loadGame({ seed: 190 });
  g.click('btn-new');
  quiet.click('btn-new');
  assert.equal(g.run('JSON.stringify([p1, p2])'), quiet.run('JSON.stringify([p1, p2])'));
});

test('each play reads the noise 0.1 s further on, round seven places', () => {
  const g = loadGame({ seed: 189 });
  g.click('btn-sound');
  for (let i = 0; i < 8; i++) g.run("play('tick')");
  const b = bursts(g);
  assert.equal(b.length, 32);
  for (let i = 0; i < 8; i++)
    assert.deepEqual(b.slice(i * 4, i * 4 + 4), TICK.map(t => ({ ...t, offset: r(t.offset + (i % 7) / 10) })), `play ${i}`);
});

test('flip: a swish through the air, then the card lands, at 6x and slower only', () => {
  const g = loadGame({ seed: 194 });
  g.click('btn-sound');
  g.setDecks(['K', '9', '8', '7', '6'], ['2', '3', '4', '5', '2']);
  g.click('btn-flip');   // 5x
  assert.deepEqual(bursts(g), TICK);
  speed(g, 6);
  g.click('btn-flip');
  assert.equal(bursts(g).length, 8);
  speed(g, 7);
  g.click('btn-flip');
  assert.equal(bursts(g).length, 8, 'silent at 7x');
  speed(g, 10);
  g.click('btn-flip');
  assert.equal(bursts(g).length, 8, 'silent at 10x');
});

test('war cue: three cards laid face down, the last hardest, when a battle ties', () => {
  const g = loadGame({ seed: 195 });
  speed(g, 10);   // no tick
  g.click('btn-sound');
  g.setDecks(['5', '2', '3', '4', 'K', '9'], ['5♥', '2♥', '3♥', '4♥', '2♦', '9♥']);
  g.click('btn-flip');
  assert.deepEqual(bursts(g), WAR);
  g.tick();   // the hold ends (B24)
  g.click('btn-flip');   // the war battle: K beats 2; at 10x Flip makes no sound
  assert.equal(bursts(g).length, 9);
});

test('B24: the press that plays a war turns its cards with the flip sound, at 6x and slower', () => {
  const g = loadGame({ seed: 202 });
  g.click('btn-sound');
  g.setDecks(['5', '2', '3', '4', 'K', '9'], ['5♥', '2♥', '3♥', '4♥', '2♦', '9♥']);
  g.click('btn-flip');   // 5x: the flip sound, then the war cue
  assert.equal(bursts(g).length, 4 + 9);
  g.tick();
  assert.equal(bursts(g).length, 13, 'the hold makes no sound');
  g.click('btn-flip');   // the war's cards: the third play, read 0.2 s on
  assert.deepEqual(bursts(g).slice(13), TICK.map(t => ({ ...t, offset: r(t.offset + 0.2) })));
});

test('game end: a swelling rustle and two knocks on a win, a fading rustle on a loss, a flam of two slaps on a draw', () => {
  const cases = [
    [['K'], ['2'], WIN],
    [['2'], ['K'], LOSS],
    [['5'], ['5♥'], DRAW],   // both out at once: a draw, and no war cue
  ];
  for (const [a, b, want] of cases) {
    const g = loadGame({ seed: 196 });
    speed(g, 10);
    g.click('btn-sound');
    g.setDecks(a, b);
    g.click('btn-flip');
    assert.equal(g.state.over, true);
    assert.deepEqual(bursts(g), want);
  }
});

test('every sound is filtered noise that ends within 0.3 s', () => {
  const g = loadGame({ seed: 197 });
  const sounds = JSON.parse(g.run('JSON.stringify(SOUNDS)'));
  assert.deepEqual(Object.keys(sounds).sort(), ['draw', 'loss', 'tick', 'war', 'win']);
  for (const [name, bs] of Object.entries(sounds)) {
    assert.ok(Math.max(...bs.map(([at, ms]) => at + ms / 1000)) <= 0.3 + 1e-9, `${name} runs past 0.3 s`);
    for (const [at, ms, attack, hold, kind, type, hz, toHz, q, peak] of bs) {
      assert.ok(at >= 0 && attack > 0 && attack <= hold && hold < ms, `${name}: attack and hold fit inside the burst`);
      assert.ok(['hiss', 'grit'].includes(kind), `${name}: noise ${kind}`);
      assert.ok(['bandpass', 'lowpass'].includes(type), `${name}: filter ${type}`);
      assert.ok(hz > 0 && toHz > 0 && q > 0, `${name}: an exponential sweep needs Hz above 0`);
      assert.ok(peak > 0 && peak <= 1.2, `${name}: peak gain ${peak}`);
    }
  }
});

test('sound switched off plays nothing, even with a context made', () => {
  const g = loadGame({ seed: 198 });
  g.click('btn-sound');
  g.click('btn-sound');
  g.click('btn-auto');
  g.runAll();
  assert.equal(g.state.over, true);
  assert.equal(bursts(g).length, 0);
});

test('the switch survives New Game, a rules change and Play Again; nothing makes a second context', () => {
  const g = loadGame({ seed: 199 });
  g.click('btn-sound');
  g.click('btn-new');
  g.pickRules('math');
  speed(g, 10);
  g.click('btn-auto');
  g.runAll();
  assert.equal(g.state.over, true);
  g.click('btn-again');
  assert.deepEqual(switchState(g), ['true', 'Sound: on']);
  assert.equal(g.run('sound'), true);
  assert.equal(g.audio.contexts.length, 1);
  assert.ok(bursts(g).length > 0);
});

test('without Web Audio the switch still toggles and the sounds are silent', () => {
  const g = loadGame({ seed: 200, audio: false });
  g.click('btn-sound');
  assert.deepEqual(switchState(g), ['true', 'Sound: on']);
  assert.equal(g.run('audio'), null);
  g.setDecks(['5', '2', '3', '4', 'K'], ['5♥', '2♥', '3♥', '4♥', '2♦']);
  g.click('btn-flip');   // tick and war cue
  g.runAll();            // the hold (B24)
  g.click('btn-flip');   // tick and game end
  assert.equal(g.state.over, true);
  g.click('btn-sound');
  assert.deepEqual(switchState(g), ['false', 'Sound: off']);
});

test('an old browser with only webkitAudioContext gets sound too', () => {
  const g = loadGame({ seed: 201, audio: 'webkit' });
  g.click('btn-sound');
  assert.equal(g.audio.contexts.length, 1);
  g.click('btn-flip');
  assert.deepEqual(bursts(g).slice(0, 4), TICK);
});

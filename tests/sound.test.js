'use strict';
// B19: opt-in sound. Off by default and never saved; the AudioContext is made by the first switch-on.
// B20: the three sounds (flip snap, war riffle and slap, game end) are bursts of filtered noise shaped by
// gain envelopes, not musical tones, each over within 0.3 s.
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
// The burst a [start, ms, attack ms, filter, Hz, to Hz, Q, peak] entry should give: the noise read from
// its start time on, the filter swept from Hz to to Hz, the gain 0 -> peak over the attack -> 0.001 at the end
const burst = (at, ms, attack, type, hz, toHz, q, peak) => {
  const end = r(at + ms / 1000);
  return { noise: true, offset: r(at), start: r(at), stop: end,
    filter: { type, q, freq: [['set', hz, r(at)], ['exp', toHz, end]] },
    gain: [['set', 0, r(at)], ['lin', peak, r(at + attack / 1000)], ['exp', 0.001, end]], out: true };
};
const TICK = [burst(0, 40, 1, 'bandpass', 3000, 2200, 0.8, 0.5), burst(0, 30, 1, 'lowpass', 600, 600, 0.7, 0.3)];
const CLICKS = [0, 1, 2, 3, 4, 5, 6, 7].map(i => burst(i * 0.018, 14, 1, 'bandpass', 4200 - i * 150, 3600, 1.5, 0.3));
const WAR = [...CLICKS, burst(0.16, 90, 2, 'bandpass', 1400, 900, 0.7, 0.6), burst(0.16, 60, 1, 'lowpass', 400, 400, 0.7, 0.4)];
const WIN = [burst(0, 180, 150, 'bandpass', 700, 3500, 1.2, 0.35),
  burst(0.19, 45, 1, 'bandpass', 2600, 2000, 0.9, 0.45), burst(0.245, 45, 1, 'bandpass', 2600, 2000, 0.9, 0.45)];
const LOSS = [burst(0, 220, 10, 'bandpass', 2800, 500, 1.2, 0.35), burst(0.2, 70, 2, 'lowpass', 350, 350, 0.7, 0.5)];
const DRAW = [burst(0, 70, 1, 'bandpass', 1800, 1500, 0.8, 0.45), burst(0, 50, 1, 'lowpass', 500, 500, 0.7, 0.3),
  burst(0.12, 70, 1, 'bandpass', 1800, 1500, 0.8, 0.45), burst(0.12, 50, 1, 'lowpass', 500, 500, 0.7, 0.3)];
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

test('the first switch-on makes one second of seeded noise, without touching Math.random', () => {
  const g = loadGame({ seed: 190 });
  g.click('btn-sound');
  g.click('btn-sound');
  g.click('btn-sound');
  const ac = g.audio.contexts[0];
  assert.equal(ac.buffers.length, 1, 'made once, not per switch-on or per sound');
  const buf = ac.buffers[0];
  assert.deepEqual([buf.channels, buf.length, buf.rate], [1, 4000, 4000]);
  const d = buf.getChannelData(0);
  // Park-Miller from 1, scaled to -1..1
  let s = 1;
  const want = [0, 1, 2, 3].map(() => { s = s * 16807 % 2147483647; return Math.fround(s / 1073741823.5 - 1); });
  assert.deepEqual([...d.slice(0, 4)], want);
  assert.ok(d.every(v => v >= -1 && v <= 1));
  assert.notEqual(d[d.length - 1], 0, 'filled to the end');
  assert.ok(Math.abs(d.reduce((a, v) => a + v, 0) / d.length) < 0.05, 'centred on 0');
  // the deal after switching sound on is the deal without it
  const quiet = loadGame({ seed: 190 });
  g.click('btn-new');
  quiet.click('btn-new');
  assert.equal(g.run('JSON.stringify([p1, p2])'), quiet.run('JSON.stringify([p1, p2])'));
});

test('flip tick: a bright snap and a soft thump, at 6x and slower only', () => {
  const g = loadGame({ seed: 194 });
  g.click('btn-sound');
  g.setDecks(['K', '9', '8', '7', '6'], ['2', '3', '4', '5', '2']);
  g.click('btn-flip');   // 5x
  assert.deepEqual(bursts(g), TICK);
  speed(g, 6);
  g.click('btn-flip');
  assert.equal(bursts(g).length, 4);
  speed(g, 7);
  g.click('btn-flip');
  assert.equal(bursts(g).length, 4, 'silent at 7x');
  speed(g, 10);
  g.click('btn-flip');
  assert.equal(bursts(g).length, 4, 'silent at 10x');
});

test('war cue: a riffle of eight clicks, then a slap, when a battle ties', () => {
  const g = loadGame({ seed: 195 });
  speed(g, 10);   // no tick
  g.click('btn-sound');
  g.setDecks(['5', '2', '3', '4', 'K', '9'], ['5♥', '2♥', '3♥', '4♥', '2♦', '9♥']);
  g.click('btn-flip');
  assert.deepEqual(bursts(g), WAR);
  g.tick();   // the war battle: K beats 2, no new sound
  assert.equal(bursts(g).length, 10);
});

test('game end: a rising gather and two taps on a win, a falling sweep and a thud on a loss, two slaps on a draw', () => {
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
    for (const [at, ms, attack, type, hz, toHz, q, peak] of bs) {
      assert.ok(at >= 0 && attack > 0 && attack < ms, `${name}: the attack fits inside the burst`);
      assert.ok(['bandpass', 'lowpass'].includes(type), `${name}: filter ${type}`);
      assert.ok(hz > 0 && toHz > 0 && q > 0, `${name}: an exponential sweep needs Hz above 0`);
      assert.ok(peak > 0 && peak <= 0.6, `${name}: peak gain ${peak}`);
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
  g.runAll();            // game end
  assert.equal(g.state.over, true);
  g.click('btn-sound');
  assert.deepEqual(switchState(g), ['false', 'Sound: off']);
});

test('an old browser with only webkitAudioContext gets sound too', () => {
  const g = loadGame({ seed: 201, audio: 'webkit' });
  g.click('btn-sound');
  assert.equal(g.audio.contexts.length, 1);
  g.click('btn-flip');
  assert.deepEqual(bursts(g).slice(0, 2), TICK);
});

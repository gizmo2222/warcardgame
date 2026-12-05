'use strict';
// B19: opt-in sound. Off by default and never saved; the AudioContext is made by the first switch-on;
// three short synthesized sounds (flip tick, war cue, game end), each over within 0.3 s.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { loadGame, HTML_PATH } = require('./harness');

const html = fs.readFileSync(HTML_PATH, 'utf8');

const T0 = 10;   // the fake context's currentTime
const r = x => Math.round(x * 1e6) / 1e6;
// The notes played so far, times rounded and made relative to T0
const notes = g => g.audio.notes().map(n => ({ ...n, start: r(n.start - T0), stop: r(n.stop - T0),
  gain: n.gain.map(([m, v, t]) => [m, v, r(t - T0)]) }));
// The note a [Hz, ms, wave, start] entry should give
const note = (freq, ms, type, at) => ({ type, freq, start: at, stop: r(at + ms / 1000),
  gain: [['set', 0.15, at], ['exp', 0.001, r(at + ms / 1000)]], out: true });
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

test('flip tick: one 50 ms triangle at 1760 Hz, at 6x and slower only', () => {
  const g = loadGame({ seed: 194 });
  g.click('btn-sound');
  g.setDecks(['K', '9', '8', '7', '6'], ['2', '3', '4', '5', '2']);
  g.click('btn-flip');   // 5x
  assert.deepEqual(notes(g), [note(1760, 50, 'triangle', 0)]);
  speed(g, 6);
  g.click('btn-flip');
  assert.equal(notes(g).length, 2);
  speed(g, 7);
  g.click('btn-flip');
  assert.equal(notes(g).length, 2, 'silent at 7x');
  speed(g, 10);
  g.click('btn-flip');
  assert.equal(notes(g).length, 2, 'silent at 10x');
});

test('war cue: 220 Hz then 165 Hz, 120 ms each, when a battle ties', () => {
  const g = loadGame({ seed: 195 });
  speed(g, 10);   // no tick
  g.click('btn-sound');
  g.setDecks(['5', '2', '3', '4', 'K', '9'], ['5♥', '2♥', '3♥', '4♥', '2♦', '9♥']);
  g.click('btn-flip');
  assert.deepEqual(notes(g), [note(220, 120, 'square', 0), note(165, 120, 'square', 0.12)]);
  g.tick();   // the war battle: K beats 2, no new sound
  assert.equal(notes(g).length, 2);
});

test('game end: rising two notes on a win, falling on a loss, one flat note on a draw', () => {
  const cases = [
    [['K'], ['2'], [note(523, 120, 'triangle', 0), note(784, 160, 'triangle', 0.12)]],
    [['2'], ['K'], [note(392, 120, 'triangle', 0), note(262, 160, 'triangle', 0.12)]],
    [['5'], ['5♥'], [note(330, 250, 'triangle', 0)]],   // both out at once: a draw, and no war cue
  ];
  for (const [a, b, want] of cases) {
    const g = loadGame({ seed: 196 });
    speed(g, 10);
    g.click('btn-sound');
    g.setDecks(a, b);
    g.click('btn-flip');
    assert.equal(g.state.over, true);
    assert.deepEqual(notes(g), want);
  }
});

test('every sound ends within 0.3 s', () => {
  const g = loadGame({ seed: 197 });
  const sounds = JSON.parse(g.run('JSON.stringify(SOUNDS)'));
  assert.deepEqual(Object.keys(sounds).sort(), ['draw', 'loss', 'tick', 'war', 'win']);
  for (const [name, ns] of Object.entries(sounds))
    assert.ok(Math.max(...ns.map(([, ms, , at]) => at + ms / 1000)) <= 0.3 + 1e-9, `${name} runs past 0.3 s`);
});

test('sound switched off plays nothing, even with a context made', () => {
  const g = loadGame({ seed: 198 });
  g.click('btn-sound');
  g.click('btn-sound');
  g.click('btn-auto');
  g.runAll();
  assert.equal(g.state.over, true);
  assert.equal(notes(g).length, 0);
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
  assert.ok(notes(g).length > 0);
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
  assert.equal(notes(g)[0].freq, 1760);
});

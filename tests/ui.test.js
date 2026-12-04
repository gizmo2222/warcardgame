'use strict';
// Phase 6: UI behaviour found in the browser audit (screen-reader live region, round copy).
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadGame } = require('./harness');

const live = g => g.el['message'].getAttribute('aria-live');

test('the message is a polite live region outside Auto Play', () => {
  const g = loadGame({ seed: 61 });
  assert.equal(live(g), 'polite');
  g.click('btn-flip');
  assert.equal(live(g), 'polite');
});

test('Auto Play silences the live region and stopping it turns it back on', () => {
  const g = loadGame({ seed: 62 });
  g.setDecks(['K', '2', '2'], ['5', '3', '3']);
  g.click('btn-auto');
  assert.equal(live(g), 'off');
  g.tick();
  assert.equal(live(g), 'off');
  g.click('btn-auto');
  assert.equal(live(g), 'polite');
});

test('an auto game that ends, and New Game after it, leave the live region polite', () => {
  const g = loadGame({ seed: 63 });
  g.setDecks(['A', 'K'], ['2', '3']);
  g.click('btn-auto');
  g.runAll();
  assert.equal(g.state.over, true);
  assert.equal(live(g), 'polite');
  g.click('btn-again');
  assert.equal(live(g), 'polite');
});

test('stopping Auto Play mid-war turns the live region back on at once', () => {
  const g = loadGame({ seed: 64 });
  g.setDecks(['7', '2', '2', '2', 'A', '3'], ['7♥', '3', '3', '3', 'K', '4']);
  g.click('btn-auto');
  assert.equal(g.state.busy, true);
  g.click('btn-auto');
  assert.equal(live(g), 'polite');
});

test('a round win says who takes how many cards, with the verb agreeing', () => {
  const g = loadGame({ seed: 65 });
  g.setDecks(['K', '2'], ['5', 'A']);
  g.click('btn-flip');
  assert.match(g.message(), /<strong>You win<\/strong> this round and take 2 cards$/);
  g.click('btn-flip');
  assert.match(g.message(), /<strong>CPU wins<\/strong> this round and takes 2 cards$/);
});

test('B10: one plain fairness line sits on the table, outside the dialog and the live region', () => {
  const fs = require('node:fs');
  const path = require('node:path');
  const page = fs.readFileSync(path.join(__dirname, '..', 'warcardgame.html'), 'utf8');
  const notes = [...page.matchAll(/<p class="fair-note" id="fair-note">([^<]+)<\/p>/g)];
  assert.equal(notes.length, 1, 'exactly one fairness line');
  const text = notes[0][1];
  // Each claim is backed elsewhere: shuffle (paths.test.js), pot shuffle and 50% wins (simulate.test.js).
  assert.match(text, /shuffled at random/);
  assert.match(text, /won cards are shuffled/);
  assert.match(text, /CPU makes no choices/);
  assert.doesNotMatch(text, /audited|tested|certified/i, 'no claim the page cannot back with a link');
  const at = notes[0].index;
  assert.ok(at > page.indexOf('id="speed-slider"'), 'below the controls');
  assert.ok(at < page.indexOf('id="game-over"'), 'not inside the game-over dialog');
});

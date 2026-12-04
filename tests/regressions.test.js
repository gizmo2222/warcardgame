'use strict';
// Regression tests for bugs fixed in overhaul phase 2. Ids refer to docs/overhaul-findings.md.
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadGame } = require('./harness');

test('P2-1: a held Enter on Flip does not click Play Again when the game ends', () => {
  const g = loadGame({ seed: 21 });
  g.setDecks(['A', 'K'], ['2', '3']);
  g.el['btn-flip'].focus();
  g.pressEnter('btn-flip');                         // first press: round 1
  g.pressEnter('btn-flip', { repeat: true });       // key repeat: round 2 ends the game
  assert.equal(g.state.over, true);
  assert.equal(g.doc.activeElement, g.el['btn-again']);
  g.pressEnter('btn-again', { repeat: true });      // the same key still held
  assert.equal(g.state.over, true, 'a repeated Enter dismissed the game-over dialog');
  assert.equal(g.el['game-over'].style.display, 'flex');
  g.pressEnter('btn-again');                        // a fresh press still plays again
  assert.equal(g.state.over, false);
  assert.equal(g.el['game-over'].style.display, 'none');
});

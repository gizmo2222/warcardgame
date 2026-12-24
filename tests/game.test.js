'use strict';
// Rules and state tests for warcardgame.html. Run: node --test tests\
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadGame } = require('./harness');

test('B14: the quick set deals 16 each from a 32-card deck, 7 to ace, in every suit', () => {
  const g = loadGame({ seed: 1 });
  g.pickRules('quick');
  assert.equal(g.p1.length, 16);
  assert.equal(g.p2.length, 16);
  const cards = [...g.p1, ...g.p2];
  assert.equal(new Set(cards.map(c => c.rank + c.suit)).size, 32);
  assert.deepEqual([...new Set(cards.map(c => c.rank))].sort(), ['10', '7', '8', '9', 'A', 'J', 'K', 'Q']);
  assert.deepEqual(cards.map(c => c.val).sort((a, b) => a - b).filter((v, i) => i % 4 === 0), [7, 8, 9, 10, 11, 12, 13, 14]);
  assert.equal(g.el['p1-count'].textContent, 16);
  assert.deepEqual(g.state, { round: 0, busy: false, over: false, auto: false, timer: null, p1: 16, p2: 16 });
});

test('new game deals 26 each from a full 52-card deck', () => {
  const g = loadGame({ seed: 1 });
  assert.equal(g.p1.length, 26);
  assert.equal(g.p2.length, 26);
  const keys = new Set([...g.p1, ...g.p2].map(c => c.rank + c.suit));
  assert.equal(keys.size, 52);
  assert.deepEqual(g.state, { round: 0, busy: false, over: false, auto: false, timer: null, p1: 26, p2: 26 });
  assert.equal(g.el['btn-flip'].getAttribute('aria-disabled'), 'false');
});

test('higher card takes both cards', () => {
  const g = loadGame({ seed: 2 });
  g.setDecks(['K', '2'], ['5', '3']);
  g.click('btn-flip');
  assert.equal(g.p1.length, 3);
  assert.equal(g.p2.length, 1);
  assert.equal(g.state.round, 1);
  assert.equal(g.state.busy, false);
  assert.match(g.message(), /King beats 5\. <\/span><strong>You take<\/strong> 2 cards/);
  assert.ok(g.el['p1-card-slot'].card.classList.contains('winner-glow'));
  assert.ok(g.el['p2-card-slot'].card.classList.contains('loser-dim'));
});

test('a tie starts a war: three face-down each, then the next flip decides it', () => {
  const g = loadGame({ seed: 3 });
  g.setDecks(['7', '2', '2', '2', 'A', '3'], ['7♥', '3', '3', '3', 'K', '4']);
  g.click('btn-flip');
  assert.equal(g.state.busy, true);
  assert.match(g.message(), /WAR!/);
  assert.equal(g.el['war-pile'].children.length, 6);
  assert.equal(g.el['btn-flip'].getAttribute('aria-disabled'), 'true');
  g.click('btn-flip');               // ignored mid-war
  assert.equal(g.state.round, 1);
  assert.ok(g.tick());
  assert.equal(g.state.busy, false);
  assert.equal(g.p1.length, 11);
  assert.equal(g.p2.length, 1);
});

test('a short-handed player keeps one card to flip in a war', () => {
  const g = loadGame({ seed: 4 });
  g.setDecks(['9', 'A'], ['9♥', '2', '2', '2', '3', '4']);
  g.click('btn-flip');
  assert.equal(g.p1.length, 1);      // laid none, kept the ace
  assert.equal(g.p2.length, 2);      // laid three
  g.tick();
  assert.equal(g.p1.length, 7);
  assert.equal(g.total(), 8);
});

test('a player with no card to flip loses the war and the pot', () => {
  const g = loadGame({ seed: 5 });
  g.setDecks(['9'], ['9♥', '2', '3']);
  g.click('btn-flip');
  assert.equal(g.p1.length, 0);
  assert.equal(g.p2.length, 4);
  assert.equal(g.state.over, true);
  assert.equal(g.el['go-title'].textContent, 'COMPUTER WINS!');
  assert.equal(g.el['game-over'].style.display, 'flex');
});

test('both players out of cards at once is a draw', () => {
  const g = loadGame({ seed: 6 });
  g.setDecks(['9'], ['9♥']);
  g.click('btn-flip');
  assert.equal(g.state.over, true);
  assert.equal(g.el['go-title'].textContent, "IT'S A DRAW");
  assert.equal(g.el['go-rounds-word'].textContent, 'round');
});

test('chained wars keep the whole pot', () => {
  const g = loadGame({ seed: 7 });
  g.setDecks(['5', '2', '2', '2', '8', '2', '2', '2', 'A'], ['5♥', '3', '3', '3', '8♥', '3', '3', '3', 'K']);
  g.click('btn-flip');
  g.tick();
  assert.equal(g.state.busy, true);  // second war
  g.tick();
  assert.equal(g.p1.length, 18);
  assert.equal(g.p2.length, 0);
  assert.equal(g.el['go-title'].textContent, 'YOU WIN!');
});

test('New Game mid-war drops the pending battle', () => {
  const g = loadGame({ seed: 8 });
  g.setDecks(['7', '2', '2', '2', 'A'], ['7♥', '3', '3', '3', 'K']);
  g.click('btn-flip');
  assert.equal(g.timers.pending.size, 1);
  g.click('btn-new');
  assert.equal(g.timers.pending.size, 0);
  assert.deepEqual(g.state, { round: 0, busy: false, over: false, auto: false, timer: null, p1: 26, p2: 26 });
});

test('Auto Play turned off mid-war lets the war finish, then stops', () => {
  const g = loadGame({ seed: 9 });
  g.setDecks(['7', '2', '2', '2', 'A', '4', '4'], ['7♥', '3', '3', '3', 'K', '5', '5']);
  g.click('btn-flip');               // war pending
  g.click('btn-auto');               // on
  g.click('btn-auto');               // off again
  assert.equal(g.state.auto, false);
  assert.ok(g.tick());               // war resolves
  assert.equal(g.state.busy, false);
  assert.equal(g.timers.pending.size, 0);
  assert.equal(g.state.round, 1);
});

test('Auto Play turned on mid-war carries on after the war', () => {
  const g = loadGame({ seed: 10 });
  g.setDecks(['7', '2', '2', '2', 'A', '4', '4'], ['7♥', '3', '3', '3', 'K', '5', '5']);
  g.click('btn-flip');
  g.click('btn-auto');
  g.tick();                          // war resolves, next auto round scheduled
  assert.equal(g.timers.pending.size, 1);
  g.tick();
  assert.equal(g.state.round, 2);
});

test('only one timeout is ever pending during a full auto game', () => {
  for (const seed of [11, 12, 13]) {
    const g = loadGame({ seed });
    g.click('btn-auto');
    let steps = 0;
    while (!g.state.over && steps < 20000) {
      assert.ok(g.timers.pending.size <= 1);
      if (!g.state.busy) assert.equal(g.total(), 52);   // mid-war the pot holds the rest
      if (!g.tick()) break;
      steps++;
    }
    assert.equal(g.state.over, true, `seed ${seed} did not finish`);
    assert.equal(g.state.auto, false);
    assert.equal(g.timers.pending.size, 0);
  }
});

test('the game-over dialog makes the table inert, traps Tab and gives focus back', () => {
  const g = loadGame({ seed: 14 });
  g.setDecks(['A'], ['2']);
  g.click('btn-flip');
  assert.equal(g.doc.activeElement, g.el['btn-again']);
  assert.ok(g.el.table.children.filter(c => c !== g.el['game-over']).every(c => c.inert));
  assert.equal(g.el['btn-auto'].disabled, true);
  assert.equal(g.key('game-over', 'Tab'), false);
  g.click('btn-again');
  assert.equal(g.el['game-over'].style.display, 'none');
  assert.equal(g.doc.activeElement, g.el['btn-flip']);
  assert.ok(g.el.table.children.every(c => !c.inert));
});

test('speed slider sets the delay', () => {
  const g = loadGame({ seed: 15 });
  g.el['speed-slider'].value = '10';
  assert.equal(g.run('speedDelay()'), 120);
  g.el['speed-slider'].value = '1';
  assert.equal(g.run('speedDelay()'), 1200);
});

'use strict';
// B15a: Math War rules in RULES (up, deck 40) and the model that mirrors them.
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadGame } = require('./harness');
const { checkModel, VARIANTS } = require('./simulate');

const json = (g, src) => JSON.parse(g.run(`JSON.stringify(${src})`));
const MATH = { up: 2, deck: 40 };
const keys = cards => cards.map(c => c.rank + c.suit);

test('math-war is a variant of the balance report', () => {
  assert.deepEqual(VARIANTS.find(v => v.name === 'math-war').rules, MATH);
});

test('the model plays like the page for Math War rules, 24 seeds', () => {
  assert.deepEqual(checkModel(24, 1, MATH), []);
});

test('the model plays like the page for two cards up on the 52-card deck', () => {
  assert.deepEqual(checkModel(8, 1, { up: 2 }), []);
});

test('deck 40 is four suits of A to 10 with the ace low, dealt 20 each', () => {
  const g = loadGame({ seed: 5, rules: { deck: 40 } });
  const deck = json(g, 'makeDeck()');
  assert.equal(deck.length, 40);
  for (const suit of ['♠', '♥', '♦', '♣']) {
    const mine = deck.filter(c => c.suit === suit);
    assert.deepEqual(mine.map(c => c.rank), ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10']);
    assert.deepEqual(mine.map(c => c.val), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  }
  assert.equal(g.p1.length, 20);
  assert.equal(g.p2.length, 20);
});

test('a higher sum takes the whole pot, and every face-up card is named and marked', () => {
  const g = loadGame({ seed: 6, rules: { up: 2 } });
  g.setDecks(['9', '8', '2'], ['3', '4', '5']);
  g.click('btn-flip');
  assert.equal(keys(g.p1)[0], '2♠');
  assert.equal(g.p1.length, 5);
  assert.equal(g.p2.length, 1);
  assert.match(g.message(), /You: 9 of spades and 8 of spades\. CPU: 3 of spades and 4 of spades\./);
  assert.match(g.message(), /<strong>You win<\/strong> this round and take 4 cards/);
  assert.equal(g.el['p1-card-slot'].cards.length, 2);
  assert.equal(g.el['p2-card-slot'].cards.length, 2);
  assert.ok(g.el['p1-card-slot'].cards.every(c => c.classList.contains('winner-glow')));
  assert.ok(g.el['p2-card-slot'].cards.every(c => c.classList.contains('loser-dim')));
});

test('the CPU wins a higher sum even when the player holds the highest single card', () => {
  const g = loadGame({ seed: 7, rules: { up: 2 } });
  g.setDecks(['9', '2', '4'], ['6', '7', '8']);
  g.click('btn-flip');
  assert.equal(g.p2.length, 5);
  assert.ok(g.el['p2-card-slot'].cards.every(c => c.classList.contains('winner-glow')));
  assert.ok(g.el['p1-card-slot'].cards.every(c => c.classList.contains('loser-dim')));
});

test('equal sums start a war: cards go down, then two are turned up again', () => {
  const g = loadGame({ seed: 8, rules: { up: 2, down: 1 } });
  // 5+5 against 4+6 is a tie. War: one down each (7 and 8), then 9+9 against 2+3.
  g.setDecks(['5', '5', '7', '9', '9', '4'], ['4', '6', '8', '2', '3', '6']);
  g.click('btn-flip');
  assert.match(g.message(), /WAR!/);
  assert.equal(g.run('wars'), 1);
  assert.equal(g.el['p1-card-slot'].cards.length, 2);
  g.tick();
  assert.match(g.message(), /<strong>You win<\/strong> this round and take 10 cards/);
  assert.equal(g.p1.length, 11);
  assert.equal(g.p2.length, 1);
});

test('a player with one card left turns up only that one', () => {
  const g = loadGame({ seed: 9, rules: { up: 2 } });
  g.setDecks(['3', '4', '5'], ['9']);
  g.click('btn-flip');
  assert.equal(g.el['p2-card-slot'].cards.length, 1);
  assert.equal(g.el['p1-card-slot'].cards.length, 2);
  assert.match(g.message(), /You: 3 of spades and 4 of spades\. CPU: 9 of spades\./);
  assert.match(g.message(), /<strong>CPU wins<\/strong> this round and takes 3 cards/);
  assert.equal(g.p1.length, 1);
  assert.equal(g.p2.length, 3);
});

test('equal sums with one side out of cards: that player can\'t fight the war', () => {
  const g = loadGame({ seed: 10, rules: { up: 2 } });
  g.setDecks(['4', '3', '8'], ['7']);
  g.click('btn-flip');
  assert.match(g.message(), /<strong>CPU<\/strong> can't fight the war!/);
  assert.equal(g.state.over, true);
  assert.equal(g.p1.length, 3 + 1);
});

'use strict';
// B15a: Math War rules in RULES (up, deck 40) and the model that mirrors them. B15b: the menu set, the
// equation under each pair, the sums in the result line and screen-reader text, and the rules text.
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadGame } = require('./harness');
const { checkModel, VARIANTS } = require('./simulate');

const json = (g, src) => JSON.parse(g.run(`JSON.stringify(${src})`));
const MATH = { up: 2, deck: 40 };
const keys = cards => cards.map(c => c.rank + c.suit);
// The equation under a player's face-up pair, or null when there is none
const sumOf = (g, p) => { const m = /<div class="sum">([^<]*)<\/div>/.exec(g.el[p + '-card-slot'].innerHTML); return m && m[1]; };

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
  assert.match(g.message(), /You: 9 of spades plus 8 of spades, 17\. Computer: 3 of spades plus 4 of spades, 7\./);
  assert.match(g.message(), /<span aria-hidden="true">17 beats 7\. <\/span><strong>You take<\/strong> 4 cards/);
  assert.equal(sumOf(g, 'p1'), '9 + 8 = 17');
  assert.equal(sumOf(g, 'p2'), '3 + 4 = 7');
  assert.equal(g.el['p1-card-slot'].cards.length, 2);
  assert.equal(g.el['p2-card-slot'].cards.length, 2);
  assert.ok(g.el['p1-card-slot'].cards.every(c => c.classList.contains('winner-glow')));
  assert.ok(g.el['p2-card-slot'].cards.every(c => c.classList.contains('loser-dim')));
});

test('the computer wins a higher sum even when the player holds the highest single card', () => {
  const g = loadGame({ seed: 7, rules: { up: 2 } });
  g.setDecks(['9', '2', '4'], ['6', '7', '8']);
  g.click('btn-flip');
  assert.equal(g.p2.length, 5);
  assert.match(g.message(), /<span aria-hidden="true">13 beats 11\. <\/span><strong>Computer takes<\/strong> 4 cards/);
  assert.ok(g.el['p2-card-slot'].cards.every(c => c.classList.contains('winner-glow')));
  assert.ok(g.el['p1-card-slot'].cards.every(c => c.classList.contains('loser-dim')));
});

test('equal sums start a war: cards go down, then two are turned up again', () => {
  const g = loadGame({ seed: 8, rules: { up: 2, down: 1 } });
  // 5+5 against 4+6 is a tie. War: one down each (7 and 8), then 9+9 against 2+3.
  g.setDecks(['5', '5', '7', '9', '9', '4'], ['4', '6', '8', '2', '3', '6']);
  g.click('btn-flip');
  assert.match(g.message(), /You: 5 of spades plus 5 of spades, 10\. Computer: 4 of spades plus 6 of spades, 10\./);
  assert.match(g.message(), /WAR!<span aria-hidden="true"> ⚔<\/span><\/span> 10&nbsp;equals&nbsp;10$/);   // no Press Flip (B24)
  assert.equal(sumOf(g, 'p1'), '5 + 5 = 10');
  assert.equal(sumOf(g, 'p2'), '4 + 6 = 10');
  assert.equal(g.run('wars'), 1);
  assert.equal(g.el['p1-card-slot'].cards.length, 2);
  g.tick();
  g.click('btn-flip');   // B24: the war waits for Flip
  assert.match(g.message(), /<span aria-hidden="true">18 beats 5\. <\/span><strong>You take<\/strong> 10 cards/);
  assert.equal(sumOf(g, 'p1'), '9 + 9 = 18');
  assert.equal(g.p1.length, 11);
  assert.equal(g.p2.length, 1);
});

test('a player with one card left turns up only that one', () => {
  const g = loadGame({ seed: 9, rules: { up: 2 } });
  g.setDecks(['3', '4', '5'], ['9']);
  g.click('btn-flip');
  assert.equal(g.el['p2-card-slot'].cards.length, 1);
  assert.equal(g.el['p1-card-slot'].cards.length, 2);
  assert.match(g.message(), /You: 3 of spades plus 4 of spades, 7\. Computer: 9 of spades, 9\./);
  assert.match(g.message(), /<span aria-hidden="true">9 beats 7\. <\/span><strong>Computer takes<\/strong> 3 cards/);
  assert.equal(sumOf(g, 'p1'), '3 + 4 = 7');
  assert.equal(sumOf(g, 'p2'), '9');
  assert.equal(g.p1.length, 1);
  assert.equal(g.p2.length, 3);
});

test('equal sums with one side out of cards: that player can\'t fight the war', () => {
  const g = loadGame({ seed: 10, rules: { up: 2 } });
  g.setDecks(['4', '3', '8'], ['7']);
  g.click('btn-flip');
  assert.match(g.message(), /<strong>The computer<\/strong> has no cards left for war\./);
  assert.equal(g.state.over, true);
  assert.equal(g.p1.length, 3 + 1);
});

// ── B15b: Math War on the table and in the menu ──────────────────────────────

test('the Math War set is last in the menu with every RULES key', () => {
  const g = loadGame({ seed: 11 });
  assert.deepEqual(json(g, 'RULE_SETS.math'), { name: 'Math War (add two cards)', down: 3, potOrder: 'shuffle',
    maxRounds: 500, overtime: true, deck: 40, up: 2 });
  assert.equal(json(g, 'Object.keys(RULE_SETS).pop()'), 'math');
  const html = require('node:fs').readFileSync(require('./harness').HTML_PATH, 'utf8');
  const options = [...html.matchAll(/<option value="([^"]+)">([^<]+)<\/option>/g)];
  assert.deepEqual(options[options.length - 1].slice(1), ['math', 'Math War (add two cards)']);
});

test('picking Math War deals 20 each from ace to 10 and marks both slots as pairs', () => {
  const g = loadGame({ seed: 12 });
  assert.ok(!g.el['p1-card-slot'].classList.contains('pair'));
  g.pickRules('math');
  assert.equal(g.el['rules-name'].textContent, 'Math War (add two cards)');
  assert.equal(g.p1.length, 20);
  assert.equal(g.p2.length, 20);
  const all = [...g.p1, ...g.p2];
  assert.ok(all.every(c => ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10'].includes(c.rank)));
  assert.ok(all.filter(c => c.rank === 'A').every(c => c.val === 1));
  for (const p of ['p1', 'p2']) assert.ok(g.el[p + '-card-slot'].classList.contains('pair'));
  g.pickRules('standard');
  for (const p of ['p1', 'p2']) assert.ok(!g.el[p + '-card-slot'].classList.contains('pair'));
});

test('an ace counts 1 in the equation and the sums', () => {
  const g = loadGame({ seed: 13, rules: { up: 2, deck: 40 } });
  g.run(`p1 = [{ rank: 'A', suit: '♥', val: 1 }, { rank: '6', suit: '♣', val: 6 }, { rank: '2', suit: '♠', val: 2 }];
         p2 = [{ rank: '3', suit: '♦', val: 3 }, { rank: '2', suit: '♥', val: 2 }, { rank: '4', suit: '♠', val: 4 }];`);
  g.click('btn-flip');
  assert.equal(sumOf(g, 'p1'), '1 + 6 = 7');
  assert.match(g.message(), /You: Ace of hearts plus 6 of clubs, 7\. Computer: 3 of diamonds plus 2 of hearts, 5\./);
  assert.match(g.message(), /<span aria-hidden="true">7 beats 5\. <\/span><strong>You take<\/strong> 4 cards/);
});

test('with one card up the slots and the sr-only text stay as before, and the line names the cards', () => {
  const g = loadGame({ seed: 14 });
  g.setDecks(['9', '5', '2'], ['3', '5', '4']);
  g.click('btn-flip');
  assert.equal(sumOf(g, 'p1'), null);
  assert.ok(!g.el['p1-card-slot'].classList.contains('pair'));
  assert.match(g.message(), /^<span class="sr-only">You: 9 of spades\. Computer: 3 of spades\. <\/span><span aria-hidden="true">9 beats 3\. <\/span><strong>You take<\/strong> 2 cards$/);
  g.click('btn-flip');
  assert.match(g.message(), /WAR!<span aria-hidden="true"> ⚔<\/span><\/span> Press&nbsp;<em>Flip<\/em>$/);   // B24
});

test('the rules text states the Math War rules, and the other sets keep theirs', () => {
  const g = loadGame({ seed: 15 });
  const items = () => [...g.el['rules-text'].innerHTML.matchAll(/<li>(.*?)<\/li>/g)].map(m => m[1]);
  const before = {};
  for (const key of ['standard', 'classic', 'quick', 'one-down', 'low-first']) { g.pickRules(key); before[key] = items(); }
  g.pickRules('math');
  const math = items();
  assert.equal(math[0], 'Each player gets 20 cards (a 40-card deck, ace to 10; the ace counts 1). ' +
    'Both turn up two cards, and the higher sum takes them all.');
  assert.equal(math[1], 'Cards, low to high: A 2 3 4 5 6 7 8 9 10.');   // B26
  assert.equal(math[2], 'Equal sums start a war: each lays up to 3 cards face down, always keeping one to flip, ' +
    'then turns up two again.');
  assert.deepEqual(math.slice(3), before.standard.slice(3));
  assert.match(g.el['fair-note'].textContent, /shuffled under the winner's deck/);
  assert.equal(before.standard[0], 'Each player gets 26 cards. Both flip their top card, and the higher card takes both.');
  assert.equal(before.standard[1], 'Cards, low to high: 2 3 4 5 6 7 8 9 10 J Q K A.');
  assert.equal(before.standard[2], 'A tie starts a war: each lays up to 3 cards face down, always keeping one to flip, ' +
    'then flips again. Wars can chain.');
  assert.equal(before['one-down'][2], 'A tie starts a war: each lays up to 1 card face down, always keeping one to flip, ' +
    'then flips again. Wars can chain.');
  assert.match(before.quick[0], /^Each player gets 16 cards \(a 32-card deck, 7 to ace\)\. Both flip/);
  assert.equal(before.quick[1], 'Cards, low to high: 7 8 9 10 J Q K A.');
  g.pickRules('standard');
  assert.deepEqual(items(), before.standard);
});

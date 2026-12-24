'use strict';
// Phase 3: paths the first suite left untested (computer-side branches, rendering, pile overflow, auto edges).
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadGame } = require('./harness');

const keys = cards => cards.map(c => c.rank + c.suit);
// Values made inside the vm are from another realm; copy them out through JSON for deepEqual.
const json = (g, src) => JSON.parse(g.run(`JSON.stringify(${src})`));

test('makeDeck has 13 ranks in 4 suits valued 2 to 14', () => {
  const g = loadGame({ seed: 20 });
  const deck = json(g, 'makeDeck()');
  assert.equal(deck.length, 52);
  for (const suit of ['♠', '♥', '♦', '♣']) {
    const vals = deck.filter(c => c.suit === suit).map(c => c.val);
    assert.deepEqual(vals, [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]);
  }
  assert.equal(deck[0].rank, '2');
  assert.equal(deck[12].rank, 'A');
});

test('shuffle returns the same array as a permutation and reaches every position', () => {
  const g = loadGame({ seed: 21 });
  assert.deepEqual(json(g, 'shuffle([])'), []);
  assert.deepEqual(json(g, 'shuffle([7])'), [7]);
  const out = json(g, '(() => { const a = [0,1,2,3,4,5,6,7,8,9]; return { same: shuffle(a) === a, a }; })()');
  assert.equal(out.same, true);
  assert.deepEqual([...out.a].sort((x, y) => x - y), [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
  // Over many shuffles of [0,1,2] every element lands in every slot, the first slot included.
  const seen = g.run(`(() => { const s = {}; for (let n = 0; n < 300; n++) {
    const a = shuffle([0,1,2]); a.forEach((v, i) => { s[v + '@' + i] = true; }); } return Object.keys(s).length; })()`);
  assert.equal(seen, 9);
});

test('a seeded new game deal is not the unshuffled deck', () => {
  const g = loadGame({ seed: 22 });
  assert.notDeepEqual(keys(g.p1), keys(json(g, 'makeDeck()').slice(0, 26)));
});

test('the computer takes the round when its card is higher', () => {
  const g = loadGame({ seed: 23 });
  g.setDecks(['2', 'K'], ['5', '3']);
  g.click('btn-flip');
  assert.equal(g.p1.length, 1);
  assert.equal(g.p2.length, 3);
  assert.match(g.message(), /<span aria-hidden="true">5 beats 2\. <\/span><strong>Computer takes<\/strong> 2 cards/);
  assert.ok(g.el['p2-card-slot'].card.classList.contains('winner-glow'));
  assert.ok(g.el['p1-card-slot'].card.classList.contains('loser-dim'));
});

test('the pot goes to the bottom of the winner\'s deck', () => {
  const g = loadGame({ seed: 24 });
  g.setDecks(['K', '9♦'], ['5', '3']);
  g.click('btn-flip');
  const p1 = keys(g.p1);
  assert.equal(p1[0], '9♦');
  assert.deepEqual(p1.slice(1).sort(), ['5♠', 'K♠']);
});

test('cards render with suit colour, rank and a spoken name', () => {
  const g = loadGame({ seed: 25 });
  g.setDecks(['K♥', '2'], ['10♣', '3']);
  g.click('btn-flip');
  const you = g.el['p1-card-slot'].innerHTML;
  const cpu = g.el['p2-card-slot'].innerHTML;
  assert.match(you, /aria-label="King of hearts"/);
  assert.match(you, /corner red/);
  assert.doesNotMatch(you, /black/);
  assert.match(cpu, /aria-label="10 of clubs"/);
  assert.match(cpu, /corner black/);
  assert.match(cpu, /<span>10<\/span>/);
  assert.match(g.message(), /You: King of hearts\. Computer: 10 of clubs\. /);
  const diamonds = g.run('cardHTML({ rank: "A", suit: "♦", val: 14 }, "extra")');
  assert.match(diamonds, /class="card extra"/);
  assert.match(diamonds, /aria-label="Ace of diamonds"/);
  assert.match(diamonds, /suit-center red/);
});

test('counts, stack labels and the round number follow the decks', () => {
  const g = loadGame({ seed: 26 });
  g.setDecks(['K', '2', '2'], ['5', '3', '3']);
  g.click('btn-flip');
  assert.equal(g.el['p1-count'].textContent, 4);
  assert.equal(g.el['p2-count'].textContent, 2);
  assert.equal(g.el['p1-stack-label'].textContent, '4 left');
  assert.equal(g.el['p2-stack-label'].textContent, '2 left');
  assert.equal(g.el['round-num'].textContent, 1);
  assert.equal(g.el['p1-stack'].style.visibility, 'visible');
  assert.equal(g.el['p2-stack'].style.visibility, 'visible');
});

test('an empty deck hides its stack and a game over after two rounds says "rounds"', () => {
  const g = loadGame({ seed: 27 });
  g.setDecks(['K', 'Q'], ['5', '3']);
  g.click('btn-flip');
  assert.equal(g.state.over, false);
  g.click('btn-flip');
  assert.equal(g.state.over, true);
  assert.equal(g.el['p2-stack'].style.visibility, 'hidden');
  assert.equal(g.el['p1-stack'].style.visibility, 'visible');
  assert.equal(g.el['go-title'].textContent, 'YOU WIN!');
  assert.equal(g.el['go-rounds'].textContent, 2);
  assert.equal(g.el['go-rounds-word'].textContent, 'rounds');
});

test('the computer with no card to flip loses the war; the pot goes over unshuffled', () => {
  const g = loadGame({ seed: 28 });
  g.setDecks(['9♥', '2', '3'], ['9']);
  g.click('btn-flip');
  assert.deepEqual(keys(g.p1), ['2♠', '3♠', '9♥', '9♠']);
  assert.match(g.message(), /<strong>The computer<\/strong> has no cards left for war\./);
  assert.equal(g.el['go-title'].textContent, 'YOU WIN!');
});

test('you with no card to flip: the computer gets the pot in order and the message names you', () => {
  const g = loadGame({ seed: 29 });
  g.setDecks(['9'], ['9♥', '2', '3']);
  g.click('btn-flip');
  assert.deepEqual(keys(g.p2), ['2♠', '3♠', '9♠', '9♥']);
  assert.match(g.message(), /<strong>You<\/strong> have no cards left for war\./);
});

test('both out of cards says so in the message', () => {
  const g = loadGame({ seed: 30 });
  g.setDecks(['9'], ['9♥']);
  g.click('btn-flip');
  assert.match(g.message(), /Both players are out of cards!/);
  assert.equal(g.p1.length + g.p2.length, 0);
});

test('a war shows the face-down pile, Flip is locked for 500 ms even at 10x, and the win counts the whole pot', () => {
  const g = loadGame({ seed: 31 });
  g.el['speed-slider'].value = '10';
  g.setDecks(['7', '2', '2', '2', 'A', '3'], ['7♥', '3', '3', '3', 'K', '4']);
  g.click('btn-flip');
  assert.ok(g.el['war-pile'].children.every(c => c.className === 'war-card-back'));
  assert.equal([...g.timers.pending.values()][0].ms, 500);   // B24: not the 120 ms of a round at 10x
  assert.equal(g.state.timer !== null, true);
  g.tick();
  assert.equal(g.state.timer, null);
  g.click('btn-flip');                        // B24: the war waits for Flip
  assert.match(g.message(), /Ace beats King\. <\/span><strong>You take<\/strong> 10 cards/);
  // The next flip clears the old pile.
  g.click('btn-flip');
  assert.equal(g.el['war-pile'].children.length, 0);
});

test('a pile of more than 12 face-down cards shows 12 backs and a "+N" count', () => {
  const g = loadGame({ seed: 32 });
  g.setDecks(['5', '2', '2', '2', '8', '2', '2', '2', 'A'], ['5♥', '3', '3', '3', '8♥', '3', '3', '3', 'K']);
  g.click('btn-flip');
  g.tick();                                   // the hold ends (B24)
  g.click('btn-flip');                        // second war: 14 face-down
  const kids = g.el['war-pile'].children;
  assert.equal(kids.length, 13);
  assert.equal(kids.slice(0, 12).filter(c => c.className === 'war-card-back').length, 12);
  assert.equal(kids[12].textContent, '+2');
  const pile = g.run(`(() => { showWarPile(12); return document.getElementById('war-pile').children.length; })()`);
  assert.equal(pile, 12);
});

test('Auto Play labels the button, blocks Flip and plays rounds on its own', () => {
  const g = loadGame({ seed: 33 });
  g.setDecks(['K', '2', '2'], ['5', '3', '3']);
  g.click('btn-auto');
  assert.equal(g.el['btn-auto'].textContent, 'Stop Auto');
  assert.ok(g.el['btn-auto'].classList.contains('active'));
  assert.equal(g.el['btn-flip'].getAttribute('aria-disabled'), 'true');
  assert.equal(g.state.round, 1);
  g.click('btn-flip');                        // ignored while auto is on
  assert.equal(g.state.round, 1);
  assert.equal(g.timers.pending.size, 1);
  g.tick();
  assert.equal(g.state.round, 2);
});

test('Auto Play off between rounds drops the pending round and restores the button', () => {
  const g = loadGame({ seed: 34 });
  g.setDecks(['K', '2', '2'], ['5', '3', '3']);
  g.click('btn-auto');
  assert.equal(g.timers.pending.size, 1);
  g.click('btn-auto');
  assert.equal(g.timers.pending.size, 0);
  assert.equal(g.state.timer, null);
  assert.equal(g.state.auto, false);
  assert.equal(g.el['btn-auto'].textContent, 'Auto Play');
  assert.equal(g.el['btn-auto'].classList.contains('active'), false);
  assert.equal(g.el['btn-flip'].getAttribute('aria-disabled'), 'false');
  g.click('btn-flip');
  assert.equal(g.state.round, 2);
});

test('after the game ends, Flip and Auto Play do nothing', () => {
  const g = loadGame({ seed: 35 });
  g.setDecks(['A'], ['2']);
  g.click('btn-flip');
  assert.equal(g.el['btn-flip'].getAttribute('aria-disabled'), 'true');
  g.run('flip(); toggleAuto();');
  assert.equal(g.state.round, 1);
  assert.equal(g.state.auto, false);
  assert.equal(g.timers.pending.size, 0);
});

test('an auto game that ends cancels auto and leaves no timer', () => {
  const g = loadGame({ seed: 36 });
  g.setDecks(['A', 'K'], ['2', '3']);
  g.click('btn-auto');
  g.runAll();
  assert.equal(g.state.over, true);
  assert.equal(g.state.auto, false);
  assert.equal(g.el['btn-auto'].textContent, 'Auto Play');
  assert.equal(g.el['btn-auto'].disabled, true);
});

test('New Game resets the table: slots, pile, message, dialog and buttons', () => {
  const g = loadGame({ seed: 37 });
  assert.equal(g.doc.activeElement, null);    // the first deal does not move focus
  assert.match(g.message(), /Press <em>Flip<\/em>\. Win the most cards!/);
  g.setDecks(['7', '2', '2', '2', 'A'], ['7♥', '3', '3', '3', 'K']);
  g.click('btn-flip');
  g.tick();                                   // the hold ends (B24)
  g.click('btn-flip');
  assert.equal(g.state.over, true);
  g.click('btn-new');
  assert.match(g.el['p1-card-slot'].innerHTML, /card-empty/);
  assert.match(g.el['p2-card-slot'].innerHTML, /card-empty/);
  assert.equal(g.el['war-pile'].innerHTML, '');
  assert.match(g.message(), /Press <em>Flip<\/em>\. Win the most cards!/);
  assert.equal(g.el['game-over'].style.display, 'none');
  assert.equal(g.el['btn-auto'].disabled, false);
  assert.equal(g.el['p1-count'].textContent, 26);
  assert.equal(g.el['round-num'].textContent, 0);
  assert.equal(g.doc.activeElement, g.el['btn-flip']);
});

test('a single Enter on Play Again starts a new game; other keys pass through', () => {
  const g = loadGame({ seed: 38 });
  g.setDecks(['A'], ['2']);
  g.click('btn-flip');
  assert.equal(g.key('btn-again', 'a'), true);
  assert.equal(g.key('btn-again', 'Enter', { repeat: true }), false);
  assert.equal(g.state.over, true);
  g.pressEnter('btn-again');
  assert.equal(g.state.over, false);
  assert.equal(g.state.round, 0);
});

// ── Mutation pass gaps (tests\mutate.js survivors) ───────────────────────────────────────────────
test('schedule replaces a pending timeout and endGame cancels one', () => {
  const g = loadGame({ seed: 40 });
  g.run('schedule(() => {}, 10); schedule(() => {}, 20);');
  assert.equal(g.timers.pending.size, 1);
  assert.equal([...g.timers.pending.values()][0].ms, 20);
  g.setDecks(['A'], []);
  g.run('endGame()');
  assert.equal(g.timers.pending.size, 0);
  assert.equal(g.state.timer, null);
});

test('a stack shows while it holds one card and hides only when it is empty', () => {
  const g = loadGame({ seed: 41 });
  g.setDecks(['2', '3'], ['K', '4']);
  g.click('btn-flip');                        // the computer wins: 1 left for you
  assert.equal(g.el['p1-stack'].style.visibility, 'visible');
  g.click('btn-flip');                        // the computer wins again: you are out
  assert.equal(g.el['p1-stack'].style.visibility, 'hidden');
  assert.equal(g.el['go-title'].textContent, 'COMPUTER WINS!');
  const g2 = loadGame({ seed: 42 });
  g2.setDecks(['K', '4'], ['2', '3']);
  g2.click('btn-flip');
  assert.equal(g2.el['p2-stack'].style.visibility, 'visible');
});

test('exactly 13 face-down cards show 12 backs and "+1"', () => {
  const g = loadGame({ seed: 43 });
  const kids = g.run(`(() => { showWarPile(13); return document.getElementById('war-pile').children
    .map(c => c.className + (c.textContent ? ':' + c.textContent : '')).join(','); })()`);
  assert.equal(kids, Array(12).fill('war-card-back').concat('war-more:+1').join(','));
});

test('a short-handed computer keeps one card to flip in a war', () => {
  const g = loadGame({ seed: 44 });
  g.setDecks(['9', '2', '2', '2', 'A'], ['9♥', '3', 'K']);
  g.click('btn-flip');
  assert.equal(g.p2.length, 1);               // laid one, kept the king
  assert.equal(g.p1.length, 1);
  g.tick();                                   // the hold ends (B24)
  g.click('btn-flip');
  assert.equal(g.p1.length, 8);
  assert.equal(g.state.over, true);
});

test('counts during a war show the cards laid face-down, and Flip comes back after it', () => {
  const g = loadGame({ seed: 45 });
  g.setDecks(['7', '2', '2', '2', 'A', '3'], ['7♥', '3', '3', '3', 'K', '4']);
  g.click('btn-flip');
  assert.equal(g.el['p1-count'].textContent, 2);
  assert.equal(g.el['p2-stack-label'].textContent, '2 left');
  g.tick();
  assert.equal(g.el['btn-flip'].getAttribute('aria-disabled'), 'false');
});

test('New Game clears a war pile left on the table', () => {
  const g = loadGame({ seed: 46 });
  g.setDecks(['7', '2', '2', '2', 'A', '3'], ['7♥', '3', '3', '3', 'K', '4']);
  g.click('btn-flip');
  assert.equal(g.el['war-pile'].children.length, 6);
  g.click('btn-new');
  assert.equal(g.el['war-pile'].children.length, 0);
});

// B1: the round limit. From round RULES.maxRounds (500) on, a round that ends with unequal counts ends the game.
const reason = g => g.el['go-reason'].textContent;
const atRound = (g, r) => g.run(`round = ${r}`);

test('the round limit ends the game at round 500 when the counts differ, and says why', () => {
  const g = loadGame({ seed: 40 });
  g.setDecks(['A', '5', '6'], ['K', '7']);
  atRound(g, 499);
  g.click('btn-flip');
  assert.deepEqual([g.state.round, g.state.over, g.state.p1, g.state.p2], [500, true, 4, 1]);
  assert.equal(g.el['go-title'].textContent, 'YOU WIN!');
  assert.equal(g.el['go-rounds'].textContent, 500);
  assert.equal(reason(g), 'Round limit: most cards wins.');
  assert.equal(g.el['game-over'].style.display, 'flex');

  const h = loadGame({ seed: 41 });
  h.setDecks(['K', '5'], ['A', '7', '8']);
  atRound(h, 499);
  h.click('btn-flip');
  assert.deepEqual([h.state.over, h.state.p1, h.state.p2], [true, 1, 4]);
  assert.equal(h.el['go-title'].textContent, 'COMPUTER WINS!');
  assert.equal(reason(h), 'Round limit: most cards wins.');
});

test('the round limit does not end the game at round 499', () => {
  const g = loadGame({ seed: 42 });
  g.setDecks(['A', '5', '6'], ['K', '7']);
  atRound(g, 498);
  g.click('btn-flip');
  assert.deepEqual([g.state.round, g.state.over, g.state.p1, g.state.p2], [499, false, 4, 1]);
  assert.equal(reason(g), '');
});

test('overtime: level counts at the limit play on and the first uneven round ends the game', () => {
  const g = loadGame({ seed: 43 });
  g.setDecks(['A', '2'], ['K', '3', '4', '5']);
  atRound(g, 499);
  g.click('btn-flip');                               // round 500: A takes K, 3 cards each
  assert.deepEqual([g.state.round, g.state.over, g.state.p1, g.state.p2], [500, false, 3, 3]);
  assert.equal(g.el['btn-flip'].getAttribute('aria-disabled'), 'false');
  g.click('btn-flip');                               // round 501: 3 takes 2, 2 against 4
  assert.deepEqual([g.state.round, g.state.over, g.state.p1, g.state.p2], [501, true, 2, 4]);
  assert.equal(g.el['go-title'].textContent, 'COMPUTER WINS!');
  assert.equal(reason(g), 'Round limit: most cards wins.');
});

test('an empty deck past the limit is an ordinary ending, with no round-limit line', () => {
  const g = loadGame({ seed: 44 });
  g.setDecks(['A'], ['K']);
  atRound(g, 599);
  g.click('btn-flip');
  assert.deepEqual([g.state.round, g.state.over, g.state.p1, g.state.p2], [600, true, 2, 0]);
  assert.equal(g.el['go-title'].textContent, 'YOU WIN!');
  assert.equal(reason(g), '');
});

test('New Game clears the round-limit line, and an ordinary ending never shows it', () => {
  const g = loadGame({ seed: 45 });
  g.setDecks(['A', '5', '6'], ['K', '7']);
  atRound(g, 499);
  g.click('btn-flip');
  assert.equal(reason(g), 'Round limit: most cards wins.');
  g.click('btn-again');
  assert.equal(g.state.over, false);
  assert.equal(reason(g), '');
  g.setDecks(['A'], ['K']);
  g.click('btn-flip');
  assert.deepEqual([g.state.round, g.state.over], [1, true]);
  assert.equal(reason(g), '');
});

test('Auto Play stops at the round limit and leaves no timer', () => {
  const g = loadGame({ seed: 46 });
  g.setDecks(['A', 'A', 'A', 'A', 'A', 'A', '2', '2'], ['K', 'K', 'K', 'K', 'K', 'K']);
  atRound(g, 495);
  g.click('btn-auto');
  g.runAll(100);
  const st = g.state;
  assert.deepEqual([st.round, st.over, st.auto, st.timer, st.p1, st.p2], [500, true, false, null, 13, 1]);
  assert.equal(g.el['btn-auto'].textContent, 'Auto Play');
  assert.equal(reason(g), 'Round limit: most cards wins.');
});

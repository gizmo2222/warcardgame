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

test('a round win names both cards, then who takes how many cards, with the verb agreeing (B23)', () => {
  const g = loadGame({ seed: 65 });
  g.setDecks(['K', '2'], ['5', 'A']);
  g.click('btn-flip');
  assert.match(g.message(), /<span aria-hidden="true">King beats 5\. <\/span><strong>You take<\/strong> 2 cards$/);
  g.click('btn-flip');
  assert.match(g.message(), /<span aria-hidden="true">Ace beats 2\. <\/span><strong>Computer takes<\/strong> 2 cards$/);
});

test('B23: the round line names both cards, picture cards written out, and a screen reader hears them once', () => {
  const g = loadGame({ seed: 66 });
  g.setDecks(['Q♥', '9', '10'], ['K', '4', 'J']);
  g.click('btn-flip');   // Queen against King
  assert.match(g.message(), /<span aria-hidden="true">King beats Queen\. <\/span><strong>Computer takes<\/strong> 2 cards$/);
  g.click('btn-flip');   // 9 against 4
  assert.match(g.message(), /<span aria-hidden="true">9 beats 4\. <\/span><strong>You take<\/strong> 2 cards$/);
  // What a screen reader hears: the cards in the sr-only text, then the result, never the cards twice
  const heard = g.message().replace(/<span aria-hidden="true">[^<]*<\/span>/g, '').replace(/<[^>]+>/g, '');
  assert.equal(heard, 'You: 9 of spades. Computer: 4 of spades. You take 2 cards');
  g.click('btn-flip');   // 10 against Jack
  assert.match(g.message(), /<span aria-hidden="true">Jack beats 10\. <\/span><strong>Computer takes<\/strong> 2 cards$/);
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
  assert.match(text, /computer makes no choices/);
  assert.doesNotMatch(text, /audited|tested|certified/i, 'no claim the page cannot back with a link');
  const at = notes[0].index;
  assert.ok(at > page.indexOf('id="speed-slider"'), 'below the controls');
  assert.ok(at < page.indexOf('id="game-over"'), 'not inside the game-over dialog');
});

test('B25: the page says "computer", never "CPU", and "cards" in the score row hides by sight only on phones', () => {
  const fs = require('node:fs');
  const path = require('node:path');
  const page = fs.readFileSync(path.join(__dirname, '..', 'warcardgame.html'), 'utf8');
  assert.doesNotMatch(page, /CPU/);
  assert.match(page, /<span class="score-label">COMPUTER<\/span>/);
  assert.match(page, /<div class="player-label">Computer<\/div>/);
  // Both counts keep their unit in a span, so a screen reader still hears "26 cards"
  assert.equal([...page.matchAll(/id="p[12]-count">26<\/span><span class="score-unit"> cards<\/span>/g)].length, 2);
  // Only the phone block hides it, with exactly the .sr-only rules: gone by sight, kept for screen readers
  const phoneAt = page.indexOf('@media (max-width: 560px)');
  const phone = page.slice(phoneAt, page.indexOf('@media (max-height: 520px)'));
  const decls = s => s.split(';').map(d => d.trim().replace(/\s+/g, ' ')).filter(Boolean).sort();
  const unit = phone.match(/\.score-unit \{([^}]+)\}/);
  assert.ok(unit, 'a .score-unit rule in the phone block');
  assert.deepEqual(decls(unit[1]), decls(page.match(/\.sr-only \{([^}]+)\}/)[1]));
  assert.doesNotMatch(page.slice(0, phoneAt), /\.score-unit/, 'shown in full on wider screens');
  // Each side of the row stays whole on a phone ("26 COMPUTER"); only Round and Wars may stack at 320 px
  assert.match(phone, /\.scores > div:not\(\.score-mid\) \{ white-space: nowrap; \}/);
});

// B3: the speed slider shows its value and acts at once
const slide = (g, v) => { g.el['speed-slider'].value = String(v); g.el['speed-slider'].dispatch('input'); };
const waits = g => [...g.timers.pending.values()].map(t => t.ms);

test('B3: the speed value shows from the start and follows the slider', () => {
  const g = loadGame({ seed: 66 });
  assert.equal(g.el['speed-value'].textContent, '5x');
  slide(g, 10);
  assert.equal(g.el['speed-value'].textContent, '10x');
  slide(g, 1);
  assert.equal(g.el['speed-value'].textContent, '1x');
  assert.deepEqual(waits(g), [], 'nothing pending, nothing armed');
  assert.equal(g.state.timer, null);
});

test('B3: a speed change re-arms the pending auto round at the new speed', () => {
  const g = loadGame({ seed: 67 });
  g.setDecks(['K', '2', '2'], ['5', '3', '3']);
  g.click('btn-auto');
  assert.deepEqual(waits(g), [240]);
  slide(g, 10);
  assert.deepEqual(waits(g), [120], 'one timeout, re-armed');
  const before = g.state.round;
  g.tick();
  assert.equal(g.state.round, before + 1, 'the re-armed timeout still plays the next round');
});

test('B3, B24: a speed change re-arms a tie on hold: 500 ms in manual play, the slider\'s hold in Auto Play', () => {
  const g = loadGame({ seed: 68 });
  g.setDecks(['7', '2', '2', '2', 'A', '3'], ['7♥', '3', '3', '3', 'K', '4']);
  g.click('btn-flip');
  assert.equal(g.state.busy, true);
  assert.deepEqual(waits(g), [500]);
  slide(g, 2);
  assert.deepEqual(waits(g), [500], 'still 500 ms, not the 600 ms of a round at 2x');
  g.tick();
  assert.equal(g.state.busy, false);
  g.click('btn-flip');
  assert.equal(g.p1.length, 11, 'the war resolves for the player: the pot of 10 plus a card left');
  const a = loadGame({ seed: 69 });
  a.setDecks(['7', '2', '2', '2', 'A', '3'], ['7♥', '3', '3', '3', 'K', '4']);
  a.click('btn-auto');
  assert.deepEqual(waits(a), [1200]);
  slide(a, 10);
  assert.deepEqual(waits(a), [500]);
  slide(a, 1);
  assert.deepEqual(waits(a), [2000]);
  a.tick();
  assert.equal(a.p1.length, 11, 'the re-armed hold still plays the war');
  assert.deepEqual(waits(a), [1200], 'then the next auto round, at 1x');
});

// B11: game-over stats and a wars counter, kept in memory only
const stats = g => g.el['go-stats'].textContent;
const shownWars = g => String(g.el['war-count'].textContent);

test('B11: a game with no war says so, and the counter stays at 0', () => {
  const g = loadGame({ seed: 71 });
  assert.equal(shownWars(g), '0');
  g.setDecks(['K'], ['5']);
  g.click('btn-flip');
  assert.equal(g.state.over, true);
  assert.equal(stats(g), 'Wars: 0. Longest war chain: 0. Biggest pot: 2 cards.');
  assert.equal(shownWars(g), '0');
});

test('B11: a chained war counts each tie, live and at game over', () => {
  const g = loadGame({ seed: 72 });
  g.setDecks(['7', '2', '2', '2', '9', '3', '3', '3', 'A'], ['7♥', '3', '3', '3', '9♥', '4', '4', '4', 'K']);
  g.click('btn-flip');
  assert.equal(shownWars(g), '1', 'the counter moves as the war starts');
  g.tick();                          // the hold ends (B24)
  g.click('btn-flip');
  assert.equal(shownWars(g), '2');
  g.tick();
  g.click('btn-flip');
  assert.equal(g.state.over, true);
  assert.equal(stats(g), 'Wars: 2. Longest war chain: 2. Biggest pot: 18 cards.');
});

test('B11: the chain starts again each round while wars add up', () => {
  const g = loadGame({ seed: 73 });
  g.setDecks(['7', '2', '2', '2', 'A', '5', '3', '3', '3', 'A'], ['7♥', '4', '4', '4', 'K', '5♥', '6', '6', '6', 'K']);
  g.click('btn-auto');
  g.runAll();
  assert.equal(g.state.over, true);
  assert.equal(stats(g), 'Wars: 2. Longest war chain: 1. Biggest pot: 10 cards.');
});

test('B11: a pot won because the other side cannot fight counts, a drawn one does not', () => {
  const g = loadGame({ seed: 74 });
  g.setDecks(['7', '2', '2', '2', '9', 'A'], ['7♥', '3', '3', '3', '9♥']);
  g.click('btn-auto');
  g.runAll();
  assert.equal(stats(g), 'Wars: 2. Longest war chain: 2. Biggest pot: 10 cards.');
  g.click('btn-again');
  g.setDecks(['7'], ['7♥']);
  g.click('btn-flip');
  assert.equal(g.el['go-title'].textContent, "IT'S A DRAW");
  assert.equal(stats(g), 'Wars: 1. Longest war chain: 1. Biggest pot: 0 cards.');
});

test('B11: New Game starts the stats again', () => {
  const g = loadGame({ seed: 75 });
  g.setDecks(['7', '2', '2', '2', '9', '3', '3', '3', 'A'], ['7♥', '3', '3', '3', '9♥', '4', '4', '4', 'K']);
  g.click('btn-auto');
  g.runAll();
  g.click('btn-again');
  assert.equal(shownWars(g), '0');
  g.setDecks(['K'], ['5']);
  g.click('btn-flip');
  assert.equal(stats(g), 'Wars: 0. Longest war chain: 0. Biggest pot: 2 cards.');
});

// ---- B12: Rules in use, inside the rules menu ----
const rulesText = g => [...g.el['rules-text'].innerHTML.matchAll(/<li>([^<]*)<\/li>/g)].map(m => m[1]);

test('B14: the Quick game rules state 16 cards each from a 32-card deck', () => {
  const g = loadGame({ seed: 71 });
  g.pickRules('quick');
  assert.equal(rulesText(g)[0],
    'Each player gets 16 cards (a 32-card deck, 7 to ace). Both flip their top card, and the higher card takes both.');
  g.pickRules('standard');
  assert.match(rulesText(g)[0], /^Each player gets 26 cards\. /);
});

test('B22: the Quick game names its stop and its rules text states round 31', () => {
  const g = loadGame({ seed: 71 });
  g.pickRules('quick');
  assert.equal(g.el['rules-name'].textContent, 'Quick game (up to 31 rounds)');
  assert.equal(rulesText(g).at(-1),
    'Round limit: from round 31 on, the first round that leaves the counts unequal ends the game, and more cards wins.');
});

test('B12: the Standard rules are stated in full', () => {
  assert.deepEqual(rulesText(loadGame({ seed: 71 })), [
    'Each player gets 26 cards. Both flip their top card, and the higher card takes both.',
    'Cards, low to high: 2 3 4 5 6 7 8 9 10 J Q K A.',
    'A tie starts a war: each lays up to 3 cards face down, always keeping one to flip, then flips again. Wars can chain.',
    'A player with no card left to flip loses the war.',
    "Won cards are shuffled under the winner's deck.",
    'A player whose deck runs out loses; both out at once is a draw.',
    'Round limit: from round 500 on, the first round that leaves the counts unequal ends the game, and more cards wins.',
  ]);
});

test('B12: the text follows the chosen set and survives New Game', () => {
  const g = loadGame({ seed: 72 });
  g.pickRules('one-down');
  let t = rulesText(g);
  assert.equal(t[2], 'A tie starts a war: each lays up to 1 card face down, always keeping one to flip, then flips again. Wars can chain.');
  assert.equal(t[4], "Won cards are put under the winner's deck highest first.");
  g.click('btn-new');
  assert.deepEqual(rulesText(g), t);
  g.pickRules('low-first');
  t = rulesText(g);
  assert.match(t[2], /up to 3 cards face down/);
  assert.equal(t[4], "Won cards are put under the winner's deck lowest first.");
  g.pickRules('standard');
  assert.deepEqual(rulesText(g), rulesText(loadGame({ seed: 73 })));
});

test('B12: the round-limit line states every limit RULES can express', () => {
  const last = rules => rulesText(loadGame({ seed: 74, rules })).at(-1);
  assert.equal(last({ maxRounds: 0 }), 'No round limit: play until a deck runs out.');
  assert.equal(last({ maxRounds: 300, overtime: false }), 'Round limit: the game ends after round 300; more cards wins, and level counts draw.');
  assert.equal(last({ maxRounds: 300 }), 'Round limit: from round 300 on, the first round that leaves the counts unequal ends the game, and more cards wins.');
});

test('B26: "Rules in use" gives the card order of the deck in play, low to high', () => {
  const g = loadGame({ seed: 75 });
  const order = () => rulesText(g)[1];
  assert.equal(order(), 'Cards, low to high: 2 3 4 5 6 7 8 9 10 J Q K A.');
  g.pickRules('quick');
  assert.equal(order(), 'Cards, low to high: 7 8 9 10 J Q K A.');
  g.pickRules('math');
  assert.equal(order(), 'Cards, low to high: A 2 3 4 5 6 7 8 9 10.');
  g.pickRules('standard');
  assert.equal(order(), 'Cards, low to high: 2 3 4 5 6 7 8 9 10 J Q K A.');
  for (const deck of [52, 32, 40]) {
    const listed = /^Cards, low to high: (.*)\.$/.exec(rulesText(loadGame({ seed: 75, rules: { deck } }))[1])[1].split(' ');
    assert.equal(listed.length, deck / 4);
  }
});

test('B26: the start line says the goal, in the markup and after every deal', () => {
  const fs = require('node:fs');
  const path = require('node:path');
  const page = fs.readFileSync(path.join(__dirname, '..', 'warcardgame.html'), 'utf8');
  const start = 'Press <em>Flip</em>. Win the most cards!';
  assert.equal(/<div class="message-bar" id="message"[^>]*>(.*?)<\/div>/.exec(page)[1], start);
  const g = loadGame({ seed: 76 });
  assert.equal(g.message(), start);
  g.setDecks(['K'], ['5']);
  g.click('btn-flip');
  assert.notEqual(g.message(), start);
  g.click('btn-again');
  assert.equal(g.message(), start);
  g.pickRules('quick');
  assert.equal(g.message(), start);
});

test('B28: New Game sits away from Flip, last in the row under it', () => {
  const fs = require('node:fs');
  const path = require('node:path');
  const page = fs.readFileSync(path.join(__dirname, '..', 'warcardgame.html'), 'utf8');
  const ids = cls => [...new RegExp(`<div class="${cls}">([\\s\\S]*?)</div>`).exec(page)[1].matchAll(/ id="([^"]+)"/g)].map(m => m[1]);
  assert.deepEqual(ids('controls'), ['btn-flip', 'btn-auto']);
  assert.deepEqual(ids('auto-row'), ['btn-sound', 'speed-slider', 'speed-value', 'btn-new']);
});

test('B29: short, wide windows get a shorter table, and phones and short screens keep their own queries', () => {
  const page = require('node:fs').readFileSync(require('node:path').join(__dirname, '..', 'warcardgame.html'), 'utf8');
  const style = /<style>([\s\S]*?)<\/style>/.exec(page)[1];
  const q = /@media \(min-width: (\d+)px\) and \(min-height: (\d+)px\) and \(max-height: 700px\) \{([^{}]*\{[^{}]*\}[^{}]*\{[^{}]*\})\s*\}\s*$/.exec(style);
  assert.ok(q, 'one query for 521 to 700 px tall windows closes the stylesheet, so it wins over the rules before it');
  // It starts where the phone and short-screen queries end, so no phone, held either way, gets it
  assert.equal(Number(q[1]), Number(/@media \(max-width: (\d+)px\)/.exec(style)[1]) + 1);
  assert.equal(Number(q[2]), Number(/@media \(max-height: (\d+)px\)/.exec(style)[1]) + 1);
  assert.match(q[3], /^\s*body \{ padding: 6px 0; \}\s*\.table \{ padding: 26px 50px; gap: 15px; min-height: 0; \}$/);
});

test('B12, B31: the rules menu holds the list "Rules in use" and, after the new-game hint, one line for a grown-up', () => {
  const fs = require('node:fs');
  const path = require('node:path');
  const page = fs.readFileSync(path.join(__dirname, '..', 'warcardgame.html'), 'utf8');
  const menu = /<details class="rules-menu" id="rules-menu">([\s\S]*?)<\/details>/.exec(page)[1];
  assert.match(menu, /starts a new game\.<\/p>\s*<p class="rules-hint">Playing with a child\? Ask "Who has more\? How do you know\?"<\/p>/);
  assert.match(menu, /<p class="rules-head" id="rules-head">Rules in use<\/p>/);
  assert.match(menu, /<ul class="rules-text" id="rules-text" aria-labelledby="rules-head"><\/ul>/);
});

test('B16: one footer line under the table says free, no ads, no sign-up and claims nothing else', () => {
  const fs = require('node:fs');
  const path = require('node:path');
  const page = fs.readFileSync(path.join(__dirname, '..', 'warcardgame.html'), 'utf8');
  const footers = [...page.matchAll(/<footer class="site-footer">([^<]*)<\/footer>/g)];
  assert.equal(footers.length, 1, 'exactly one footer');
  assert.equal(page.match(/<footer/g).length, 1, 'no other footer element');
  assert.equal(footers[0][1], 'Free, no ads, no sign-up.');
  // "Nothing saved" was not confirmed in research, so the line must not say it.
  assert.doesNotMatch(footers[0][1], /saved|stor|track|privacy/i);
  const at = footers[0].index;
  assert.ok(at > page.indexOf('id="game-over"'), 'after the table and its dialog');
  assert.ok(at < page.indexOf('<script>'), 'markup, not written by the script');
});

// B17: the 0.25 s deal animation follows the speed slider
const dealOf = g => g.el.table.style['--deal'];

test('B17: the deal time is set from the start and follows the slider', () => {
  const g = loadGame({ seed: 68 });
  assert.equal(dealOf(g), '120ms', '5x at load');
  const want = { 1: 250, 2: 250, 3: 200, 4: 150, 5: 120, 6: 100, 7: 86, 8: 75, 9: 67, 10: 60 };
  for (const [v, ms] of Object.entries(want)) {
    slide(g, v);
    assert.equal(dealOf(g), ms + 'ms', `deal time at ${v}x`);
  }
});

test('B17: at every speed the deal ends before the next auto round is due', () => {
  const g = loadGame({ seed: 69 });
  g.setDecks(['K', '2', '2'], ['5', '3', '3']);
  g.click('btn-auto');
  for (let v = 1; v <= 10; v++) {
    slide(g, v);
    const deal = parseInt(dealOf(g), 10);
    assert.ok(deal > 0 && deal <= 250, `${deal}ms is within 0.25 s`);
    assert.ok(deal * 2 <= waits(g)[0] + 1, `at ${v}x the deal (${deal}ms) takes at most half the wait (${waits(g)[0]}ms)`);
  }
});

test('B17: the card animation reads --deal, falls back to 0.25 s, and reduced motion still turns it off', () => {
  const fs = require('node:fs');
  const path = require('node:path');
  const page = fs.readFileSync(path.join(__dirname, '..', 'warcardgame.html'), 'utf8');
  const card = /\n    \.card \{([\s\S]*?)\n    \}/.exec(page)[1];
  assert.match(card, /animation: deal var\(--deal, 0\.25s\) ease-out;/);
  assert.equal(page.match(/animation: deal /g).length, 1, 'one deal animation rule');
  assert.match(page, /prefers-reduced-motion: reduce\) \{\s*\.card, \.message-bar \.war-text \{ animation: none; \}/);
});

test('B21: a large sans-serif rank top left sized from the card height, one suit bottom right, no upside-down index', () => {
  const page = require('node:fs').readFileSync(require('node:path').join(__dirname, '..', 'warcardgame.html'), 'utf8');
  const style = /<style>([\s\S]*?)<\/style>/.exec(page)[1];
  const rule = sel => {
    const m = new RegExp(`\\n    ${sel.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')} \\{([\\s\\S]*?)\\n    \\}`).exec(style);
    assert.ok(m, `rule ${sel}`);
    return m[1];
  };
  const corner = rule('.card .corner');
  assert.match(corner, /position: absolute;\s*top: 3px;\s*left: 4px;/);
  assert.match(corner, /font-family: Arial, Helvetica, sans-serif;/);
  assert.match(corner, /font-size: calc\(var\(--ch\) \* 0\.16\);/);
  assert.match(rule('.card .corner span:first-child'), /font-size: calc\(var\(--ch\) \* 0\.28\);/);
  assert.match(rule('.card .corner.bottom'), /^\s*display: none;\s*$/);
  const suit = rule('.card .suit-center');
  assert.match(suit, /right: 4px;\s*bottom: 4px;/);
  assert.match(suit, /font-size: calc\(var\(--ch\) \* 0\.4\);/);
  assert.doesNotMatch(suit, /transform|top:|left:/);
  // No rule anywhere (phone and short-screen queries included) sizes a corner or the suit in rem, or they win on phones
  for (const [, sel, body] of style.matchAll(/([^{}]+)\{([^{}]*)\}/g))
    if (/\.corner|\.suit-center/.test(sel)) assert.doesNotMatch(body, /font-size:\s*[\d.]+rem/, sel.trim());
});

// B18: a win/loss tally for this visit only, in memory; it survives New Game, Play Again and a rules change
const tallyText = g => g.el['go-tally'].textContent;

test('B18: the tally counts each result, singular and plural, and is in the dialog description', () => {
  const g = loadGame({ seed: 81 });
  assert.equal(tallyText(g), '', 'nothing is shown before the first game ends');
  const page = require('node:fs').readFileSync(require('node:path').join(__dirname, '..', 'warcardgame.html'), 'utf8');
  assert.match(page, /aria-describedby="[^"]*\bgo-tally\b[^"]*"/);
  assert.match(page, /<p id="go-tally"><\/p>/);
  g.setDecks(['K'], ['5']);
  g.click('btn-flip');
  assert.equal(tallyText(g), 'This visit: 1 win, 0 losses, 0 draws.');
  g.click('btn-again');
  g.setDecks(['K'], ['5']);
  g.click('btn-flip');
  assert.equal(tallyText(g), 'This visit: 2 wins, 0 losses, 0 draws.');
  g.click('btn-new');
  g.setDecks(['5'], ['K']);
  g.click('btn-flip');
  assert.equal(g.el['go-title'].textContent, 'COMPUTER WINS!');
  assert.equal(tallyText(g), 'This visit: 2 wins, 1 loss, 0 draws.');
  g.click('btn-again');
  g.setDecks(['5', '2'], ['K', 'A']);
  g.click('btn-flip');
  g.click('btn-flip');
  assert.equal(tallyText(g), 'This visit: 2 wins, 2 losses, 0 draws.');
});

test('B18: a both-out draw counts as a draw, and a rules change keeps the tally', () => {
  const g = loadGame({ seed: 82 });
  g.setDecks(['9'], ['9♥']);
  g.click('btn-flip');
  assert.equal(g.el['go-title'].textContent, "IT'S A DRAW");
  assert.equal(tallyText(g), 'This visit: 0 wins, 0 losses, 1 draw.');
  g.pickRules('quick');
  g.setDecks(['K'], ['5']);
  g.click('btn-flip');
  assert.equal(tallyText(g), 'This visit: 1 win, 0 losses, 1 draw.');
  g.pickRules('standard');
  g.setDecks(['9'], ['9♥']);
  g.click('btn-flip');
  assert.equal(tallyText(g), 'This visit: 1 win, 0 losses, 2 draws.');
});

test('B18: a round-limit game counts for the side with more cards', () => {
  const g = loadGame({ seed: 83, rules: { maxRounds: 1 } });
  g.setDecks(['K', '2'], ['5', '3']);
  g.click('btn-flip');
  assert.equal(g.el['go-title'].textContent, 'YOU WIN!');
  assert.equal(tallyText(g), 'This visit: 1 win, 0 losses, 0 draws.');
});

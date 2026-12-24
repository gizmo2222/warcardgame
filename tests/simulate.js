'use strict';
// Balance simulator for warcardgame. No npm dependencies.
//
// War has no player decisions, so "balance" is game length, draws, stalls, fairness and how often the
// rarer moments (wars, chained wars, short-handed wars, the "+N" war pile) turn up.
//
// Two engines:
//   playPage(seed, rules)  plays the real page script on Auto Play through tests\harness.js, with the
//                          page's RULES fields overridden by `rules` (down, potOrder, maxRounds, overtime, deck, up).
//   playModel(seed, rules) a fast copy of the rules with switches for variants. For every variant the page
//                          supports it makes the same Math.random calls in the same order as the page, so
//                          every seed gives the same winner, round count and final counts; checkModel() proves it.
//
// CLI: node tests/simulate.js [--games N] [--page N] [--seed S] [--cap R] [--out file.md] [--json]
//   --games  model games per variant (default 5000)
//   --page   seeds played on the real page and compared with the model (default 300)
//   --out    write the report to this .md or .json file (any other extension is refused)
//   --json   print the raw numbers as JSON instead of markdown
// Exits 1 when the model and the page disagree on any seed.

const fs = require('node:fs');
const path = require('node:path');
const { loadGame, seeded } = require('./harness');

const RANKS = ['2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K', 'A'];
const SUITS = ['♠', '♥', '♦', '♣'];
const DEFAULT_DELAY_MS = Math.round(1200 / 5); // speed slider starts at 5

function makeDeck(size = 52) {
  const deck = [];
  const from = size === 32 ? 5 : 0;  // 32 cards: 7 to ace
  for (const suit of SUITS) {
    if (size === 40) {  // ace low (worth 1), then 2 to 10
      deck.push({ rank: 'A', suit, val: 1 });
      for (let i = 0; i < 9; i++) deck.push({ rank: RANKS[i], suit, val: i + 2 });
    } else for (let i = from; i < RANKS.length; i++) deck.push({ rank: RANKS[i], suit, val: i + 2 });
  }
  return deck;
}

// The keys the page's RULES object has, read from the page itself (B5a), so the model starts from the
// same rules as built:
//   down       face-down cards per war: a number, or 'rank' (2-5: 1, 6-9: 2, 10-A: 3; model only)
//   potOrder   'shuffle' | 'highFirst' / 'lowFirst' (stable sort by value, pot order breaks ties) |
//              'played' (as laid; model only)
//   deck       52 (2 to ace), 32 (7 to ace) or 40 (ace low, worth 1, to 10): cards in the deck, dealt half each
//   up         cards each player turns face up per battle (fewer when short); the higher sum wins, equal is a war
//   maxRounds  0: none. Otherwise the game ends after this round; more cards wins, equal is a draw
//   overtime   with maxRounds: equal counts at the cap play on until a round ends with them unequal
const PAGE_RULES = loadGame({ seed: 1 }).run('JSON.stringify(RULES)');
// The rules as built: the page's RULES plus the switches only the model has.
const AS_BUILT = Object.assign(JSON.parse(PAGE_RULES), {
  shortWar: 'keepOne',  // 'keepOne': lay what you can, keep one to flip | 'forfeit': too few cards loses the game
  bothOut: 'draw',      // both run out in one war: 'draw' | 'return' (each takes back their own cards)
  war: 'flip',          // 'flip': face-down cards then one face-up | 'sum': up to 3 face-up, higher total wins
  aceUpset: false,      // true: a 2 beats an Ace
});

// The sets in the page's Rules menu (B5b), read from the page: key -> { name, down, potOrder, maxRounds, overtime, deck, up }.
const MENU_SETS = JSON.parse(loadGame({ seed: 1 }).run('JSON.stringify(RULE_SETS)'));

function compare(a, b, rules) {
  if (rules.aceUpset) {
    if (a.val === 2 && b.val === 14) return 1;
    if (a.val === 14 && b.val === 2) return -1;
  }
  return a.val - b.val;
}

function downFor(rules, tiedVal) {
  if (rules.down !== 'rank') return rules.down;
  return tiedVal <= 5 ? 1 : tiedVal <= 9 ? 2 : 3;
}

// Plays one game with the model. Returns { winner: 'p1'|'p2'|'draw'|'stall', rounds, wars, ... }.
function playModel(seed, rulesIn = {}, cap = 20000) {
  const rules = Object.assign({}, AS_BUILT, rulesIn);
  const rand = seeded(seed);
  const shuffle = arr => {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  };
  const deck = shuffle(makeDeck(rules.deck)).map((c, i) => Object.assign(c, { id: i }));
  const half = deck.length / 2;
  let p1 = deck.slice(0, half), p2 = deck.slice(half);
  const s = { winner: null, rounds: 0, wars: 0, maxChain: 0, shortWars: 0, bigPile: 0, cantFight: false,
    bothOut: 0, leadChanges: 0, maxDeficitWinner: 0, end: '' };
  const seen = rules.potOrder === 'shuffle' ? null : new Set();
  let leader = 0;
  let worstFor = { p1: 0, p2: 0 }; // largest card deficit each player ever faced

  const key = () => p1.map(c => c.id).join(',') + '|' + p2.map(c => c.id).join(',');
  const take = (winnerDeck, pot) => {
    if (rules.potOrder === 'shuffle') winnerDeck.push(...shuffle(pot));
    else if (rules.potOrder === 'played') winnerDeck.push(...pot);
    else if (rules.potOrder === 'highFirst') winnerDeck.push(...pot.slice().sort((a, b) => b.val - a.val));
    else winnerDeck.push(...pot.slice().sort((a, b) => a.val - b.val));
  };

  while (true) {
    if (s.rounds >= cap) { s.winner = 'stall'; s.end = 'cap'; break; }
    // A repeated position loops forever only with no round limit, or in overtime (every round since the
    // limit ended level); before the limit a repeat still ends at the limit, as on the page
    if (seen && (!rules.maxRounds || (rules.overtime && s.rounds >= rules.maxRounds))) {
      const k = key();
      if (seen.has(k)) { s.winner = 'stall'; s.end = 'cycle'; break; }
      seen.add(k);
    }
    s.rounds++;
    const pot = [];          // every card in play this round
    const mine = [[], []];   // who put which card in, for bothOut: 'return'
    let chain = 0, ended = null, tied = null;

    while (true) {
      let c1, c2, cmp;
      if (rules.war === 'sum' && tied) {
        const k1 = Math.min(3, p1.length), k2 = Math.min(3, p2.length);
        const a = p1.splice(0, k1), b = p2.splice(0, k2);
        pot.push(...a, ...b); mine[0].push(...a); mine[1].push(...b);
        if (k1 < 3 || k2 < 3) s.shortWars++;
        const sum = xs => xs.reduce((t, c) => t + c.val, 0);
        cmp = sum(a) - sum(b);
        c1 = a[a.length - 1]; c2 = b[b.length - 1];
      } else {
        const a = p1.splice(0, rules.up), b = p2.splice(0, rules.up);
        c1 = a[0]; c2 = b[0];
        pot.push(...a, ...b); mine[0].push(...a); mine[1].push(...b);
        if (rules.up === 1) cmp = compare(c1, c2, rules);
        else cmp = a.reduce((t, c) => t + c.val, 0) - b.reduce((t, c) => t + c.val, 0);
      }
      if (cmp !== 0) { take(cmp > 0 ? p1 : p2, pot); break; }

      // A tie: war
      s.wars++; chain++;
      s.maxChain = Math.max(s.maxChain, chain);
      tied = c1;
      if (p1.length === 0 || p2.length === 0) {
        if (p1.length === 0 && p2.length === 0) {
          s.bothOut++;
          if (rules.bothOut === 'draw') { ended = 'bothOut'; break; }
          p1.push(...shuffle(mine[0])); p2.push(...shuffle(mine[1]));
          break;
        }
        s.cantFight = true;
        (p2.length === 0 ? p1 : p2).push(...pot); // the page adds this pot unshuffled; the game ends anyway
        break;
      }
      if (rules.war === 'sum') continue;
      const down = downFor(rules, c1.val);
      if (rules.shortWar === 'forfeit' && (p1.length < down + 1 || p2.length < down + 1)) {
        // too few cards for a full war: that player is out. Both short: more cards wins, equal is a draw
        s.shortWars++;
        ended = p1.length === p2.length ? 'bothOut' : 'forfeit';
        const winDeck = p1.length > p2.length ? p1 : p2, loseDeck = winDeck === p1 ? p2 : p1;
        if (ended === 'forfeit') { winDeck.push(...pot, ...loseDeck.splice(0)); }
        break;
      }
      const d1 = Math.min(down, p1.length - 1), d2 = Math.min(down, p2.length - 1);
      if (d1 < down || d2 < down) s.shortWars++;
      const a = p1.splice(0, d1), b = p2.splice(0, d2);
      pot.push(...a, ...b); mine[0].push(...a); mine[1].push(...b);
      if (pot.length - 2 > 12) s.bigPile++;
    }

    const lead = Math.sign(p1.length - p2.length);
    if (lead !== 0 && leader !== 0 && lead !== leader) s.leadChanges++;
    if (lead !== 0) leader = lead;
    worstFor.p1 = Math.max(worstFor.p1, p2.length - p1.length);
    worstFor.p2 = Math.max(worstFor.p2, p1.length - p2.length);

    if (ended === 'bothOut') { s.winner = 'draw'; s.end = 'bothOut'; break; }
    if (p1.length === 0 || p2.length === 0 || ended === 'forfeit') {
      s.winner = p1.length > p2.length ? 'p1' : p2.length > p1.length ? 'p2' : 'draw';
      s.end = ended || (s.cantFight ? 'cantFight' : 'out');
      break;
    }
    if (rules.maxRounds && s.rounds >= rules.maxRounds && !(rules.overtime && p1.length === p2.length)) {
      s.winner = p1.length > p2.length ? 'p1' : p2.length > p1.length ? 'p2' : 'draw';
      s.end = 'maxRounds';
      break;
    }
  }
  s.p1 = p1.length; s.p2 = p2.length;
  if (s.winner === 'p1' || s.winner === 'p2') s.maxDeficitWinner = worstFor[s.winner];
  return s;
}

// Plays one game on the real page script (Auto Play, fake timers). `rules` overrides RULES fields.
function playPage(seed, rules) {
  const g = loadGame({ seed, rules });
  g.click('btn-auto');
  g.runAll(1e6);
  const st = g.state;
  const title = g.el['go-title'].textContent;
  const winner = title === 'YOU WIN!' ? 'p1' : title === 'COMPUTER WINS!' ? 'p2' : title === "IT'S A DRAW" ? 'draw' : 'stall';
  return { winner, rounds: st.round, p1: st.p1, p2: st.p2, over: st.over, wars: g.run('wars'), maxChain: g.run('longestChain') };
}

// Compares the model with the page on `count` seeds under `rules`. Returns the seeds that differ.
function checkModel(count, firstSeed = 1, rules = {}) {
  const bad = [];
  for (let seed = firstSeed; seed < firstSeed + count; seed++) {
    const a = playPage(seed, rules), b = playModel(seed, rules);
    if (!a.over || a.winner !== b.winner || a.rounds !== b.rounds || a.p1 !== b.p1 || a.p2 !== b.p2 ||
        a.wars !== b.wars || a.maxChain !== b.maxChain)
      bad.push({ seed, page: a, model: { winner: b.winner, rounds: b.rounds, p1: b.p1, p2: b.p2, wars: b.wars, maxChain: b.maxChain } });
  }
  return bad;
}

const pct = (xs, p) => xs[Math.min(xs.length - 1, Math.floor(p * xs.length))];

function summarise(games) {
  const n = games.length;
  const count = f => games.filter(f).length;
  const decided = games.filter(g => g.winner === 'p1' || g.winner === 'p2');
  const finished = games.filter(g => g.winner !== 'stall');
  const rounds = finished.map(g => g.rounds).sort((a, b) => a - b);
  const mean = f => (finished.length ? finished.reduce((t, g) => t + f(g), 0) / finished.length : 0);
  const totalRounds = finished.reduce((t, g) => t + g.rounds, 0) || 1;
  return {
    games: n,
    p1Share: decided.length ? count(g => g.winner === 'p1') / decided.length : 0,
    drawRate: count(g => g.winner === 'draw') / n,
    stallRate: count(g => g.winner === 'stall') / n,
    cycles: count(g => g.end === 'cycle'),
    rounds: rounds.length ? { min: rounds[0], median: pct(rounds, 0.5), mean: mean(g => g.rounds), p90: pct(rounds, 0.9),
      p99: pct(rounds, 0.99), max: rounds[rounds.length - 1] } : null,
    minutesP90AtDefault: rounds.length ? (pct(rounds, 0.9) * (1 + mean(g => g.wars) / mean(g => g.rounds)) * DEFAULT_DELAY_MS) / 60000 : 0,
    warsPer100Rounds: 100 * finished.reduce((t, g) => t + g.wars, 0) / totalRounds,
    chainedWarGames: count(g => g.maxChain >= 2) / n,
    shortWarGames: count(g => g.shortWars > 0) / n,
    bigPileGames: count(g => g.bigPile > 0) / n,
    cantFightEnds: count(g => g.end === 'cantFight') / n,
    leadChangesMean: mean(g => g.leadChanges),
    comebacks: decided.length ? count(g => g.maxDeficitWinner >= 16) / decided.length : 0, // winner was once 16+ cards behind
    oneRoundGames: count(g => g.rounds === 1 && g.winner !== 'stall'),
    bothOutEvents: games.reduce((t, g) => t + g.bothOut, 0),
    longestChain: games.reduce((m, g) => Math.max(m, g.maxChain), 0),
    noWarGames: count(g => g.wars === 0),
  };
}

// Candidate variants. The first is the game as built; the judge compares the rest with it.
const VARIANTS = [
  { name: 'as-built', rules: {}, idea: 'The rules in warcardgame.html: round limit 500 with overtime.' },
  { name: 'classic', rules: { maxRounds: 0 }, idea: 'No round limit: play until a deck runs out (the rules before B1).' },
  { name: 'short-deck-32', rules: { deck: 32 }, idea: 'A 32-card deck (7 to ace), 16 cards each, so games are shorter.' },
  { name: 'war-1-down', rules: { down: 1 }, idea: 'One face-down card per war instead of three.' },
  { name: 'war-2-down', rules: { down: 2 }, idea: 'Two face-down cards per war.' },
  { name: 'rank-stakes', rules: { down: 'rank' }, idea: 'Low ties (2-5) lay 1, middle (6-9) lay 2, high (10-A) lay 3: the stakes rise with the tie.' },
  { name: 'ace-upset', rules: { aceUpset: true }, idea: 'A 2 beats an Ace (a common house rule).' },
  { name: 'pot-played-order', rules: { potOrder: 'played' }, idea: 'The pot goes under the winner in the order played, unshuffled.' },
  { name: 'pot-high-first', rules: { potOrder: 'highFirst' }, idea: 'The pot goes under the winner sorted high to low.' },
  { name: 'short-war-forfeit', rules: { shortWar: 'forfeit' }, idea: 'A player without cards for a full war loses the game.' },
  { name: 'both-out-return', rules: { bothOut: 'return' }, idea: 'Both out in one war: each takes back their own cards and play goes on, so no draws.' },
  { name: 'math-war', rules: { up: 2, deck: 40 }, idea: 'Math War: a 40-card deck (ace low, 1 to 10); each turns up two cards and the higher sum takes the pot.' },
  { name: 'sum-war', rules: { war: 'sum' }, idea: 'In a war each lays up to 3 cards face up; the higher total takes the pot.' },
  { name: 'cap-300', rules: { maxRounds: 300, overtime: false }, idea: 'Sudden death: after round 300 the player with more cards wins; level counts draw.' },
  { name: 'cap-500', rules: { maxRounds: 500, overtime: false }, idea: 'Sudden death after round 500; level counts draw.' },
  // Second batch, built from what the first batch showed: caps cut the tail but add draws; high-first
  // halves the length but flattens the swings; one face-down card adds swings but lengthens the game.
  { name: 'cap-300-overtime', rules: { maxRounds: 300 }, idea: 'The round limit as built, but at round 300.' },
  { name: 'high-first-1-down', rules: { potOrder: 'highFirst', down: 1 }, idea: 'Pot sorted high to low under the winner, one face-down card per war.' },
  { name: 'high-first-rank-stakes', rules: { potOrder: 'highFirst', down: 'rank' }, idea: 'Pot sorted high to low, face-down count rises with the tied rank.' },
  { name: 'pot-low-first', rules: { potOrder: 'lowFirst' }, idea: 'The pot goes under the winner sorted low to high.' },
];

// The judge: fixed gates, then a variant must clearly beat the game as built on something and not be
// clearly worse elsewhere. Thresholds are deliberate round numbers, written here so they can be argued with.
function judge(base, v) {
  const reasons = [];
  if (v.stallRate > 0) reasons.push(`can stall (${(v.stallRate * 100).toFixed(1)}% of games never end)`);
  if (v.drawRate > 0.01) reasons.push(`too many draws (${(v.drawRate * 100).toFixed(1)}%)`);
  if (Math.abs(v.p1Share - 0.5) > 0.03) reasons.push(`unfair (player wins ${(v.p1Share * 100).toFixed(1)}%)`);
  if (reasons.length) return { verdict: 'reject', reasons };
  const better = [], worse = [];
  const cmp = (label, a, b, higherIsBetter) => {
    if (!b) return;
    const r = a / b;
    if (higherIsBetter ? r >= 1.2 : r <= 0.8) better.push(label);
    if (higherIsBetter ? r <= 0.8 : r >= 1.2) worse.push(label);
  };
  cmp('median length', v.rounds.median, base.rounds.median, false);
  cmp('long tail (p99)', v.rounds.p99, base.rounds.p99, false);
  cmp('wars per 100 rounds', v.warsPer100Rounds, base.warsPer100Rounds, true);
  cmp('lead changes', v.leadChangesMean, base.leadChangesMean, true);
  if (v.drawRate > base.drawRate * 2 && v.drawRate > 0.002) worse.push('draws');
  if (!better.length) return { verdict: 'reject', reasons: ['no clear gain over the game as built'] };
  if (worse.length) return { verdict: 'reject', reasons: [`better ${better.join(', ')}, but worse ${worse.join(', ')}`] };
  const kept = [`better ${better.join(', ')}`];
  if (v.rules && v.rules.potOrder && v.rules.potOrder !== 'shuffle')
    kept.push(`caveat: a fixed pot order can loop forever without the round limit (pot-played-order does in classic play); ` +
      `the limit ends those games, and overtime looped in none of ${v.games} games here`);
  return { verdict: 'keep', reasons: kept };
}

function run(opts) {
  const pageCount = opts.page ?? 300;
  const mismatches = checkModel(pageCount, opts.seed ?? 1);
  const pageGames = [];
  for (let seed = opts.seed ?? 1; seed < (opts.seed ?? 1) + pageCount; seed++) pageGames.push(playModel(seed));
  const results = VARIANTS.map(v => {
    const games = [];
    for (let i = 0; i < (opts.games ?? 5000); i++) games.push(playModel(100000 + i, v.rules, opts.cap ?? 20000));
    return Object.assign({ name: v.name, idea: v.idea, rules: v.rules }, summarise(games));
  });
  const base = results[0];
  for (const r of results.slice(1)) r.judge = judge(base, r);
  // Every set in the page's Rules menu: model games, plus model against page on the same seeds.
  const menuPage = opts.menuPage ?? 100;
  const menu = Object.keys(MENU_SETS).map(key => {
    const { name, ...rules } = MENU_SETS[key];
    const games = [];
    for (let i = 0; i < (opts.games ?? 5000); i++) games.push(playModel(100000 + i, rules, opts.cap ?? 20000));
    const bad = checkModel(menuPage, opts.seed ?? 1, rules);
    return Object.assign({ key, name, rules, pageCount: menuPage, mismatches: bad }, summarise(games));
  });
  return { pageCount, mismatches, page: summarise(pageGames), results, menu };
}

const f1 = x => (x * 100).toFixed(1) + '%';
function markdown(rep) {
  const L = [];
  L.push('# Balance report', '');
  L.push('Generated by `tests\\Invoke-Simulation.ps1` (`tests/simulate.js`). War has no player decisions, so this measures',
    'game length, draws, stalls, fairness and how often the rarer moments come up.', '');
  L.push(`## Real page, ${rep.pageCount} seeds on Auto Play`, '');
  L.push(rep.mismatches.length ? `**The model disagrees with the page on ${rep.mismatches.length} seeds.**` :
    `The model matched the page on all ${rep.pageCount} seeds (winner, rounds, final counts), so the variant numbers below come from the same rules.`, '');
  const row = r => `| ${r.name} | ${f1(r.p1Share)} | ${f1(r.drawRate)} | ${f1(r.stallRate)} | ${r.rounds ? `${r.rounds.median} / ${Math.round(r.rounds.mean)} / ${r.rounds.p90} / ${r.rounds.p99} / ${r.rounds.max}` : '-'} | ${r.minutesP90AtDefault.toFixed(1)} | ${r.warsPer100Rounds.toFixed(1)} | ${f1(r.chainedWarGames)} | ${f1(r.shortWarGames)} | ${f1(r.bigPileGames)} | ${r.leadChangesMean.toFixed(1)} | ${f1(r.comebacks)} |`;
  const head = ['| Rules | You win | Draw | Stall | Rounds median / mean / p90 / p99 / max | p90 minutes at 5x | Wars per 100 rounds | Games with a double war | Short-handed war | "+N" pile | Lead changes | Comebacks from 16 down |',
    '|---|---|---|---|---|---|---|---|---|---|---|---|'];
  L.push(...head, row(Object.assign({ name: 'page seeds' }, rep.page)), '');
  const b = rep.results[0];
  L.push('## Rare moments, as built', '',
    `In ${b.games} games: ${b.bothOutEvents} with both players out in one war (the only way to draw), ${b.oneRoundGames} won in a`,
    `single round, ${b.noWarGames} with no war at all; the longest run of ties in one round was ${b.longestChain}.`,
    `A draw needs eight ties in a row in one round (the bigger stack holds 26+ cards and a war uses at most 4), and a 1-round win needs seven, so the draw screen and the "1 round" wording are practically never seen.`, '');
  L.push(`## Variants, ${rep.results[0].games} model games each`, '');
  L.push(...head, ...rep.results.map(row), '');
  L.push(`## Rule sets in the menu, ${rep.menu[0].games} model games each`, '');
  L.push('| Rule set | Deck | War cards down | Pot order | Round limit | You win | Draw | Stall | Rounds median / p90 / p99 / max | Page matches model |', '|---|---|---|---|---|---|---|---|---|---|');
  const limit = r => (!r.maxRounds ? 'none' : `${r.maxRounds}${r.overtime ? ', overtime' : ''}`);
  for (const r of rep.menu)
    L.push(`| ${r.name} | ${r.rules.deck} | ${r.rules.down} | ${r.rules.potOrder} | ${limit(r.rules)} | ${f1(r.p1Share)} | ${f1(r.drawRate)} | ${f1(r.stallRate)} | ${r.rounds ? `${r.rounds.median} / ${r.rounds.p90} / ${r.rounds.p99} / ${r.rounds.max}` : '-'} | ${r.pageCount - r.mismatches.length} of ${r.pageCount} seeds |`);
  const unfair = rep.menu.filter(r => Math.abs(r.p1Share - 0.5) > 0.03);
  L.push('', unfair.length ? `Not fair (player share outside 50% ± 3 points): ${unfair.map(r => r.name).join(', ')}.` :
    'Every set is fair: the player share is within 50% ± 3 points.', '');
  L.push('## Judge', '', 'Gates: never stalls, at most 1% draws, player share within 50% ± 3 points. Then a variant must beat the',
    'game as built by 20% on median length, p99 length, wars per 100 rounds or lead changes, and be 20% worse on none.', '');
  L.push('| Variant | Idea | Verdict | Why |', '|---|---|---|---|');
  for (const r of rep.results.slice(1)) L.push(`| ${r.name} | ${r.idea} | ${r.judge.verdict} | ${r.judge.reasons.join('; ')} |`);
  L.push('');
  return L.join('\n');
}

function parseArgs(argv) {
  const o = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--json') o.json = true;
    else if (['--games', '--page', '--seed', '--cap'].includes(a)) o[a.slice(2)] = Number(argv[++i]);
    else if (a === '--out') o.out = argv[++i];
    else throw new Error(`unknown argument ${a}`);
  }
  return o;
}

if (require.main === module) {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.out && !/\.(md|json)$/i.test(opts.out)) {
    console.error('--out must name a .md or .json file');
    process.exit(2);
  }
  const rep = run(opts);
  const text = opts.json ? JSON.stringify(rep, null, 2) : markdown(rep);
  if (opts.out) {
    const out = path.resolve(opts.out);
    fs.writeFileSync(out, text + '\n');
    console.log(`wrote ${out}`);
  } else console.log(text);
  if (rep.mismatches.length) {
    console.error(`model and page disagree on ${rep.mismatches.length} seeds, first: ${JSON.stringify(rep.mismatches[0])}`);
    process.exit(1);
  }
}

module.exports = { MENU_SETS, AS_BUILT, PAGE_RULES, VARIANTS, playModel, playPage, checkModel, summarise, judge, run, markdown };

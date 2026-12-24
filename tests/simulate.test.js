'use strict';
// Tests for the balance simulator (tests\simulate.js): its rule model must play exactly like the page,
// and the numbers the balance report rests on must hold.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { loadGame } = require('./harness');
const { playModel, checkModel, summarise, judge, VARIANTS, AS_BUILT, PAGE_RULES } = require('./simulate');

const SIM = path.join(__dirname, 'simulate.js');
const skipTool = process.env.WAR_HTML ? 'running against a mutant' : false;
const games = (n, rules, from = 1) => Array.from({ length: n }, (_, i) => playModel(from + i, rules));

// These also run against mutants: any change to the page's rules shows up as a disagreement.
test('the model plays every seed exactly like the page on Auto Play', () => {
  assert.deepEqual(checkModel(20, 1), []);
});

// B5a: the model takes the page's RULES as built, and those are the rules the docs describe
test('AS_BUILT takes the RULES object from the page', () => {
  assert.deepEqual(JSON.parse(PAGE_RULES), { down: 3, potOrder: 'shuffle', maxRounds: 500, overtime: true, deck: 52, up: 1 });
  for (const [k, v] of Object.entries(JSON.parse(PAGE_RULES))) assert.equal(AS_BUILT[k], v, k);
});

// Init copies RULE_SETS.standard into RULES, so only the source shows the literal; it must equal Standard
test('the RULES literal in the page source equals the Standard set', () => {
  const html = fs.readFileSync(process.env.WAR_HTML || path.join(__dirname, '..', 'warcardgame.html'), 'utf8');
  const literal = html.match(/const RULES = (\{[^}]*\});/)[1];
  const { name: _n, ...standard } = JSON.parse(loadGame({ seed: 1 }).run('JSON.stringify(RULE_SETS.standard)'));
  assert.deepEqual(new Function(`return ${literal}`)(), standard);
});

// Every variant the page's RULES can express plays the same on the page and in the model
const PAGE_VARIANTS = [
  ...['classic', 'high-first-1-down', 'pot-low-first', 'pot-high-first', 'war-1-down']
    .map(name => VARIANTS.find(v => v.name === name)),
  { name: 'cap-500-overtime', rules: { maxRounds: 500, overtime: true } }, // the same as built, spelled out
  { name: 'cap-50', rules: { maxRounds: 50, overtime: false } },
  { name: 'cap-50-overtime', rules: { maxRounds: 50 } },
];
for (const v of PAGE_VARIANTS) {
  test(`the model plays like the page with the ${v.name} rules`, () => {
    assert.deepEqual(checkModel(12, 1, v.rules), []);
  });
}

test('as built: fair, never stalls, and draws are vanishingly rare', { skip: skipTool }, () => {
  const all = games(2000, {});
  const s = summarise(all);
  assert.equal(s.stallRate, 0);
  assert.equal(s.drawRate, 0);
  assert.ok(Math.abs(s.p1Share - 0.5) < 0.04, `player share ${s.p1Share}`);
  assert.ok(s.rounds.median > 100 && s.rounds.median < 400, `median ${s.rounds.median}`);
  // The round limit: some games reach it, and none runs far past it (overtime ends on the first uneven round)
  assert.ok(all.some(g => g.end === 'maxRounds'));
  assert.ok(s.rounds.max < 510, `max ${s.rounds.max}`);
});

test('classic (no round limit) has a long tail the limit cuts off', { skip: skipTool }, () => {
  const s = summarise(games(2000, { maxRounds: 0 }));
  assert.equal(s.stallRate, 0);
  assert.ok(s.rounds.max > 500, `max ${s.rounds.max}`);
});

test('shuffling the pot is what keeps games from looping forever', { skip: skipTool }, () => {
  const s = summarise(games(300, { potOrder: 'played', maxRounds: 0 }));
  assert.ok(s.cycles > 0, 'an unshuffled pot should let some games repeat a position');
});

test('round caps: level counts at the cap draw, overtime plays on', { skip: skipTool }, () => {
  const capped = games(400, { maxRounds: 50, overtime: false });
  assert.ok(capped.some(g => g.winner === 'draw' && g.end === 'maxRounds'));
  const overtime = games(400, { maxRounds: 50, overtime: true });
  assert.ok(overtime.every(g => g.winner !== 'draw'));
  assert.ok(overtime.some(g => g.rounds > 50));
});

test('the judge rejects stalls, draws and unfairness, and keeps a clear gain', { skip: skipTool }, () => {
  const base = { stallRate: 0, drawRate: 0, p1Share: 0.5, rounds: { median: 200, p99: 1000 }, warsPer100Rounds: 6, leadChangesMean: 7 };
  const v = over => Object.assign({}, base, over, { rounds: Object.assign({}, base.rounds, over.rounds) });
  assert.equal(judge(base, v({ stallRate: 0.01 })).verdict, 'reject');
  assert.equal(judge(base, v({ drawRate: 0.02 })).verdict, 'reject');
  assert.equal(judge(base, v({ p1Share: 0.56 })).verdict, 'reject');
  assert.match(judge(base, v({})).reasons[0], /no clear gain/);
  assert.equal(judge(base, v({ rounds: { p99: 700 } })).verdict, 'keep');
  assert.match(judge(base, v({ rounds: { p99: 700 }, leadChangesMean: 5 })).reasons[0], /worse lead changes/);
});

test('every variant has a unique name and only known rule keys', { skip: skipTool }, () => {
  const keys = new Set(['down', 'potOrder', 'shortWar', 'bothOut', 'war', 'aceUpset', 'maxRounds', 'overtime', 'deck', 'up']);
  assert.equal(new Set(VARIANTS.map(v => v.name)).size, VARIANTS.length);
  for (const v of VARIANTS) for (const k of Object.keys(v.rules)) assert.ok(keys.has(k), `${v.name}: ${k}`);
});

test('CLI writes the report to a scratch folder and refuses other file types', { skip: skipTool }, () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'war-sim-'));
  try {
    const out = path.join(dir, 'balance.md');
    const r = spawnSync(process.execPath, [SIM, '--games', '20', '--page', '2', '--out', out], { encoding: 'utf8' });
    assert.equal(r.status, 0, r.stderr);
    assert.match(fs.readFileSync(out, 'utf8'), /matched the page on all 2 seeds/);
    const bad = spawnSync(process.execPath, [SIM, '--games', '1', '--page', '0', '--out', path.join(dir, 'x.html')], { encoding: 'utf8' });
    assert.equal(bad.status, 2);
    assert.equal(fs.existsSync(path.join(dir, 'x.html')), false);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

const skipPs = skipTool || (process.platform !== 'win32' ? 'needs Windows PowerShell' : false);
test('Invoke-Simulation.ps1: -WhatIf writes nothing and a wrong extension is refused', { skip: skipPs }, () => {
  const ps = (...args) => spawnSync('powershell.exe', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-File',
    path.join(__dirname, 'Invoke-Simulation.ps1'), ...args], { encoding: 'utf8' });
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'war-sim-ps-'));
  try {
    const out = path.join(dir, 'balance.md');
    const r = ps('-OutFile', out, '-WhatIf');
    assert.equal(r.status, 0, r.stderr);
    assert.match(r.stdout, /Would play/);
    assert.equal(fs.existsSync(out), false);
    assert.equal(ps('-OutFile', path.join(dir, 'x.txt')).status, 2);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});

// ---- B5b: the Rules menu ----
const html = fs.readFileSync(require('./harness').HTML_PATH, 'utf8');
const SETS = ['standard', 'classic', 'quick', 'one-down', 'low-first', 'math'];
const rulesNow = g => g.run('JSON.stringify(RULES)');
const reseed = (g, seed) => { g.ctx.__rand = require('./harness').seeded(seed); g.run('Math.random = __rand;'); };

test('B5b: the menu options match RULE_SETS keys and names, and standard equals RULES as built', () => {
  const g = loadGame({ seed: 71 });
  const sets = JSON.parse(g.run('JSON.stringify(RULE_SETS)'));
  const opts = [...html.matchAll(/<option value="([^"]+)">([^<]+)<\/option>/g)].map(m => [m[1], m[2]]);
  assert.deepEqual(opts, Object.keys(sets).map(k => [k, sets[k].name]));
  assert.deepEqual(Object.keys(sets), SETS);
  const { name, ...std } = sets.standard;
  assert.equal(name, 'Standard');
  assert.deepEqual(std, JSON.parse(rulesNow(g)));
  assert.deepEqual(Object.keys(std), Object.keys(JSON.parse(rulesNow(g))));
});

test('B5b: each set applies its RULES fields and deals a new game, mid-war and during Auto Play', () => {
  for (const key of SETS) {
    for (const mode of ['idle', 'war', 'auto']) {
      const g = loadGame({ seed: 72 });
      if (mode === 'war') { g.setDecks(['5', '2', '2', '2', '2', '9'], ['5', '3', '3', '3', '3', '4']); g.click('btn-flip'); }
      if (mode === 'auto') { g.click('btn-auto'); g.tick(); }
      g.pickRules(key);
      const want = JSON.parse(g.run(`JSON.stringify(RULE_SETS['${key}'])`));
      const got = JSON.parse(rulesNow(g));
      for (const k of Object.keys(got)) assert.equal(got[k], want[k], `${key} ${k}`);
      const st = g.state;
      assert.equal(st.round, 0);
      assert.equal(st.p1, want.deck / 2); assert.equal(st.p2, want.deck / 2);
      assert.equal(st.timer, null);
      assert.equal(st.auto, false);
      assert.equal(g.timers.pending.size, 0);
      assert.equal(g.el['rules-name'].textContent, want.name);
    }
  }
});

test('B5b: the set survives New Game and Play Again', () => {
  const g = loadGame({ seed: 73 });
  g.pickRules('one-down');
  g.click('btn-new');
  assert.equal(JSON.parse(rulesNow(g)).down, 1);
  g.click('btn-auto');
  g.runAll(1e6);
  assert.equal(g.state.over, true);
  g.click('btn-again');
  assert.equal(JSON.parse(rulesNow(g)).potOrder, 'highFirst');
  assert.equal(g.el['rules-name'].textContent, 'Wars: 1 card face down');
});

test('B5b: the fair note follows the set and the static markup equals the Standard text', () => {
  const g = loadGame({ seed: 74 });
  const staticText = /<p class="fair-note" id="fair-note">([^<]*)<\/p>/.exec(html)[1].replace(/&#39;/g, "'");
  g.pickRules('standard');
  assert.equal(g.el['fair-note'].textContent, staticText);
  g.pickRules('one-down');
  assert.match(g.el['fair-note'].textContent, /won cards are put under the winner's deck highest first, and the computer/);
  g.pickRules('low-first');
  assert.match(g.el['fair-note'].textContent, /won cards are put under the winner's deck lowest first, and the computer/);
  g.pickRules('standard');
  assert.match(g.el['fair-note'].textContent, /won cards are shuffled under the winner's deck/);
  assert.match(g.el['fair-note'].textContent, /You win about half the games\.$/);
});

test('B5b: the menu goes inert with the game-over dialog', () => {
  const g = loadGame({ seed: 75 });
  g.click('btn-auto');
  g.runAll(1e6);
  assert.equal(g.el['rules-menu'].inert, true);
  g.click('btn-again');
  assert.equal(g.el['rules-menu'].inert, false);
});

test('B5b: picking one-down in the menu then playing matches the model', () => {
  for (const seed of [3, 11]) {
    const g = loadGame({ seed });
    reseed(g, seed);
    g.pickRules('one-down');
    g.click('btn-auto');
    g.runAll(1e6);
    const m = playModel(seed, { down: 1, potOrder: 'highFirst' });
    assert.equal(g.state.round, m.rounds, `seed ${seed} rounds`);
    const title = g.el['go-title'].textContent;
    assert.equal(title === 'YOU WIN!' ? 'p1' : title === 'COMPUTER WINS!' ? 'p2' : 'draw', m.winner, `seed ${seed} winner`);
  }
});
test('B5b: each rule set holds exactly its rules', () => {
  const g = loadGame({ seed: 76 });
  const sets = JSON.parse(g.run('JSON.stringify(RULE_SETS)'));
  assert.deepEqual(sets, {
    standard: { name: 'Standard', down: 3, potOrder: 'shuffle', maxRounds: 500, overtime: true, deck: 52, up: 1 },
    classic: { name: 'Classic (play to the last card)', down: 3, potOrder: 'shuffle', maxRounds: 0, overtime: false, deck: 52, up: 1 },
    quick: { name: 'Quick game (up to 31 rounds)', down: 3, potOrder: 'shuffle', maxRounds: 31, overtime: true, deck: 32, up: 1 },
    'one-down': { name: 'Wars: 1 card face down', down: 1, potOrder: 'highFirst', maxRounds: 500, overtime: true, deck: 52, up: 1 },
    'low-first': { name: 'Won cards go back lowest first', down: 3, potOrder: 'lowFirst', maxRounds: 500, overtime: true, deck: 52, up: 1 },
    math: { name: 'Math War (add two cards)', down: 3, potOrder: 'shuffle', maxRounds: 500, overtime: true, deck: 40, up: 2 },
  });
});

// ---- B5c: balance per menu set ----
test('B5c: MENU_SETS equals the page RULE_SETS and standard equals the model rules as built', () => {
  const { MENU_SETS, AS_BUILT } = require('./simulate');
  const sets = JSON.parse(loadGame({ seed: 77 }).run('JSON.stringify(RULE_SETS)'));
  assert.deepEqual(MENU_SETS, sets);
  assert.deepEqual(Object.keys(MENU_SETS), SETS);
  const { name, ...std } = MENU_SETS.standard;
  for (const k of Object.keys(std)) assert.equal(std[k], AS_BUILT[k], k);
});

test('B5c: the model matches the page on 20 seeds for every menu set', () => {
  const { MENU_SETS, checkModel } = require('./simulate');
  for (const key of Object.keys(MENU_SETS)) {
    const { name, ...rules } = MENU_SETS[key];
    assert.deepEqual(checkModel(20, 1, rules), [], key);
  }
});

test('B5c: run gives one menu row per set and markdown prints the section', () => {
  const { MENU_SETS, run, markdown } = require('./simulate');
  const rep = run({ games: 10, page: 2, menuPage: 2 });
  assert.deepEqual(rep.menu.map(r => r.key), Object.keys(MENU_SETS));
  for (const r of rep.menu) {
    assert.equal(r.games, 10);
    assert.equal(r.pageCount, 2);
    assert.deepEqual(r.mismatches, []);
  }
  const md = markdown(rep);
  assert.match(md, /## Rule sets in the menu, 10 model games each/);
  for (const k of Object.keys(MENU_SETS)) assert.ok(md.includes(`| ${MENU_SETS[k].name} |`), k);
  assert.match(md, /2 of 2 seeds/);
  assert.match(md, /\| Classic \(play to the last card\) \| 52 \| 3 \| shuffle \| none \|/);
  assert.match(md, /\| Standard \| 52 \| 3 \| shuffle \| 500, overtime \|/);
  assert.match(md, /\| Quick game \(up to 31 rounds\) \| 32 \| 3 \| shuffle \| 31, overtime \|/);
  assert.match(md, /Every set is fair|Not fair/);
  const unfair = markdown({ ...rep, menu: rep.menu.map(r => ({ ...r, p1Share: 0.9 })) });
  assert.match(unfair, /Not fair \(player share outside 50% ± 3 points\): Standard, Classic \(play to the last card\), Quick game \(up to 31 rounds\), Wars: 1 card face down, Won cards go back lowest first, Math War \(add two cards\)\./);
  assert.match(markdown({ ...rep, menu: rep.menu.map(r => ({ ...r, p1Share: 0.5 })) }), /Every set is fair/);
});

// ---- B22: Quick stops at round 31 ----
test('B22: Quick never passes round 31, and a game that reaches it ends there with more cards winning', () => {
  let onLimit = 0;
  for (let seed = 1; seed <= 40; seed++) {
    const g = loadGame({ seed });
    g.pickRules('quick');
    g.click('btn-auto');
    g.runAll(1e6);
    const st = g.state;
    assert.equal(st.over, true, `seed ${seed}`);
    assert.ok(st.round <= 31, `seed ${seed}: round ${st.round}`);
    if (st.round < 31) continue;
    onLimit++;
    assert.notEqual(st.p1, st.p2, `seed ${seed}: level counts would play on`);
    assert.equal(g.el['go-reason'].textContent, 'Round limit: most cards wins.', `seed ${seed}`);
    assert.equal(g.el['go-title'].textContent, st.p1 > st.p2 ? 'YOU WIN!' : 'COMPUTER WINS!', `seed ${seed}`);
  }
  assert.ok(onLimit >= 20, `most Quick games end on the limit (${onLimit} of 40)`);
});

// ---- B13: Classic, no round limit ----
test('B13: Classic plays past round 500 to the last card, like the model, with no round-limit line', () => {
  let seed = 1;
  while (playModel(seed, { maxRounds: 0 }).rounds <= 500) seed++;
  const g = loadGame({ seed });
  g.pickRules('classic');
  reseed(g, seed);
  g.click('btn-new');
  g.click('btn-auto');
  g.runAll(1e6);
  const m = playModel(seed, { maxRounds: 0 });
  assert.equal(g.state.round, m.rounds);
  assert.ok(g.state.round > 501, `round ${g.state.round}`);
  assert.ok(g.state.p1 === 0 || g.state.p2 === 0, 'a deck ran out');
  assert.equal(g.el['go-reason'].textContent, '');
  assert.equal(g.el['rules-name'].textContent, 'Classic (play to the last card)');
  assert.match(g.el['rules-text'].innerHTML, /<li>No round limit: play until a deck runs out\.<\/li>$/);
});

'use strict';
// Tests for the balance simulator (tests\simulate.js): its rule model must play exactly like the page,
// and the numbers the balance report rests on must hold.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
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
  assert.deepEqual(JSON.parse(PAGE_RULES), { down: 3, potOrder: 'shuffle', maxRounds: 500, overtime: true });
  for (const [k, v] of Object.entries(JSON.parse(PAGE_RULES))) assert.equal(AS_BUILT[k], v, k);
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
  const keys = new Set(['down', 'potOrder', 'shortWar', 'bothOut', 'war', 'aceUpset', 'maxRounds', 'overtime']);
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

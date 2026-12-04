'use strict';
// Tests for the mutation tool (tests\mutate.js). tests\mutate.js leaves this file out of the suites it
// runs against mutants, and it is skipped when WAR_HTML is set, so it never runs itself recursively.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const crypto = require('node:crypto');
const { spawnSync } = require('node:child_process');
const { codeMask, makeMutants, loadEquivalents } = require('./mutate');
const { HTML_PATH } = require('./harness');

const MUTATE = path.join(__dirname, 'mutate.js');
const skip = process.env.WAR_HTML ? 'running against a mutant' : false;
const sha = f => crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex');
const run = args => spawnSync(process.execPath, [MUTATE, ...args], { encoding: 'utf8' });

test('codeMask skips comments, strings and template text but keeps ${} code', { skip }, () => {
  const src = "a > b // c > d\n'e > f' + `g > ${h > i}` /* j > k */";
  const mask = codeMask(src);
  const at = s => mask[src.indexOf(s)];
  assert.equal(at('> b'), 1);
  assert.equal(at('> d'), 0);
  assert.equal(at('> f'), 0);
  assert.equal(at('> ${'), 0);
  assert.equal(at('> i'), 1);
  assert.equal(at('> k'), 0);
});

test('makeMutants changes one token of the script only and gives every mutant a unique key', { skip }, () => {
  const html = fs.readFileSync(HTML_PATH, 'utf8');
  const mutants = makeMutants(html);
  assert.ok(mutants.length > 100);
  const scriptStart = html.indexOf('<script>');
  for (const mu of mutants) {
    assert.notEqual(mu.html, html);
    assert.equal(mu.html.slice(0, scriptStart), html.slice(0, scriptStart));
  }
  assert.equal(new Set(mutants.map(m => m.key)).size, mutants.length);
});

test('every key in mutants-equivalent.txt still names a mutant', { skip }, () => {
  const keys = new Set(makeMutants(fs.readFileSync(HTML_PATH, 'utf8')).map(m => m.key));
  const equiv = loadEquivalents(path.join(__dirname, 'mutants-equivalent.txt'));
  assert.ok(equiv.size > 0);
  for (const k of equiv) assert.ok(keys.has(k), `stale equivalent key: ${k}`);
});

test('--dry-run lists mutants and writes nothing', { skip }, () => {
  const r = run(['--dry-run']);
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /\d+ mutants \(dry run/);
});

test('--out inside the repo is refused', { skip }, () => {
  const r = run(['--out', path.join(__dirname, 'mutants-here'), '--limit', '1']);
  assert.equal(r.status, 2);
  assert.match(r.stderr, /outside the repo/);
  assert.equal(fs.existsSync(path.join(__dirname, 'mutants-here')), false);
});

test('P4-4: a repo folder whose name starts with .. is still inside the repo', { skip }, () => {
  const inside = path.join(__dirname, '..', '..war-mutants-here');
  const r = run(['--out', inside, '--limit', '1']);
  assert.equal(r.status, 2);
  assert.match(r.stderr, /outside the repo/);
  assert.equal(fs.existsSync(inside), false);
});

test('P4-4: --report inside the repo is refused before anything runs', { skip }, () => {
  const out = fs.mkdtempSync(path.join(os.tmpdir(), 'war-mutate-'));
  const report = path.join(__dirname, 'report-here.json');
  try {
    const r = run(['--out', out, '--report', report, '--limit', '1']);
    assert.equal(r.status, 2);
    assert.match(r.stderr, /--report must be outside the repo/);
    assert.equal(fs.existsSync(report), false);
    assert.deepEqual(fs.readdirSync(out), []);
  } finally {
    fs.rmSync(out, { recursive: true, force: true });
  }
});

test('a limited run writes only to the scratch folder and reports each mutant', { skip }, () => {
  const out = fs.mkdtempSync(path.join(os.tmpdir(), 'war-mutate-'));
  const before = sha(HTML_PATH);
  try {
    const report = path.join(out, 'report.json');
    const r = run(['--out', out, '--limit', '2', '--jobs', '2', '--report', report, '--quiet']);
    assert.equal(r.status, 0, r.stderr);
    assert.match(r.stdout, /mutants 2 killed \d/);
    const rows = JSON.parse(fs.readFileSync(report, 'utf8'));
    assert.equal(rows.length, 2);
    for (const row of rows) assert.ok(['killed', 'survived', 'timeout', 'equivalent'].includes(row.status));
    assert.equal(sha(HTML_PATH), before);
    // --fail-under above what two mutants can score fails the run only if one survived.
    const strict = run(['--out', out, '--limit', '2', '--fail-under', '100', '--quiet']);
    assert.equal(strict.status, rows.some(x => x.status === 'survived') ? 1 : 0);
  } finally {
    fs.rmSync(out, { recursive: true, force: true });
  }
});

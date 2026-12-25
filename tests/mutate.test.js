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
const { codeMask, makeMutants, loadEquivalents, stageLimit } = require('./mutate');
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
  } finally {
    fs.rmSync(out, { recursive: true, force: true });
  }
});

// A scratch page and stub suite: each test file is a few lines, so these runs take seconds, not minutes.
function stub(body, files) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'war-mutate-stub-'));
  const page = path.join(dir, 'page.html');
  fs.writeFileSync(page, `<!DOCTYPE html>\n<script>\n${body}\n</script>\n`);
  fs.mkdirSync(path.join(dir, 'suite'));
  const head = `'use strict';
const fs = require('node:fs');
const html = fs.readFileSync(process.env.WAR_HTML, 'utf8');
const v = name => Number(html.match(new RegExp('const ' + name + ' = (-?\\\\d+)'))[1]);
`;
  for (const [name, code] of Object.entries(files)) fs.writeFileSync(path.join(dir, 'suite', name), head + code);
  const args = extra => ['--html', page, '--tests', path.join(dir, 'suite'), '--out', path.join(dir, 'out'), ...extra];
  return { dir, args, remove: () => fs.rmSync(dir, { recursive: true, force: true }) };
}

test('the time limit is five times the baseline, never under 60 s, unless --timeout sets it', { skip }, () => {
  assert.equal(stageLimit(2000, 0), 60000);
  assert.equal(stageLimit(12000, 0), 60000);
  assert.equal(stageLimit(40000, 0), 200000);
  assert.equal(stageLimit(40000, 7), 7000);
});

test('a slow mutant runs again and is no kill; an endless one is counted and listed apart', { skip }, () => {
  // Each constant gives two mutants in this order (one up, one down): kill 1-2, hide 3-4, slow 5-6, hang 7-8, free 9-10.
  const s = stub(['const kill = 1;', 'const hide = 3;', 'const slow = 5;', 'const hang = 7;', 'const free = 9;'].join('\n'), {
    'quick.test.js': `if (v('kill') !== 1) process.exit(1);
if (v('slow') !== 5) Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 4000);
if (v('hang') !== 7) for (;;);
`,
    'simulate.test.js': `fs.appendFileSync(__dirname + '/slow-stage.log', [v('kill'), v('hide')].join() + '\\n');
if (v('hide') !== 3) process.exit(1);
`,
  });
  try {
    const report = path.join(s.dir, 'report.json');
    const r = run(s.args(['--only', '1,3,5,7,9', '--timeout', '3', '--report', report, '--fail-under', '100']));
    assert.equal(r.status, 1, r.stdout + r.stderr);       // the slow mutant survived, and that is not hidden
    assert.match(r.stdout, /quick stage: [\d.]+ s, limit 3 s; slow stage: [\d.]+ s, limit 3 s/);
    assert.match(r.stdout, /2 timed out; running them again, 2 at a time, limit 6 s and 6 s/);
    assert.match(r.stdout, /^mutants 5 killed 2 timeout 1 survived 2 equivalent 0 score 60\.0%$/m);
    assert.match(r.stdout, /^TIMEOUT #7 line 6 number: "7" -> "8"\r?\n  key: number 7 -> 8 \|/m);
    assert.match(r.stdout, /^SURVIVED #5 /m);
    assert.match(r.stdout, /^SURVIVED #9 /m);
    const rows = JSON.parse(fs.readFileSync(report, 'utf8'));
    assert.deepEqual(rows.map(m => [m.id, m.status]),
      [[1, 'killed'], [3, 'killed'], [5, 'survived'], [7, 'timeout'], [9, 'survived']]);
    // The slow stage ran for the baseline and for mutants that passed the quick one, never for #1.
    const seen = fs.readFileSync(path.join(s.dir, 'suite', 'slow-stage.log'), 'utf8').trim().split('\n').sort();
    assert.deepEqual(seen, ['1,3', '1,3', '1,3', '1,4']);   // baseline, #5, #9 and #3
  } finally {
    s.remove();
  }
});

test('without --timeout the limit comes from the baseline run, and --fail-under passes when all are caught', { skip }, () => {
  const s = stub('const kill = 1;', { 'quick.test.js': "if (v('kill') !== 1) process.exit(1);\n" });
  try {
    const r = run(s.args(['--fail-under', '100']));
    assert.equal(r.status, 0, r.stdout + r.stderr);
    assert.match(r.stdout, /quick stage: [\d.]+ s, limit 60 s/);
    assert.match(r.stdout, /^mutants 2 killed 2 timeout 0 survived 0 equivalent 0 score 100\.0%$/m);
    assert.doesNotMatch(r.stdout, /running them again/);
  } finally {
    s.remove();
  }
});

test('a --timeout the unmutated page cannot meet is refused, not counted as kills', { skip }, () => {
  const s = stub('const kill = 1;', { 'quick.test.js': 'Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, 1500);\n' });
  try {
    const r = run(s.args(['--timeout', '1']));
    assert.equal(r.status, 2, r.stdout + r.stderr);
    assert.match(r.stderr, /--timeout 1 is too short: the quick stage takes/);
    assert.doesNotMatch(r.stdout, /score/);
  } finally {
    s.remove();
  }
});

test('--only picks mutants by id and refuses a bad list; --timeout needs a positive number', { skip }, () => {
  const some = run(['--dry-run', '--only', '26, 28,26']);
  assert.equal(some.status, 0, some.stderr);
  assert.deepEqual(some.stdout.match(/^#\d+/gm), ['#26', '#28']);
  assert.match(some.stdout, /^2 mutants \(dry run/m);
  for (const [args, message] of [[['--only', '1,x'], /--only needs mutant ids/], [['--only', '0'], /--only needs mutant ids/],
    [['--only', '999999'], /no mutant 999999/], [['--timeout', '0'], /--timeout needs/], [['--timeout', 'soon'], /--timeout needs/]]) {
    const r = run(['--dry-run', ...args]);
    assert.equal(r.status, 2, args.join(' '));
    assert.match(r.stderr, message);
  }
});

const skipPs = skip || (process.platform !== 'win32' ? 'needs Windows PowerShell' : false);
test('Invoke-Mutation.ps1 passes -Only on', { skip: skipPs }, () => {
  const ps1 = path.join(__dirname, 'Invoke-Mutation.ps1');
  const r = spawnSync('powershell.exe', ['-NoProfile', '-ExecutionPolicy', 'Bypass', '-Command',
    `& '${ps1}' -WhatIf -Only 26,28; exit $LASTEXITCODE`], { encoding: 'utf8' });
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /^2 mutants \(dry run/m);
});

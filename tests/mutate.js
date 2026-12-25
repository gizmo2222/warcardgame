'use strict';
// Mutation testing for warcardgame.html without npm packages.
// Makes one small change at a time (a "mutant") to a scratch copy of the page's inline script, runs the
// test suite against that copy through WAR_HTML, and reports which mutants no test noticed (survived).
// The page in the repo is only read, never written. Usage (PowerShell wrapper: tests\Invoke-Mutation.ps1):
//   node tests\mutate.js --out <scratch dir> [--html <page>] [--limit N] [--only ids] [--jobs N]
//                        [--timeout seconds] [--fail-under PCT] [--report <file.json>] [--dry-run] [--quiet]
// Each mutant meets the quick test files first, one at a time, and stops at the first that fails; only a mutant
// that passes them all meets the slow one (simulate.test.js). It survives only if every file passed.
// Each of the two stages has a time limit: five times what it takes on the unmutated page, never under 60 s
// (--timeout sets it by hand). A mutant that runs out of time runs again after the others, two at a time, with
// twice the limit. What still times out is caught (an endless loop cannot pass) but counted and listed apart.
// --tests <dir> runs the test files of another folder (tests\mutate.test.js uses a stub suite).
// Survivors listed in tests\mutants-equivalent.txt (mutants that cannot change behaviour) are reported as
// equivalent and left out of the score.

const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawn } = require('node:child_process');

const REPO = path.resolve(__dirname, '..');
const SLOW = ['simulate.test.js'];
const MIN_LIMIT_MS = 60000;
const LIMIT_FACTOR = 5;          // times the baseline
const RERUN_FACTOR = 2;          // times the first limit
const RERUN_JOBS = 2;
const BASELINE_LIMIT_MS = 600000;

function parseArgs(argv) {
  const o = { html: path.join(REPO, 'warcardgame.html'), out: '', limit: 0, jobs: Math.min(8, os.cpus().length),
    failUnder: 0, report: '', dryRun: false, quiet: false, keys: false, only: null, timeout: 0, tests: __dirname,
    equivalents: path.join(__dirname, 'mutants-equivalent.txt') };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i], next = () => { if (i + 1 >= argv.length) throw new Error(`${a} needs a value`); return argv[++i]; };
    if (a === '--html') o.html = path.resolve(next());
    else if (a === '--out') o.out = path.resolve(next());
    else if (a === '--limit') o.limit = parseInt(next(), 10);
    else if (a === '--only') o.only = parseIds(next());
    else if (a === '--timeout') {
      o.timeout = Number(next());
      if (!(o.timeout > 0 && o.timeout <= 86400)) throw new Error('--timeout needs a number of seconds above 0');
    } else if (a === '--tests') o.tests = path.resolve(next());
    else if (a === '--jobs') o.jobs = Math.max(1, parseInt(next(), 10));
    else if (a === '--fail-under') o.failUnder = Number(next());
    else if (a === '--report') o.report = path.resolve(next());
    else if (a === '--dry-run') o.dryRun = true;
    else if (a === '--quiet') o.quiet = true;
    else if (a === '--keys') o.keys = true;
    else if (a === '--equivalents') o.equivalents = path.resolve(next());
    else throw new Error(`unknown argument: ${a}`);
  }
  return o;
}

function parseIds(list) {
  const parts = list.split(',').map(p => p.trim());
  if (!parts.every(p => /^[1-9]\d*$/.test(p))) throw new Error(`--only needs mutant ids like 26,28, not "${list}"`);
  return new Set(parts.map(Number));
}

// The time limit for one stage, in ms.
function stageLimit(baselineMs, timeoutSec) {
  return timeoutSec ? timeoutSec * 1000 : Math.max(MIN_LIMIT_MS, LIMIT_FACTOR * baselineMs);
}

// Mark every character of src that is real code (not in a comment, a string or template text).
function codeMask(src) {
  const mask = new Uint8Array(src.length);
  const stack = [];          // 'code' for a plain brace, 'tpl' for a ${ inside a template
  let state = 'code';
  for (let i = 0; i < src.length; i++) {
    const c = src[i], d = src[i + 1];
    if (state === 'code') {
      if (c === '/' && d === '/') { state = 'line'; i++; continue; }
      if (c === '/' && d === '*') { state = 'block'; i++; continue; }
      if (c === "'" || c === '"') { state = c; continue; }
      if (c === '`') { state = 'tpl'; continue; }
      if (c === '{') stack.push('code');
      if (c === '}') { if (stack.pop() === 'tpl') { state = 'tpl'; continue; } }
      mask[i] = 1;
    } else if (state === 'line') { if (c === '\n') state = 'code'; }
    else if (state === 'block') { if (c === '*' && d === '/') { state = 'code'; i++; } }
    else if (state === 'tpl') {
      if (c === '\\') i++;
      else if (c === '`') state = 'code';
      else if (c === '$' && d === '{') { stack.push('tpl'); state = 'code'; i++; }
    } else {                 // inside '...' or "..."
      if (c === '\\') i++;
      else if (c === state) state = 'code';
    }
  }
  return mask;
}

// Token rules: [regex, replacements(match) -> list of strings, label]. Matches must start on code.
const RULES = [
  [/===/g, () => ['!=='], 'equality'],
  [/!==/g, () => ['==='], 'equality'],
  [/>=/g, () => ['>'], 'boundary'],
  [/<=/g, () => ['<'], 'boundary'],
  [/(?<![=>])>(?![=>])/g, () => ['>=', '<'], 'comparison'],
  [/(?<![<])<(?![=<])/g, () => ['<=', '>'], 'comparison'],
  [/&&/g, () => ['||'], 'logical'],
  [/\|\|/g, () => ['&&'], 'logical'],
  [/\btrue\b/g, () => ['false'], 'boolean'],
  [/\bfalse\b/g, () => ['true'], 'boolean'],
  [/\+\+/g, () => ['--'], 'update'],
  [/--/g, () => ['++'], 'update'],
  [/!(?![=])/g, () => [''], 'negation'],
  [/(?<![\w.])\d+(?![\w.])/g, m => { const n = Number(m); return n > 0 ? [String(n + 1), String(n - 1)] : [String(n + 1)]; }, 'number'],
];

function makeMutants(html) {
  const open = html.indexOf('<script>');
  const close = html.indexOf('</script>', open);
  if (open < 0 || close < 0) throw new Error('no inline <script> in the page');
  const start = open + '<script>'.length;
  const src = html.slice(start, close);
  const mask = codeMask(src);
  const lineOf = off => html.slice(0, start + off).split('\n').length;
  const mutants = [];
  for (const [re, repl, label] of RULES) {
    re.lastIndex = 0;
    let m;
    while ((m = re.exec(src))) {
      if (!mask[m.index]) continue;
      for (const to of repl(m[0])) mutants.push({ label, at: m.index, from: m[0], to, line: lineOf(m.index) });
    }
  }
  // Statement removal: a line that is one call or a bare return (e.g. `updateCounts();`, `return;`).
  let off = 0;
  for (const text of src.split('\n')) {
    const t = text.trim();
    if (mask[off + text.indexOf(t)] && /^([\w.]+\(.*\)|return);$/.test(t) && !/^(function|if|for|while)\b/.test(t))
      mutants.push({ label: 'statement', at: off + text.indexOf(t), from: t, to: '', line: lineOf(off) });
    off += text.length + 1;
  }
  mutants.sort((a, b) => a.at - b.at || a.label.localeCompare(b.label));
  const seen = {};
  mutants.forEach((mu, i) => {
    mu.id = i + 1;
    // The key names the mutant by its source text, not its line number, so the equivalents file keeps
    // matching when lines move. The previous non-blank line tells repeated lines apart.
    const bol = src.lastIndexOf('\n', mu.at) + 1;
    const lineText = src.slice(bol, src.indexOf('\n', mu.at)).trim();
    const before = src.slice(0, bol).split('\n').map(l => l.trim()).filter(Boolean);
    const key = `${mu.label} ${mu.from} -> ${mu.to} | ${lineText} | after: ${before[before.length - 1] || ''}`;
    seen[key] = (seen[key] || 0) + 1;   // still the same twice: number them in source order
    mu.key = seen[key] === 1 ? key : `${key} | #${seen[key]}`;
    mu.html = html.slice(0, start) + src.slice(0, mu.at) + mu.to + src.slice(mu.at + mu.from.length) + html.slice(close);
  });
  return mutants;
}

// One key per line (as --dry-run --keys prints them); blank lines and lines starting with # are skipped.
function loadEquivalents(file) {
  if (!fs.existsSync(file)) return new Set();
  return new Set(fs.readFileSync(file, 'utf8').split(/\r?\n/).map(l => l.trim()).filter(l => l && !l.startsWith('#')));
}

// The test files of dir as two stages, quick then slow.
function testStages(dir) {
  const all = fs.readdirSync(dir).filter(f => f.endsWith('.test.js') && f !== 'mutate.test.js').sort();
  if (!all.length) throw new Error(`no *.test.js files in ${dir}`);
  return [{ name: 'quick', files: all.filter(f => !SLOW.includes(f)) }, { name: 'slow', files: all.filter(f => SLOW.includes(f)) }]
    .filter(st => st.files.length)
    .map(st => ({ name: st.name, files: st.files.map(f => path.join(dir, f)) }));
}

// Run one test file against one page copy. Resolves 'pass', 'fail' or 'timeout'. The file runs in the spawned
// process itself (not under `node --test`), so killing that process stops an endless loop.
function runFile(testFile, htmlFile, limitMs) {
  return new Promise((resolve, reject) => {
    const env = Object.assign({}, process.env, { WAR_HTML: htmlFile });
    delete env.NODE_TEST_CONTEXT;   // set when a test runs this tool; it changes how the file reports
    const child = spawn(process.execPath, ['--test-reporter=dot', testFile], { env, stdio: 'ignore', windowsHide: true });
    let timedOut = false;
    const t = setTimeout(() => { timedOut = true; child.kill(); }, limitMs);
    child.on('error', err => { clearTimeout(t); reject(err); });
    child.on('exit', code => { clearTimeout(t); resolve(timedOut ? 'timeout' : code === 0 ? 'pass' : 'fail'); });
  });
}

// Run a stage's files in turn under one time limit, stopping at the first that does not pass.
async function runStage(files, htmlFile, limitMs) {
  const end = Date.now() + limitMs;
  for (const f of files) {
    const r = await runFile(f, htmlFile, Math.max(1, end - Date.now()));
    if (r !== 'pass') return r;
  }
  return 'pass';
}

async function runMutant(stages, htmlFile, limits) {
  for (let i = 0; i < stages.length; i++) {
    const r = await runStage(stages[i].files, htmlFile, limits[i]);
    if (r !== 'pass') return r === 'fail' ? 'killed' : 'timeout';
  }
  return 'survived';
}

// Time each file on the unmutated page: the quickest runs first from now on, and the sums set the limits.
async function baseline(stages, htmlFile) {
  const times = [];
  for (const stage of stages) {
    const timed = [];
    for (const f of stage.files) {
      const t0 = Date.now();
      if ((await runFile(f, htmlFile, BASELINE_LIMIT_MS)) !== 'pass')
        throw new Error(`the suite does not pass on the unmutated page (${path.basename(f)}); fix that first`);
      timed.push({ f, ms: Date.now() - t0 });
    }
    stage.files = timed.sort((a, b) => a.ms - b.ms).map(x => x.f);
    times.push(timed.reduce((sum, x) => sum + x.ms, 0));
  }
  return times;
}

// Set the status of every mutant in list, running `jobs` of them at once.
async function runPool(list, jobs, outDir, stages, limits, quiet) {
  let next = 0, done = 0;
  async function worker(slot) {
    const file = path.join(outDir, `mutant-${slot}.html`);
    while (next < list.length) {
      const mu = list[next++];
      fs.writeFileSync(file, mu.html);
      mu.status = await runMutant(stages, file, limits);
      done++;
      if (!quiet) process.stdout.write(`\r${done}/${list.length}`);
    }
  }
  await Promise.all(Array.from({ length: Math.min(jobs, list.length) }, (_, s) => worker(s)));
  if (!quiet) process.stdout.write('\n');
}

function isInside(child, parent) {
  const rel = path.relative(parent, child);
  // '..war' is a folder inside parent; only '..' itself or '..\' leaves it
  return rel === '' || (rel !== '..' && !rel.startsWith('..' + path.sep) && !path.isAbsolute(rel));
}

async function main() {
  const o = parseArgs(process.argv.slice(2));
  const html = fs.readFileSync(o.html, 'utf8');
  let mutants = makeMutants(html);
  if (o.only) {
    const unknown = [...o.only].filter(id => id > mutants.length);
    if (unknown.length) throw new Error(`no mutant ${unknown.join(', ')}: this page has ${mutants.length}`);
    mutants = mutants.filter(m => o.only.has(m.id));
  }
  if (o.limit > 0) mutants = mutants.slice(0, o.limit);
  const show = mu => `#${mu.id} line ${mu.line} ${mu.label}: ${JSON.stringify(mu.from)} -> ${JSON.stringify(mu.to)}`;
  if (o.dryRun) {
    for (const mu of mutants) console.log(o.keys ? mu.key : show(mu));
    console.log(`${mutants.length} mutants (dry run, nothing written or run)`);
    return 0;
  }
  if (!o.out) throw new Error('--out <scratch dir> is required');
  if (isInside(o.out, REPO)) throw new Error(`--out must be outside the repo (${REPO}): mutants never go in the checkout`);
  if (o.report && isInside(o.report, REPO)) throw new Error(`--report must be outside the repo (${REPO}): it could overwrite a tracked file`);
  fs.mkdirSync(o.out, { recursive: true });

  const base = path.join(o.out, 'baseline.html');
  fs.writeFileSync(base, html);
  const stages = testStages(o.tests);
  const times = await baseline(stages, base);
  const limits = times.map(ms => stageLimit(ms, o.timeout));
  // A limit the unmutated page cannot meet would count every mutant as caught.
  stages.forEach((st, i) => {
    if (times[i] >= limits[i]) throw new Error(
      `--timeout ${o.timeout} is too short: the ${st.name} stage takes ${(times[i] / 1000).toFixed(1)} s on the unmutated page`);
  });
  const secs = ms => `${Math.round(ms / 100) / 10} s`;
  if (!o.quiet) console.log(stages.map((st, i) => `${st.name} stage: ${secs(times[i])}, limit ${secs(limits[i])}`).join('; '));

  await runPool(mutants, o.jobs, o.out, stages, limits, o.quiet);
  const again = mutants.filter(m => m.status === 'timeout');
  if (again.length) {
    const longer = limits.map(ms => ms * RERUN_FACTOR);
    if (!o.quiet) console.log(`${again.length} timed out; running them again, ${RERUN_JOBS} at a time, limit ${longer.map(secs).join(' and ')}`);
    await runPool(again, RERUN_JOBS, o.out, stages, longer, o.quiet);
  }

  const equiv = loadEquivalents(o.equivalents);
  for (const mu of mutants) if (mu.status === 'survived' && equiv.has(mu.key)) mu.status = 'equivalent';
  const count = st => mutants.filter(m => m.status === st).length;
  const survived = mutants.filter(m => m.status === 'survived');
  const timeouts = mutants.filter(m => m.status === 'timeout');
  const caught = count('killed') + timeouts.length;
  const scored = caught + survived.length;
  const score = scored ? (100 * caught) / scored : 100;
  for (const mu of survived) console.log('SURVIVED ' + show(mu) + '\n  key: ' + mu.key);
  for (const mu of timeouts) console.log('TIMEOUT ' + show(mu) + '\n  key: ' + mu.key);
  console.log(`mutants ${mutants.length} killed ${count('killed')} timeout ${timeouts.length} survived ${survived.length} equivalent ${count('equivalent')} score ${score.toFixed(1)}%`);
  if (o.report) fs.writeFileSync(o.report, JSON.stringify(mutants.map(({ html: _h, ...m }) => m), null, 2));
  return score < o.failUnder ? 1 : 0;
}

if (require.main === module) {
  main().then(code => process.exit(code), err => { console.error('mutate: ' + err.message); process.exit(2); });
}

module.exports = { codeMask, makeMutants, loadEquivalents, stageLimit };

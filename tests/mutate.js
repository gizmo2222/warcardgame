'use strict';
// Mutation testing for warcardgame.html without npm packages.
// Makes one small change at a time (a "mutant") to a scratch copy of the page's inline script, runs the
// test suite against that copy through WAR_HTML, and reports which mutants no test noticed (survived).
// The page in the repo is only read, never written. Usage (PowerShell wrapper: tests\Invoke-Mutation.ps1):
//   node tests\mutate.js --out <scratch dir> [--html <page>] [--limit N] [--jobs N] [--fail-under PCT]
//                        [--report <file.json>] [--dry-run] [--quiet]
// Survivors listed in tests\mutants-equivalent.txt (mutants that cannot change behaviour) are reported as
// equivalent and left out of the score.

const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawn } = require('node:child_process');

const REPO = path.resolve(__dirname, '..');
const TIMEOUT_MS = 60000;

function parseArgs(argv) {
  const o = { html: path.join(REPO, 'warcardgame.html'), out: '', limit: 0, jobs: Math.min(8, os.cpus().length),
    failUnder: 0, report: '', dryRun: false, quiet: false, keys: false,
    equivalents: path.join(__dirname, 'mutants-equivalent.txt') };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i], next = () => { if (i + 1 >= argv.length) throw new Error(`${a} needs a value`); return argv[++i]; };
    if (a === '--html') o.html = path.resolve(next());
    else if (a === '--out') o.out = path.resolve(next());
    else if (a === '--limit') o.limit = parseInt(next(), 10);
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

function testFiles() {
  return fs.readdirSync(__dirname).filter(f => f.endsWith('.test.js') && f !== 'mutate.test.js')
    .map(f => path.join(__dirname, f));
}

// Run the suite against one page copy. Resolves 'pass', 'fail' or 'timeout'.
function runSuite(htmlFile) {
  return new Promise(resolve => {
    const child = spawn(process.execPath, ['--test', '--test-reporter=dot', ...testFiles()],
      { env: Object.assign({}, process.env, { WAR_HTML: htmlFile }), stdio: 'ignore', windowsHide: true });
    const t = setTimeout(() => { child.kill(); resolve('timeout'); }, TIMEOUT_MS);
    child.on('exit', code => { clearTimeout(t); resolve(code === 0 ? 'pass' : 'fail'); });
  });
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
  if ((await runSuite(base)) !== 'pass') throw new Error('the suite does not pass on the unmutated page; fix that first');

  let next = 0, done = 0;
  async function worker(slot) {
    const file = path.join(o.out, `mutant-${slot}.html`);
    while (next < mutants.length) {
      const mu = mutants[next++];
      fs.writeFileSync(file, mu.html);
      const r = await runSuite(file);
      mu.status = r === 'pass' ? 'survived' : r === 'timeout' ? 'timeout' : 'killed';
      done++;
      if (!o.quiet) process.stdout.write(`\r${done}/${mutants.length}`);
    }
  }
  await Promise.all(Array.from({ length: Math.min(o.jobs, mutants.length) }, (_, s) => worker(s)));
  if (!o.quiet) process.stdout.write('\n');

  const equiv = loadEquivalents(o.equivalents);
  for (const mu of mutants) if (mu.status === 'survived' && equiv.has(mu.key)) mu.status = 'equivalent';
  const count = st => mutants.filter(m => m.status === st).length;
  const survived = mutants.filter(m => m.status === 'survived');
  const killed = count('killed') + count('timeout');
  const scored = killed + survived.length;
  const score = scored ? (100 * killed) / scored : 100;
  for (const mu of survived) console.log('SURVIVED ' + show(mu) + '\n  key: ' + mu.key);
  console.log(`mutants ${mutants.length} killed ${killed} survived ${survived.length} equivalent ${count('equivalent')} score ${score.toFixed(1)}%`);
  if (o.report) fs.writeFileSync(o.report, JSON.stringify(mutants.map(({ html: _h, ...m }) => m), null, 2));
  return score < o.failUnder ? 1 : 0;
}

if (require.main === module) {
  main().then(code => process.exit(code), err => { console.error('mutate: ' + err.message); process.exit(2); });
}

module.exports = { codeMask, makeMutants, loadEquivalents };

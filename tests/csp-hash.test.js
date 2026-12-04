'use strict';
// Backlog B2: the CSP allows the inline script by hash. Tests for tests\csp-hash.js, run on scratch copies.
const test = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');
const { scriptText, scriptHash, declared, withHash } = require('./csp-hash');

const TOOL = path.join(__dirname, 'csp-hash.js');
const page = (src, body = 'let a = 1;\n') =>
  `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src ${src}; style-src 'unsafe-inline'">\n<script>${body}</script>\n`;
const sha = text => 'sha256-' + crypto.createHash('sha256').update(text, 'utf8').digest('base64');
function scratch(html) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'war-csp-'));
  const file = path.join(dir, 'page.html');
  fs.writeFileSync(file, html);
  return file;
}
const run = (...args) => spawnSync(process.execPath, [TOOL, ...args], { encoding: 'utf8' });

test('the hash is of the script text with CRLF and CR turned into LF, as the HTML parser does', () => {
  assert.equal(scriptHash(page("'x'", 'a\r\nb\rc\n')), sha('a\nb\nc\n'));
  assert.equal(scriptText(page("'x'", 'é')), 'é');
  assert.equal(scriptHash(page("'x'", 'é')), sha('é'));
});

test('a page with no script, an unclosed one or two scripts is refused', () => {
  assert.throws(() => scriptText('<p>no script</p>'), /no inline <script>/);
  assert.throws(() => scriptText('<script>let a;'), /no inline <script>/);
  assert.throws(() => scriptText('<script>1</script><script>2</script>'), /more than one <script>/);
});

test('withHash replaces only the script-src sources and keeps the other directives', () => {
  const before = page("'unsafe-inline'");
  const after = withHash(before);
  assert.equal(declared(after), `'${sha('let a = 1;\n')}'`);
  assert.equal(after.replace(/'sha256-[^']+'/, "'unsafe-inline'"), before);
  assert.equal(withHash(after), after, 'running it twice changes nothing');
  assert.throws(() => withHash('<script>1</script>'), /no script-src/);
});

test('the CLI writes a stale hash, then reports it up to date', () => {
  const file = scratch(page("'unsafe-inline'"));
  const r = run('--html', file);
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /set script-src 'sha256-/);
  assert.equal(declared(fs.readFileSync(file, 'utf8')), `'${sha('let a = 1;\n')}'`);
  const again = run('--html', file, '--check');
  assert.equal(again.status, 0);
  assert.match(again.stdout, /up to date/);
});

test('--check and --dry-run report a stale hash and write nothing', () => {
  const html = page("'unsafe-inline'");
  const file = scratch(html);
  const c = run('--html', file, '--check');
  assert.equal(c.status, 1);
  assert.match(c.stdout, /stale, page has 'unsafe-inline'/);
  const d = run('--html', file, '--dry-run');
  assert.equal(d.status, 0);
  assert.match(d.stdout, /would set script-src 'sha256-/);
  assert.equal(fs.readFileSync(file, 'utf8'), html);
});

test('the CLI exits 2 on a bad argument or a page it cannot hash', () => {
  assert.equal(run('--nope').status, 2);
  const r = run('--html', scratch('<p>no script</p>'));
  assert.equal(r.status, 2);
  assert.match(r.stderr, /no inline <script>/);
});

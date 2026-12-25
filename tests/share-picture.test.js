'use strict';
// B32: the picture a shared link shows. It is the repo's one file besides the two pages, and the pages never
// load it: only link preview readers fetch it from the address in og:image (tests\security.test.js allows that
// address in that tag only). tools\make-share-picture.py draws it.
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const ROOT = path.join(__dirname, '..');
const FILE = 'warcardgame-share.png';
const MAX_BYTES = 600 * 1024; // WhatsApp's limit, the strictest of the preview readers (docs/research F7)
const pages = ['warcardgame.html', 'index.html'].map(n => [n, fs.readFileSync(path.join(ROOT, n), 'utf8')]);
const meta = (html, key) => (new RegExp(`<meta property="${key}" content="([^"]*)">`).exec(html) || [])[1];

function pngSize(buf) {
  assert.deepEqual([...buf.subarray(0, 8)], [0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A], 'not a PNG');
  assert.equal(buf.toString('latin1', 12, 16), 'IHDR');
  return [buf.readUInt32BE(16), buf.readUInt32BE(20)];
}

test('B32: the share picture is a 1200x630 PNG under 600 KB', () => {
  const buf = fs.readFileSync(path.join(ROOT, FILE));
  assert.ok(buf.length < MAX_BYTES, `${FILE} is ${buf.length} bytes`);
  assert.deepEqual(pngSize(buf), [1200, 630]);
});

test('B32: both pages name that file, with its size and alt text', () => {
  const alt = meta(pages[0][1], 'og:image:alt');
  assert.ok(alt && alt.length >= 20 && alt.length <= 200, `alt text: ${alt}`);
  for (const [name, html] of pages) {
    const url = meta(html, 'og:image');
    assert.ok(url, `${name}: no og:image`);
    assert.equal(path.posix.basename(new URL(url).pathname), FILE, `${name}: og:image names another file`);
    assert.equal(meta(html, 'og:image:width'), '1200', `${name}: og:image:width`);
    assert.equal(meta(html, 'og:image:height'), '630', `${name}: og:image:height`);
    assert.equal(meta(html, 'og:image:alt'), alt, `${name}: og:image:alt`);
    // The picture and the page sit side by side on the site, as they do in the repo
    assert.equal(new URL('warcardgame.html', url).href, meta(html, 'og:url'), `${name}: og:url`);
  }
});

// The drawing tool needs Python with Pillow and the Windows fonts; without them, and in a mutation run (the
// tool does not read the page), these are skipped.
const python = spawnSync('python', ['-c', 'import PIL'], { encoding: 'utf8' });
const skipTool = process.env.WAR_HTML ? 'running against a mutant'
  : python.status !== 0 ? 'no python with Pillow' : false;
const tool = path.join(ROOT, 'tools', 'make-share-picture.py');

test('B32: make-share-picture.py --dry-run writes nothing', { skip: skipTool }, () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'war-share-'));
  try {
    const out = path.join(dir, 'p.png');
    const r = spawnSync('python', [tool, '--out', out, '--dry-run'], { encoding: 'utf8' });
    assert.equal(r.status, 0, r.stderr);
    assert.match(r.stdout, /^would write .*1200x630 PNG, \d+ bytes/);
    assert.ok(!fs.existsSync(out));
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});

test('B32: make-share-picture.py draws the picture into a scratch folder, and again over it', { skip: skipTool }, () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'war-share-'));
  try {
    const out = path.join(dir, 'p.png');
    for (let run = 0; run < 2; run++) {
      const r = spawnSync('python', [tool, '--out', out], { encoding: 'utf8' });
      assert.equal(r.status, 0, r.stderr);
      const buf = fs.readFileSync(out);
      assert.deepEqual(pngSize(buf), [1200, 630]);
      assert.ok(buf.length < MAX_BYTES);
    }
    const bad = spawnSync('python', [tool, '--out', out, '--font', path.join(dir, 'missing.ttf')], { encoding: 'utf8' });
    assert.notEqual(bad.status, 0, 'a missing font must fail');
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
});

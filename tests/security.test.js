'use strict';
// Security guards from overhaul phase 4 (ids in docs/overhaul-findings.md). The page takes no input from
// outside itself: no URL, storage, messages or network. These tests keep it that way, so the innerHTML
// sinks only ever see constants (P4-1), and check the page's Content-Security-Policy (P4-2).
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const ROOT = path.join(__dirname, '..');
const page = fs.readFileSync(path.join(ROOT, 'warcardgame.html'), 'utf8');
const redirect = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const script = page.slice(page.indexOf('<script>'), page.indexOf('</script>'));
const { scriptHash } = require('./csp-hash');

function csp(html) {
  const m = /<meta\s+http-equiv="Content-Security-Policy"\s+content="([^"]+)"/i.exec(html);
  if (!m) return null;
  return Object.fromEntries(m[1].split(';').map(d => d.trim()).filter(Boolean)
    .map(d => { const [name, ...vals] = d.split(/\s+/); return [name, vals]; }));
}

test('P4-2: the page sets a CSP that loads nothing from outside the file', () => {
  const p = csp(page);
  assert.ok(p, 'no Content-Security-Policy meta tag in warcardgame.html');
  // A meta CSP only governs what is parsed after it
  assert.ok(page.indexOf('Content-Security-Policy') < page.indexOf('<link'), 'the CSP must come before the icon link');
  assert.ok(page.indexOf('Content-Security-Policy') < page.indexOf('<style>'), 'the CSP must come before the styles');
  assert.deepEqual(p['default-src'], ["'none'"]);
  // B2: the one inline script runs by its hash, so an injected script would not (tests\Update-CspHash.ps1)
  assert.deepEqual(p['script-src'], [`'${scriptHash(page)}'`], 'stale script hash: run tests\\Update-CspHash.ps1');
  assert.deepEqual(p['style-src'], ["'unsafe-inline'"]);
  assert.deepEqual(p['img-src'], ['data:']);
  assert.deepEqual(p['base-uri'], ["'none'"]);
  assert.deepEqual(p['form-action'], ["'none'"]);
});

test('P4-2: the redirect page sets a CSP too', () => {
  const p = csp(redirect);
  assert.ok(p, 'no Content-Security-Policy meta tag in index.html');
  assert.deepEqual(p['default-src'], ["'none'"]);
  assert.deepEqual(p['img-src'], ['data:']);
});

// B32: the page's own web address, and its link preview picture, which the page never loads (so the CSP stays
// as it is). These exact tags are the only place an https address may appear.
const SITE = 'https://gizmo2222.github.io/warcardgame/';
const SHARE_TAGS = [
  `<meta property="og:url" content="${SITE}warcardgame.html">`,
  `<meta property="og:image" content="${SITE}warcardgame-share.png">`,
  `<link rel="canonical" href="${SITE}warcardgame.html">`,
];

test('B32: both pages name the page and its picture by full address, once each, in these tags only', () => {
  for (const [name, html] of [['warcardgame.html', page], ['index.html', redirect]]) {
    for (const tag of SHARE_TAGS)
      assert.equal(html.split(tag).length - 1, 1, `${name}: ${tag}`);
    assert.equal(html.split(SITE).length - 1, SHARE_TAGS.length, `${name}: the site address appears elsewhere`);
    assert.equal(html.split('rel="canonical"').length - 1, 1, `${name}: one canonical link`);
  }
});

test('P4-2: neither page links to another host', () => {
  for (const [name, full] of [['warcardgame.html', page], ['index.html', redirect]]) {
    const html = SHARE_TAGS.reduce((h, tag) => h.split(tag).join(''), full);
    for (const m of html.matchAll(/\b(?:src|href)\s*=\s*["']([^"']*)["']/gi))
      assert.match(m[1], /^(data:|#|warcardgame\.html$)/, `${name} loads ${m[1]}`);
    assert.doesNotMatch(html, /@import|url\(|https?:\/\//i, `${name} refers to an outside resource`);
  }
});

test('P4-1: the script reads no input from outside the page and runs no strings as code', () => {
  const banned = ['location', 'document.cookie', 'localStorage', 'sessionStorage', 'indexedDB', 'postMessage',
    'onmessage', 'fetch(', 'XMLHttpRequest', 'WebSocket', 'EventSource', 'eval(', 'Function(', 'document.write',
    'window.open', 'import('];
  for (const word of banned) assert.ok(!script.includes(word), `the script uses ${word}`);
  // Only the page's own controls are listened to: no 'message', 'hashchange', 'storage' or 'popstate'
  for (const m of script.matchAll(/addEventListener\(\s*'([^']+)'/g))
    assert.ok(['click', 'keydown', 'input', 'change'].includes(m[1]), `the script listens for ${m[1]}`);
  // B3: the one 'input' listener is the speed slider's
  const inputs = [...script.matchAll(/getElementById\('([^']+)'\)\.addEventListener\(\s*'input'/g)].map(m => m[1]);
  assert.deepEqual(inputs, ['speed-slider']);
  assert.equal([...script.matchAll(/addEventListener\(\s*'input'/g)].length, 1);
  // B5b: the one 'change' listener is the rules menu's select
  const changes = [...script.matchAll(/getElementById\('([^']+)'\)\.addEventListener\(\s*'change'/g)].map(m => m[1]);
  assert.deepEqual(changes, ['rules-select']);
  assert.equal([...script.matchAll(/addEventListener\(\s*'change'/g)].length, 1);
});

test('B19, B20: sound is synthesized only: no audio files, no media elements, no microphone', () => {
  for (const word of ['new Audio', 'decodeAudioData', 'createMediaElementSource', 'createMediaStreamSource',
    'getUserMedia', 'audioSession', '<audio'])
    assert.ok(!page.includes(word), `the page uses ${word}`);
  // The AudioContext is made in one place, the sound switch's handler
  assert.equal([...script.matchAll(/new AC\(\)|new (?:webkit)?AudioContext/g)].length, 1);
  // B20: the only Web Audio nodes are a noise buffer, its sources, filters and gains: no oscillators
  const made = new Set([...script.matchAll(/audio\.(create\w+)/g)].map(m => m[1]));
  assert.deepEqual([...made].sort(), ['createBiquadFilter', 'createBuffer', 'createBufferSource', 'createGain']);
});

// B27: what search engines and link previews read. index.html carries its own copy, because a preview
// reader does not follow its meta refresh. The icon is drawn in the file, so img-src data: covers it.
test('B27: both pages carry the same description, preview text and a 48x48 PNG icon', () => {
  const meta = (html, attr, key) => (new RegExp(`<meta ${attr}="${key}" content="([^"]*)">`).exec(html) || [])[1];
  const description = meta(page, 'name', 'description');
  assert.ok(description && description.length <= 160, `description: ${description}`);
  for (const [name, html] of [['warcardgame.html', page], ['index.html', redirect]]) {
    assert.equal(meta(html, 'name', 'description'), description, `${name}: description`);
    assert.equal(meta(html, 'property', 'og:description'), description, `${name}: og:description`);
    assert.equal(meta(html, 'property', 'og:type'), 'website', `${name}: og:type`);
    assert.equal(meta(html, 'property', 'og:title'), 'War, the card game', `${name}: og:title`);
    const icons = [...html.matchAll(/<link rel="icon" href="([^"]*)">/g)].map(m => m[1]);
    assert.equal(icons.length, 1, `${name}: one icon link`);
    const png = Buffer.from(/^data:image\/png;base64,([A-Za-z0-9+/]+=*)$/.exec(icons[0])[1], 'base64');
    assert.deepEqual([...png.subarray(0, 8)], [0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A], `${name}: icon is not a PNG`);
    assert.equal(png.toString('latin1', 12, 16), 'IHDR');
    assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [48, 48], `${name}: icon size`);
  }
  assert.equal(redirect.match(/<link rel="icon" href="([^"]*)">/)[1], page.match(/<link rel="icon" href="([^"]*)">/)[1]);
});

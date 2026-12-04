'use strict';
// The page's Content-Security-Policy allows its one inline script by hash (backlog B2), not by
// 'unsafe-inline'. Any edit to the script changes the hash, so this tool recomputes it.
// Usage (PowerShell wrapper: tests\Update-CspHash.ps1):
//   node tests\csp-hash.js [--html <page>] [--check | --dry-run]
// With no switch it writes the new hash into the page's CSP meta tag when it differs.
// --check exits 1 when the hash in the page is stale; --dry-run prints what it would change.

const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');

// A meta CSP must name the script in a script-src directive of the page's CSP meta tag.
const META = /(<meta\s+http-equiv="Content-Security-Policy"\s+content="[^"]*\bscript-src\s+)([^;"]*)/i;

// The browser hashes the script element's text: everything between <script> and </script>, as UTF-8,
// after the HTML parser has turned CRLF and lone CR into LF.
function scriptText(html) {
  const open = html.indexOf('<script>');
  const close = html.indexOf('</script>', open);
  if (open < 0 || close < 0) throw new Error('no inline <script> in the page');
  if (html.indexOf('<script', close) >= 0) throw new Error('more than one <script> in the page: hash each one');
  return html.slice(open + '<script>'.length, close).replace(/\r\n?/g, '\n');
}

function scriptHash(html) {
  return 'sha256-' + crypto.createHash('sha256').update(scriptText(html), 'utf8').digest('base64');
}

// The script-src sources the page declares now, as written.
function declared(html) {
  const m = META.exec(html);
  if (!m) throw new Error('no script-src in the page\'s Content-Security-Policy meta tag');
  return m[2].trim();
}

function withHash(html) {
  declared(html);
  return html.replace(META, (_, head) => `${head}'${scriptHash(html)}'`);
}

function main(argv) {
  let html = path.join(__dirname, '..', 'warcardgame.html'), mode = 'write';
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--html' && i + 1 < argv.length) html = path.resolve(argv[++i]);
    else if (argv[i] === '--check') mode = 'check';
    else if (argv[i] === '--dry-run') mode = 'dry-run';
    else throw new Error(`unknown argument: ${argv[i]}`);
  }
  const page = fs.readFileSync(html, 'utf8');
  const want = `'${scriptHash(page)}'`, have = declared(page);
  if (have === want) { console.log(`csp-hash: up to date (${want})`); return 0; }
  if (mode === 'check') { console.log(`csp-hash: stale, page has ${have}, script is ${want}`); return 1; }
  if (mode === 'dry-run') { console.log(`csp-hash: would set script-src ${want} in ${html} (was ${have})`); return 0; }
  fs.writeFileSync(html, withHash(page));
  console.log(`csp-hash: set script-src ${want} in ${html}`);
  return 0;
}

if (require.main === module) {
  try { process.exit(main(process.argv.slice(2))); } catch (e) { console.error('csp-hash: ' + e.message); process.exit(2); }
}

module.exports = { scriptText, scriptHash, declared, withHash };

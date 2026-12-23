# Discovery and keeping: how people find, share and keep a page like this (Q6, Q4)

Model: Sonnet 5.6. Date: 2026-12-23. Pages opened: 43 (34 documentation and article pages, 9 rival War pages),
plus the Wikipedia API. Searches run: 4 web searches, 513 suggest-feed requests (0 errors). No browser or
device tests.

## Findings

Strength: pattern = 3+ independent sources, some = 2, single = 1.

- F1 (single feed, large sample) War searchers add "rules/how to" (51 of 503 strings), "online" (12), "two/2
  player" (10-11), "kids/child" (9-10), "printable/pdf" (6), "math" (6), "app/download" (5-6), "free" (4),
  "offline" (1), "unblocked" 0, "no ads" 0, "vs computer" 0. [S1]
- F2 (single) Rules questions dominate: 3 or more players (21 of 388 strings), luck or strategy (15), jokers
  (11), aces (15), whether and when it ends (7, e.g. "does war card game ever end"). [S1]
- F3 (single) The UK name "Battle" is no search handle: all base completions of "battle card game" are
  video-game card battlers. US and UK lists were nearly identical (24 of 27 War queries), so the feed cannot
  separate the UK. [S1]
- F4 (single proxy) War's Wikipedia views: 148,388 (2024), 106,095 (2025). Beggar-my-neighbour is 25-35% of
  War; Old Maid, Go Fish, Snap and others dip in Sep-Nov and peak in Dec-Jan and summer (school holidays). All
  totals fell, so do not read the fall as demand. [S2]
- F5 (pattern) Our two pages have no description, link-preview tags or real icon. Of 9 rival War pages: meta
  description 9, og:title 8, og:image 8, canonical 8, touch icon 5, manifest 4. [S3-S11]
- F6 (single, Apple) Apple Messages previews do not follow a meta redirect, so sharing the short root address
  shows nothing from warcardgame.html unless index.html has its own tags. Google does treat an instant meta
  refresh as a permanent redirect, so the redirect is fine for search. [S12, S13]
- F7 (some) WhatsApp wants og:image as an absolute URL, under 600 KB, at least 300 px wide, 4:1 or less;
  ogp.me lists og:url and og:image as required; Google advises absolute canonicals (ours is relative).
  A 1200x630 PNG under 600 KB fits WhatsApp, LinkedIn and Apple. [S14-S17]
- F8 (single, repo) `tests\security.test.js` (P4-2) fails on any `https://` text in either page, so canonical,
  og:url and og:image need a test change and a second image file. [S18]
- F9 (pattern) Add to home screen needs no manifest: Chrome installs any page, iOS 26 opens every Home Screen
  site as a web app. Our `default-src 'none'` would block a manifest anyway. [S19-S23]
- F10 (some) Offline caching cannot be done in one file: a service worker needs a same-origin http(s) script
  file, and our hash-only script-src blocks it. GitHub Pages sends max-age=600. [S24, S25, S26]
- F11 (single each, weak) A saved copy is a poor "keep" route on phones: the iPhone Files preview runs no
  script (one vendor test); Android opening is unreliable (one vendor post). We have no `<noscript>`, so such
  a preview shows a dead board. [S27, S28]
- F12 (single) A QR code for a class is already in Chrome ("Create QR code", downloadable). [S29]

## Candidates

Smallest fix first. "Missing/partly/exists" is against brief.md and the two pages.

1. Add `<meta name="description">` to both pages (about 80 characters: War online against the computer, free,
   no ads). No test change. Missing. F5, F7.
2. Fuller `<title>` on both pages, e.g. "War card game - play free online against the computer". Partly
   ("War - Card Game"). F1, F5.
3. Add og:title, og:description, og:type, og:site_name to both pages. No URL, so tests pass; index.html needs
   them as much as the game page. Missing. F5, F6.
4. Say "Ace is high" in Rules in use; consider one line "one player against the computer". Ace-high is stated
   nowhere (missing). Ending (round limit line) and luck (fair note) already exist. F2.
5. Real icon in place of `data:,`: PNG as base64, or a fully percent-encoded SVG, so no literal `http://`
   trips the test. Missing. F5. Add a data: apple-touch-icon only after a real iPhone test.
6. `<noscript>` line: "This game needs a browser that runs scripts." Missing. F11.
7. Absolute canonical + og:url + og:image (second file, 1200x630 PNG, under 600 KB, no text in it). Needs
   Nick's decision (one-file rule) and a test allowlist for the page's own address. Missing. F7, F8.
8. Not a file change: check in Search Console whether the live page is indexed. Not checked here.

Do not build:
- Web app manifest: blocked by the CSP, and home screen works without it. F9.
- Service worker or offline cache: needs a second script file and a looser CSP. F10.
- Game structured data: Google's software-app result needs a rating or review, which we must not invent; a
  GitHub Pages subdirectory also cannot set its own site name or search favicon. [S30-S32]
- QR code in the page: the browser does it. F12.
- Share button: browsers have one; it would need the address written into the script and a test change. The
  one gap is a home-screen window with no toolbar. [S33, S34]
- Renaming to "Battle", or "unblocked"/"offline" wording to catch searches: no demand seen. F1, F3.
- A sibling game for traffic (Q4): demand gives no reason. Beggar-my-neighbour has 143 strings, 0 with kids
  words, and fewer views; Go Fish and Old Maid are bigger but involve choices, and Snap is a reflex game. F4.

## Detail

### Suggest feed
Base phrase plus a to z. War family: "war card game", "battle card game", "card game war", US and GB (en).
Others: the local name in GB/US, FR, DE, PL. Counts are unique strings, matched by word; they show what the
feed offers, not search volume. This fills the gap in old notes: market.md F13 (no volume figures).

| Family | Strings | online | rules | kids |
|---|---|---|---|---|
| War (3 bases) | 503 | 12 | 51 | 10 |
| Beggar-my-neighbour | 143 | 2 | 17 | 0 |
| Snap | 189 | 6 | 32 | 8 |
| Old Maid | 192 | 4 | 25 | 9 |
| Go Fish | 197 | 8 | 26 | 13 |
| Bataille (fr) | 233 | 9 | 16 | 7 |
| Krieg (de) | 11 | 0 | 3 | 1 |
| Wojna (pl) | 166 | 7 | 7 | 3 |

Top completions of "war card game" (same US and GB): rules, how to play, rules 2 players, online, 3 players,
rules 3 players, for kids, instructions, 2 players. No sibling had "unblocked" or "offline".

### Wikipedia views, January to November each year

| Article | 2024 | 2025 | 2026 |
|---|---|---|---|
| en War | 137,472 | 98,884 | 60,113 |
| en Beggar-my-neighbour | 34,380 | 34,135 | 19,860 |
| en Snap | 32,773 | 30,450 | 20,083 |
| en Old maid (card game) | 87,197 | 84,686 | 48,515 |
| en Go Fish | 169,458 | 147,241 | 86,128 |
| fr Bataille | 28,211 | 44,269 | 32,358 |
| pl Wojna | 41,685 | 24,328 | 10,355 |
| nl Oorlogje | 4,702 | 4,229 | 1,755 |
| ru Пьяница | 91,187 | 60,630 | 26,317 |
| ja 戦争 | 17,356 | 12,537 | 7,409 |
| it Straccia camicia | 29,773 | 11,579 | 10,822 |

Season, month average as an index (100 = mean): fr Bataille Jul 140, Aug 153, Dec 124, Sep 64; en Snap Dec
124, Jan 128; en Go Fish Jul 123, Aug 122, Dec 127; pl Jan 161. en War: Sep-Nov 73-77, Jan-Feb 108-129 (its
March figure is inflated by one month, Mar 2024). The German War article has few readers (Leben und Tod,
about 60-180 a year).

### What a shared link needs
- Title: every page needs a concise, descriptive one; no fixed limit, truncated by device. [S35]
- Description: Google mostly takes snippets from page text and only sometimes the meta tag. [S36] Without
  script the served page holds a heading, labels, the rule-set names and the fair note; the rules list is
  empty until script runs.
- Apple: "Link previews do not follow meta redirects, nor run JavaScript". Images at least 900 px wide, icons
  square and at least 108 px, page at most 1 MB (ours is about 43 KB). [S12]
- WhatsApp: tags in the head within the first 300 KB; description of about 80 characters is enough. [S14]
  Facebook reads Open Graph within the first 1 MB and takes jpeg, gif or png. [S37, S38]
- Slack reads Open Graph and Twitter card tags. [S39] LinkedIn asks for 1200x627, at most 5 MB. [S17]
- A data: URI cannot serve as og:image, since the crawler needs an absolute URL. A second file that the page
  itself never loads does not touch the CSP.
- og:image on the rivals: 7 absolute, 1 root-relative.

### What is missing from the two files
warcardgame.html head: charset, viewport, CSP, title "War - Card Game", `data:,` icon. No description, Open
Graph, canonical, touch icon, theme-color or noscript. index.html: CSP, instant meta refresh, relative
canonical, empty icon, same title, a "Play War" link. No description or Open Graph.

### Keeping it, by device

| Route | Works today | Note |
|---|---|---|
| Chrome, computer and Chromebook: "Install page as app" | yes, any site [S19] | still needs network |
| iPhone/iPad: Share > Add to Home Screen > Open as Web App | yes [S20, S21] | icon is generic without one |
| Android Chrome install prompt | prompt needs a manifest [S22, S23] | a plain shortcut was not checked |
| Firefox desktop install | no manifest install [S22] | |
| Save the file, open on Windows/Mac/Chromebook | likely, NOT tested | "Save page as" vs the CSP hash untested |
| Save the file, iPhone Files | no script [S27] | |
| Save the file, managed Chromebook | may be blocked | snippet only, see Not reached |
| Offline cache | no | F10 |

CSP: manifest-src falls back to default-src, so even a data: manifest is blocked without a new directive
[S40]; img-src governs icons, so data: icons are allowed [S41]. GitHub Pages has a soft limit of 100 GB a
month [S26]. Web Share works in most current browsers but not desktop Firefox [S34], needs HTTPS and a click
[S33].

Offline as a selling point (builds on old notes: direct-web.md): two rival pages claim play offline after a
first visit. One suggest string in 503 asks for it, so this is a low priority. No contradiction found with
market.md or direct-web.md.

## Not reached

- help.linewize.com, "block local html files on managed devices": 403. Snippet only.
- discussions.apple.com/thread/251419258: loaded, post text not in the HTML. Snippet only.
- X card documentation: docs.x.com page 404, developer.x.com page not useful. X card rules unconfirmed.
- docs.slack.dev/robots/: 404. Discord: no documentation checked.
- Google Workspace admin URL-blocking help: opened, nothing about file://.
- Whether a data: URI works as apple-touch-icon on iOS: not confirmed either way.
- Live page not fetched (kept the project address out of requests). No device or browser tests. Sitemap and
  robots rules not studied.

## Sources

All opened 2026-12-23. Dates are publication dates where the page showed one, else "undated".

- S1 https://suggestqueries.google.com/complete/search - Google suggest feed (client=firefox) - live
- S2 https://wikimedia.org/api/rest_v1/metrics/pageviews/ - monthly views, user traffic - Jan 2024 to Nov 2026
- S3 https://2player.gg/war-online/ - rival War page, static head - undated
- S4 https://cardgames.io/war/ - same - undated
- S5 https://fastplaygames.com/games/war-card - same - undated
- S6 https://gamesvora.com/games/war - same - undated
- S7 https://playboarded.com/games/war_cards/ - same - undated
- S8 https://playboardgames.org/play/war - same - undated
- S9 https://vipgames.com/war - same - undated
- S10 https://www.cardzmania.com/War - same - undated
- S11 https://www.onlinesologames.com/war - same - undated
- S12 https://developer.apple.com/documentation/technotes/tn3156-create-rich-previews-for-messages - Apple
  technote (read as its JSON) - undated
- S13 https://developers.google.com/search/docs/crawling-indexing/301-redirects - Google, redirects - undated
- S14 https://developers.facebook.com/documentation/business-messaging/whatsapp/link-previews - WhatsApp -
  undated
- S15 https://ogp.me/ - Open Graph protocol - undated
- S16 https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls - Google,
  canonical - undated
- S17 https://www.linkedin.com/help/linkedin/answer/a521928 - LinkedIn help - "3 years ago"
- S18 F:/dev/warcardgame/tests/security.test.js - this repo - current
- S19 https://support.google.com/chrome/answer/9658361 - Chrome help, install page as app - undated
- S20 https://webkit.org/blog/17333/webkit-features-in-safari-26-0/ - WebKit blog, Safari 26 - 2025-09-15
- S21 https://support.apple.com/guide/iphone/open-as-web-app-iphea86e5236/ios - iPhone guide - undated
- S22 https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_installable - MDN
- S23 https://web.dev/articles/install-criteria - Chrome install criteria - undated
- S24 https://developer.mozilla.org/en-US/docs/Web/API/ServiceWorkerContainer/register - MDN
- S25 https://pages.github.com/ - response headers only (Cache-Control)
- S26 https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits - GitHub docs
- S27 https://hostsmith.net/blog/open-html-file-on-iphone/ - vendor blog, one test on iOS 27.0.1 - 2026-11-11
- S28 https://dev.to/trydroply/open-an-html-file-on-android-3jpf - vendor post - 2026-12-06
- S29 https://support.google.com/chrome/answer/10051760 - Chrome help, QR code - undated
- S30 https://developers.google.com/search/docs/appearance/structured-data/software-app - Google - undated
- S31 https://developers.google.com/search/docs/appearance/favicon-in-search - Google - undated
- S32 https://developers.google.com/search/docs/appearance/site-names - Google - undated
- S33 https://developer.mozilla.org/en-US/docs/Web/API/Navigator/share - MDN
- S34 https://raw.githubusercontent.com/Fyrd/caniuse/main/features-json/web-share.json - caniuse data
- S35 https://developers.google.com/search/docs/appearance/title-link - Google - undated
- S36 https://developers.google.com/search/docs/appearance/snippet - Google - undated
- S37 https://developers.facebook.com/docs/sharing/webmasters/ - Facebook sharing - undated
- S38 https://developers.facebook.com/documentation/sharing/webmasters/web-crawlers/ - Meta crawlers - undated
- S39 https://docs.slack.dev/messaging/unfurling-links-in-messages - Slack - undated
- S40 https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/manifest-src
- S41 https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/img-src

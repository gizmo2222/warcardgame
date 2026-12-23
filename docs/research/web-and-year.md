# War in the browser today, and the last twelve months

Model: Claude Sonnet 5.6. Date: 2026-12-23. Pages opened: 44. Searches: 27 web searches and 8 autocomplete queries.
The search tool is US-only and is not Google, so its order is not what a parent in the UK sees.
No page was rendered in a browser: features come from page text and source. Phone layout was not seen.

## Findings
- F1 (pattern) 15 playable War or near-War pages opened. 7 are not in old notes: direct-web.md (S1-S7). One was
  created 2026-11-17: one HTML file on GitHub Pages, the closest peer (S7).
- F2 (pattern) Free and no sign-up are normal. 10 of 15 showed no ad or ad-consent script in their HTML, so
  "no ads" alone does not set this page apart. Auto play: 6 of 15. A speed control: 6 of 15 (S1-S16).
- F3 (some) Math War is no longer unique: one page has Sum War, Product War and an optional "pick your total"
  quiz (S2). This contradicts old notes: direct-web.md F15, which rested on search snippets.
- F4 (pattern) Tapping your own deck flips on 3 pages (S1, S2, S3). Here it does nothing (brief.md).
- F5 (pattern) Two players on one device: 3 of 15 (S2, S4, S12).
- F6 (pattern) 4 pages offer a way to end sooner: first to 10 battles, 3 or 5 minutes, "Skip to end",
  fast-forward, flip cap, round limit (S1, S2, S7, S11). This page has Quick and a 500 limit, no "finish now".
- F7 (some) Two pages give the player a choice: hold 3 and pick one, the default (S7); "peek, then keep on top
  or send to bottom", once a game, behind a rewarded ad (S2). Neither shows any sign of how many people like it.
- F8 (pattern) 5 pages say something about fairness: pure luck, no difficulty, or difficulty does not change
  the deal (S1, S3, S4, S8, S12). This page's fair line already does this.
- F9 (pattern) Of 16 War pages with source checked (15 plus a beta): 15 have a meta description, 14 have
  og:title and og:image, 13 have JSON-LD. This page has no description or og tags and an empty icon
  (`href="data:,"`); its CSP already allows `img-src data:`.
- F10 (single, official) Google shows one favicon per hostname, so a project page in a subfolder cannot have its
  own in results. A real icon would still help tabs and bookmarks (S27).
- F11 (some) Autocomplete for "war card game " offers rules, how to play, online, for kids, 2-4 players.
  "card game war unblocked" returned nothing; "battle card game " (US, GB) mostly means other games (S17).
- F12 (some) Less search traffic reaches small sites. AI Overviews cut organic clicks 39.8% in a field experiment
  with 1,065 users (S24); small publishers lost 60% of search referrals in two years (S25). Neither is about
  games. A shared link matters more, which raises F9.
- F13 (single, official) Google in 2026: 5 spam and 4 core updates, another core update announced for January
  2027; new back-button-hijacking rule; spam rules now cover AI answers; FAQ rich results removed. Nothing
  found that targets a one-page game without ads (S18-S21).
- F14 (single, official) Safari 27.0 (17 Sep) and 27.3 (14 Dec) add features; nothing read breaks a page like
  this. The iOS 27 audio crackle found needs an open microphone, which this page never uses (S22, S23, S28).
- F15 (single) GitHub Pages: no 2026 change found. Limits: 100 GB a month (soft), not for running a business (S26).
- F16 (some) Six US states passed classroom screen-time laws in 2026, and Los Angeles schools restricted use in
  early grades (S29, S30). On school filters and github.io: nothing authoritative found.
- F17 (some) War pages closing or changing price in the last twelve months: found nothing.

## Candidates
- C1 Meta description, og:title, og:description, in the file, no URL needed. missing. F9, F12.
- C2 A real favicon as a data: URI (card or suit, PNG or SVG). missing (the link is empty). F9, F10.
- C3 og:image preview picture: do not build inside the one file; it needs an image at an absolute URL, so a
  second file. Owner's call if the one-file rule may bend. missing. F9.
- C4 Tap or click your own deck to flip, keeping the Flip button for keyboard and screen reader. missing. F4.
- C5 "Finish game" that plays out the rest at once. missing (brief row R18). F6.
- C6 Pass-and-play or two buttons on one screen. missing (brief row R16). F5.
- C7 A small choice for the player. missing. F7. Caution: peek-and-bury helps only the player, which breaks the
  fair line unless the CPU gets it too; either form needs a new balance run. Design question, not a quick build.
- C8 Math War "what is your total?" before the cards are compared. missing (Math War exists). F3. One page only.
- C9 Confirm before New Game. missing (brief row R12). One page asks "Start over with a fresh shuffle?" (S1).
- C10 FAQ markup for rich results: do not build; Google no longer shows them. F13.
- C11 Forcing sound through the iPhone silent switch: do not build; the switch is the family's mute.
- C12 Rewarded-ad powers, saved stats, room-code online play: do not build (brief D list; no storage, no network).
- C13 Wording aimed at "unblocked" searches: do not build; no autocomplete demand seen. F11.

## Detail

### The War pages (all opened 2026-12-23)
"Ads" means ad or ad-consent script names in the fetched HTML; ads injected later would be missed.

| Page | Rules as stated | Speed / auto | Ads | Sound | 2P same device | Better than this page |
|---|---|---|---|---|---|---|
| gamereadygo S1 | 3 down; short player keeps a card to flip; Classic, first to 10, 3 min | slow/normal/fast, auto | analytics only | yes | not seen | tap deck, "Skip to end", confirm New game, saves game |
| mathbrain S2 | War, Sum War, Product War (no face cards); Short or Full | 1x/2x/4x, auto, fast-forward | yes, plus rewarded | yes | yes, deck at top | two players, sum quiz, teacher share and embed, ages 6+ |
| tableturn S3 | 3 down; last card face up; win all 52 | auto, no speed seen | none | call in code | not seen | tap deck; says real games often take 20+ minutes |
| mymp S4 | not real War: point per flip, first to 7, ties score nothing | none seen | none | none seen | yes | rooms with code |
| barfinder S5 | 1-4 decks, one pass, most cards wins | none seen | analytics only | none seen | own phones | short fixed length |
| best.free S6 | win all 52; one click resolves a war | none seen; P pauses | none | none seen | no | embed code |
| one-file GitHub Pages S7 | pick 1 of 3 (default) or Classic; round limit | slow/normal/fast/instant, auto | none | music, volume | no | the choice; music; online friend |
| cardgames.io S9 | beta, "not ready for playing"; not counted in the 15 | speed setting | yes | - | - | nothing yet |
| cardzmania S10 | 2-12 players, solo or teams | not seen | none | not seen | no | many players, chat; title says "No ads" |
| playboardgames S11 | Standard or Short war | 4 speeds, auto | analytics only | toggle | not seen | invite link |
| gamesvora S13 | 3 down; pot shuffled; cap none/50/100/250 | speed, auto | yes | none seen | not seen | choose the cap |
| vipgames S14 | leaderboard, private tables | not seen | yes | not seen | no | online tables |
| 2player.gg S12 | same device (default), computer, friend room | computer reply speed | none | none seen | yes | fairness stated next to difficulty |
| playboarded S15 | turn-based, 1 down | none | yes | none seen | not seen | bot levels |
| onlinesologames S16 | pot shuffled once | not seen | consent script | none seen | no | nothing seen |
| fastplay S16 | page dated 2026-03-13 | not seen | tag manager | none seen | no | offline install |

- Sign-up: none of the pages asked for one in the text read; I did not click through any lobby or game.
- This page is ahead on: speed range 1-10x, six rule sets with a "Rules in use" list, stated screen reader and
  keyboard support, no analytics. The others' accessibility was not tested (some honour reduced motion).
- Phone: mathbrain has 5 media queries including landscape; tableturn says "Turn your phone sideways to play
  full screen" ([S3](https://tableturngames.com/war)); the one-file peer handles short screens (max-height 560).

### Quotes
- "There is nothing to decide and nothing to remember, which is exactly the point." - a War page's own copy
  ([S11](https://playboardgames.org/play/war)). Set it against the 127 of 999 reviews in brief.md.
- "They do not change the shuffled deal, card order or odds" ([S12](https://2player.gg/war-online/)).
- "A 4-year-old has the same chance of winning as an adult" ([S8](https://rarepike.com/war/for-kids/)). The
  same guide, dated 2026-03-19, suggests face-up play without wars at 3-4 and a 10-15 minute timer at 4-5.

### The last twelve months, by date
- 2026-01-06 Google drops the practice-problem rich result (S18).
- 2026-03 to 12 Spam updates: 24 Mar, 24 Jun, 18 Aug, 24 Sep, 8 Dec. Core updates: 27 Mar, 21 May, 10 Nov,
  24 Nov; on 16 Dec, one announced for January 2027 (S19).
- 2026-03-17 Small publishers (1k-10k daily views): search referrals -60% in two years; large -22% (S25).
- 2026-04-03 (revised 17 Jun) AI Overviews experiment; zero-click searches +34.5% (S24, reported 1 Jul).
- 2026-04-13 Back-button hijacking policy, enforced from 15 Jun; FAQ added to it 23 Nov (S20, S18).
- 2026-05 FAQ rich results removed (8 May, docs gone 15 Jun); 15 May spam rules cover AI answers (S18).
- 2026-05-15 Six states had enacted screen-time laws, plus LAUSD; e.g. Iowa 60 minutes a day, grades K-5 (S30, S29).
- 2026-08-28 and 10-27 Favicon docs: BMP, GIF, ICO, PNG, JPEG, PPM, TIFF listed; SVG is not (S18, S27). So PNG
  is the safer choice for C2.
- 2026-09-17 Safari 27.0: fully stylable `<select>`; `ariaNotify` for screen reader messages (S22).
- 2026-12 (date not in page data) UK: under-16 social media account ban exempts online games (S31).
- 2026-12-04 Yahoo! Kids Japan, a children's portal with games, closed after 29 years (S32).
- 2026-12-14 Safari 27.3: `closedby` on dialogs, `popover="hint"` (S23). This page's end screen is a div with
  role="dialog", so `closedby` does not apply.
- 2026-12-14 Price change: Microsoft Solitaire ad-free now $19.99 a year, said to be double the 2013 price (S33).
- Google Play: a 2026 families change about anonymous chat apps (snippet only). It does not reach a web page.
- A built-in War game in Google's search page: none found (snippet only; solitaire remains).
- Web features newly in Baseline 2026 (field-sizing, `:open`, container style queries, `contrast-color()`):
  none is needed by this page (S34).

## Not reached
- https://www.moddb.com/games/war1 (403) - a War listing.
- https://stateline.org/2026/12/17/school-screen-time-laws-are-evolving-from-how-much-to-what-kind-of-content/ (403)
  - whether December 2026 laws name classroom games.
- https://www.ecs.org/addressing-classroom-screen-time-beyond-cell-phones/ (403) - state law tally.
- https://www.itv.com/news/2026-12-07/about-200-online-platforms-expected-to-be-banned-for-under-16s (no response).
- https://chartbeat.com/resources/articles/pageviews-down-ai-impact/ (no response) - size breakdown at source.
- Rendered phone layout of every page: no browser tool allowed.

## Sources
url - what it is - date published - all opened 2026-12-23
- S1 https://gamereadygo.com/games/war-card-game/ - War page and its script - not stated
- S2 https://mathbrainbreak.com/games/war-card-game/ (and /play/war-card-game) - War page, app - not stated
- S3 https://tableturngames.com/war - War page - not stated
- S4 https://mympgames.com/play/war-cards - War-like page - not stated
- S5 https://barfinder.com/play/solo/war - War page - not stated
- S6 https://best.free/games/war/ - War page - not stated
- S7 https://27macska.github.io/war/ (and war.html; repository on github.com) - one-file War - 2026-11-17 (repo)
- S8 https://rarepike.com/war/ and https://rarepike.com/war/for-kids/ - guide with ads - 2026-03-19
- S9 https://cardgames.io/war/ - beta page - not stated
- S10 https://www.cardzmania.com/War - War lobby - not stated
- S11 https://playboardgames.org/play/war - War page - not stated
- S12 https://2player.gg/war-online/ - War page - not stated
- S13 https://gamesvora.com/games/war - War page and script - not stated
- S14 https://vipgames.com/war - War lobby - not stated
- S15 https://playboarded.com/games/war_cards - War page - not stated
- S16 https://onlinesologames.com/war , https://fastplaygames.com/games/war-card - War pages - not stated; 2026-03-13
- S17 Google autocomplete suggestion endpoint, US and GB - live
- S18 https://developers.google.com/search/updates - docs changelog - rolling
- S19 https://status.search.google.com/ (ranking history; incident fU879N8NogSGvAqh2dqp) - rolling
- S20 https://developers.google.com/search/blog/2026/04/back-button-hijacking - 2026-04-13
- S21 https://developers.google.com/search/docs/essentials/spam-policies - updated 2026-11-23
- S22 https://webkit.org/blog/18325/webkit-features-for-safari-27-0/ and Apple's Safari 27 release notes - 2026-09-17
- S23 https://webkit.org/blog/18661/webkit-features-for-safari-27-3/ - 2026-12-14
- S24 https://ppc.land/researchers-find-google-ai-overviews-cut-publisher-clicks-39-8/ - 2026-07-01
- S25 https://www.searchenginejournal.com/search-referral-traffic-down-60-for-small-publishers-data-shows/569959/ - 2026-03-17
- S26 https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits - rolling
- S27 https://developers.google.com/search/docs/appearance/favicon-in-search - updated 2026-10-27
- S28 https://bugs.webkit.org/show_bug.cgi?id=326286 - iOS 27 audio bug - 2026-10
- S29 https://www.multistate.us/insider/2026/4/8/elementary-school-screen-time-limits-gain-momentum-in-2026 - 2026-04-08
- S30 https://whiteboardadvisors.com/screen-time-legislation-is-moving-fast-heres-whats-actually-enacted/ - 2026-05-15
- S31 https://www.gaming.net/uk-exempts-online-gaming-from-under-16-social-media-account-ban/ - 2026-12
- S32 https://ascii.jp/en/elem/000/004/437/4437880/ - machine-translated news - 2026
- S33 https://playday.one/2026/12/14/microsoft-solitaire-subscription-price-increase/ - 2026-12-14
- S34 https://web.dev/baseline/2026 - feature list - rolling

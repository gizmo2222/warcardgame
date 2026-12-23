# Check: page description, two people, "take the cards", the grown-up's line, and the do-not-build list

2026-12-23. Checked by one worker: rows R28, R16, R30, R30b, the do-not-build list, and D1 to D19 of
docs/research.md. I opened the cited pages again, counted the saved reviews again, tagged a scratch copy of the page
and ran it in headless Edge, and simulated 8,000 games per rule set for D3.

Counts: "844" means every saved review of a War app (844 rows, 222 of them from 2019 on; a few are the same review
saved a day apart). "4,702" means those plus the saved reviews of other card and children's apps. The hits were
found by word patterns and then read by hand.

## Verdicts

| id | claim | verdict | value | size | why, with the count |
|---|---|---|---|---|---|
| R28 | The page tells search engines and chat previews what it is | weakened: measured, not asked for | 1 | S | 15 of 16 other War pages have a description, but 13 of 16 (not 14) have og tags. No test found that a description brings a small page more visitors. It works under the page's policy and costs under an hour |
| R16 | "Two players" on one device | weakened: true, but not worth building now | 1 | M | 0 of 844 ask for it. 8 of 844 want to play a person online, which is ruled out. About 25 play with someone beside them, 5 of those from 2019 on |
| R30 | Optional "You take the cards" mode | dropped | - | - | The child says which is more in 5 or 6 of the 18 sheets, not 10. The learning gain needs an adult who asks. The closest request is one app's reviewers in 2011. It needs a new waiting state in `battle` |
| R30b | One line for the adult in the rules menu | weakened: reword it | 1 | S | Nobody asked for it. As written it fails: the page shows the winner in the same instant as the cards. "How do you know?" still works |

## Scope to build

**R28.** Head tags only, in `warcardgame.html` and `index.html`. No script edit, so the CSP hash stays as it is.
`img-src data:` is already in both policies, so the policy stays too.
- Description, the same in both files (135 characters, no count of rule sets that could go stale):
  `Play the card game War against the computer in your browser. Free, no ads, no sign-up. Several rule sets, Auto Play and a speed slider.`
- `<meta property="og:type" content="website">`, `<meta property="og:title" content="War, the card game">` and
  `og:description` with the same text. `index.html` needs its own copy, because a preview reader does not follow
  a meta refresh. It already has its own title and a relative canonical link; leave both.
- Icon in both files, in place of `href="data:,"`. A 48 by 48 PNG (Google's icon page lists no SVG): green felt,
  white card, red diamond:
  `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAIAAADYYG7QAAAAj0lEQVR42u3Y0Q2AIAxFUeZwBScwcSOXdDP8MPFDsVRDkxYu6QAnBOgradpWV5UAAbIFZYMFCBCgTkD7MgMSNWe5AF0apckWdNNoTCOBipqqyQokaGSTCaiqEUwDgJSaN1Nj0CdN0dQS9EPzNHW9Qx7PENc+6EvtsZcRP4ImRo+ZmjGIURoQIEsQ/9SA4oEOaL53LGnG9PgAAAAASUVORK5CYII=`
- One new test in `tests\security.test.js` or `ui.test.js`: both files carry a description, the og description
  equals it, and the icon is a PNG data address. The existing tests pass unchanged. Refresh docs/DOC-MAP.md.
- Leave out `og:url`, `og:image` and a full canonical address. They need the page's web address, a second file (the
  picture) and a change to the "no outside URLs" test. That is Nick's decision.

**R16.** Do not queue it. Two people can already take turns to press Flip. If Nick wants it anyway, the smallest
version is the one in the row: a "Two players" button with `aria-pressed` beside Sound, off at load; two "Ready"
buttons, one per side; the round plays when both are pressed; Flip and Auto Play hidden; Left and Right for You and
Computer. It touches `flip`, `toggleAuto`, `updateButtons`, `showGameOver`, the fair note in `changeRules`, the
tally, and about eight places that say You or Computer (scores, player labels, the screen-reader text, the result
line, "can't fight the war!", the dialog title). Tests: `ui`, `paths`, `security`.

**R30b.** One paragraph in the rules menu, after "Changing the rules starts a new game.":
`<p class="rules-hint">Playing with a child? Ask "Who has more? How do you know?"</p>`
It is markup only (no hash change) and it also fits Math War, where the sums are compared. Add one line to
`tests\ui.test.js` that the text is there. It makes no promise about learning. If the menu gets crowded by other
rows, this line is the first to leave out.

## Do not build

| Claim: do not build | Does the no survive | Why, with the best case for building it |
|---|---|---|
| Cards spoken by the browser's voice, or recorded clips | Yes | Best case: Twindle, an app that does speak words (3 ratings, all 5 stars). But 0 of 4,702 ask for spoken cards; one blind player of another game asked for screen-reader support, which this page has. A tie waits 240 ms, too short for speech. Android cannot be shown to keep the voice on the device. Clips break the "synthesized sound only" test |
| A scored quiz, or a timed "Who wins?" pause | Yes | 0 of 844 ask. Best case: one reviewer in 2011 asked how a tapping game could be educational |
| "Educational", "teaches numbers" | Yes | One 2012 review calls a War app educational. The home trial (86 children) found no gain over another game, so the claim would be unproven |
| "Kid safe", "COPPA compliant", "collects nothing" | Yes | GitHub Pages says it logs visitors' IP addresses, so "collects nothing" is false. The changed COPPA rule has been fully in force since 2026-04-22. "Free, no ads, no sign-up." is true and enough |
| A kids mode, or an age question | Yes | 38 of 844 mention children, none asks for a mode. An age question collects data and brings duties with it. The new app store age laws are about store apps, one more reason not to become one |
| Translations, for now | Yes | 0 of 844 ask; 2 of 4,702 mention language, neither as a request. Best case: about a third of the views of the War article on Wikipedia are in English, 22% Russian, 16% French. Look again if a real visitor asks |
| A sibling game such as Memory or Snap | Yes | One of 844 (2012) asks for other games |
| Web app manifest or service worker | Yes | One 2024 review likes offline play. 5 of the 16 War pages have a manifest. Both need extra files, and the policy blocks a manifest. A saved copy of the one file already works offline |
| Online play, room codes, typed names | Yes | The strongest case on this list: 8 of 844 want it, 7 of them from 2019 on. It needs a server, and names need moderation. This is a rule of the product, not a lack of demand |
| Anything bought or watched to peek at a card | Yes | 0 of 844 ask. One War page (mathbrainbreak) sells peeks for ads |

### D1 to D19 in docs/research.md

| id | Still true? | Why |
|---|---|---|
| D1 bias the shuffle | Still true | 40 of 844 already complain the game is rigged, 15 from 2019 on |
| D2 provably fair maths, replay seed | Still true | Nobody asks for proof they can compute |
| D3 progress or "rounds left" | Still true, but its reason is out of date | The round limit now ends Standard by 501; only Classic still runs to 1,040 (99th percentile). An estimate is still a guess: near level at round 50, between 64 and 450 rounds remain. **Exception:** if Quick stops at 31, "Round 12 of 31" is a fact and is allowed |
| D4 tutorial, pop-ups | Still true | 1 of 844 (2020) did not know how to play. "Rules in use" covers it. One line that states the goal is not a tutorial |
| D5 seed in the link | Still true | The security test bans reading the address |
| D6 fixed pot order with no limit | Still true | "Low cards first" shipped with the limit, as D6 allows |
| D7 autoplay sound, shake, confetti, jingles | Still true | Chrome's sound rule reads the same; I found no 2026 change. Sound that starts off (B19) is the allowed form. 0 of 844 ask for confetti; one Crazy Eights player (2019) does, and several want animations off |
| D8 coins, levels, XP | Still true | The Ironjaw War app is still 18+ for simulated gambling. That comes from betting; plain War has none. One War reviewer (2023) wants no coins needed to play |
| D9 loot, near misses | Still true | Nothing new |
| D10 ads | Still true | 40 of 844 complain about ads, 28 from 2019 on: more recent complaints than any other topic I counted |
| D11 accounts | Still true | 0 of 844 want one |
| D12 leaderboards | Still true | One (2025-08) wants to track games won. The visit's tally (B18) does that |
| D13 online multiplayer | Still true, count changed | 8 of 844, not 2 or 3 of 44. The reason is the server, not lack of interest |
| D14 three or four players | Still true | 1 of 844, in 2011 |
| D15 Slapjack, Ratscrew | Still true | 0 of 844 |
| D16 Casino War | Still true | Betting would bring the 18+ label of D8 |
| D17 Top Trumps | Still true | A different game; no new evidence |
| D18 card names for screen readers | Done, not a no | Already on the page |
| D19 variants without gain | Still true, for blind picks | It covers a random choice of three cards. "Pick at war", where you see your own two cards, is a different thing: a careful player wins 66%, a random one 50%. D19 does not forbid it; check-2026-12-23-rules.md judges it |

No comparable, law or browser policy found since 2026-12-04 turns any of the nineteen round.

## Contradictions settled

- **Two people on one device.** r2-pass-and-play F11 and r3-two-people F6 disagree. r3 is right: the mode exists,
  few use it. "War Card Game for Two Players" has 942 ratings (4.49), but only 2 of about 59 saved reviews describe
  two people playing. I first noted mympgames as online only; it also has "Local vs".
- **Apps that speak the cards.** kids-card-apps F6 (none) against r3-spoken-cards F5 (one). r3 is right: Twindle's
  store text says it speaks the words.
- **Does the game teach numbers?** Two studies found a gain with a researcher sitting there and asking. The home
  trial, with parents, found none against another game. So the game alone is not shown to teach.
- **"A canonical link needs an absolute address."** Google prefers one but accepts a relative one, and `index.html`
  already has a relative one.
- **Ironjaw, 17+ or 18+.** The store page says 18+. The data feed still sends the old label, 17+.
- **"The adult asks who has more" (r3-which-is-more C4).** On this page the glow, the dimmed loser and the result line
  come in the same call as the cards, so the answer is on screen before anyone can ask.

## What I re-opened and measured

### What did not match the notes
- og tags: 13 of 16 War pages, not 14. The fourteenth was a games portal's home page. Without them: mathbrainbreak,
  cardzmania, 27macska. Only 27macska has no description.
- Classroom sheets: I opened the ten again. The child says which is more in five (S6, S7, S8, S11, S12 below) and
  partly in one (S9). In the other four the child only reads out a number or a sum. All assume another person at the
  table; none of the 18 asks for a computer version.
- Reviews that mention another person: 97 of 844 rows match a wide pattern. About 25 describe playing with someone,
  8 praise a two-player mode (2009 to 2019), 0 ask to share one device. Four are glad to play alone. The 8 who want
  a person online: 2016-06, 2019-08, 2019-11 (two), 2020-03, 2020-06, 2025-08, 2026-05.
- "Take the cards yourself": the maker of My First Card Game: War says a 2014 update added a button to collect the
  cards after many requests. That was about pace, in its two-player mode. Here the cards already stay on the table
  until the next Flip. The app has 6 US ratings, 3.33.

### R28 in headless Edge, on a scratch copy
- A PNG and an SVG data icon both load under the page's own policy with no warning. With `img-src data:` taken out,
  Edge logs a violation, even for the empty icon of today.
- With all tags in both files: `security`, `ui` and `csp-hash` tests, 37 of 37 pass. The redirect works, Flip works,
  the cards still add up to 52, the console is empty.
- An `og:url` or `og:image` that starts with https fails the "no outside URLs" test.
- Does a description help? Google shows it only sometimes: Ahrefs found it rewritten in 63% of results (2020, 192,656
  pages), and it does not count for ranking. In a study of 20 chat and social apps, 16 showed the title, 11 a picture
  and 5 a description. So the title matters most, and it is already there. The icon helps in browser tabs; Google
  shows one icon per host name, so a page in a subfolder gets none of its own there.

### R16, other pages
- 3 of the 16 War pages let two people play on one device: mathbrainbreak, 2player.gg (opens when both sides are
  ready) and mympgames. Apps: War Free 124 ratings (4.21), Cards Battle 3, The War 0, Simply War 0.
- "2 Player Games: Offline" has 447,928 ratings, but it is a collection of many games, not War.
- At 390 pixels wide the controls already hold Flip, New Game, Auto Play, Sound, the slider and the rules menu.

### D3, 8,000 simulated games per set (rounds)

| Set | Median | 99th percentile | Ends at the limit |
|---|---|---|---|
| Standard | 208 | 500 | 13.4% |
| Classic | 208 | 1,040 (longest 2,658) | no limit |
| Quick (as it is today) | 54 | 280 | not counted |
| One card down | 188 | not noted | 7.8% |
| Low cards first | 168 | not noted | 6.3% |
| Math War | 39 | 194 | not counted |

## Not reached

- Bing's result page (came back nearly empty), WhatsApp's page on link previews (error 400), two FTC pages (404).
  The FTC's COPPA questions page refuses automated readers.
- The juicy-feedback paper behind D7: only its title and date were confirmed, not its result.
- A click study for small pages: two searches found none. That is not proof that none exists.
- Real previews in iMessage or WhatsApp, and a real phone, were not tested.
- App store laws: I read the Texas text and one comparison page. One chart gives Texas a 2027 date, another says it
  is in force. Utah and Louisiana were not opened. This does not touch a plain web page.

## Sources

Opened 2026-12-23 unless a repo file.
- S1 https://mathbrainbreak.com/play/war-card-game ; S2 https://2player.gg/war-online/ ; S3 https://mympgames.com/play/war-cards
- S4 The other War pages: https://cardgames.io/war/ , https://www.cardzmania.com/War , https://vipgames.com/war/ ,
  https://gamesvora.com/games/war , https://tableturngames.com/war/ , https://playboardgames.org/play/war and others
- S5 https://everydaymath.uchicago.edu/about/understanding-em/games/addition-top-it.html
- S6 https://intranet.dlenm.org/wp-content/uploads/sites/2/2022/03/Focus-on-Language-During-Mathematics-Games-Winter-2011.pdf
- S7 https://investigations.terc.edu/wp-content/uploads/2020/05/Compare.pdf
- S8 https://tasks.illustrativemathematics.org/static/practice_standards/MP8_Kindergarten_DoubleCompare.pdf
- S9 https://kcm.nku.edu/mathfactfluency/docs/Games/en-new/Game12-InstructionPage-SumWar.pdf
- S10 https://www.lauracandler.com/wp-content/uploads/2018/06/MultiplicationWar.pdf
- S11 https://ies.ed.gov/ncee/rel/math-young-children/pdf/TMYC_Mod3_Game_Instructions.pdf
- S12 https://shelleygrayteaching.com/comparison-games/
- S13 https://www.scholastic.com/parents/school-success/learning-toolkit-blog/math-war.html ;
  https://theelementarymathmaniac.blogspot.com/2015/04/more-ways-to-use-10-frames.html
- S14 Learning studies: PMC7577566 (2020, 76 children), PMC8455118 (2017) on PubMed Central; the home trial,
  par.nsf.gov record 10334373 (2021, 86 children, 42% dropped out)
- S15 Apple store pages and data feed: ids 997498692, 317204423, 6471267698, 433602658 (US and French reviews),
  6783180217 (Twindle), 1615531717 (War Card Game Online)
- S16 Google search docs: https://developers.google.com/search/docs/appearance/snippet , .../appearance/favicon-in-search ,
  .../crawling-indexing/consolidate-duplicate-urls , .../fundamentals/seo-starter-guide
- S17 https://ahrefs.com/blog/meta-description-study/
- S18 https://www.ndss-symposium.org/wp-content/uploads/24252-slides.pdf (link previews in 20 apps)
- S19 https://developer.apple.com/documentation/technotes/tn3156-create-rich-previews-for-messages
- S20 https://www.w3.org/TR/CSP3/ ; https://developer.chrome.com/blog/autoplay
- S21 https://www.govinfo.gov/content/pkg/FR-2025-04-22/html/2025-05904.htm (COPPA rule) ;
  https://www.finnegan.com/en/insights/articles/coppas-amended-rule-is-now-in-full-effect-what-operators-need-to-know.html
- S22 https://developer.apple.com/help/app-store-connect/reference/app-information/age-ratings-values-and-definitions
- S23 https://fpf.org/blog/comparing-enacted-app-store-accountability-acts/ ;
  https://capitol.texas.gov/tlodocs/89R/billtext/html/SB02420F.htm
- S24 GitHub docs, "What is GitHub Pages?" (visitor IP addresses are logged)
- S25 https://api.crossref.org/works/10.1145/3613904.3642656 (title and date only)
- S26 Repo: `warcardgame.html`, `index.html`, `tests\security.test.js`, `tests\simulate.js`, docs/research.md, and the notes
  classroom-topit, r3-two-people, r3-which-is-more, r3-spoken-cards, kids-card-apps, check-2026-12-23-rules

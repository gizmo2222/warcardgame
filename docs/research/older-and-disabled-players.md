# Players the usual reviews miss: older adults, dementia, low vision, blindness, limited hand use, learning disability

Model: Claude Sonnet 5.6. Date: 2026-12-23. 18 web searches (17 standard, 1 extended), 15 pages or papers read,
2,114 App Store reviews (iTunes RSS). Page facts come from reading `warcardgame.html`; no browser or screen
reader run.

## Findings

- F1. Big cards and figures is the clearest ask from older and low-vision players: about 36 of 749 "for Seniors"
  reviews are about legibility (about 34 praise big cards, 2 say too small). pattern. S1 S3 S4 S5 S8
- F2. On the page the rank, the only thing that decides War, is the smallest mark on a card: 13.6px in two
  corners, 11.2px on screens up to 560px; the centre holds only the suit (28.8px / 20.8px). single (code). S16
- F3. Dementia design sources ask for one way to act, few actions, things in the same place, no interruptions.
  An adapted solitaire cut usability problems from 53.3% to 7.9%. pattern. S6 S7 S8
- F4. The page meets most of F3: one button per round, fixed layout, no ads, no timer, one dialog at game end.
  single (code). S16
- F5. Pace should be set by the player and be slow enough (two guidelines; one dementia app reviewer calls a
  card game a bit fast). some. S8 S9 S10
- F6. The page fails F5 in two places. A war advances by itself, even in manual play, after 1200/speed ms:
  0.24 s at the default 5x, 1.2 s at the slowest. Auto Play has the same 1.2 s floor. single (code). S16
- F7. One key works: Flip is the first focus stop, Enter or Space plays it, nothing needs holding or timing,
  and focus returns to it after Play Again. Auto Play needs one press for a whole game. single (code). S16
- F8. What fails for one key, switch or tremor: nothing has focus at load (one Tab first), and New Game is the
  next stop after Flip and restarts with no question (old notes: check.md C15). single (code). S16
- F9. Asks about hand use are nearly absent: 0 of 231 War reviews; 2 of 749 senior reviews (one thanks a maker
  for allowing for dexterity, one hit an ad by accident). some (guidelines back it). S1 S9 S11
- F10. Blind players have an eyes-free War (tap anywhere, cards spoken). The page instead relies on a screen
  reader, and switches announcements off during Auto Play. single. S12 S16
- F11. Four-colour suits are sold in low-vision decks, but 0 of 2,114 reviews mention four colours or colour
  blindness, and suit never matters in War. Confirms old notes: check.md C13. some. S1 S4 S5
- F12. War is offered for early or mid-stage dementia and may be too complex later; the skill used is knowing
  which number is higher. single (a care-referral company). S3
- F13. Settings inside the ordinary game avoid the stigma of a separate "for dementia" edition (study authors);
  one player resents being asked again and again about larger cards. single each. S1 S6
- F14. Learning disability: found no War-specific ask from players, parents or teachers. Adaptations seen are
  physical (card holders, switch-run shuffler) or switch scanning in a pairs game. found nothing. S13 S14

## Candidates

| # | Candidate | Verdict | Page today | F |
|---|---|---|---|---|
| C1 | Jumbo rank: a large rank in the middle of each card, suit beside it (S). Math War pairs overlap by 45%, so check the covered card | build | missing | F1 F2 |
| C2 | Larger cards where the screen has room, scaled from the viewport (S) | build with C1 | partly (80px, 58px on phones; zoom allowed) | F1 |
| C3 | Slower low end of the speed slider, and a war step of at least about 1 s whatever the speed (S) | build | partly | F5 F6 |
| C4 | Focus Flip at load, so one key or switch starts play (S). Check the focus ring and screen reader first | build | missing | F7 F8 |
| C5 | Ask before New Game mid-game, or move it away from Flip (S) | optional; no user asks here | missing | F8 |
| C6 | Keep announcements on in Auto Play at the slowest speed, after a screen reader check (S) | optional; needs C3 | partly | F10 |
| C7 | Four-colour suits (R14) | do not build now: no asks, suit is irrelevant | missing | F11 |
| C8 | Spoken cards with the browser's speech voice | do not build: no asks, would talk over a screen reader | screen reader path exists | F10 |
| C9 | A "senior" or "simple" mode, or a prompt offering large cards | do not build: make big the default | - | F1 F13 |
| C10 | Timers, pressure scores, pop-ups, idle nags | do not build; keep it as it is | exists (none) | F3 F4 |
| C11 | Built-in switch scanning | do not build: buttons are native (device switch control untested) | partly | F7 F9 |

## Detail

### Review sample

iTunes RSS, stores us, gb, ca, au, sorted by most recent and most helpful, up to 10 pages each, duplicates
removed by id, pulled 2026-12-23. The feed gives a small, recent-leaning slice. Counts are regex hits read by
hand where stated; ads and simple are raw regex hits.

| Group | Apps with reviews | Reviews | Date span |
|---|---|---|---|
| "for Seniors" / big-card solitaire, spades, mahjong | 8 | 749 | 2020-02 to 2026-12 |
| War apps | 4 | 231 | 2009-09 to 2026-12 |
| Mainstream solitaire, FreeCell, Hearts | 6 | 1,134 | 2017-05 to 2026-12 |

| Ask or mention | Senior 749 | War 231 | Page |
|---|---|---|---|
| Card or number size (hand-read) | about 36 | 1 praise | fails on rank size (C1) |
| Ads (regex; mostly complaints) | 93 | 25 | meets: none |
| Pop-ups (regex) | 9 | 1 | meets: end dialog only |
| Timer or time limit | 1 (praise for none) | 0 | meets |
| "Simple" or "easy to play/use/learn" (regex) | 16 | 9 | meets |
| Make score, time, move counts optional | 1 | 0 | no time or move counts to hide |
| Wants slower play | 0 | 0 (1 says cards are too slow) | see F5 |
| Spoken cards | 0 | 0 | not offered |
| Four colours or colour blindness | 0 | 0 | not offered |

### Who is speaking (adults about themselves unless said)

- Age stated in about 17 of 749 senior reviews (78, 79, 80, 81, 89, 92, nursing home) and about 10 of 1,134
  mainstream (73 to 98).
- Dementia: 3 of 749. Two adults in early stages (one says 78, 2024-09) and one adult child who bought for a
  parent and says pop-up ads leave the parent stuck (2025-05).
- Eyes: cataracts 1, very poor vision 1 (both praise large cards). A 98-year-old's 1-star review of Microsoft
  Solitaire (2026-11-08): "Cards too small for my old eyes." https://apps.apple.com/us/app/id1103438575
- War: one 2026-06 review by someone who used to play War with a grandparent who no longer can, and finds
  nobody else to play it with (buyer and user are the same younger person).

### Auto Play and keyboard against the asks

| Ask | Manual play | Auto Play | Verdict |
|---|---|---|---|
| One button | Flip only, after focus or click | one press, then none | meets |
| No timing | none for the player | none | meets |
| Own pace | rounds wait; wars do not | 0.12 to 1.2 s per step, no pause at a war | fails at the slow end |
| Press Auto again to stop | - | toggle button | meets |
| No accidental loss of game | New Game one stop from Flip | same | fails |
| Hear the cards | screen reader reads the live line | line is silenced | partly |
| Big readable rank | no | no | fails |

- Code: `speedDelay()` returns `1200 / value`, value 1 to 10, default 5. `flip`/`battle` schedule the war's next
  step with it whether or not Auto Play is on. `updateButtons` sets the message line's `aria-live` to `off`
  while Auto Play runs.
- A game is about 200 rounds at the median (docs/BALANCE.md), so manual play is about 200 presses; at the
  slowest Auto Play it is about 4 minutes.
- Untested: whether a screen reader finishes saying "WAR" before the next message replaces it at 0.24 s.
- Winning cards already glow (`.winner-glow`), and reduced motion is honoured.

### Sources on design

- Joddrell and Astell 2019 (S6): 30 people with dementia tested two adapted apps. Solitaire changes: one input
  method instead of drag and tap at once, a toolbar that no longer opened by accident, a clearer prompt.
  Usability problems 53.3% before, 7.9% after (different groups; enjoyment unchanged). The second app gained an
  idle prompt that only about 10% of showings led to use, so an idle hint is not worth building here.
- Frontiers paper (S7): limit information on screen, few and simple actions, same places and message format,
  clear feedback, plain words over icons such as an X to close.
- Game Accessibility Guidelines: simple controls (S11), speed option (S9), no required precise timing (S10).
- AcTo Dementia (S8), an app review site run by a research group: praises clean screens and large design in card
  apps; one card game's speed was judged somewhat fast.

### Cards and holding

- Care guide (S3): low-vision decks with larger numbers and suits, giant cards that are easier to hold, a
  standing card holder. Holding is a non-issue on screen.
- Alzheimer's Society shop (S15): a 48-card matching set with high colour contrast, simple pictures and three
  difficulty levels, tested with people with dementia and carers. Not War.
- Low-vision decks (S4 S5): 1.375 inch index and four colours (black, red, green, blue); one blogger with low
  vision uses a large-print red and black deck with 72pt figures and warns that too large can also hurt.
- Snippet only: a carer played snap or higher-or-lower once other games got too hard; another says a parent
  recognised only a traditional deck (forum.alzheimers.org.uk, pages refused). One review of a four-colour deck
  found green and blue hard to tell apart.

### Comparables that serve these players

- Blindfold War (S12): iOS, free with in-app purchase, spoken play by tapping the screen, adjustable speech
  detail and speed, 1 US rating, released 2015, last updated 2020.
- Spoken WAR (iOS, id969482997): AppleVis users discussed it in 2015 (snippet only); US and AU store pages give
  404 and the US lookup returns nothing for it.
- Memory Pairs (S14): pairs game for special education, touch or one or two switch scanning, 4 to 12 cards.
- OneSwitch 2026 gaming guide (S2): 0 mentions of "card" or "snap" in its text.

## Not reached

- https://www.applevis.com/apps/ios/games/blindfold-war and /comment/49277: 403. Blind players' own words.
- https://forum.alzheimers.org.uk threads 106195, 115442, 134834, 947: 403. Carers on card games.
- https://www.alzheimers.org.uk games and puzzles pages: 403. The charity's advice.
- https://catalog.nfb.org/product/348: 403. https://shop.visionaustralia.org/large-print-playing-cards.html: 410.
- https://aphconnectcenter.org/?p=19439: 404. https://doit-prod.s.uw.edu card games page: no connection.
- AudioGames.net: searched, no War thread surfaced. No Reddit.
- No occupational-therapy or special-education page about War itself was found.

## Sources

All opened 2026-12-23.

- S1 https://itunes.apple.com/us/rss/customerreviews/page=1/id=1664162753/sortby=mostrecent/json - review feed;
  same form for ids 1230169843, 6446669987, 6478738305, 6479585058, 6475808168, 6449570140, 6478847787,
  997498692, 6471267698, 317204423, 946926238, 1103438575, 359917414, 1476370680, 6449250749, 301987699,
  1357131935 - reviews 2009 to 2026
- S2 https://www.oneswitch.org.uk/OS-REPOSITORY/ARTICLES/2026-Gaming-at-OneSwitch.pdf - switch gaming guide - 2026
- S3 https://www.aplaceformom.com/caregiver-resources/articles/easy-card-games-dementia - care-referral
  company article - 2022-05-04
- S4 https://www.maxiaids.com/ez-see-low-vision-by-us-playing-cards - shop page - undated
- S5 https://veroniiiica.com/playing-cards-and-low-vision/ - low-vision blogger - 2019, updated 2025-02
- S6 https://eprints.whiterose.ac.uk/145351/7/Gerontology%20Manuscript%20%28author%27s%20final%20draft%20post-refereeing%29.pdf
  - study, Gerontology 65(5) - 2019
- S7 https://pmc.ncbi.nlm.nih.gov/articles/PMC5801308/ - design recommendations, Front Aging Neurosci - 2018-02
- S8 https://acto.squarespace.com/app-reviews/cards and /spades-review - dementia app reviews of card games -
  2018-09-25 and undated
- S9 https://gameaccessibilityguidelines.com/include-an-option-to-adjust-the-game-speed/ - guideline - undated
- S10 https://gameaccessibilityguidelines.com/do-not-make-precise-timing-essential-to-gameplay-offer-alternatives-actions-that-can-be-carried-out-while-paused-or-a-skip-mechanism/
  - guideline - undated
- S11 https://gameaccessibilityguidelines.com/ensure-controls-are-as-simple-as-possible-or-provide-a-simpler-alternative/
  - guideline - undated
- S12 https://apps.apple.com/us/app/blindfold-war/id979323159 - store listing - updated 2020-04-04
- S13 https://ttac.odu.edu/Articles/games.html - university special-education article on adapting games - undated
- S14 https://apps.apple.com/us/app/memory-pairs/id720696029 - store listing - updated 2017-07-21
- S15 https://shop.alzheimers.org.uk/products/animal-snap - charity shop page - undated
- S16 F:/dev/warcardgame/warcardgame.html - the page, read as source - 2026-12-23

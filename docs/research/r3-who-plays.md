# Who opens a browser War game, on what, and for how long
Claude Sonnet 5.6, 2026-12-23. 18 web pages opened plus 2 data feeds (Wikipedia views, Google suggest); 18 searches.

## Findings
F1 (judgement) Weigh the adult most: remembers War, passes time, or picks it for a child. The child aged 4-9 comes second. Confidence moderate that adults are who we hear; low that they are most visitors. No browser-War audience figure found.
F2 (judgement) Differences: adults need readable ranks, a quick game, one button; many are older. Children need bigger ranks, a visible tie, no accidental reset. Parents and teachers need "free, no ads" wording. Readability and tie pace serve both.
F3 (some; War) In 818 War app reviews (18 apps, 2009-2026) family speakers are: children 3, parents 4, grandparents 3 (2 clear). About 25 recall playing as a child, so are adults. None states their own age. S18
F4 (some; War) Same 818: passing time or bored about 35, travel or commuting 7, waiting room or sick 6, retired 1, student 1, at work 0, hospital 0. S18
F5 (pattern, weak; card games) Card sites skew older: one maker says so without analytics; a Brazilian platform reports 40-65; Similarweb estimates 65+ as largest group at three sites (snippet only). Corrects notes: makers-kids F13: impression, not data. S1 S2 S5
F6 (some; all games) US 50+: 49% play video games, 79% of those usually alone, 65% for 15-60 minutes (AARP, June 2026). Boomers and older mainly play to stay sharp (65%) or relax (77%) (ESA lobby, 2025). S3 S4
F7 (single; web games) Poki-paid survey, 2,000 weekly players, US/UK, May 2026: commonest session 11-20 minutes (29%); home 80%, short breaks 34%, commuting 22%, school or work 15%. Sample skews to committed players. S6
F8 (some; card games) No War device figure. One small solitaire site: desktop 75.8%, phone 24.2% (April 2026). Jogos says older users often prefer desktop. Keep desktop first-class, not only the phone layout. S2 S7
F9 (some; all games) Children meet browser games on school Chromebooks despite filters (parents, teachers, US, July 2026). A big portal says a significant segment of its audience uses Chromebooks, though it is rated 13+. S8 S10
F10 (some) Reviews undercount children: Google Play bars reviews from work or school accounts. Separately, one big portal aims at 13+. So few child voices in F3 is not proof that few children play. S10 S11
F11 (some; language) 0 of 4,261 saved reviews (War, children's cards, solitaire, seniors) ask for another language. Regex search, four hits, all about ads or odd English. S18
F12 (single; War) Interest is mostly non-English: 2025 Wikipedia views of War, 14 languages: English 36%, Russian 22%, French 16%, Polish 9%, Japanese 5%. French doubles in July-August. Article readers, not players. S15
F13 (single; War) Autocomplete shows child intent in English ("for kids"), French ("enfant 3 ans") and Spanish ("para niños"). Online-play wording appears in English, French, Polish, Russian and Danish; German and Italian ask rules. Agrees with notes: discovery-offline F1. S16
F14 (no evidence) Nothing found on: time of day for card games beyond one Brazilian platform (12-14h, 20-23h); whether schools block github.io; how long children play a card game; a sex split for War. S2 S19

## Candidates
C1 (partly) Fit the whole game at about 1366x650, a school Chromebook window. A rule exists only under 520px height; `.table` has min-height 580px above that. Not checked in a browser. F9
C2 (missing) Make corner ranks clearly bigger than 13.6px (11.2 phones). Serves older adults and children alike; see notes: older-and-disabled-players. F2 F5
C3 (missing) Keep a tie on screen long enough to read at any speed, or wait for Flip in manual play. Now 240ms at default speed. Serves both groups. F2
C4 (exists) Keep it: one Flip button, no setup, account or tutorial gate, sound off. A card-site maker says older people like simplicity and one big deal button. S1
C5 (missing) Meta description naming both readers: War card game, play online, for kids and grown-ups, free, no ads. See notes: discovery-offline. F13
C6 (missing; do not build) No kids mode, adult mode or age question. No data justifies a split, the page cannot remember it, and readable defaults help both. F1
C7 (missing; do not build yet) No translations: nobody asks (F11). If Nick wants non-English reach later, French or Russian first, judged by F12 and F13, as a separate decision.

## Detail

### What differs by group
| | Adult, alone | Child, often with an adult |
|---|---|---|
| Evidence they exist | reviews (F3, F4), card-site skew (F5) | search wording (F13), school devices (F9), a few reviews |
| Device | desktop or phone; no War figure | shared or own tablet, school Chromebook |
| Length | 11-60 minutes of gaming (F6, F7), so many War games | no data |
| Ranking lifts | speed control, Quick 32, tally (all exist), legibility | bigger ranks, tie pace, whose side is "you" |
| Ranking drops | teaching aids | sound, stats, rule variants other than Math War |

The last two rows are judgement, not measured.

### Review counts
Corpus, after removing duplicates across the saved files (same app and same long body counted once):

| Set | Reviews | Apps | Dates |
|---|---|---|---|
| War | 818 (211 from 2019 on; one app, War Free, is 551) | 18 | 2009-2026 |
| Children's cards and matching | 1,137 | 18 | mixed |
| Solitaire, FreeCell, Hearts | 1,134 | 6 | 2017-2026 |
| "for Seniors" apps (self-selected by name) | 1,172 | 8 | 2020-2026 |

War hits were read and hand-coded, so F3 and F4 are counts of people speaking, not of who plays.
The other three sets were only tagged by regex and not checked: "retired" 31 of 1,172 seniors, 9 of 1,134
solitaire, 1 of 1,137 children's; hits for "grandparent" 0, 4 and 5. Do not rank on these.

War storefronts fetched: mostly US or unmarked, then CA, GB, FR, PL. The mix reflects what the workers
asked for, not demand.

Many War reviews call the CPU "the computer" and say it cheats or always wins. That is not device evidence.
notes: war-reviews-recent F8 (who plays is rarely said) holds on the larger corpus.

### Other figures, with whose interest they serve
- cardgames.io maker, 2021-04-08: says simplicity suits "especially older people"; also says the site runs no
  third-party analytics and tries not to know its users. Interest: the maker's own site.
- Jogos do Rei founder, 2026-04-06: 3M+ registered, "Our player base skews 40-65", peaks 12-14h and 20-23h
  Brazil time. Multiplayer Buraco and similar, not War. Interest: own platform.
- AARP, 2026-10-22, 2,550 adults 50+ (1,014 gamers). Interest: advocacy for the 50+.
- ESA, 2025-06-03: half of US players are 35+; 52% of boomer women play vs 46% of boomer men; boomers and
  Silent Generation prefer puzzle (73%) and skill-and-chance (55%). Interest: games industry lobby.
- Poki, 2026-06-25: fielded by Atomik Research, 2026-05-11 to 19; 37% play several times a day. Interest: a
  web-game portal.
- TrySolitaire, 2026-05-01: 44,117 April starts; average game Klondike 12 min, FreeCell 7, TriPeaks 2, Golf 2.
  Desktop share was 65% in March, so it swings. Interest: own site.
- Solitaire Bliss, 2022-08-10, 2,130 US gamers: 45% have played during work; games at large. Interest:
  vendor publicity survey.
- Similarweb (snippet only, estimates): cardgames.io 51% female, 65+ largest; worldofcardgames and cardzmania
  65+ largest. Other card sites in the same results (trading cards, poker) showed 18-34.

### Children, shared tablets, school
- Common Sense, 2025-02-26 (US nonprofit, parents): 40% of children have their own tablet by age 2, 58% by 4;
  51% of children 8 and under have their own tablet or phone. So many others borrow one.
- Snippet only, same census: of 38 gaming minutes a day at ages 0-8, 21 are phone or tablet, 13 console,
  4 computer. If right, under-9s rarely meet a browser game on a home computer.
- Hechinger, 2026-07-08: elementary pupils, second graders among them, reach games on school Chromebooks
  although districts filter; some districts are removing devices in early grades. Journalism, 45+ interviews.
- Fordham Institute in The 74, 2026-11-09: one in three high-school students play games or watch unassigned
  video daily. Older than our children; a think tank with a case against one-to-one devices.
- CrazyGames docs: audience 13 or more; Chromebook support required on 4GB machines. Poki school share is F7.

### Languages
2025 article views, all-access, human users: en 106,095; ru 63,377; fr 48,308; pl 25,760; ja 13,605;
he 8,171; da 7,325; bg 7,231; et 4,798; nl 4,507; lt 2,639; sv 914; zh 639; scn 98; total 293,467.
No German, Spanish, Italian or Portuguese article is linked from the English one.
notes: discovery-offline F4 gives the English figure only; English is about a third of the whole.
French months: 3,000-4,000, but July 5,921 and August 8,068 (school holidays: a guess).
Autocomplete: 21 queries, unofficial feed, no volumes.

### A correction to round one
notes: card-faces counts "Go Fish, Crazy Eights (3 apps) | 724" reviews. App 1398987473 in that set is a
fishing game: in its 400 saved reviews "card" appears 0 times and fishing words 96 times. The card base is
324. Its result (0 legibility complaints) does not change.

## Not reached
- Ofcom children's media report: 403. Its figures appear in search snippets only and are not used.
- Kidscreen on the Common Sense census: 403. The census PDF was not downloaded; device minutes are snippet only.
- Similarweb site pages: returned an empty challenge page (202); snippets only.
- Google Trends: 429 on one try.
- Wikipedia views for the Norwegian article: 404 (other languages succeeded on a later try).
- No public audience figure for any War game, in a browser or an app store.
- Only the player can say who plays this page; it has no telemetry and should not gain any.

## Sources
S1 https://einaregilsson.com/story-of-cardgames-io - maker's history of cardgames.io - 2021-04-08 - 2026-12-23
S2 https://dev.to/ace_rei/how-we-built-a-card-game-platform-with-3-million-players-and-what-we-learned-mj0 - founder's account - 2026-04-06 - 2026-12-23
S3 https://www.aarp.org/press/releases/2026-10-22-aarp-gaming-study/ - survey release - 2026-10-22 - 2026-12-23
S4 https://www.theesa.com/annual-esa-study-reveals-video-games-universal-appeal-across-generations/ - release - 2025-06-03 - 2026-12-23
S5 https://www.similarweb.com/website/cardgames.io/ (also /worldofcardgames.com, /cardzmania.com) - estimates - 2026 - snippet only
S6 https://poki.com/blog/state-of-web-gaming-report-2026 - sponsored survey - 2026-06-25 - 2026-12-23
S7 https://trysolitaire.pages.dev/blog/monthly-report-april-2026 - site's own counts - 2026-05-01 - 2026-12-23
S8 https://hechingerreport.org/schools-try-to-block-kids-from-accessing-dangerous-content-and-games-online-little-kids-are-outsmarting-them/ - journalism - 2026-07-08 - 2026-12-23
S9 https://www.the74million.org/?p=1041785 - think-tank survey write-up - 2026-11-09 - 2026-12-23
S10 https://docs.crazygames.com/requirements/intro/ , /gameplay/ , /technical/ - portal rules - undated - 2026-12-23
S11 https://support.google.com/googleplay/answer/4346705?hl=en - review policy - undated - 2026-12-23
S12 https://www.commonsensemedia.org/research/the-2025-common-sense-census-media-use-by-kids-zero-to-eight - census summary - 2025-02-26 - 2026-12-23
S13 https://www.commonsensemedia.org/press-releases/digital-childhood-starts-at-age-two-landmark-study-shows-evolution-of-young-childrens-media-use - release - 2025-02-26 - 2026-12-23
S14 https://www.solitairebliss.com/blog/americans-video-game-obsession - vendor survey - 2022-08-10 - 2026-12-23
S15 https://wikimedia.org/api/rest_v1/metrics/pageviews/ - per-article views, 2025 - 2026-12-23
S16 https://suggestqueries.google.com/complete/search - autocomplete strings - 2026-12-23
S17 https://support.google.com/families/answer/7106960?hl=en - child accounts; says nothing on reviews - undated - 2026-12-23
S18 saved review files from this month's workers (war-reviews-recent, kids-app-reviews, older-and-disabled-players, card-faces, house-rules-census) - 2009-2026 - 2026-12-23
S19 web search on github.io school blocking - only list and ad pages, none opened or relied on - 2026-12-23

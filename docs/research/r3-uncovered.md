# r3-uncovered: comparables nobody had looked at closely

Claude Sonnet 5.6, 2026-12-23. About 55 pages and files opened, 17 searches. Code was read, nothing was run or
watched in a browser. Builds on notes: web-and-year, kids-card-apps, r2-uncovered-comparables, build-oss.

## Findings

- F1 (some) Worth taking: a longer tie (S1-S4), the tied rank named (S4). Add to comparables: Bata-Waf and
  Batanimo, mathbrain War, 27macska War, GCompris (adjacent), Bluey 5-in-1 (substitute). No kids-site War.
- F2 (pattern) Four web peers hold a tie longer than our 240 ms default: about 1,350 ms (auto, S3), 950 ms
  before war cards fly (S2), 800 ms (S4), 1,200 ms then waits for the player (S1). Code read. S1-S4.
- F3 (single) 0 of 77 war-or-tie reviews, out of 473 distinct War app reviews (2009-2026), matched a
  keyword search for ties going too fast. Those are other apps, so this says nothing about ours. S20.
- F4 (pattern) No War game turned up on PBS KIDS, ABCya, Starfall, Toy Theater or Math Playground (sitemaps
  and search). Their comparing activities use signs or pick-the-larger tasks. PBS tells parents to play with
  real cards. S8-S12.
- F5 (single) GCompris has 208 activity-folder entries, no War. Nearest: compare numbers with signs, memory
  against Tux, dice counting. Win and lose show as a picture plus sound, no words. Release 26.2, 2026-09-23. S7.
- F6 (single, one maker) Djeco Bata-Waf (3+, 36 cards) and Batanimo (3+, "10 minutes") show value as animal
  size, so non-counters can compare. Bata-Waf's tie: call the name, one face-down card, not three. S13, S14.
- F7 (some) Bata-Waf users: 3 usable Ludum reviews (2023-2024) say instantly understood, not too long, adults
  a bit bored; a grandparent blogger (free-product reviewer) says older players tired first. S15, S16.
- F8 (single) 27macska War was made and last pushed on 2026-11-17 (14 commits), with 0 stars, forks or issues.
  It is no evidence that players want to pick from three cards. S1.
- F9 (single) mathbrain opens on setup: opponent "Boltz the robot" or two players, three games, "First to 26 or
  5:00" or "Win every card", sum quiz, then "Deal the cards". Ages 6+, ads. No reviews shown. S2.
- F10 (single) TableTurn's war line says why: "Two [rank]s — war! Three cards down, one up", and "Double war!"
  on a chain. Ours says "WAR!" (Math War adds the equal sums). S4; warcardgame.html.
- F11 (some) Boxed children's War goes to picture decks: Bata-Waf and Dinosaur War (oversized) have 36 cards,
  Wild King (4+) uses wild animals, Bluey bundles War with four other games on 53 jumbo cards. S13, S17-S19.

## Candidates

- C1 Keep a tie on screen at least about 0.8 s, at least for manual flips, whatever the speed. Partly: the
  pause exists, 240 ms at default. F2 F3. Also notes: child-ux M7.
- C2 War line names the tied rank and what happens next ("Two 7s: WAR! 3 down, 1 up"), with counts from RULES
  and the hand. Partly: "WAR!" only. F10.
- C3 Give the opponent a name or character instead of "CPU". Missing. F5 F9; notes: kids-card-apps F1.
- C4 Show value by picture for non-counters: countable pips, not a second size-bar system. Missing. F6;
  notes: card-faces C1 covers the build.
- C5 Do not build pick-from-three on this evidence: the one page doing it has no users to hear from. F8;
  notes: small-choice.
- C6 Do not build a peek or comeback bought with an ad view (mathbrain has both): D7 already rules out ads.
  F9.

## Detail

### 27macska War (closest one-file peer) - S1
- Status: public repo, one day of work, last change 2026-11-17. index page is a single "Play War" link.
- First screen: "WAR", "Choose how you want to play." Mode (Draw 3 default, or Classic), opponent (computer or
  friend online), speed (Slow, Normal, Fast, Instant), rounds (default 3), "Start game".
- Tie: called a duel; red pulsing outline on the tied cards, drum roll, a "DUEL!" dialog, "Place duel card 1 of
  3". Tied cards stay 1,600 / 1,200 / 500 ms. A one-rank win gets "CLOSE CALL!".
- Length: a round is one trip through the draw pile, 3 by default, more cards wins. No median stated.
- Does that we do not: hand of three, online friend, music (on/off and volume kept in localStorage).
- Users say: nothing anywhere we looked (0 stars, 0 issues).

### mathbrainbreak War - S2
- Status: live; footer 2026; no page date or Last-Modified found.
- Play page text: "Flip the top card of your deck. The higher card takes both."
- Tie: "WAR!" rainbow banner, screen shake, three low thuds, a "Wars" counter; face-down cards fly in one by
  one. About 2 s in all at 1x.
- Length: Short ends at 26 cards (20 in Product War) or 5 minutes; Full until one has every card.
- Does that we do not: two players on one device, avatars, top-5 list kept on device, quiz toggle, share to
  classroom and embed code, tap your deck.

### Other War pages listed in web-and-year - S3-S6
- GameReadyGo: tie auto delay is the speed (1,400 / 850 / 300 ms) plus 500 ms. No date found.
- TableTurn: war line as in F10, then 800 ms (300 ms fast) before the face-down cards. No date found.
- mympgames: opens on a room/lobby screen; ties are not a war. barfinder: opens on "Decks to play through".
  best.free: deck of difficulty and pause controls; its tie timing was not read (minified script).
- playboarded, onlinesologames, fastplaygames: landing or how-to text first. fastplaygames says a tie needs
  another tap, dated 2026-03-13. No user comments seen on any of these.

### GCompris - S7
- Free, open source, alive (26.2 on 2026-09-23). "Compare numbers": "Compare the numbers and choose the
  corresponding sign." Memory has a "against Tux" variant where Tux plays with random skill.
- Win/lose picture: flower, gnu, lion, note, smiley or Tux, good and bad versions, with voice or sound.
- comparator and memory last committed 2026-03-03. User reviews were not looked for.

### Children's sites - S8-S12
- Toy Theater: no War page (/war/ and /category/cards/ are 404). Nearest: "More Less", "Compare",
  "Fraction Tug" (choose the larger fraction against the computer, five pulls ahead wins).
- Math Playground: 1,001 sitemap URLs, none a War game. PBS KIDS: none in sitemap. Starfall: none found.
  ABCya: "Comparing Number Values Jr." (snippet only; its page is a script shell).
- PBS Parents article: remove J, Q, K, A for young children; if stuck, count the symbols; a tie is a "duel",
  and one face-down card makes the game last longer. Already in notes: card-faces and classroom-topit.

### Boxed games
- Bata-Waf rules: "From the age of 3 years"; 36 cards, values 1-6 drawn as dog height beside a scale; aim is
  to win all cards. The blogger instead plays ties as first-to-shout wins, which is not the publisher's rule.
- Ludum: listed as under 20 minutes; shows 4 reviews, one of them "not yet used".
- Batanimo: size tie is a "battle", 2-4 players, $17.99. Its users were not read.
- Wild King (Mudpuppy): "classic War card game" twist, travel box, 4+. No reviews on the page opened.
- Bluey 5-in-1: rated 4.8 from 17 ratings on Well.ca; review text did not load. A snippet says discontinued
  (snippet only).
- Dinosaur War (Outset): 36 oversized cards, nine dinosaurs; 4+ is from a snippet only.
- Shark Bite War (Goliath), 4+: snippet only; the product page returned 404, so sale status is unknown.

### Comparables table
- Add: Djeco Bata-Waf / Batanimo (substitute, ages 3+, picture values); mathbrain War (direct web); 27macska War
  (direct, one file, no users); GCompris (adjacent, open source); Bluey 5-in-1 (substitute).
- Leave out as War comparables: PBS KIDS, ABCya, Starfall, Toy Theater, Math Playground (none has War).

## Not reached

- consobaby.com Bata-Waf reviews: 403. play-in.com Bata-Waf: 403. family-nation.com: 403.
- walmart.com Bluey listing: captcha. rainbowresource (404), hobbylobby (410), Goliath product page (404).
- oneluckeywife.com Bata-Waf review: the address now serves a gambling page; not used.
- Online play, sound and animation on every page: not watched, only read in code.

## Sources

url - what it is - date published - date opened (all 2026-12-23)
- S1 https://27macska.github.io/war/war.html and https://github.com/27macska/war - one-file War - 2026-11-17
- S2 https://mathbrainbreak.com/games/war-card-game/ and /play/war-card-game - War page and code - not stated
- S3 https://gamereadygo.com/games/war-card-game/ - War page and script - not stated
- S4 https://tableturngames.com/war - War page and script - not stated
- S5 https://mympgames.com/play/war-cards , https://barfinder.com/play/solo/war ,
  https://best.free/games/war/ - War pages - not stated
- S6 https://playboarded.com/games/war_cards , https://onlinesologames.com/war ,
  https://fastplaygames.com/games/war-card - War pages - not stated; 2026-03-13 (last)
- S7 https://gcompris.net/news-en.html and https://github.com/gcompris/GCompris-qt - news and source - 2026-09-23
- S8 https://toytheater.com/ - sitemaps and compare pages - not stated
- S9 https://www.mathplayground.com/sitemap_main.xml - sitemap - not stated
- S10 https://pbskids.org/games and https://www.pbs.org/parents/crafts-and-experiments/practice-math-through-card-game-war - games list, parent article - not stated
- S11 https://www.starfall.com/h/ - site front page - not stated
- S12 https://www.abcya.com/ - game pages (script shell) - not stated
- S13 https://mousetoys.eu/userfiles/product_files_shared/Djeco%20Guides/DJ05104_EN.pdf - Bata-Waf rules - not stated
- S14 https://kolkid.ca/products/djeco-cards-batanimo - shop listing - not stated
- S15 https://www.ludum.fr/jeux-de-societe-enfant-2-a-4-ans/bata-waf-1072 - listing and reviews - 2023-2024 reviews
- S16 https://www.flandersfamily.info/web/2022/09/23/bata-waf-card-game-review/ - blog review - 2022-09-23
- S17 https://logicaltoys.co.nz/products/wild-king-card-game - shop listing - not stated
- S18 https://well.ca/products/bluey-5-in-1-card-game-set_222595.html - shop listing - not stated
- S19 https://www.boardgamebliss.com/collections/games-less-than-10/products/dinosaur-war-card-game - shop listing - not stated
- S20 saved War app reviews (war-reviews-recent JSON in the scratch folder) - 2009-09-14 to 2026-12-21

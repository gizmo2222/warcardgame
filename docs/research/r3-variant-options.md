# Rule options other War games offer, and the ones players ask for

Claude Sonnet 5.6, 2026-12-23. About 25 pages and 104 GitHub READMEs opened; 9 web searches, 14 iTunes app
searches, 8 GitHub searches. Web game rows also lean on notes: web-and-year.

## Findings

- F1. Answer: add at most one set, "Numbers only" (ace to 10, limit 31), on thin evidence. Add no one-pass,
  36-card or low-wins set. Drop "Low cards first"; rename "One-down wars". Keep Standard, Classic, Quick, Math War.
  (single; S1-S6)
- F2. Rule requests are rare: 12 of 764 War reviews (1.6%), 2009-2026, plus 2 on a Russian app page. None asks
  for jokers, ace low, one pass, a 36-card deck or low-card-wins as a new mode. (pattern; S1, S6)
- F3. The two repeated asks already exist here: shuffle the won cards (4 reviews; Standard does) and play until
  one side holds every card (2 reviews; Classic). (some; S1)
- F4. Options mostly shorten the game: 13 of the 21 apps and pages with options offer a timer, win target,
  round cap, short mode or most-cards ending. (pattern; table)
- F5. Rarer options: face-down count in 3 apps, jokers 3, one pass 2, low card wins 1, ace low none seen.
  Clearly paid: only one app's 5-8 player tables and hand-of-three mode. (single; table)
- F6. One pass is offered (two products) and taught (a parents' guide, a rules site), but no review asks. It
  draws 9-16% of games (notes: r3-sim-sets F5). A parent wanting a sure end already has the round limit. (some;
  S2, S7, S8)
- F7. Six-beats-ace is the default in a Russian 36-card app with 100k+ downloads. A complaint that the ace took
  the six drew 87 helpful votes. It serves Russian speakers, not this English page. (single; S6)
- F8. Low card wins: one app lists it among house rules; no review and none of 4 parent or teacher pages opened
  offers or asks for it. A teacher practising "less" might pick it. D19 stands. (some; S2, S9-S11)
- F9. "First to 3 wars" is offered by 3 apps, but an adult reviewer rejects it: "That's not how the game in real
  life works." (some; S1, S2, S12)
- F10. "Low cards first" reads as low-card-wins: notes: classroom-topit C7 took it so, wrongly (also flagged in
  r3-which-is-more F14). No app or page read names a mode after pot order. (some; notes)
- F11. No War review complains of too many options. Among 4,576 card-game reviews, about 2 complain of menus and
  about 4 praise custom rules. No source gives a number; six sets is untested either way. (some; S1, S13)
- F12. Makers split: cardgames.io keeps one rule set per game and refuses most suggestions; CardzMania
  advertises 175 variations; a board-game port's maker avoids long option lists. (pattern; S14-S16)
- F13. Number-only decks are the one child-specific deck option: an app sells 2-5 and 2-9 decks, and a rules
  site suggests removing face cards. No review asks. (some; S3, S5)
- F14. Most apps with options offer one to three. One outlier has named modes plus eight house rules; no War
  review read says whether that helps or confuses. (single; S2)

## Candidates

- C1. Partly. "Numbers only" set: `deck: 40, maxRounds: 31`; the 40-card deck exists for Math War. The same as
  notes: r3-sim-sets C2. Add only if a small-child set is wanted; demand is not shown. (F1, F13)
- C2. Exists, remove it. "Low cards first" is pot order only, nobody asks for it and it misleads. If kept, call
  it "Won cards go back lowest first". (F10)
- C3. Exists, rename. "One-down wars" to "Wars: 1 card face down". My wording judgement; the one related review
  in notes: war-reviews-recent came to like fewer face-down cards. (F1)
- C4. Partly. Quick game ends at round 31 instead of 500 (notes: r3-sim-sets C1). Short endings are the most
  offered option in other software, and Quick is where this page has it. (F4)
- C5. Do not build a one-pass set: draws 9-16%, no requests, and the round limit already gives "most cards
  wins". Missing. (F6)
- C6. Do not build Russian 36 with six beating ace: wrong audience for an English page, and notes: r3-sim-sets
  F8 found it changes length by 1-2%. Missing. (F7)
- C7. Do not build low card wins: no requests, no change to play (notes: r3-sim-sets F7). Keep D19. Missing.
  (F8)
- C8. Do not build jokers, ace low, first-to-3-wars or per-rule switches: no requests, and one open objection to
  a war-count ending. Keep named sets, no more than now. Missing. (F2, F9, F11)

## Detail

### (a) Options offered

"Free" means no sign that the option costs money. Apps seen only as a store description were not played.

| App or page | Rule options | Default | Paid |
|---|---|---|---|
| War Card Game for Two Players, iOS and Android (S4) | 1 or 2 players; 32 or 52; jokers (beat ace); face-down 1, 2 or 3; random or by-colour deal | not stated | free; purchase removes ads |
| War - Classic Card Game, com.dawikk.wojna (S2) | Modes: Quick (battle cap), Classic, Polish 24, Marathon, Three Down, Life and Death (32, one pass). House rules: face-down count, running out in war, collect or set aside, multi-ties, battle cap, deal by colour, lowest wins, first to 3 or 5 wars; jokers; best of 3 or 5 | war shows 1 down | rules free; 5-8 player tables and hand-of-3 mode in Pro |
| War - Card War, com.ProMM.WarCardWar (S12) | Two modes; win condition (all cards, 5 wins, 10...); see cards; 1-15 war cards; manual or computer | not stated | free |
| Card War Game Battle Classic, com.cardwargame (S12) | Classic; first to capture 30; first to 10 points; 3-minute blitz | 3 down | VIP pass lists optional features |
| com.war.game (S12) | Offline, online, 2 players; all 52 or first to 3 wars | 3 down | free |
| War Card Game Online, iOS 1615531717 (S3) | All 52 or first to 3 wars; instant war; casino mode | 3 down | free; store |
| Cards Battle, iOS and Android (S3, S12) | Computer or hot seat; two 3-minute modes, most cards wins | 3 down | free |
| My First Card Game: War (S3) | Deck of 16 (2-5), 32 (2-9) or 52; 1-2 players | not stated | app costs £0.99 |
| War - Playing card game (S3) | 1-3 opponents; 8, 16, 32 or 54 cards; animal cards | not stated | free; animal pack |
| The War - Card Game (S3) | 2 or 4 players; "configurable rules", not listed | 1 down | free |
| game.cards.war (S12) | 2, 3 or 4 players; difficulty; simulate to the end | 3 down | free |
| com.appzitter.war.card.game (S12) | Computer or local; number of players; auto play | 3 down | free |
| Пьяница, com.leaflock.drunkard (S6) | Six takes ace on or off; computer or hot seat | 36 cards, six takes ace, 1 down + 1 up | free; ads |
| gamereadygo (notes) | Classic, first to 10, 3 minutes | 3 down | free |
| mathbrainbreak (notes) | War, Sum War, Product War; short or full | not stated | free |
| barfinder (notes) | 1-4 decks, one pass, most cards wins | not stated | free |
| playboardgames (notes) | Standard or short war | standard | free |
| gamesvora (notes) | Round cap none, 50, 100, 250 | 3 down | free |
| CardzMania (S15) | 2-12 players, teams; points or rounds to end; turn timer; choose a card; first card wins ties; suit ranks; trump; double deck | War as usual | free |
| A one-file GitHub page (notes) | Pick 1 of 3 or Classic; round limit | pick 1 of 3 | free |
| 2player.gg (notes) | Same device, computer or friend | not stated | free |
| No rule option found: cardgames.io, La Bataille (2 apps), Пьяница iOS, War Free (players only; a 2011 review mentions 26 or 52), 5 more small iOS apps, tableturn, playboarded | | | |

GitHub: of 104 READMEs read from 132 War repositories, practically none offers a selectable rule.

### (b) Requests, merged with the 7 in notes: war-reviews-recent

Sample: 764 de-duplicated War reviews, 2009-09-14 to 2026-12-21, saved by this research from review feeds and
store pages; 500 are from one iOS app (War Free). A word filter plus a read of the non-English reviews; a
request worded unusually could be missed. Ages mostly unstated.

| Rule wanted | Reviews | Where, when, who |
|---|---|---|
| Play until one side has every card, no cut-off | 2 | com.war.game 2023 and 2026 (the 2026 one an adult solo player) |
| Shuffle won or used cards | 4 | War Free 2013 (adult); War for Two 2018; Cards Battle 2016 (Polish); iOS 6471267698, 2026 |
| Three face down | (1) | the same 6471267698 review of 2026; not counted twice |
| A two beats the ace | 1 | War Free 2011, Italian |
| Open or closed battle, choose cards for older children | 1 | iOS 433602658, 2011, French adult about a niece |
| A short-handed war should cost both the same | 1 | War Free 2023 |
| Double war did not happen | 1 | War Free 2019 |
| More options, shorter or varied play | 2 | War Free 2011; iOS 946926238, 2015 |
| Six takes the ace | 2 | leaflock page, 2020 (87 found it helpful) and 2024; the developer says it is a setting |

The first eight rows are the 12 of F2. One more 2018 review ("two beats everything", unclear) is left out.

### (c) The three sets under discussion

- One pass. For: Life and Death is in a popular War app and a rules site lists it for children; Scary Mommy's
  parent guide ends after the 26 cards and counts piles (S2, S7, S8). rarepike suggests a 10-15 minute timer or
  skipping the war instead (S5). Against: draws, and no review asks. Pickers: parents short of time.
- Russian 36. For: it is how that audience plays, and they object when the app does otherwise (S6). Against:
  Russian Wikipedia calls the rule optional (notes: world-variants), and the page is in English. Pickers:
  Russian-speaking families.
- Low card wins. For: classrooms use it (notes: house-rules-census, 8 of 52 texts); one app offers it (S2).
  Against: nobody asks; mathymoments, PBS, busytoddler and rarepike's children's page do not offer it (S9-S11,
  S5). Pickers: a teacher teaching "smaller".

### (d) How many options

- Evidence of harm from six sets: none. Evidence of benefit: none specific to War beyond F3 and F4.
- The 4,576 other reviews are de-duplicated children's and family card-game reviews (2009-2026), filtered by
  word: about 2 on too many menus or games, about 2 on confusing rules or settings, about 4 praising
  customisable rules, about 4 on rules changed or wrong. Small counts from a filter, not a measured share.
- cardgames.io's reason is upkeep and focus, not a test with players. CardzMania serves adults across many
  games. Neither is a page for a 4-9 year old.
- My judgement: hold the menu at six or fewer. C1 with C2 leaves it at six.

## Not reached

- rustore.ru, yandex.ru/games, lifehacker.ru, vk.ru: connection failed.
- videogamegeek: 403, not retried.
- Some Play listings returned Not Found (frigate and one war.card.game package).
- No Reddit thread surfaced in search; Reddit and PullPush not fetched.
- No app was installed or played, so defaults marked "not stated" are unknown.
- No Chinese or Japanese app store search beyond the iTunes queries; no Arabic or Hindi.

## Sources

- S1. Saved War review feeds and store reviews (scratchpad; feeds as listed in notes: war-reviews-recent) -
  764 reviews - 2009-2026 - read 2026-12-23
- S2. https://play.google.com/store/apps/details?id=com.dawikk.wojna - modes and house rules - updated
  2026-11-24 - 2026-12-23
- S3. https://itunes.apple.com/search (14 queries) - iOS War app descriptions, 284 results - n.d. - 2026-12-23
- S4. https://dunjegame.com/games/bataille-cartes/ and
  https://play.google.com/store/apps/details?id=com.dunjegame.bataillegratuit - options - n.d. - 2026-12-23
- S5. https://rarepike.com/war/quick-variants/ and https://rarepike.com/war/for-kids/ - short variants - n.d. -
  2026-12-23
- S6. https://play.google.com/store/apps/details?id=com.leaflock.drunkard&hl=ru&gl=RU - Russian app, reviews -
  updated 2026-08-10 - 2026-12-23
- S7. https://www.scarymommy.com/war-card-game - parent guide - n.d. - 2026-12-23
- S8. https://gamerules.com/rules/life-and-death/ - one-pass rules - n.d. - 2026-12-23
- S9. https://mathymoments.com/2017/01/24/war/ - classroom War - 2017-01-24 - 2026-12-23
- S10. https://www.pbs.org/parents/crafts-and-experiments/practice-math-through-card-game-war - parents - n.d. -
  2026-12-23
- S11. https://busytoddler.com/war-math-card-game/ - parent - n.d. - 2026-12-23
- S12. Google Play listings, https://play.google.com/store/apps/details?id= plus com.ProMM.WarCardWar,
  com.cardwargame, com.war.game, game.cards.war, com.appzitter.war.card.game,
  com.radefffactory.cardsbattle - n.d. - 2026-12-23
- S13. Saved reviews of children's and family card apps (scratchpad) - 4,576 - 2009-2026 - 2026-12-23
- S14. https://cardgames.io/ FAQ and https://cardgames.io/war/ - maker on variations - n.d. - 2026-12-23
- S15. https://www.cardzmania.com/War - options - n.d. - 2026-12-23
- S16. https://steamcommunity.com/app/247000/discussions/0/558747922264231529 - digital board game maker on
  option lists - date not recorded - 2026-12-23

# The tie: what people love about War, and how long that moment should last

Sonnet 5.6 (claude-sonnet-5-6), 2026-12-23. About 30 web pages opened, plus source files from GitHub
repositories; 12 web searches. Review counts are one reader's hand codes of files saved by earlier workers.

## Findings

F1. **Manual: a tie waits for Flip at every speed. Auto Play tie hold, speed 1 to 10: 2000, 1800, 1600, 1400, 1200, 1000, 800, 600, 500, 500 ms.** Judgement from F6-F12; no source measures a War tie. (S1-S13)

F2. The tie is a small share of praise: 7 of 467 War reviews with 4-5 stars (1.5%; 7 of 225 giving any reason). Passing time 55, faithful to the real game 45, nostalgia 37, simple 35. pattern (R1)

F3. 242 of those 467 give no reason. Suspense 3, winning a big pile 0, calm 13, fast 8, luck as fine 8, playing with someone 25, no ads 20. pattern (R1)

F4. Family accounts do name the tie: one parent's children shouted "War!" together, another's wanted three-way ties, a guide calls wars the highlight. So F2 does not show wars are unimportant to small children. pattern, thin (S14, S15, S16)

F5. At the table a war is a spoken count: "Some say \"I - de - clare - war\"", a card per beat, the last turned face up. I estimate that takes about 2 seconds; nobody measured it. some (S17, S18)

F6. No evidence that ties are too fast or too slow: 0 of 833 War reviews say either about the war (26 pace-word and 19 seeing-word hits read). General pace complaints go both ways. pattern of absence (R1)

F7. Of 10 War programs read with a real war, 5 wait for a tap or click, 3 hold on a timer (about 0.25, 0.8, 2 s), 2 do not pause. some (S1-S10)

F8. Two published apps also use taps: a War Free reviewer (2015) writes "I tap on my card when we have War"; the children's app Duckie Deck Card Wars has each player tap their card. some (R1, S11)

F9. Ours holds a tie 240 ms at default speed. The deal animation takes 120 of those, so the matching cards sit still about 120 ms, then are replaced. Among timed holds read, only one hobby program is as short. single (code; S3)

F10. Five-year-olds took 1,600 ms on average (adults 500) to press whether one digit was above or below five. That includes the key press, and is not a two-card comparison. single, measured, n=14 (S12)

F11. BBC subtitle guidance for readers is 0.33-0.375 s per word, so even "WAR!" outlasts 240 ms. Google notes most under-5s cannot read: the tie has to show on the cards. some (S19, S20)

F12. Accessibility guidance: adjustable game speed, text advanced at the player's own pace, and a 0.5 s cool-down between inputs. Game-feel writing says reveal pauses are tuned by testing; none gives a figure for children. some (S13, S21)

F13. Other card apps do get "gone too fast" complaints, from adults: a Crazy Eights colour change, a Hearts trick. So F6 may reflect War's simplicity rather than good timing. some (R1)

F14. Cost of F1 in Auto Play: about 13 ties a game (6.3 per 100 rounds, median 202). A median game grows about 12 s on 48 s at speed 5, 5 s on 24 s at speed 10. computed (code, docs/BALANCE.md)

## Candidates

C1. In manual play a tie stops and says "WAR! Press Flip"; the same button and key continue, chained ties included. Turning Auto Play on also continues. missing (F1, F5, F7, F8)

C2. Ignore Flip for about 500 ms after a tie appears, and ignore key repeat, so a double tap or held Enter cannot skip the war. Add a test beside P2-1's. missing (F12)

C3. Give Auto Play ties their own wait, max(500, 2200 - 200 x speed) ms, instead of 1200 / speed. Ordinary rounds keep today's timing. missing (F9, F10, F14)

C4. Outline both tied cards while the tie waits, so a child who cannot read sees the match. Winners glow today; tied cards get nothing. Still under reduced motion. missing (F11)

C5. Lay the face-down cards one beat at a time, like the table count, inside the hold; at once under reduced motion. Worth it only after C1 and C3. partly (pile appears at once) (F5)

C6. Do not build bigger war effects, more frequent wars or a big-pile fanfare: no praise asks for them, and low-star war mentions are mostly about losing wars. (F2, F3)

C7. Do not add a separate tie-speed setting. The speed slider exists, no War review asks, and C1 gives manual players all the time they want. (F6, F12)

## Detail

### Praise count (Q3)

Sample: war-reviews-recent/{new,rss,apple,play}.json, older-and-disabled-players/rev_war.json and the War
apps in card-faces/rv.json: 1,481 rows, 833 unique, Casino War removed. Mostly War Free (iOS 317204423,
554 rows), then War for Two Players, War - No Ads!, War - Fun Classic Card Game and four Google Play apps.
4-5 stars: 467 unique (2009-09-22 to 2026-12-21), 106 dated 2019 or later. A review can carry several
themes. Speakers are mostly unstated, so read these as adults unless the text says otherwise.

| Theme | All 467 | 2019+ (106) |
|---|---|---|
| passing time, waiting, bored | 55 | 8 |
| faithful to the real game | 45 | 12 |
| nostalgia, childhood | 37 | 9 |
| simple, no thinking | 35 | 12 |
| playing with someone | 25 | 3 |
| no ads, free | 20 | 17 |
| addictive | 17 | 3 |
| looks or sound | 14 | 4 |
| no deck, shuffling or mess | 14 | 4 |
| calm, relaxing | 13 | 4 |
| fast, short | 8 | 2 |
| beating the computer | 8 | 4 |
| luck or no skill, as a good thing | 8 | 1 |
| playing alone | 8 | 2 |
| **the war or tie itself** | **7** | **3** |
| suspense, excitement | 3 | 1 |
| teaches something | 3 | 2 |
| winning a big pile | 0 | 0 |

War praise, verbatim: "war is my favorite part!" (2012); "I love how it dose wars" (2011, War Free,
https://apps.apple.com/us/app/id317204423). One is weak (first disliked the two face-down cards, now likes
them), one is joking. Speakers who name family: grandparents whose grandchildren pick it first, a
grandchild remembering play with a grandparent, a parent who says it keeps the children quiet.

Low stars (356 reviews, 3 stars or fewer): about 20 mention the war, nearly all to say the computer wins
them, which matches "rigged" in notes: war-reviews-recent F1.

### Family accounts

- Parent, 2008, child aged 5: "Smaller children really get into this" and they shouted "War!" together (S14).
- Parent, 2019, sons 7 and 4, three-handed: "The biggest competitions were if we could have three-way ties";
  the same text says no one cared about the result (S15).
- Guide writer, 2026: tells adults to treat ties as the high point of the game for the youngest (S16).
- Four teaching or parenting pages (busytoddler, mathymoments, PBS, scarymommy) say little about enjoyment.

### Tie timing elsewhere

| Program | After a tie | Source |
|---|---|---|
| cardgames.io War | WAR banner about 0.7 s at normal speed, then the player clicks each war card | S1 |
| mini-game-planet War | 400 ms, banner, then 800 ms, automatic | S2 |
| RolbitDev/War-web | max(140, 0.6 x speed) = 252 ms at default, then 80 ms, automatic | S3 |
| MisterTeeRoland/war | 2,000 ms banner before the war cards, automatic | S4 |
| bobsomers/war | 1,500 ms, cards laid at 250 ms each, then waits for the player | S5 |
| nateberkopec/war-game-tutorial | "WAR!" 1,500 ms; manual draws wait; result 5,000 ms unless tapped | S6 |
| kjsheehy/War | waits for a deck click | S7 |
| nuetzi/warCardGame | "Click OK to continue" dialog | S8 |
| allxie/war, dgorgan/war | no pause | S9, S10 |

WebDevSimplified/War-Card-Game shows "Draw" and waits for a click but has no war, so it is not counted.
These are mostly hobby code; only cardgames.io is a site with a known audience. This is a sample found by
search, not all War games.

### Why the table in F1

- Manual: the child already taps every other round, so a tap for the war adds no new skill and no wait
  value is needed. The slider then changes only the deal animation.
- Auto Play: 1,200 ms at the default is below a five-year-old's 1,600 ms (F10) but long enough to see two
  matching ranks, and inside the 0.8-2 s of the timed programs above. 500 ms is the floor for people who
  turned the speed up to get through; at speed 10 the tie still lasts four ordinary rounds.
- Formula: max(500, 2200 - 200 x speed). Playtest it with a child; no number here is measured for this game.

### Where this differs from earlier notes

- notes: r2-sound-feel C6 suggests about 1.5 x the normal gap, under 1 s at speed 1. That is 360 ms at the
  default, shorter than every deliberate hold in the table but one. I recommend much longer.
- notes: r2-sound-feel F17 and C4: the page now sets the deal animation to half the wait, at most 250 ms
  (`dealMs`), so the animation no longer outlasts the gap.
- notes: r2-skip-to-end F7 and C7 (keep the war visible below top speed): agreed; F1 keeps it visible at
  top speed too.

### Code points for a build session

`battle()` ends a tie with `schedule(() => battle(pot), speedDelay())`. `flip()` returns while `busy`, and
`updateButtons` marks Flip `aria-disabled` while `busy`, so C1 needs a waiting state that leaves Flip
usable. `changeSpeed` re-arms a pending wait with `speedDelay()`, so C3 must re-arm a tie with the tie wait.

## Not reached

- planningwithkids.com/?p=15863: 403.
- medium.com/n3twork card-reveal UX article: 403.
- solitaired.com/war-card-game and playpager.com/war-card-game/: 404.
- vipgames.com/war, app.cinevva.com/arcade/table-war, cardzmania.com/War: game code not readable or not read.
- Sesame Workshop's full preschool report: only its summary page was opened; it shows nothing on pacing.
- No study of how long a young child needs to compare two playing cards, and no playtest of a War tie.

## Sources

R1. Saved review files listed under Detail; War Free page https://apps.apple.com/us/app/id317204423 - App Store and Play reviews - 2009 to 2026 - read 2026-12-23
S1. https://cardgames.io/war/ (script 1.108.1/war.min.js) - page and game code - undated - 2026-12-23
S2. https://mini-game-planet.pages.dev/games/war - page source - undated - 2026-12-23
S3. https://github.com/RolbitDev/War-web - index.html - undated - 2026-12-23
S4. https://github.com/MisterTeeRoland/war - game.js - undated - 2026-12-23
S5. https://github.com/bobsomers/war - war-ui.js - undated - 2026-12-23
S6. https://github.com/nateberkopec/war-game-tutorial - src/main.ts - undated - 2026-12-23
S7. https://github.com/kjsheehy/War - public/War/script.js - undated - 2026-12-23
S8. https://github.com/nuetzi/warCardGame - game.js - undated - 2026-12-23
S9. https://github.com/allxie/war - source - undated - 2026-12-23
S10. https://github.com/dgorgan/war - source - undated - 2026-12-23
S11. https://www.148apps.com/reviews/duckie-deck-card-wars-review - app review - 2014-12-17 - 2026-12-23
S12. https://pmc.ncbi.nlm.nih.gov/articles/PMC22775/ - Temple and Posner, number comparison at age 5, PNAS - 1998 - 2026-12-23
S13. https://gameaccessibilityguidelines.com/full-list/ - accessibility checklist - undated - 2026-12-23
S14. https://www.momadvice.com/post/old-school-momma-declares-war - parent blog - 2008-03-04 - 2026-12-23
S15. https://www.csmonitor.com/The-Home-Forum/2019/1211/Cards-were-a-level-playing-field - parent essay - 2019-12-11 - 2026-12-23
S16. https://rarepike.com/war/for-kids/ - guide - 2026-03-19 - 2026-12-23
S17. https://www.pagat.com/war/war.html - rules reference - undated - 2026-12-23
S18. https://gameonfamily.com/play-war-card-game/ - family games blog - 2025-02-10 - 2026-12-23
S19. https://www.bbc.co.uk/accessibility/forproducts/guides/subtitles/ - subtitle guidelines - undated - 2026-12-23
S20. https://developers.google.com/building-for-kids/designing-engaging-apps - design guidance - undated - 2026-12-23
S21. https://riftbound.gg/how-game-developers-use-anticipation-loops-to-keep-players-engaged-tcgs-and-slots-compared/ - blog, weak source - 2026-09-07 - 2026-12-23

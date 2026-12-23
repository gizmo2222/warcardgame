# Check: shorter games, rule sets, set names, "Pick at war" and the rules not to build

2026-12-23. Checked by one worker: rows R22, R23, R23b, R29, R33 and eleven do-not-build claims. I wrote my own
model of War, ran the page's own script on scratch copies, opened 32 rule, classroom and parent pages again, and
counted the saved reviews again with my own word patterns (846 rows, 801 different texts, 2009 to 2026).

"Flips" below means presses of the Flip button. A war plays itself out, so one press is one round.

## Verdicts

| id | claim | verdict | value | size | why, with the count |
|---|---|---|---|---|---|
| R22 | Quick game stops at round 31, most cards wins | confirmed: measured, hardly asked for | 2 | S | On the page, 1,500 games: median 31 flips, never more, 753 won, 746 lost, 1 draw. Today's Quick has a median of 54 and went to 380. Only 2 of 801 reviews ask for a shorter game |
| R23 | New set "Numbers only", ace to 10, one card up, stops at 31 | weakened | 1 | S | It works and is fair (776 won, 724 lost, 0 draws). But about 3 of the 18 classroom sheets are this game, 2 of 12 parents play it, 0 reviews ask |
| R23b | A third short set, 52 cards, stops at 51 | dropped | - | - | It works (0 level, 4.5% of games with no war) but does nothing that R22 does not do, and nobody asks for it |
| R29 | Clearer names in the rules menu | weakened: rename two sets, no lengths except Quick | 1 | S | One of our own readers took "Low cards first" to mean the smaller card wins. No player was ever asked. A length in flips is only true for a set with a hard stop |
| R33 | "Pick at war", an optional set | weakened: a yes or no for Nick, not a backlog row | 1 | M, near L | The numbers hold. But the pick changes who wins that war in only 39% of picks, about once a game, and 5 of 800 reviews want to choose cards |

## Scope to build

**R22.** Change today's Quick set. Do not add one: Quick is the set whose name promises this, and one game in ten
now runs past 147 flips.
- `RULE_SETS.quick`: `maxRounds: 500` becomes `maxRounds: 31`. Keep `overtime: true` and `deck: 32`.
- Name, in `RULE_SETS.quick.name` and in `<option value="quick">`: `Quick game (up to 31 flips)`. The stop must be
  in the name, because three one-star reviewers of other War apps were angry that a game ended before all the
  cards were won. The 32 cards are already in the rules text.
- Nothing else in the script changes. `showRules`, `finishRound` and `endGame` already say it right: "Round limit:
  from round 31 on..." and "Round limit: most cards wins."
- Tests that fail (I ran them on a scratch page with both edits; only these two): in `tests\simulate.test.js`,
  "B5b: each rule set holds exactly its rules" (line 224) and "B5c: run gives one menu row per set..." (line 264
  becomes `Quick game \(up to 31 flips\) \| 32 \| 3 \| shuffle \| 31, overtime`, and line 267 lists the name).
  Add one test: play Quick to the end on a few seeds and assert that `round` never passes 31.
- Then: `& F:\dev\warcardgame\tests\Update-CspHash.ps1`, then
  `& F:\dev\warcardgame\tests\Invoke-Simulation.ps1 -OutFile F:\dev\warcardgame\docs\BALANCE.md`, the Quick line in
  `README.md` (line 24), and the rule notes in `CLAUDE.md` and `docs\DOC-MAP.md`.
- Tell Nick: this changes a set that people can pick today. Standard and Classic stay exactly as they are.
- Leave out "Round 7 of 31" on the counter. Nobody asks for it, and I did not try it at phone width.

**R29.** Do it in the same edit as R22.
- `one-down`: `Wars: 1 card face down`. `low-first`: `Won cards go back lowest first`. Change each in `RULE_SETS`
  and in its `<option>`. The keys stay the same.
- The first name leaves out that this set also puts won cards back highest first. The rules text says so already.
- Tests that fail: `tests\simulate.test.js` lines 179, 225, 226 and 267. Also `README.md` lines 25 and 26 and
  `docs\BALANCE.md` (regenerate).
- Put no length in the other names. Standard has a median of 202 flips but one game in ten reaches 500, Classic can
  pass 1,900, and Math War has a median of 38 with 1 game in 100 past 192.
- Taking "Low cards first" out is Nick's choice, since Nick asked for it on 2026-12-04. A rename is enough.

**R23.** Only if Nick wants a set for small children. Do not let a coding session pick it up unasked.
- `numbers: { name: 'Numbers only (ace to 10)', down: 3, potOrder: 'shuffle', maxRounds: 31, overtime: true,
  deck: 40, up: 1 }`, placed before `math` (a test needs `math` to be last), and its `<option>`.
- The rules text comes out right with no change (20 cards each, the ace counts 1).
- Tests that fail: "B5b: the menu options match RULE_SETS keys", "B5b: each rule set holds exactly its rules",
  "B5c: MENU_SETS equals the page RULE_SETS" and "B5c: run gives one menu row per set".
- It makes seven sets. If it goes in, "Low cards first" is the one to give up.

**R33.** One question for Nick, with my advice: not now. If the answer is yes, build this version:
- 52 cards, 3 down, `maxRounds: 41` and not 40. An even stop leaves the counts level in 7 to 8% of games, so they
  play on; at 41 none do, and the odds are the same (careful player 65.8%, always the bigger card 63.4%).
- Computer's war card first, then two real buttons named by card. Flip is `aria-disabled` while they wait. Auto Play
  takes the left card and never stops. With one card left there is no choice, and that card is played.
- The fair note ("You win about half the games") has to change for this set. `judge` in `tests\simulate.js` would
  fail it unless the model picks at random (50%), so it needs its own rule there.
- `battle` runs on the timer today and never waits for the player. That wait is the real work.

## Do not build

| claim | does the no survive | why |
|---|---|---|
| One pass through the deck, most won cards wins | yes | Level in 10.4% of games with 52 cards and 11.0% with 32, and 21% of games have no war. Best case for it: it is the most common short ending in the rule texts, and one 2012 reviewer asked for exactly this. R22 gives the same short game with 0.01% level |
| A free "Stop here" button | yes | The player is ahead at some point in the first 10 rounds in 77% of games, so stopping when ahead wins. 0 of 801 ask. A family can stop and read the two counts now |
| R18 "Finish game" | yes | 0 of 801 ask. Three (2009, 2011, 2013) ask for a game that plays itself, which Auto Play does. At the default speed Auto Play ends a median game in under a minute, and a 31-flip Quick in about 8 seconds |
| A countdown clock | yes | 0 of 801 ask in my count. Best case: about 7 rule texts (4 of them read again) and 1 parent use a clock at the table. A stop at 31 flips does that job without rushing anyone |
| Jokers | yes | 0 of 801 ask. The game gets longer (median 234 against 204), one side gets both jokers in 49% of deals, and that side then wins 67 to 70%. Best case: 14 of 42 rule texts allow them |
| Low card wins, Russian 36-card deck | yes | 0 of 801 ask. Best case: a Russian app with that deck shows 100K+ downloads, but its players grew up with that game. Smaller wins is a variation on 6 of 18 classroom sheets, never the main game |
| Ace low | yes | 2 of 62 texts, 0 reviews. Fine inside a 40-card set, where it already is |
| First to three wars | yes, more firmly | Two apps by one maker end this way (one shows 10K+ downloads), and 3 of about 28 of their reviews are one star because the game ends too soon |
| A switch for each rule | yes | The app with the most switches shows 10+ downloads. That shows no demand; it does not prove the switches put people off |
| Short of cards for a war and you lose | yes | With 31 flips it changes nothing you can measure; with 52 cards the median goes from 204 to 180. It ends a child's game on a tie. Best case: 14 of 42 texts have it, 24 say nothing |
| A hidden hand, or a pick every turn | yes | My run, hand of 3, computer's card hidden: random 50.1%, always highest 48.0%, always lowest 53.9%. If you see its card first you win 100%. So the best simple plan gains 4 points, or the choice breaks the game |

## Contradictions settled

- **One pass first (r3-ending-early C1) or no one-pass set (r3-variant-options, r3-sim-sets).** No one-pass set. An
  odd stop on the normal game needs no second pile, no "Level!" rule and no new code.
- **A stop button (no-choice-tabletop C3, losing-and-luck) or none (r3-ending-early C5).** None: 77%, above.
- **52 cards with a stop at 51 (r3-sim-sets C3) or one new set at most (r3-variant-options).** One at most, and it is
  not needed for R22.
- **Build "Pick at war" (r3-choice-design C1) or leave War alone (r3-choice-voice).** The first is right about the
  odds. The second is right about demand, and demand decides. It stays a question for Nick.
- **Lengths in the names (r3-ending-early C4).** Right for Quick after R22, wrong for the other five.

## What I re-opened and measured

**First, what did not match the notes**
- "0 of 818 reviews ask for a short mode" is wrong. At least 2 do: War Free, 2012, four stars, wants each card shown
  once because that is shorter; and War - No Ads!, 2024, five stars, paid for the version where you see your next two
  cards because it makes games shorter.
- "5 of 12 parents shorten the game by a time limit or half a deck" is 2 of 12 (S10, S11). Five complain about the
  length (S7, S10, S11, S14, S15). Two take out picture cards (S10, S16), one of them for the counting only.
- "11 of 18 sheets" mixes two games. Seven of the 11 opened here. About 3 are one card against one card with a small
  range (c04, c08, c19); most of the others add or multiply two cards, which Math War already does.
- "17 of 62 rule texts" has two wrong rows. Scary Mommy describes one pass, not a clock. French Wikipedia has no time
  limit that I could find, so the count is 16 of 62. No text counts a stop in flips; that part is our own idea.
- "One reviewer minds first to three wars" is 3.
- small-choice says no plan with a hidden hand leaves 47.6 to 52.3%. My version gives 42.7% (always the middle card) to
  53.9%, and 35.5 to 52.4% with a stop at 41. A child can lose by choosing badly, but nobody gains much by choosing well.
- Length complaints: I count about 25 of 801 (3%), and 2 or 3 since 2019. The notes' 17 used a narrower pattern. Same
  picture: small, and mostly old.

**Model against docs/BALANCE.md.** Standard median 204 (202 there), Classic 204 (202), Quick 54 (53). Close enough.

| game (20,000 to 100,000 deals) | you win | level at the stop | median / mean flips | wars a game | games with no war |
|---|---|---|---|---|---|
| 32 cards, stop at 31 (R22) | 50.0% | 0.01% | 31 / 28 | 3.03 | 4.3% |
| 32 cards, stop at 30 | - | 7.3% play on | - | - | - |
| 40 cards, stop at 31 (R23) | 50.0% | 0 | 31 / 30 | 2.53 | 8.4% |
| 52 cards, stop at 51 (R23b) | 49.9% | 0 | 51 / 50 | 3.16 | 4.5% |
| 52 cards, stop at 31 | 49.5% | - | - | 1.94 | 15.5% |

**R22 on the page's script** (1,500 games on Auto Play, scratch copy): 75% of games end on the stop; the median is 32
timer steps, which is about 8 seconds at the default speed against about 14 today. The notes' 62 seconds by hand rests
on a guess of 2 seconds a flip, so say "31 flips" and not "one minute".

**R33, 100,000 games, stop at 40** (the notes' figure in brackets): random 49.9% (50.1), always bigger 63.5% (63.6),
careful 66.0% (66.0), 2.49 picks a game (2.5), no pick 8.9% (8.6), letters read as low 44.4% (45.3). For "worst" the
notes have 37.1%; I get 35.7% for always the smaller card, and 33.1% for losing on purpose. New: in only 39.1% of
picks do the two cards give different results, 0.97 a game. In 44% of picks "bigger" and "careful" take the same card.

**Stores, opened 2026-12-23.** com.dawikk.wojna (10+ downloads) has a short mode with a battle limit, one pass with 32
cards, and house-rule switches; choosing from a hand is in its paid version. com.war.game: 10K+, first to 3 wars.
com.leaflock.drunkard: 100K+, 36 cards.

## Not reached

- gameonfamily.com (p14): 403, so its row in the "17 of 62" is not checked.
- The ragnet.co.jp page (p37) opened, but I could not find its ending rule.
- Of the 18 classroom sheets I read 8, and I did not read the Spanish copy of Sum War. 4 of the 11 are unchecked.
- No child or adult was asked what "Low cards first" means. The evidence for R29 is one misreading by our own worker.
- Longer names in the menu at phone width: not measured. The new Quick name is shorter than the Classic name.
- One 2012 review that asks for a time limit, cited in voice-app-reviews F4, is not in the saved set.

## Sources

- S1 warcardgame.html: `RULE_SETS` 735-742, options 662-667, fair note 674 and 815; tests\simulate.js, tests\simulate.test.js
- S2 docs/BALANCE.md, menu table, lines 48-53; docs/research.md line 154 (R18)
- S3 docs/research/: r3-sim-sets, r3-variant-options, r3-ending-early, r3-choice-design, r3-choice-voice, small-choice,
  house-rules-census, classroom-topit, losing-and-luck, no-choice-tabletop
- S4 Rule texts read again: https://gamerules.com/rules/war-card-game/ , https://rarepike.com/how-to-play-war ,
  https://alcuinfonds.be/blog/jeu-de-bataille-enfant/ , https://nl.wikipedia.org/wiki/Oorlogje_(kaartspel) ,
  https://www.scarymommy.com/war-card-game , https://fr.wikipedia.org/wiki/Bataille_(jeu) , https://cardzmania.com/War ,
  https://ja.wikibooks.org/wiki/%E6%88%A6%E4%BA%89 , https://www.ragnet.co.jp/kids-trump-games/2 ,
  https://www.thegamegal.com/2020/04/29/math-war/ , https://www.fantasticfunandlearning.com/?p=9240 ,
  https://gamerules.com/rules/life-and-death/
- S5 Classroom sheets: https://everydaymath.uchicago.edu/about/understanding-em/games/addition-top-it.html ,
  https://investigations.terc.edu/wp-content/uploads/2020/05/Compare.pdf ,
  https://tasks.illustrativemathematics.org/content-standards/tasks/453 ,
  https://kcm.nku.edu/mathfactfluency/docs/Games/en-new/Game12-InstructionPage-SumWar.pdf ,
  https://www.scholastic.com/parents/school-success/learning-toolkit-blog/math-war.html ,
  https://www.weareteachers.com/math-card-games/ , https://blog.lincolnlearningsolutions.org/mental-math-practice-with-war ,
  https://www.pbs.org/parents/crafts-and-experiments/practice-math-through-card-game-war
- S6 Parents' accounts S6 to S17, addresses in docs/research/losing-and-luck.md; the two that shorten the game:
  https://planningwithkids.com/2011/12/31/war-card-game-for-kids/ and
  https://theproblemsite.com/lesson-plans/math/war-card-game--modified-for-subtraction-practice
- S7 Google Play: com.dawikk.wojna, com.war.game, com.leaflock.drunkard; App Store: id1615531717, id6471267698
- S8 Saved reviews of the War apps from this run (846 rows); my model and scratch pages are in
  F:/temp/claude/s/080138446951/scratchpad/check-2026-12-23-rules/ (`war.js`, `a.js` to `e.js`, `page.js`, `both.html`)

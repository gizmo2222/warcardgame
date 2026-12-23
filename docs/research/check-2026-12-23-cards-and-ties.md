# Check: a pause on ties (R19), a larger rank (R20), countable pips (R21) and six things not to build

2026-12-23. Checked by one worker. I built each change in a scratch copy of the page, measured it in headless Edge,
looked at screenshots at 320, 375, 812x375 and 1280 px, ran the repo's tests on each copy (132 run; 16 test the tools
and skip themselves on a copy), read the tie code of 11 other War programs, counted the saved reviews again with my own
patterns, and opened 12 of the cited pages.

## Verdicts

| id | claim | verdict | value | size | why, with the count |
|---|---|---|---|---|---|
| R19 | A tie gets time | weakened: measured, not asked for. Build the wait for Flip and the longer hold in Auto Play; leave out the outline and the held-key rule | 2 | M | Today a tie is on screen for 246 ms at the default speed, about 120 ms of it at rest. 0 of 833 War reviews say ties go too fast. 5 of 11 War programs wait for the player at a tie; only 1 of 11 outlines the tied cards |
| R20 | A larger rank in plain figures | confirmed: measured, not asked for | 3 | S | The "10" is 6.3 px tall on phones with Georgia. In Math War the first card of each pair has its rank cut in half at all four widths. CSS only, no test fails |
| R21 | Countable pips on 2 to 10 | weakened: its own row, not part of R20, and not now | 1 | S to M | Legible at 375 px, but the "10" crowds (2.2 px between rank and pips). 0 of 4,687 saved card-app reviews ask for pips. No study compares numerals alone with numerals plus dots |

R20 and R21 are **two rows**. R20 already gives every card "rank plus one large suit", and works alone.

## Scope to build

**R20. Larger rank, CSS only, in `<style>` of `warcardgame.html`.** No script edit, so the CSP hash stays the same.
- `.card .corner` (224): add `position: absolute; top: 3px; left: 4px; font-family: Arial, Helvetica, sans-serif;`, set
  `line-height: 1` and `font-size: calc(var(--ch) * 0.16)`. Keep its flex column, centring and bold.
- New rule after it: `.card .corner span:first-child { font-size: calc(var(--ch) * 0.28); letter-spacing: -0.06em; }`
- `.card .corner.bottom` (233): `display: none` in place of the rotation.
- `.card .suit-center` (237): keep `position: absolute`, drop `top`, `left` and `transform`, and set
  `right: 4px; bottom: 4px; line-height: 1; font-size: calc(var(--ch) * 0.4)`.
- Delete the two phone overrides at lines 564 and 565 (`.corner` 0.7rem, `.suit-center` 1.3rem), or they win on phones.
  I built exactly these edits: same layout as my mock-up at all four sizes, no test fails.
- Result: rank set at 23 px on the 58x82 card, 31 px on the 80x112 card, 19.6 px on the 50x70 Math War card. One rule
  covers phone, desktop, phone on its side and the Math War pairs.
- Tests: none change. Add one to `ui.test.js` that reads the `<style>` text: the rank rule names a sans face and uses
  `var(--ch)`, and no `.corner` rule sets a size in `rem`. Look at Math War at 375 px before merging: both ranks of
  each pair must show whole.
- The line numbers move, so update `docs/DOC-MAP.md`.
- Evidence in one line: my ink measurements and screenshots; low-vision decks print numerals 1.25 to 1.5 in tall (S1, S2).

**R19. A tie waits for Flip, in the script.** One timeout at a time, no new listener, no clock.
- New state beside `timer`: `let tie = null; // the pot of a tie that waits for Flip`. `newGame` sets it to null.
- Last line of `battle` (957) becomes
  `schedule(() => { tie = pot; busy = false; updateButtons(); if (auto) flip(); }, tieDelay());`
- `flip`, right after `busy = true;` and before `round++`:
  `if (tie) { const pot = tie; tie = null; updateButtons(); battle(pot); return; }`. So a tie is still the same round,
  and a chained tie waits again.
- New `tieDelay()`: `auto ? Math.max(500, 2200 - 200 * speed) : 500`, with `speed` from `#speed-slider`. In
  `changeSpeed` (996): `if (timer) schedule(pending, busy ? tieDelay() : speedDelay());`
- Flip is `aria-disabled` for those 500 ms because `busy` is true. That is the whole guard against a double tap.
- Words: the message is `WAR! Press Flip` in manual play (append ` Press&nbsp;<em>Flip</em>`), `WAR!` in Auto Play.
  Leave the extra words out in Math War: at 320 px they make the message three lines and push Flip down 16 px.
- `toggleAuto` does not change. Auto on during a waiting tie carries on in the same round; Auto off during the
  hold leaves the tie waiting with Flip lit.
- Tests: 12 of the 132 fail, all because they expect the war to play itself. They are in `game`, `paths`, `ui`,
  `mathwar` and `sound.test.js` (names below). Add tests for: a tap inside 500 ms does nothing, Flip after it plays the
  war, a chained tie waits again, Auto on while a tie waits, New Game while a tie waits, speed change during the hold.
  Coverage and the mutation test must be back at 100%.
- Then `& F:\dev\warcardgame\tests\Update-CspHash.ps1`, the line ranges in `docs/DOC-MAP.md`, and "Rules as built" in
  `CLAUDE.md`. `docs/BALANCE.md` does not change: the simulate tests pass, the cards fall the same way.
- Evidence in one line: 246 ms measured on the page; 5 of 11 programs wait; one study has five-year-olds taking about
  1,600 ms to judge a single digit (S3).

**R21. Only if Nick wants a face made for children.** After R20, `card.val < 11 && RULES.up === 1`: two columns of
suit pips, 11 px at left 29 and 43 px, rows 15 px apart on phones; 16 px at 41 and 60 px, rows 21 px apart on desktop.
J Q K A keep the letter and one large suit. The pips are `aria-hidden`. Needs a `cardHTML` edit and a new CSP hash.
Two faults to solve first: the "10" (pips start 2.2 px after the rank) and the small suit under the rank, which is
the size of a pip and reads as one more to count, so drop it on pip cards.

## Do not build

| claim | does the no survive | why |
|---|---|---|
| Bigger war effects (shake, explosion, longer animation) | yes | 0 of 833 War reviews ask for one. Best case: about 20 praise the graphics in general, 2 want better graphics, 1 more sound effects. It would also need an off state for reduced motion. R19 gives the moment time without any of that |
| A separate tie-speed setting | yes | 0 of 833 ask. The speed slider already covers it: with R19 the Auto Play hold runs from 2.0 s to 0.5 s along the same slider |
| A second "large print" face behind a switch | yes | Best case is real: about 36 to 39 of 749 reviews of card apps made for seniors (2020 to 2026) are about big cards. But they praise big cards as the normal face, and I read none that asks for a switch. Only 2 of 833 War reviews mention card size. Make the one face large (R20) |
| 11 to 14 printed on J Q K A | yes | 0 of 4,687 saved reviews ask. Classroom sheets that number them use 11, 12, 13 with the ace as 1, so our 14 would contradict them. Math War already prints the sum. A line with the order in the rules text would do the job |
| Pips in rows of five | yes | 0 ask, no real deck looks like that, and five across a 58 px card leaves pips of about 9 px (worker's figure, I did not draw it) |
| Four-colour suits | yes | 0 of 5,436 reviews. Best case: one of the two low-vision decks I opened uses four colours (S2). But suits decide nothing in War, so telling them apart helps nobody |

## Contradictions settled

- **Do pips cost low-vision players?** card-faces F6 says yes, r3-card-face F14 says both can grow. F14 holds for 2 to
  9 but not for the "10". Large rank plus one large suit serves both groups, so it goes first.
- **Rank in the middle (older-players C1) or top left (r3-card-face)?** Top left. In Math War the second card covers
  45% of the first, so only a rank at the left edge stays visible.
- **Hold the tie for at least 0.8 s (r3-uncovered C1) or wait for Flip?** Wait. With a 1.2 s hold someone who taps
  four times a second gets nothing for 1,204 ms, and a slow child still runs out of time. With the wait it is 527 ms,
  and the child has as long as needed.
- **Auto Play unchanged (r3-children C1) or a hold there too (r3-war-moment C3)?** A hold, tied to the slider. Without
  it the tie is on screen for 251 ms at speed 5 in the mode where nobody presses anything.
- **"Two 7s: WAR!" (r3-uncovered C2) or "WAR! Press Flip"?** The second. The two cards are on the table, and the hidden
  text for screen readers already names them.
- **R19 against R22 (check-2026-12-23-rules.md).** That check names the Quick set "up to 31 flips" because one press
  is one round today. With R19 each war adds a press, about 3 in a Quick game. If both are built, say "31 rounds".
- **R19 against R33 ("Pick at war").** Both stop the game at a tie. If Nick says yes to R33, build it on R19's wait.

## What I re-opened and measured

**What did not match the notes**
1. The covered rank in Math War is in no note as a fault of today's page. The first card shows "1(" for 10 and half a
   Q for a queen, at 320, 375, 812x375 and 1280 px. The sum under the pair softens it. R20 cures it at all four.
2. "10 and 2 draw only 6 px" is true only where Georgia is installed (Windows, macOS, iOS). Android draws its own serif,
   and there they are 8 px tall. That is still about 10% of the card's height.
3. The five-year-old study (S3) is one digit judged against 5, not two digits. 14 children, average 1,600 ms with the key
   press; 1,495 ms for easy digits, 1,665 ms for close ones.
4. "3 of 10 children's War apps show pips, 6 show pictures" counts children's card apps of all kinds.
5. The 1,350 ms of one peer (S15) is a pause after the finished war, not a hold on the tie. Two others hold the
   tie longer than the notes say: about 1,200 ms (S11) and about 670 ms (S12).
6. The learning effects are weaker than "improved comparison" sounds. They are gains from before to after inside the War
   group: 0.76 (S4) and 0.88 (24 children, S5). In S4 the test of whether the groups differed gave p = .105, though a planned
   follow-up comparison favoured War (p = .007). The US government's review of S5 found no significant effect (S6). An
   adult led every session, with cards that showed numeral and dots. Our page has neither the adult nor the question.
7. Tie praise: my pattern finds 1 to 3 in 477 reviews of four or five stars. The notes found 7 of 467 by hand. Rare either way.

**The rank, ink height in px (bold, drawn at 10 times the size)**

| face | phone card (82 px high) | desktop card (112 px high) |
|---|---|---|
| today, Georgia: "2" / "10" / "8" | 6.1 / 6.3 / 8.2 | 7.4 / 7.6 / 9.9 |
| today, Android's serif, all digits | 8.0 to 8.2 | 9.7 to 9.9 |
| today, Times New Roman (no Georgia) | 7.4 to 7.6 | 9.1 to 9.4 |
| new, Arial (Roboto within 0.3 px) | 16.3 to 16.9 | 22.6 to 23.4 |
| share of card height, today to new | 7% (Android 10%) to 20% | 7% (Android 9%) to 20% |

A "10" is 22.6 px wide on phones and 31.5 on desktop, so it fits. Android's font table (S7) sends Georgia to its serif
and Arial to Roboto, so the new face needs no font file.

**The tie, ms on screen in a browser**

| | today | with R19 |
|---|---|---|
| Manual, speed 1 / 5 / 10 | 1,208 / 246 / 129 | waits; Flip is dead for the first 500 |
| Auto Play, speed 1 / 5 / 10 | 1,208 / 251 / 124 | 2,007 / 1,207 / 502 |
| Enter held down | 249 | 544, then the next repeat plays the war; no jam |
| Tapping 4 times a second | 252 | 527 |
| Reduced motion, speed 5 | 254 | the same wait; nothing in it is an animation |

- **Extra presses:** 6.3 wars per 100 rounds and a median of 202 rounds make about 13 more presses a game (6%), about 31 in
  the longest tenth of games. Math War about 3. This is the best argument against R19: about 25 of 833
  reviews complain that all you do is tap. It does not sink the row, because the press comes at the one moment that matters.
- **Auto Play:** about 12 s more on a 48 s game at speed 5, 5 s more on 24 s at speed 10. "Speed 10" still means fast:
  two peers that hold ties at their top speed use 300 ms (S18) and 500 ms (S17).
- **P2-1 test:** passes unchanged. Ignoring held-key repeats on Flip would break its second line and need a listener.
- **The 12 tests R19 changes:** B11 chained war counts; B3 speed change re-arms a battle; New Game resets the table;
  more than 12 face-down cards; short-handed CPU and short-handed player (two tests); a tie starts a war; the war waits
  speedDelay; chained wars keep the pot; equal sums start a war; one card up stays as before; no Web Audio.
- **Only a longer hold, no wait:** 2 tests fail instead of 12 (B3 and "waits speedDelay"). That is the fallback if 13
  extra presses are judged too many. It is size S, but it is the version that makes fast tappers wait.

**Tie code read in 11 programs.** Wait for the player: S8 (a 0.7 s sign, then you click each war card), S9, S10, S13
(the next click on the deck plays the war, which is R19's pattern) and one that uses an alert box (S14). Hold it and go on:
S11 1,200 ms, S12 670 ms, S16 2,000 ms, S17 1,600, 1,200 or 500 ms by speed, S18 800 ms or 300 in fast auto.
Resolves the war in one step: S15.

**Family accounts.** S19: for the author's sons, then 7 and 4, the contest was whether a three-way tie would come up. S20:
small children "really get into this" and shout "War!" together. Both are parents at a table with real cards, which is the
second customer this product has in mind, not the first.

**Classroom and parent sheets.** S21 lists counting the pictures as one way a child explains the answer. S22 plays with
quantity cards that children count. S23 tells parents to have a stuck child count the symbols on the card. So countable
cards are normal in teaching, with an adult beside the child. I did not re-count the 7 of 18.

**Input delay.** S24 lists a cool-down of 0.5 s between inputs as an option for players who press by accident. That
supports 500 ms as a sane number; it does not say every game needs one.

**Seen in passing, not one of my rows.** In Math War at 375 px the "17 left" label touches the top edge of the buttons.

## Not reached

- Two of the tie programs in r3-war-moment (allxie, dgorgan): code not read again, not counted above.
- No real Android phone or iPhone. Android's face was measured with the font its own table names, on Windows.
- No child or older adult has seen the new face or the pause. Whether pips help on a screen without an adult is unknown.
- S1 does not state the size of its cards, so its share of the height (36%) assumes the usual 3.5 in.

## Sources

- S1 https://carroll.org/product/marinoff-low-vision-playing-cards/ and S2 https://independentliving.com/low-vision-playing-cards/
- S3 https://pmc.ncbi.nlm.nih.gov/articles/PMC22775/
- S4 https://pmc.ncbi.nlm.nih.gov/articles/PMC7577566/ and S5 https://pmc.ncbi.nlm.nih.gov/articles/PMC8455118/
- S6 https://ies.ed.gov/ncee/WWC/Study/90144
- S7 `fonts.xml` in Android Studio, `plugins/design-tools/resources/layoutlib/data/fonts/`, lines 137-138 and 237-247
- S8 to S18: the code of cardgames.io, bobsomers, nateberkopec, mini-game-planet, RolbitDev, kjsheehy, nuetzi, GameReadyGo,
  MisterTeeRoland, 27macska and TableTurn, in that order. Addresses in `docs/research/r3-war-moment.md`, except
  https://27macska.github.io/war/war.html, https://tableturngames.com/war and https://gamereadygo.com/games/war-card-game/
- S19 the csmonitor.com family essay of 2019 and S20 the momadvice.com post of 2008; addresses in `docs/research/r3-children-playing-war.md`
- S21 https://investigations.terc.edu/wp-content/uploads/2020/05/Compare.pdf
- S22 https://ies.ed.gov/ncee/rel/math-young-children/pdf/TMYC_Mod3_Game_Instructions.pdf
- S23 https://www.pbs.org/parents/crafts-and-experiments/practice-math-through-card-game-war
- S24 https://gameaccessibilityguidelines.com/full-list/
- Saved reviews, in the notes' own files: 833 of War apps, 2009 to 2026; 4,687 of card apps of all kinds, most of those
  833 among them; 749 of card apps for seniors, 2020 to 2026, nearly all separate (5,436 is these last two together)

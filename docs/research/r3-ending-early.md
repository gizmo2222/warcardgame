# r3: ending a game before the last card

Sonnet 5.6, 2026-12-23. About 20 pages opened (curl; 4 Stack Exchange threads by its API), 8 web searches,
818 saved War reviews and 3,920 other card-game reviews searched by keyword, one simulation (20,000 seeds per
rule set, `tests\simulate.js` model).

## Findings

F1. Build (a) first, a one-pass rule set, for an adult starting a short game with a young child. Level count:
keep flipping until the counts differ. Not (b) as a free button, not (c). Judgment from F2-F14; no child's
verdict found.

F2. Ending on a count is a written rule: 17 of 62 War and War-variant texts offer it (10 by one pass or most
cards, 9 by clock, 2 both). Pattern. [S12] notes: house-rules-census, classroom-topit.

F3. Clock endings are agreed ahead or advised: 15 minutes, 20 minutes, half an hour, 10-15 for Math War; then
count cards. Pattern, though some pages may be copied or machine-written. [S2-S5, S8]

F4. A level count is mostly left open: 1 of those 17 texts rules on it (a draw, within a several-round match).
Keyword search found nothing in the others. Single. [S7, S12]

F5. A free stop button lets the player win by waiting for a lead: they have led at least once by round 10 in
76.6% of games, by round 26 in 85.3% (Standard; fair play is about 50%). Simulation. [S13]

F6. An early count is a weak verdict: the round-10 leader goes on to win the full game 59.2% of the time, the
round-26 leader 63.5%. Counts are level in 16.7% and 10.1% of games still running. Simulation. [S13]

F7. One pass of 52 cards: median 22 rounds (6-26), won piles level in 10.2%, player wins 50.2% of the rest.
notes: r2-simulate-variants says 15.8% draws; that appears to count an unresolved last war as a draw.
Simulation. [S13]

F8. Nobody asks for it: 0 of 818 War reviews (2009-2026) request a short mode, timed mode or end button.
Pattern of silence; keyword search. [S1] notes: r2-skip-to-end found no skip requests either.

F9. Length is complained of, mostly long ago: 17 of 818, 16 of them 2009-2018. One wants "more options", one
warns against starting before sleep, one loses the game on leaving. Pattern. [S1]

F10. Who stops: no first-hand account of a child or adult stopping War, counting, and how it was taken. The
nearest are single reviews about bedtime, leaving to answer a text, and level after an hour. Single each.
[S1]

F11. Reception of short modes, timed modes and stated lengths: no evidence either way. 20 of 3,920 other
reviews mention timers, mostly ads and solitaire scoring; 23 Cards Battle reviews never mention its timed
mode. [S1] notes: r2-skip-to-end.

F12. (c) saves little: at the default 240 ms, Auto Play runs a median 202-round game in about a minute. (a)
instead cuts a hand-played game from about 202 presses to 22. Calculation from the page's code and
docs/BALANCE.md.

F13. Some players like it long: a grandparent says grandsons play "for hours"; another reviewer says it "Lasts
for hours if you want". So a short set must be chosen, never the default. Some. [S1]

F14. A very quick lopsided loss can read as rigging: one 1-star review cites three games "over in under 2
minutes". Any instant or short ending should show the counts plainly. Single. [S1] notes: r2-skip-to-end F12.

## Candidates

C1. Build a "One pass: most cards wins" rule set: each plays their 26 once, won cards set aside, rule stated
before the first flip. Missing. F1, F2, F7.

C2. With C1, level piles say "Level! Keep flipping": each shuffles their won pile and plays on until the
counts differ. Partly (overtime exists for the 500-round limit). F1, F4.

C3. With C1, show both "won" and "left" counts, so the end is seen coming; on an unresolved last war each
takes their own cards back. Partly (one count each). F7, F14.

C4. Change the menu names to state length in flips, not minutes ("about 200 flips", "22 flips at most").
Missing. F9, F11. notes: no-choice-tabletop C1.

C5. Do not build a free "Stop here: most cards wins" button. A family with its own clock can already read both
counts and stop. Missing. F5, F6. Contradicts notes: no-choice-tabletop C3.

C6. Do not build R18 "Finish game" now: nobody asks, and Auto Play with the speed slider nearly does it.
Missing. F8, F12.

C7. Do not build a countdown mode: nothing shows it is wanted, and a fixed deal ends predictably without
punishing an interruption. Missing. F9, F11.

C8. Keep Standard as the default; the one-pass set is opt-in from the rules menu. Exists (menu and default).
F13.

## Detail

### The three options

| | For | Against |
|---|---|---|
| (a) one pass | Written rule (F2); agreed before play; fair; fixed length; no decision mid-game | 10.2% level before the decider; nobody asked for it in reviews; a new end condition to model and test |
| (b) stop button | Families and rule pages stop on a clock and count (F3) | Unbounded choice of when: stop when ahead (F5); the leader goes on to win only about 6 times in 10 (F6); the page's only decision would be a way to beat its fairness and the win/loss tally |
| (c) finish game | Keeps the true winner; Solitaire apps have auto complete (docs/research.md R18) | No War request (F8); saves under a minute (F12); a bare result may feed "rigged" talk (F14) |

(b) would be fair only if the stop point were fixed before play. That is (a) with another number.

### Who stops and how they settle it

- Rule pages: the adult sets the limit; finish the round; count; most wins.
  - "setting a timer to 15 minutes, at which point players complete the hand" [S2]
  - "Consider a 20-minute time limit where the player with the most cards wins." [S3]
  - "à un moment préalablement fixé (par exemple, au bout d'une demi-heure de jeu)" [S4], a children's rules
    blog.
  - "play the game for 10 to 15 minutes" [S5], a teaching site, Math War with a child. If one runs out first,
    the other wins.
  - "Agreeing on a time limit or a card count is the easy fix." [S8]
- One pass: "The game ends once the players have battled through their 26 cards." [S6] A Japanese children's
  games page also ends on the larger pile [S11].
- A level count:
  - "If both players win 16 cards each then the round is a draw." [S7] (Life and Death, 32 cards; rounds are
    then counted).
  - [S7] also: if the last cards match, each takes an equal number. Same effect as C3: the margin is unchanged.
  - pagat's invented variant settles a tie on the last round by a "forced duel": each flips one more, higher
    wins [S9]. That is about tied cards, not tied counts; it is the nearest precedent for C2.
  - The page itself already plays on when level at its round limit, and its cap never makes a draw.
- A parent (2016-03-13) says War is "entirely luck-based and never ending" [S10]. One answer keeps a real
  winner instead of counting: after a time limit, threes and then higher ranks leave play when won.

Not found: any account of how a child took a counted result. Search results on upset children were about
losing in general, so they are not used here.

### Reviews

Sample: every saved JSON file named in the task, de-duplicated by app, date and title (War) or by text
(others). War: 818 reviews, 2009-09-14 to 2026-12-21, 211 from 2019 on; 551 are one app (War Free), so this
is mostly its users. Who speaks is usually not stated. Keyword search, hits read by hand.

Length complaints (17; 19 hits less one praise and one reviewer who came round):

- "I agree it takes too long to win. There should be more options." 2011-06-17, 2 stars [R1]
- "Don't play this before go sleeping" 2012-04-25, 2 stars [R1]
- "answer a text or play later it resets" 2013-02-24, 4 stars [R1]. Our page
  also keeps nothing on reload, so a long game cannot be put down and picked up after the tab closes.
- "After over an hour of tapping, I was exactly even" 2012-10-06, 1 star [R1]
- "it just takes too long to end" 2026-09-28, 1 star [R1]; the only one of the 17 since 2019.

notes: r2-skip-to-end counted length in about 4% of War Free reviews with a wider search; mine is narrower
(2%). Both are small shares.

Against shortening:

- "Lasts for hours if you want." 2012-04-24, 5 stars [R1]
- A grandparent, 2012-02-21, 5 stars: grandsons love playing it "for hours" [R1]
- "All 3 of those games were over in under 2 minutes." 2019-11-29, 1 star [R1]

Other card games (3,920): one Crazy Eights player wants a quit option after a hopeless score (2026-03-18), and
another, same app, wants to keep playing a bad round (2024-01-24) [R2]. Both games have choices, so neither is
evidence for War. Solitaire players complain when a timer runs on during a phone call (2022-05-01).

### Simulation

Stop at round N (20,000 seeds each). "Ever ahead" is the share of games in which the player has held more
cards at least once by round N, so could have stopped and won.

| Set | N | level | leader wins full game | ever ahead |
|---|---|---|---|---|
| Standard | 10 | 16.7% | 59.2% | 76.6% |
| Standard | 26 | 10.1% | 63.5% | 85.3% |
| Standard | 50 | 7.7% | 66.5% | 89.7% |
| Standard | 100 | 6.0% | 68.8% | 92.5% |
| Quick | 10 | 14.3% | 66.3% | 77.6% |
| Math War | 10 | 15.1% | 69.6% | 77.0% |

One pass (won cards set aside; a last war nobody can finish belongs to neither):

| Deck, face-down | median rounds | level | level if unresolved war = draw | median margin |
|---|---|---|---|---|
| 52, 3 down | 22 | 10.2% | 16.0% | 8 cards |
| 52, 1 down | 24 | 12.1% | 17.9% | 8 cards |
| 32, 3 down | 12 | 10.7% | 20.4% | - |
| Math War 40 | 10 | 15.8% | 22.5% | - |

For 52 cards, 3 down: 20.8% of games have no war, and 5.9% end on a war that cannot be finished. The script
is throwaway (session scratchpad); C1 needs the rule added to `tests\simulate.js` and docs/BALANCE.md.

### Build notes for C1 and C2

- A new `RULES` field, false in every other set. The "Rules in use" text already comes from `RULES`.
- The end dialog's reason line can say "One pass: most cards wins.", as it does for the round limit.
- The level case happens in about 1 game in 10, so it is a normal path and needs its own words and test.
- Whether a child of 4 counts "one deciding flip" as fairer than a draw is untested; the draw is the other
  choice and the one written rule [S7] takes it.

## Not reached

- https://www.familyeducation.com/fun/card-games/how-play-war - 403; wanted any timed or count ending.
- Parent forum threads about stopping War part-way: searched (general and Mumsnet-worded), none found.
- Reception of stated game lengths or quick modes in children's boxed games: two searches gave product pages
  and roundups only. No maker's survey on unfinished games found. BoardGameGeek not tried.
- Reddit: not searched.

## Sources

- S1 Saved review JSON under the session scratchpad (war-reviews-recent, kids-app-reviews,
  older-and-disabled-players, card-faces) - App Store and Play reviews - 2009 to 2026 - read 2026-12-23
- R1 https://apps.apple.com/us/app/id317204423 - War Free, source app of the War quotes above (from S1)
- R2 https://apps.apple.com/us/app/id6464439483 - Crazy Eights, source app of those two reviews (from S1)
- S2 https://gameonfamily.com/play-war-card-game/ - parent games site - undated - 2026-12-23
- S3 https://rarepike.com/how-to-play-war - rules site, likely machine-written - undated - 2026-12-23
- S4 https://alcuinfonds.be/blog/jeu-de-bataille-enfant/ - French blog, children's rules - undated -
  2026-12-23
- S5 https://www.education.com/activity/article/multiplication_math_war_fourth - teaching site - undated -
  2026-12-23
- S6 https://www.scarymommy.com/war-card-game - parent site - undated - 2026-12-23
- S7 https://gamerules.com/rules/life-and-death/ - rules site, saved copy by house-rules-census - undated -
  read 2026-12-23
- S8 https://gamerules.com/rules/war-card-game/ - rules site - undated - 2026-12-23
- S9 https://pagat.com/invented/war_vars.html - reader-invented variants - undated - 2026-12-23
- S10 https://boardgames.stackexchange.com/q/29287 - parent's question and answers - 2016-03 - 2026-12-23
- S11 https://www.ragnet.co.jp/kids-trump-games/2 - Japanese children's games page - undated - 2026-12-23
- S12 house-rules-census `census.csv` (session scratchpad), 62 rule texts - 2026-12
- S13 `tests\simulate.js` `playModel` with a per-round hook, run 2026-12-23

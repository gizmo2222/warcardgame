# r3-sim-sets: candidate rule sets, measured

Model claude-sonnet-5-6. 2026-12-23. Web pages opened: 0. Searches: 0. All numbers are my own simulation runs on a
scratch copy of `tests\simulate.js`; no one was quoted.

Columns below: you% / draw% / rounds median, mean, p90 / time at speed 5 (default), speed 1 and by hand (median) /
wars per game / games with no war / lead changes / games won by the side behind at half time.

## Findings

- F1. Best three, all fair, with no new rule code: 32 cards stopping at round 31; 40 numbers-only cards at 31; 52
  cards at 51. Take `down: 3, potOrder: 'shuffle', overtime: true, up: 1`, plus `deck`/`maxRounds` 32/31, 40/31,
  52/51. (single; S1, S3)
- F2. The copy reproduces BALANCE.md's as-built row exactly on its seeds (50.6%, 202/242/500, 6.3 wars per 100
  rounds), and on fresh seeds 50.4%, 206/242/500. Menu sets and round limits matched the page, 0 mismatches.
  (single; S1, S2)
- F3. A round limit alone shortens the game: 52 cards at 51 takes 102 s by hand, against 404 s now, with 3.15
  wars against 15.2. `maxRounds` and `overtime` already exist in `RULES`. Picks: 50.0-50.5% you, draws 0.03% or
  less. (single; S3, S4)
- F4. Use an odd limit. At 31 or 51 with three down, 0 of 20,000 games needed overtime; at 30 it was 7-9%, at 26
  8-10%. So 31 means the game ends at round 31. With two down this does not hold (about 4%). (single; S3)
- F5. One pass fails the fairness gate on draws: 9-16% with 52, 40, 36 or 32 cards, any cards down, any short-war
  rule. It is short (32 cards: 30 s by hand), but 20% of games have no war. (single; S3)
- F6. In one pass, splitting a short war's pot, or giving it to the leader, cuts draws by 2.2 points at most. A
  sudden flip from the won piles when level removes draws (49.6-50.8% you; model only). (single; S3)
- F7. Low card wins changes nothing: 50.3% you, median 210 against 202, wars 15.4 against 15.2; in one pass, draws
  and length are identical. Confirms notes: r2-simulate-variants. The page's "Low cards first" is only pot order.
  (single; S3)
- F8. Russian 36: letting 6 beat the ace moves length 1-2% and nothing else. No stalls with shuffled winnings;
  with winnings as played, 40-98% loop without it, 8-20% with it. So the endlessness warning in notes:
  world-variants is about pot order. (single; S3)
- F9. Two top jokers keep fairness but lengthen play (32-card median 53 to 67). One side gets both in 48-49% of
  deals and then wins 64-70%, against 50% if luck were even. (single; S3)
- F10. "Short of cards, you lose" against ours: games 10-20% shorter (32 cards 53 to 43 rounds), winner changes in
  0.2-8.1% of games. It ends 9-55% of games, so which rule is used is very visible to players. (single; S3)
- F11. Numbers only (40 cards, ace 1) to the end is fair (48.7%) but not short: median 99 rounds, 198 s by hand,
  11 wars. With a limit of 31 it is 62 s and 2.5 wars. (single; S3)
- F12. Stopping the 52-card game early does not predict the full game well: the leader at round 25 goes on to win
  62%, at 50 to 200 67-70%. Level counts at 50: 7.7%. Median split at 50: 34-18. (single; S3)
- F13. Short games stay mostly deal luck: with 3 of 4 top cards you win 67% of 32-card limit-31 games (63% as
  built), with all 4, 82% (78%). Each side gets 2 in only 39% of deals. (single; S3)
- F14. Under a limit, cards down hardly matter: at 30 rounds, 0 to 3 down gives 1.87-1.90 wars (52 cards) and
  2.98-3.25 (32). "Fewer down means longer" in notes: r2-simulate-variants holds for games played out. (single; S3)

## Candidates

- C1. Partly. Quick game: change its limit 500 to 31. Median 31 rounds instead of 53, p90 31 instead of 144; 62 s
  by hand, 8 s at default speed; 3.0 wars, 4% with none. Needs name text, BALANCE row, tests. (F1, F3, F4)
- C2. Missing. "Numbers only" set: `deck: 40, up: 1, maxRounds: 31`. No face letters to read, ace is 1, 10 is top.
  50.0% you, 0 draws, 62 s by hand, 2.5 wars, 8% with none. Serves Q5. (F1, F11)
- C3. Missing. "Short game, full deck" set: `maxRounds: 51`. 50.1% you, 0 draws, 102 s by hand, 3.15 wars, 4.7%
  with none, 2.3 lead changes. Keeps all 52 cards for adults who remember War. (F1, F3)
- C4. Do not build one pass with most cards as is: 9-16% level finishes. It would need a tie-break, won piles and
  new end logic, for no gain over a round limit. Missing. (F5, F6)
- C5. Do not build jokers: longer games, and half of all deals hand one side both, which then wins about two times
  in three. Missing. (F9)
- C6. Do not build a low-card-wins rule or the 6-beats-ace 36-card game: no measurable change to balance, length or
  wars. Agrees with D19 in docs/research.md for rule variants. Missing. (F7, F8)
- C7. Do not change the short-war rule to "you lose": it flips few winners and ends a child's game on a tie. The
  current rule exists and can stay. (F10; the harshness is my judgement, not measured)

## Detail

### Method

- Scratch copy only, in `F:\temp\claude\s\080138446951\scratchpad\r3-sim-sets\`; `patch.py` adds switches to the
  copied model (36 cards, jokers, 6 beats ace, low wins, one pass, settle rule, sudden flip, per-round trace), all
  off by default. `WAR_HTML` points at a copied page.
- Page check (same seed, model against page): as built 300 seeds, six menu sets 100 each, 40-card one-up, no cards
  down and limit 30 sets 200 each, and the six shortlist sets 200 each: 0 mismatches.
- One pass, jokers, 6 beats ace, low wins and the other settle rules exist only in the model; no page to check.
- 5,000 games or more per row (10,000 for one pass, jokers, limits, stops; 20,000 for the shortlist and deal luck).
- Time = (rounds + war flips) x delay (0.24 s at speed 5, 1.2 s at speed 1); by hand = rounds x 2 s. It leaves out
  reaction time and the final dialog.
- Half time = round ceil(R/2), known only afterwards; games level there or drawn are left out.
- Settle rules: "last" = the page (short player flips their last card); "split" = each takes back half the pot;
  "ahead" = the pot goes to whoever holds more. The forfeit x one-pass row (23.6% draws) is an artefact of equal
  decks both running short, so it is not used.
- One script (`c.js`, angles 2-6) ran 603 s, over the one-minute rule, most likely the loop detection on the
  as-played Russian rows. The other simulation scripts ran under 40 s; the page check took 87 s.

### Shortlist (20,000 games, seeds 900000+)

| Set (deck, limit) | you/draw % | rounds med/mean/p90 | 5x / 1x / hand s | wars | no war | lead | behind wins |
|---|---|---|---|---|---|---|---|
| 32, 31 | 50.5/0.03 | 31/28/31 | 8/40/62 | 3.02 | 4.0% | 1.73 | 22.5% |
| 40, 31 | 50.0/0 | 31/30/31 | 8/40/62 | 2.54 | 8.0% | 1.75 | 21.4% |
| 52, 31 | 49.9/0 | 31/31/31 | 8/40/62 | 1.93 | 15.6% | 1.71 | 21.3% |
| 52, 51 | 50.1/0 | 51/50/51 | 13/65/102 | 3.15 | 4.7% | 2.30 | 22.1% |
| 32, 25 | 50.7/0.03 | 25/23/25 | 6/32/50 | 2.51 | 7.7% | 1.52 | 24.4% |
| 32, 31, 1 down | 50.0/0 | 31/30/31 | 8/41/62 | 3.28 | 4.0% | 1.82 | 20.5% |

### Baselines and variants

| Rules | you/draw % | rounds med/mean/p90 | 5x / 1x / hand s | wars | no war | lead | behind wins |
|---|---|---|---|---|---|---|---|
| As built | 50.6/0 | 202/242/500 | 52/258/404 | 15.20 | 0% | 6.70 | 27.1% |
| Classic | 50.3/0 | 202/271/564 | 52/258/404 | 16.97 | 0% | 7.30 | 27.5% |
| Quick (32) | 49.6/0 | 53/70/144 | 14/71/106 | 7.69 | 0.1% | 3.51 | 25.7% |
| Math War | 48.4/0 | 38/50/99 | 10/49/76 | 3.47 | 4.5% | 3.71 | 24.5% |
| One pass 52, 3 down | 50.0/10.1 | 22/21/26 | 6/28/44 | 1.32 | 21.4% | 1.32 | 22.3% |
| One pass 40, 3 down | 50.6/10.3 | 16/16/20 | 4/20/32 | 1.29 | 20.3% | 1.08 | 19.0% |
| One pass 36, 3 down | 49.8/10.5 | 14/14/18 | 4/18/28 | 1.28 | 20.4% | 0.99 | 21.7% |
| One pass 32, 3 down | 50.5/11.1 | 12/12/16 | 3/16/24 | 1.25 | 20.5% | 0.91 | 18.9% |
| Numbers only, to the end | 48.7/0 | 99/130/270 | 26/130/198 | 11.05 | 0.1% | 4.86 | 26.4% |
| As built + 2 jokers | 50.5/0 | 234/267/500 | 59/296/468 | 15.74 | 0% | 6.85 | 26.8% |
| Quick + 2 jokers | 49.8/0 | 67/89/185 | 18/89/134 | 8.60 | 0.1% | 3.96 | 26.9% |
| As built, short war loses | 50.3/0 | 180/221/492 | 46/229/360 | 13.83 | 0% | 6.37 | 26.4% |
| Quick, short war loses | 49.5/0.06 | 43/56/114 | 12/58/86 | 6.07 | 0.1% | 2.91 | 22.8% |

One pass, draws by cards down 0/1/2/3 (short war = last card): 52: 13.9/12.6/11.2/10.1. 40: 14.8/13.3/11.7/10.3.
36: 15.0/13.6/12.4/10.5. 32: 16.3/14.3/12.3/11.1. Split at 3 down: 52 8.7, 32 8.9.

Russian 36, no limit, shuffled winnings, median/mean/p90 (plain, then 6 beats ace): 0 down 190/252/524,
186/247/508; 1 down 136/184/388, 133/179/374; 3 down 74/99/208, 73/96/198. All 48.9-50.3% you, no draws.

Limit sets (52 cards, 3 down), wars / no-war share: 20: 1.26/30%; 30: 1.87/16%; 40: 2.48/8.7%; 50: 3.09/4.7%;
75: 4.51/1%; 100: 5.86/0.2%. 32 cards: 20: 2.09/13%; 30: 2.98/4.4%; 40: 3.73/1.6%; 50: 4.38/0.5%.

### Stop at round N (52 cards, 10,000 full games)

| N | still running | leader wins full game | level | median split |
|---|---|---|---|---|
| 25 | 99.6% | 62.3% | 0% (parity) | 31-21 |
| 50 | 95.5% | 67.4% | 7.7% | 34-18 |
| 100 | 79.6% | 69.2% | 5.8% | 34-18 |
| 150 | 63.8% | 69.7% | 5.8% | - |
| 200 | 51.1% | 69.3% | 5.8% | 34-18 |

Lead of 16 or more: 30% of games at round 25 (that leader then wins 74.5%), about half at 50 (74.6%), 58% at 100
(76.3%). 32 cards: leader at round 30 wins the full game 70.6%, split 22-10. 40 cards: 68.7%, 26-14.

### Notes for a build

- Each pick is a `RULE_SETS` entry (with its `name`), an `<option>`, a `MENU_SETS` entry and BALANCE row in the
  tests. `showRules` already writes the limit text from `RULES`, and the dialog says "Round limit: most cards
  wins." I did not change or run any of this in the page's UI.
- The round counter does not say "of 31", so a child cannot see the end coming. Not measured; worth a look if a
  short set ships.

## Not reached

- Nothing on the web: the angle needs none.
- Whether children or parents prefer a fixed-length ending to "someone got all the cards": not measurable here.
- One-pass rows for 0 to 2 cards down are in the scratch output `a.txt`; only their draws are copied here.

## Sources

- S1. F:/dev/warcardgame/tests/simulate.js - rule model, copied to scratch - 2026-12 - opened 2026-12-23
- S2. F:/dev/warcardgame/docs/BALANCE.md - simulator report - 2026-12 - opened 2026-12-23
- S3. F:/temp/claude/s/080138446951/scratchpad/r3-sim-sets/ (a.js-e.js in tests/, a.txt-d.txt) - my runs -
  2026-12-23
- S4. F:/dev/warcardgame/warcardgame.html - the page - 2026-12 - opened 2026-12-23
- S5. F:/dev/warcardgame/docs/research/house-rules-census.md - notes - 2026-12 - opened 2026-12-23
- S6. F:/dev/warcardgame/docs/research/world-variants.md - notes - 2026-12 - opened 2026-12-23
- S7. F:/dev/warcardgame/docs/research/r2-simulate-variants.md - notes - 2026-12 - opened 2026-12-23

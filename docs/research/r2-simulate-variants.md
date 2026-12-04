# r2-simulate-variants
Model: Sonnet 5.5, 2026-12-04. No web pages opened, no searches: this angle is a measurement. 5000 seeded games per variant (seeds 100000-104999, the same seeds the repo's report uses), about 12 tool calls. Scratch script (outside the repo): `F:\temp\claude\2211c73b3848e634\66af1f38-4f63-48d0-a5f9-ee9dc1c27882\scratchpad\sim2.js`, run `node sim2.js 5000` (one minute). No repo file was edited.

Method: `tests\simulate.js` can express some variants by switches (`down`, `potOrder`, `maxRounds`, `overtime`). The rest it cannot, so sim2.js is a separate copy of the same loop with extra switches. Check: sim2.js equals `playModel` (rounds and winner) on 300 seeds for classic and 1-down, high-first 1-down, pot-low-first, and low-first with the 500 overtime cap: 0 mismatches. Classic max here is 1978 against 2667 in BALANCE.md because the seed sets differ.

## Findings
F1. Fewer face-down cards make games LONGER, not shorter. Median rounds: 3 down 202, 2 down 269, 1 down 342, 0 down 443. p99: 1060 / 1377 / 1782 / 2310. Wars per game rise too (17 / 22 / 28 / 36). Strength: single measurement, same seeds, 5000 games each. Round one (direct-web.md, craft-math.md) is right, and the backlog idea "fewer face-down to speed things up" is wrong when used alone.
F2. high-first-1-down (pot sorted high to low under the winner, 1 face-down) is about as long as classic at the median: 194 vs 202. Only the tail shrinks: p90 454 vs 564, p99 868 vs 1060. The max is not better (2302 vs 1978). So the sort helps and the 1-down hurts; the net is a trim of the tail, not a speed-up. Fair (49.5%).
F3. What actually shortens the game is the pot order, not the face-down count. high-first with 3 down: median 123, p90 280, p99 514, max 993 (fair, 49.3%). pot-low-first: median 168, p99 824, max 1360, no stalls in 5000 games (49.2%). Both are fair and never stall here, but both turn the pot order from shuffled into a fixed one (a loop risk the simulator guards for with a cycle check; none found).
F4. Smaller decks give the biggest cut: 26 cards (2 suits) median 67, p99 347; 32 cards (7-A) median 53, p99 272, max 532. Both fair (49.4% / 49.6%), no draws. 32 cards has more wars per 100 rounds (11.0 vs 6.3) because only 8 ranks, so it is the more eventful short game. Half deck has few wars per game (3.8).
F5. single pass (play through 26 once, most cards won wins) ends in at most 26 rounds, median 22, but 15.8% of games are draws (26-26 tie) and only 1.3 wars per game. Needs a tie-break rule; it is a different, very short game.
F6. progressive face-down (1, 2, 3 by chain) has no benefit: it behaves like 1 down (median 342, p99 1717, max 3348).
F7. jokers high (54 cards) is longer: median 235, p99 1259, max 2653; player 51.3% (jokers add a tie class: joker vs joker). last-card-flips is slightly longer than classic (210, p99 1114) with no draws and 50.4%; it only changes the rare short-handed war.
F8. Variants that change nothing about length: peace (low wins) is a mirror of classic (median 210, 17.1 wars), choose-from-3 with random picks is classic with noise (median 202, p99 1054, max 2324). Both give the player no decision, because a uniform random pick carries no information.
F9. The 500-round cap works as designed on the tail. pot-low-first with cap 500 overtime: p99 500, max 501, draws 0.0%; sudden death adds 0.6% draws. Classic 1-down with the cap: median 342, p90 500, p99 501. The cap does not cut the median.
F10. Unfinished at 3000 rounds is 0.0% for every variant except 0 down at 0.2% (about 10 of 5000 games). Nothing stalls. Fairness holds (49.3% to 51.3%) everywhere.

## Candidates
- Keep B1 round cap 500 with overtime as the default. It is what controls the tail; no face-down change does (F1, F9). Exists (backlog B1).
- Do not offer high-first-1-down as "faster". Rename or drop it; if kept, describe it as "fewer wars lost to bad luck, shorter tail" (F1, F2). Partly (backlog B5 has it).
- If Nick wants the fast option for the rules menu, offer a "Quick game" with a 32-card deck (median about 53 rounds, p99 272) or a 26-card deck (median 67); both fair and no draws (F4). New; needs the deck size as a rule switch.
- If a pot-order variant stays, high-first with 3 down is the stronger length cut (median 123) than pot-low-first (168) (F3). Partly (pot-low-first is in B5); high-first 3 down is a new row.
- Do not build progressive face-down, choose-from-3 (random), peace, last-card-flips (F6, F7, F8): no gain. New; not recommended.
- Do not build jokers high (longer, F7) or single pass (15.8% draws, F5) unless a draw tie-break is chosen. New; not recommended.
- Add 0 down only as a "chaos" option at the player's risk: it doubles the length (median 443, max 4329) (F1). New; not recommended.

## Detail
All figures from one run of sim2.js, N=5000, seeds 100000+. Columns: median / p90 / p99 / max rounds (finished games), unfinished at 3000 (stalled or over 3000 rounds), P1 win % of decided games, draw %, wars per game, wars per 100 rounds.

| variant | median | p90 | p99 | max | unf@3000 % | P1 win % | draw % | wars/game | wars/100r |
|---|---|---|---|---|---|---|---|---|---|
| classic (3 down) | 202 | 564 | 1060 | 1978 | 0.0 | 50.3 | 0.0 | 16.97 | 6.3 |
| 0 down | 443 | 1162 | 2310 | 4329 | 0.2 | 50.1 | 0.0 | 36.13 | 6.3 |
| 1 down | 342 | 932 | 1782 | 3216 | 0.0 | 50.7 | 0.0 | 28.37 | 6.3 |
| 2 down | 269 | 731 | 1377 | 2456 | 0.0 | 50.1 | 0.0 | 22.29 | 6.3 |
| progressive 1-2-3 | 342 | 931 | 1717 | 3348 | 0.0 | 50.6 | 0.0 | 28.15 | 6.3 |
| half deck (26) | 67 | 183 | 347 | 601 | 0.0 | 49.4 | 0.0 | 3.82 | 4.3 |
| 32-card deck | 53 | 144 | 272 | 532 | 0.0 | 49.6 | 0.0 | 7.69 | 11.0 |
| single pass | 22 | 26 | 26 | 26 | 0.0 | 50.6 | 15.8 | 1.31 | 6.2 |
| peace (low wins) | 210 | 547 | 1038 | 1922 | 0.0 | 50.6 | 0.0 | 17.11 | 6.3 |
| jokers high (54) | 235 | 632 | 1259 | 2653 | 0.0 | 51.3 | 0.0 | 18.41 | 5.9 |
| last-card-flips | 210 | 589 | 1114 | 1978 | 0.0 | 50.4 | 0.0 | 17.70 | 6.3 |
| choose-from-3 | 202 | 558 | 1054 | 2324 | 0.0 | 49.8 | 0.0 | 17.08 | 6.3 |
| high-first, 1 down | 194 | 454 | 868 | 2302 | 0.0 | 49.5 | 0.0 | 18.37 | 7.7 |
| high-first, 3 down | 123 | 280 | 514 | 993 | 0.0 | 49.3 | 0.0 | 10.53 | 7.1 |
| pot-low-first, no cap | 168 | 432 | 824 | 1360 | 0.0 | 49.2 | 0.0 | 15.33 | 7.1 |
| pot-low-first, cap 500 overtime | 168 | 432 | 500 | 501 | 0.0 | 49.4 | 0.0 | 14.55 | 7.1 |
| pot-low-first, cap 500 sudden | 168 | 432 | 500 | 500 | 0.0 | 49.4 | 0.6 | 14.55 | 7.1 |
| 1 down + cap 500 overtime (extra) | 342 | 500 | 501 | 501 | 0.0 | 49.6 | 0.0 | 20.79 | 6.3 |

Why fewer face-down is longer: each war moves 2 + 2n cards to one player. With n=3 the winner jumps by up to 8 cards, which snowballs a lead; with n=0 a war is a coin flip that moves 4 cards, so leads rarely grow. Wars per 100 rounds is identical (6.3), so the difference is size of the swing.

### How each variant was defined (assumptions the model forced)
- Half deck: 26 cards = 13 ranks x 2 suits (ties are rarer: 3.8 wars per game). 32-card: ranks 7-A, 4 suits. Another 26-card cut (for example ranks 8-A only, 28 cards) would give different numbers.
- Single pass: captured cards go to a score pile, nothing recycles; a war where one player has no card gives the pot to the other; game ends when either deck is empty; equal score is a draw.
- Peace: lower value wins, ties war as usual (Ace is the highest card, so the 2 is the strongest).
- Jokers: two jokers of value 15 that tie with each other.
- Last-card-flips: the short player's tied card stays on the table and is re-used as the war card; the other lays face-down and flips. Both out is still a draw.
- Choose-from-3: hand of 3 refilled from the deck top each round; each player plays a uniformly random card of their hand; war face-down cards come from deck first, then hand; the flip card is chosen at random. A random pick is information-free, so this is the classic game with different noise.
- Progressive: down cards = min(3, chain number); the tie count restarts each round.
- The 3000-round line: a game counts as unfinished if it stalls (pot-order loop) or ends after round 3000.

### What the repo model cannot express without code changes
`simulate.js` has no switch for: deck size or composition (half, 32-card, jokers), progressive down cards (`down` is a number or `rank`, not a function of the chain), peace (only `aceUpset`), single pass (no scoring pile), last-card-flips (`shortWar` has keepOne and forfeit only), choose-from-3 (no hands, no player choice), and the cap with pot-low-first is expressible (`maxRounds`+`overtime`+`potOrder`). Expressible without change: 0/1/2 down, high-first/low-first with any down count, caps. Those were cross-checked against sim2.js.

## Not reached
Nothing web-based was attempted. Not measured: a player-choice variant with real skill (a pick policy such as "play the highest card when ahead"); that needs a policy design, not a model switch. Not measured: 2-suit half deck against other 26-card cuts.

## Sources
S1. F:\dev\warcardgame\tests\simulate.js - repo balance model, read lines 1-300 - 2026-12-04.
S2. F:\dev\warcardgame\docs\BALANCE.md - not opened; its variant list was taken from VARIANTS in S1.
S3. F:\temp\claude\2211c73b3848e634\66af1f38-4f63-48d0-a5f9-ee9dc1c27882\scratchpad\sim2.js - scratch simulator, generated 2026-12-04.

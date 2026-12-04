# craft-math
Sonnet 5.5, 2026-12-04. About 40 pages opened or attempted (24 read, 8 would not open or gave no text), 8 searches.
Angle: the mathematics of War, game length, cycles, return order, and rule changes that shorten it. Brief question 1.

## Findings
F1. With a random (shuffled) return order the game ends with probability 1 and has finite expected length; with a fixed return order some deals cycle forever. Proven (Lakshtanov and Roshchina, Amer. Math. Monthly 2012). Strength: pattern. S1 S2 S3 S11
F2. Our rule "shuffle the pot into the bottom of the winner's deck" is exactly the proven-finite case. A fixed order (winner's card first, or bottom unshuffled) is not: blog simulations with a fixed order found 11.6% of games unfinished at 3,000 moves, 40% / 27% / 10% never ending with 1 / 2 / 3 face-down cards. Strength: some (simulation, not proof). S8 S9 S3
F3. Expected length grows as n squared (n = cards), proven only for model variants (gambler's ruin, martingale war, multiplayer); classic War is conjectured O(n^2), not proven. Strength: some. S1 S4
F4. Consequence of n^2: halving the deck should cut mean length to roughly a quarter (theory-based scaling, not measured for War). A site claiming half deck = half the time is unsourced. Strength: single (inference). S1 S12
F5. Independent simulations of the classic rules disagree on the centre: mean 174 / median 135 (3 down, 10k games); mean 247 (3 down, 200k, 11.6% unfinished); mean 234 (Java, 100k); mean 295 (1M); mean 397 / median 302 (1 down, 50k). Rule details differ, so spread is expected. Our median ~200 sits inside that band. Strength: pattern. S5 S6 S7 S9 S1 S10
F6. Heavy right tail is normal: max/median is 10 or more everywhere (Bhatia: median 302, max 3752 in 50k; R: median 135, max 1381 in 10k; ours median ~200, p99 ~1060, max 2667). Our tail is not worse than the literature. Strength: pattern. S1 S5 S9
F7. More face-down cards means shorter games and fewer endless ones: 3 down beats 1 down (endless share 10% vs 40% under fixed order); a war moves many cards at once, so classic War ended ~35% faster than coin-flip models in Bhatia's runs. Strength: some. S1 S3 S6
F8. Removing the face-down cards from wars is claimed to make games 15-20% faster; no data behind it, and F7 suggests the opposite direction for fewer face-down cards (more variance per war, more swing). Strength: single (unsourced). S12
F9. No peer-reviewed result proves any cap, overtime or shortening rule. What exists: house rules (timer, "first to N battles", fixed rounds then count cards, Score War) that end the game by definition, so they need no proof. Strength: some. S12 S13
F10. Card-count mechanics that shorten by definition: a round cap ends in bounded time; "most cards wins at the cap" is the standard house rule (timer / Score War). Plain cap with winner by card count is fair-ish because deck size is a martingale-like random walk (A0/2n win chance in the coin-flip model). Strength: some. S1 S12
F11. A strong starting hand helps but is not decisive: aces count predicts win (0 aces 10.8%, 2 aces 50%, 4 aces 89%, classic model); 10M-game regression on initial advantage gives ~54% at one standard deviation. Lopsided deals end faster. Strength: some. S1 S14
F12. Ben Orlin, Numberphile and Haqq-Misra did not turn up as War-length sources; Haqq-Misra appears only as a win-probability regression cited by others. Strength: single. S15
F13. The widely repeated "1 in 150,000" cycle figure belongs to Beggar-My-Neighbour with a fixed order, and a 2026 paper calls it false; none found in 10^9 to 10^15 standard decks. Not War, and not relevant to a shuffled pot. Strength: single. S16
F14. Per-game time is the user-facing issue: estimates run 10-40 min for a physical game; at the page's speeds, 200 rounds is minutes, and Auto Play with a speed slider is the real fix for watchers. Strength: some. S12 S10

## Candidates
- Keep the shuffled pot; never offer a fixed-order variant in the rules menu (it can cycle). F1 F2. Menu variant `pot-low-first` is a fixed order: it needs the cap or a cycle guard to be safe. partly (planned as B5c).
- Round cap with overtime (B1) is not proven but needs no proof: any hard cap ends the game; a card-count winner at the cap matches the house rule. exists (planned). F9 F10
- Add a "short game" variant with a smaller deck (for example 26 or 32 cards): theory says length falls roughly with the square of the deck. Measure it with tests\simulate.js before promising. F3 F4. New.
- Test 2 face-down cards and 0 face-down cards in the simulator for length and endless-share before offering "no sacrifice"; the literature points the other way from the 15-20% claim. F7 F8. New.
- Keep 3 face-down as the default; it is the best-shortening value found. F7. exists.
- Do not publish expected-length claims from rarepike or similar unsourced pages; quote our own simulator. F5 F8.
- Our p99 ~1060 and median ~200 are in line with published numbers; no sign the simulator is off. F5 F6. exists.
- Show "cards" as the cap tiebreak in the dialog (who leads at the cap). F10. partly.

## Detail
Papers and what they prove.
- Lakshtanov and Roshchina, "Finiteness in the Card Game of War", arXiv 1007.1371, AMM 119(4) 318-323, 2012. Rules do not fix the order the winner puts won cards back; they give a cycling example under fixed rules, then prove: if players sometimes change the order, expected length is finite (every state has a path to the end).
- Bhatia, Chin, Mani, Mossel, "When Will (Game) Wars End?", arXiv 2302.03535, AMM 133(1) 35-46, Jan 2026. Every studied variant has expected time of order n^2, like gambler's ruin; for symmetric rules hand size is a stopped random walk, E[time] = A0*B0, P(A wins) = A0/2n. Classic War with a general constant deck multiplier is conjectured O(n^2), open. Random placement is used for the martingale model; cited work says arbitrary strategic placement can loop.
- Bhatia simulations, 50,000 games each: classic War with war rounds mean 397, median 302, max 3752; three coin-flip-tie models mean 624-628, median 472-474, max 5510-8026. War rounds shorten the game (my reading of their remark: wars move many cards at once). Return order in the classic runs is not stated in the text I read. Their war is one face-down card.
- Adjei, Krishnan, Mossel, "Multiplayer Games of War", arXiv 2409.05201 (v1 Sep 2024, v4 Jun 2026). m-player game is a sticky random walk on a simplex; termination Theta(n^2) for any number of players. Only the abstract page opened; the PDF was not readable by the fetch tool. A search summary quoted a constant of about 0.3 for E[time]/n^2 in simulation; I did not verify it (and 0.3*52^2 = 811 is well above the figures above, so treat it as suspect).
- Khovanova and Pathak, "Combinatorial Aspects of the Card Game War", arXiv 2202.00473, 2022. Single-suit War. P(game lasts exactly R rounds) = C((R+m)/2 - 1, (R-m)/2) / 2^R for the m-card game, under random and winner-first putback; k-passthrough games last at most m(2^k - 1) rounds; P(unicard game ends within k passthroughs): 1/2, 5/8, 89/128, tending to 1. Notes a loop is possible even with random putback (12|3 and 2|13), but it has probability zero over time. Says nothing about real 52-card length.
- Andorno et al., "The Dynamical Landscape of Beggar-My-Neighbour", arXiv 2602.23406, Feb 2026. Beggar-My-Neighbour (not War) has real infinite matches; fixed order essential; random shuffle models are a different model. Only the first 100k characters read.
- Wikipedia War: "10-40 min (theoretically might be infinite)", no sourced length number; cites Lakshtanov for the return-order point.

Blog simulations (counts, rules, my notes).
- r-bloggers 2023: 10,000 games, 3 face-down then a flip, cap 2000 as draw; mean 173.66, median 135, min 9, max 1381, no draws. Return order not stated.
- mathwizurd 2015: 200,000 games, 3 down, loser-takes-bottom, cut at 3,000 moves; finished mean 247, longest finished 2554, 11.565% unfinished. Author says it is a fixed order (winner puts cards on the bottom, no shuffle) with loops like [2,9] vs [9,2]. This supports F2.
- erikras (GitHub, 1,000 games per trial, cap and blind-card count varied): terminates at about 60% / 73% / 90% of games with 1 / 2 / 3 blind cards if played forever; 50% done by about 3,000 / 1,250 / 450 flips. Return order not described on the page, so the endless share is likely a fixed-order effect (inference).
- Java simulation (search result only, not opened): 100k games, mean about 234, max about 2,400.
- danaaward-style analysis with 1,000,000 simulated games: mean 295 turns, 17 wars, 39 shuffles; 40 min estimated; evenly matched hands about 3 times longer than lopsided ones; "cards below 9 removed" under 10 min; 0 face-down over an hour, 5 face-down about 25 min (author's estimates from timing assumptions: 3 s per turn, 10 s per war, 30 s per shuffle). Which page this was is uncertain (see Not reached).
- Towards Data Science: snippet only (403): 16.67% infinite at a 2,000-turn cutoff, non-infinite mean 513. Return-to-bottom without shuffle per the search summary.
- rarepike math page: millions of games, no rules stated: mean 250-300, median 220-260, 5% over 500. Unsourced; low weight.

Quick-variant claims (rarepike, unsourced): Timer War; Half-Deck War (26 cards, "8-15 min, half the length"); single suit (13 cards, 3-5 min); No-Sacrifice (15-20% faster); Score War (20 rounds, wars worth 2); Battle Royale (3-6 players). House rules from search results: "first to win three battles", fixed rounds then count.

Comparison with the brief: median ~200, p99 ~1060, longest 2667. The literature median ranges 135 (3-down, 10k) to 302 (1-down, 50k); max/median ratios 10 or more; our numbers fit. No independent source gives a p99. Fixes proven: only "shuffle the return" (finite expectation). Fixes shown by simulation only: more face-down cards, smaller deck. Fixes true by construction: cap, timer, fixed rounds.

## Not reached
- https://arxiv.org/pdf/1007.1371 and https://arxiv.org/pdf/2409.05201: fetch tool returned compressed PDF; only abstract pages used. Wanted the exact putback assumption and the simulation constant.
- https://towardsdatascience.com/simulating-the-card-game-war-ebafb4462a6a/ : 403. Wanted rules and the 16.67% and 513 figures.
- https://emis.univie.ac.at/journals/INTEGERS/papers/kg2/kg2.pdf (Spivey, cycles): 503. Wanted the cycle counts.
- https://pages.mtu.edu/~struther/.../programming write up.pdf and the Rutgers StrictWar PDF: unreadable PDF; wanted the 342 mean and Wikipedia's 253.314.
- https://www.scq.ubc.ca/?p=563 : 404. The Instructables page returned only a summary, no numbers (272 turns average appears only in a search snippet).
- Ben Orlin, Numberphile: no War piece found.
- Not done: Beggar-my-neighbour literature beyond abstracts; reading Paulhus; reading the Bhatia paper's simulation code; a direct check of the endless-share by return order (a job for tests\simulate.js).

## Sources
S1 https://arxiv.org/html/2302.03535v2 - Bhatia, Chin, Mani, Mossel, When Will (Game) Wars End? - 2023, AMM Jan 2026 - 2026-12-04
S2 https://arxiv.org/abs/1007.1371 - Lakshtanov and Roshchina, Finiteness in the Card Game of War - 2010, AMM 2012 - 2026-12-04
S3 https://github.com/erikras/war - GitHub sim, blind cards vs endless share - undated - 2026-12-04
S4 https://arxiv.org/abs/2409.05201 - Multiplayer Games of War (abstract) - 2024, v4 Jun 2026 - 2026-12-04
S5 https://www.r-bloggers.com/2023/04/how-long-does-it-take-to-win-war/ - R simulation, 10k games - 2023-04 - 2026-12-04
S6 https://hectorpefo.github.io/2017-09-13-Card-Wars - all-aces hand, 10M runs, 1/2/3 down - 2017-09-13 - 2026-12-04
S7 https://rarepike.com/war/math-of-war/ - unsourced stats page - undated - 2026-12-04
S8 https://mathwizurd.squarespace.com/blog/2015/7/20/war - 200k games, fixed order, 11.565% unfinished - 2015-07-20 - 2026-12-04
S9 (same as S8 for 247 mean; S1 for 397 mean)
S10 https://danaaward.substack.com/p/the-math-of-war - 1M games, 295 turns, timing - undated - 2026-12-04
S11 https://dspace.mit.edu/handle/1721.1/164749 - AMM listing for S1 - 2026-01-02 - 2026-12-04
S12 https://rarepike.com/war/quick-variants/ - quick variants, unsourced claims - undated - 2026-12-04
S13 search result snippets: timer / first to three battles house rules (rarepike, others) - 2026-12-04
S14 https://bodhi-root.github.io/gambling-stats-bookdown/war.html - 10M-game win-chance regression - undated - 2026-12-04
S15 web search "Numberphile / Haqq-Misra / Ben Orlin" - no War piece - 2026-12-04
S16 https://arxiv.org/html/2602.23406v1 - Beggar-My-Neighbour infinite games - 2026-02-26 - 2026-12-04
S17 https://arxiv.org/html/2202.00473 - Khovanova and Pathak, Combinatorial Aspects of War - 2022-01-28 - 2026-12-04
S18 https://en.wikipedia.org/wiki/War_(card_game) - 10-40 min, infinite in theory - 2026-12-04
S19 https://www.rosettacode.org/wiki/War_Card_Game - implementations disagree on return order and shuffling - 2026-12-04

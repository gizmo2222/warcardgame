# r3-choice-design: the smallest fair "pick one of two", measured

Model: Opus 5.6. Date: 2026-12-23. Pages opened: 11 new, plus 1 re-read from another worker's saved copy. Searches: 6.
Own simulation: 20,000 seeded games per row unless marked (10,000 for C); sampling error about 1 point.
"Random" taps either card. "Bigger" always taps the higher card. "Careful" plays the smallest card that wins, else a
tie, else its smallest. "Worst" tries to lose. The computer never chooses. Simulation claims are one source: single.

## Findings

F1. Yes, one design is good enough for a yes-or-no: "Pick at war". Random wins 50.1%, bigger 63.6%, careful 66.0%
    (a point above the aim), worst 37.1%; 40 rounds, about 2.5 stops. Offer it as an optional set, never the default.
    single (simulation).
F2. It gives a child something to do; it is not a strategy game. "Tap the bigger card" earns 13.5 of the 16 points
    available. A player that looks ahead gained nothing over careful (66.7 against 67.0, 1,500 games). single.
F3. Correction to round one: seeing the computer's card first is not required. At a war, seeing only your own two
    still gives bigger 63.6% against random 50.1%. But then the smaller card is always wrong. single.
F4. The one trap is letters. A child who reads numbers but thinks J, Q, K and A are low wins 45.3%, below random. The
    page shows letters only, so the screen must show which card is higher. single (simulation).
F5. Preschoolers averaging 4 years 8 months picked the larger of two numerals (1 to 9, read aloud) correctly 77% and
    93% of the time, in two income groups. Bigger with 23% mistakes still wins 57.8%. single. S1.
F6. The best runner-up asks when the computer shows J, Q or K: random 50.4%, bigger 52.0%, careful 64.8%, 26 rounds,
    6.4 stops. It is a real decision, but in 62% of stops neither card wins. single.
F7. Adding the ace to that trigger makes "tap the bigger card" a losing habit: 48.4%, against 50.5% for random.
    Asking every fourth round is fair (careful 59.7%), but a child cannot see why it asks. single.
F8. Two fronts (computer lays two, you place two) fails: every turn careful wins 76.0%; every second turn 60.0%, but
    12 to 14% of games are draws and big-against-big gains nothing. single.
F9. "Second chance" (swap a losing card, three a game) has no trap, but it favours the child: random 58.6%, careful
    62.5%, never using it 50.4%. It is a head start, not a fair choice. single.
F10. Closest published rule: Wikipedia's War page in June 2012 had each player lay three face down and pick one "out
    of the three". That pick was blind, so it changed nothing. single. S2, S3.
F11. Published War variants with a real choice let you choose every card: Psychic War, "bataille ouverte", Strategy
    War. None of the pages opened limits the choice to wars. some. S2, S4, S5.
F12. It still feels like War: 40 rounds are flipped as now and only the tie-breaker is chosen. But 8.6% of games have
    no war with a pick, so some games never ask. single.
F13. The unused card must go back to your deck. If it goes into the pile, you stake one card more than the computer
    and random falls to 42 to 43%. single.
F14. It fits one-button play if the pick waits. Two native buttons answer Enter and Space. Focus should stay on Flip,
    so a held key cannot choose. Standard behaviour S6; the focus advice is my reasoning, untested.

## Candidates

C1. "Pick at war" rule set: 52 cards, 3 down, 40-round limit, computer's war card first, tap one of your next two,
    other card back on top. **missing** (round limit, war and set menu exist). F1, F2, F12, F13.
C2. Cue inside C1: lift both cards, outline them, and mark the higher with a taller bar. No reading needed; helps with
    letters. **missing**. Try it with a child before trusting it. F4, F5.
C3. Auto Play inside C1: take the left card at the normal delay and never stop. Switching Auto Play on during a pick
    takes the left card. **partly** (Auto Play exists). Left wins 50.2%. F1.
C4. Keyboard and screen reader inside C1: two real buttons named "Play 9 of hearts"; Flip is aria-disabled meanwhile;
    the live line names all three cards. **partly** (live line and aria-disabled exist). F14.
C5. "Face-card pick" (computer shows J, Q or K, 26-round limit): do not build first. Better decision, but most stops
    are losses either way. Only if C1 is liked and called too easy. **missing**. F6, F7.
C6. Two fronts, or a pick every turn: do not build. Too strong or too many draws, and a different game from War. F8.
C7. "Second chance" swaps: do not build as a choice. It could be an honest head start, which is another question. F9.
C8. Pick one of three unseen cards: do not build. The pick has no effect on the odds, so a child who learns that has
    been fooled. F10.

## Detail

### The recommended rule, in three sentences

Play War as now, one Flip a round, for 40 rounds, and whoever has more cards wins. When the cards tie, each side lays
three face down and the computer turns its war card, then you see your next two cards and tap the one you want to fight
with. The other card goes back on top of your deck, and the higher war card takes the pile.

Small cases: a second tie asks again. A player with one card left has no pick and flips it. If counts are level at
round 40, play goes on until a round ends with unequal counts (longest seen: 41 rounds). No game was drawn.

### A. Pick at war

| Version | Random | Bigger | Careful | Worst | Rounds | Stops, mean / median / 90th percentile | Games with none |
|---|---|---|---|---|---|---|---|
| 52 cards, 3 down, limit 30 | 50.5 | 62.3 | 64.3 | 39.3 | 30 | 1.9 / 2 / 4 | 15.8% |
| **52 cards, 3 down, limit 40** | **50.1** | **63.6** | **66.0** | **37.1** | **40** | **2.5 / 2 / 5** | **8.6%** |
| 52 cards, 3 down, limit 50 | 50.2 | 65.2 | 67.8 | 35.5 | 50 | 3.1 / 3 / 5 | 4.6% |
| 52 cards, 2 down, limit 40 | 49.9 | 61.8 | 64.8 | 38.0 | 40 | 2.5 / 2 / 5 | 8.6% |
| 32 cards, 3 down, limit 40 | 50.2 | 69.7 | 71.9 | 34.4 | 40 | 3.6 / 3 / 6 | 1.8% |
| 40 cards ace to 10, 3 down, limit 40 | 50.2 | 67.0 | 69.4 | 35.6 | 40 | 3.2 / 3 / 5 | 4.0% |
| 52, limit 40, computer's card hidden | 50.1 | 63.6 | 63.6 | 35.9 | 40 | 2.5 / 2 / 5 | 8.6% |

- With 52 cards and limit 40, the two cards give different results in 39% of stops; both win in 30%, neither in 31%.
- To land strictly inside 55 to 65%, use limit 30 (64.3%) or 2 down (64.8%). I prefer limit 40: fewer games without a
  pick, and the 3 cards down players already know. The gap is about the size of the error.
- With no choice, limit 40 gives 50.2 to 49.8, so the limit itself is fair.
- A short deck is worse here: more wars, so careful goes past 69%.
- Letters read as low: 45.3% at limit 40, 46.3% at limit 30, 44.9% at limit 50. The 40-card deck has no letters, which
  removes the trap but makes careful too strong; it would need a lower limit, not measured.
- Showing the computer's card first costs a little suspense and buys the only thinking in the rule: win cheaply and
  keep the big card, or throw the small one away when neither wins. It is worth 2.4 points.

### B. Pick on a signal (won cards still collected, 3-down wars kept, 26-round limit)

| Signal | Random | Bigger | Careful | Worst | Stops (mean) | Neither card wins |
|---|---|---|---|---|---|---|
| Computer shows J, Q or K | 50.4 | 52.0 | 64.8 | 36.4 | 6.4 | 62% |
| Computer shows J, Q, K or A | 50.5 | 48.4 | 68.7 | 32.3 | 8.5 | 69% |
| J to A, or a war | 50.5 | 57.8 | 78.5 | 27.3 | 9.6 | 62% |
| Every fourth round | 50.4 | 50.5 | 59.7 | 41.1 | 6.0 | 31% |

- Letters read as low, J, Q or K signal: 40.6%. The letter trap is worse here than in A.
- Auto Play: takes the left card (50.4%). Screen: computer's card, two of yours, "Pick a card".
- Closest published rule: Psychic War, where both choose at every turn (S4). The signal is my addition.

### C. Two fronts (52 cards once through, won cards kept aside; 10,000 games)

| Version | Random W/L/D | Big on big W/L/D | Careful W/L/D | Worst W/L | Stops |
|---|---|---|---|---|---|
| Every turn | 43.5/42.9/13.7 | 44.4/44.2/11.4 | 76.0/14.5/9.5 | 14.2/76.2 | 13 |
| Every second turn | 43.9/42.5/13.7 | 44.1/43.2/12.7 | 60.0/27.9/12.1 | 28.1/59.0 | 6 |

- A game is 13 turns of two cards. Auto Play would leave the cards where they fall (same as random).
- Screen: four cards face up and a way to swap two of them. That is more than a phone row of 58 px cards explains.
- Closest published rule: none found. The placing is my own design.

### D. Second chance (a losing card can be swapped for your next one; 26-round limit)

| Swaps a game | Never | Random | Always | Careful | Worst | Stops, random player |
|---|---|---|---|---|---|---|
| 2 | 50.4 | 54.9 | 54.4 | 57.2 | 50.6 | 4.0 |
| 3 | 50.4 | 58.6 | 57.6 | 62.5 | 50.6 | 5.9 |

- A player who saves the swaps is asked at every lost round, about 13 a game. That is a lot of stopping.
- Offered after wins too (once-through form, 3 swaps, 10,000 games): random 43.2/43.0, careful 55.5/31.9, and
  swapping a winning card is a real trap (36.1% wins).
- Auto Play would never swap (50.4%). Screen: "Try again?" and a counter.
- Closest published rule: pagat's "save duel", a flip to rescue a card when the other side shows a King or Joker (S4).
  It is only loosely similar.

### Obvious objections to "Pick at war"

- Does it still feel like War? Every ordinary round is one Flip, unchanged. The choice comes at the moment the game
  already slows down. It also makes the page wait: today a tie at speed 5 moves on after 240 ms.
- Does a pre-reader understand it from the picture? Probably the tapping: children tap cards and expect an answer
  (notes: child-ux.md). Not the letters (F4). Nobody has watched a child do it, so this is a guess.
- Few words: "WAR! Pick a card". The rules text needs the three sentences above. The fair note must change, because
  "the CPU makes no choices" stays true but "You win about half the games" does not.
- One Flip button? Flip still starts every round. During a pick Flip does nothing, so a child who keeps tapping it
  is not harmed, but needs the cards to pulse after 6 to 8 seconds (the idle figure is from child-ux.md).
- Touch: two whole cards are the targets, 80x112 px, or 58x82 px on a phone. They need a clear gap between them.
- Keyboard: leave focus on Flip and reach the cards with Shift+Tab. Do not move focus onto a card: a held Enter would
  pick it, the same kind of bug as P2-1. Going back to Flip after the pick needs a browser check.
- Screen reader: "War. Computer has 9 of clubs. Pick 4 of spades or king of hearts." It must be spoken even when the
  round line has just changed. During Auto Play the live line is off, and no pick is offered.
- Does it answer "nothing to decide"? Only in part. That is mostly an adult complaint (notes:
  no-choice-tabletop.md), and after a few games an adult sees that the bigger card is nearly always enough.

### Against earlier notes

- notes: small-choice.md advises leaving War alone and measured only a pick at every turn (careful 89%). My run
  reproduces that figure (89.4%). Its advice stands for Standard; F1 adds a smaller rule it did not measure.
- Its rule that a choice matters only when you see something first is too narrow (F3). At a war a big pile is at stake,
  so seeing your own two cards is enough.
- notes: world-variants.md F12 lists the forms of choice in published War. S2 adds a blind pick at a war.

### Method and limits

- The simulation is a separate model, not the repo's `tests\simulate.js`. With no choice it gave a median of 206 rounds
  for 52 cards and 54 for 32, against 202 and 53 in the project's figures.
- Won cards are shuffled under the winner's deck, as on the page. The player keeps two cards back at a war when
  possible, the computer one. Files are in the scratch folder `r3-choice-design` (`sim.js`, `final.js`, `extra*.js`).
- The look-ahead player tried both cards against 120 random fillings of the unseen cards. It treats every deck card as
  unseen, so it does not use the card it put back. A perfect memory player was not tested.
- To build C1: one new `RULES` field, a wait in `battle`, two buttons, new rules text and fair note, the same rule in
  `tests\simulate.js`, a balance row and tests. No network, storage or address input. One session, my estimate.

### Short quotes

- S2, revision of 2012-06-29: "picks one of the cards out of the three". The same page said "there are no choices".
- S3, 2012-07-01, a reader who noticed: "Which is it?"
- S5, on bataille ouverte: "Cette version est plus subtile".

## Not reached

- http://circo70.ac-besancon.fr/ (no connection): a school sheet said to teach "bataille ouverte". Snippet only.
- https://regles2jeux.fr/ (host not found): French rules for the same variant.
- https://creatinggames.press.plymouth.edu/?p=168 (nothing saved): a game-design chapter on War and choice.
- https://www.pagat.com/gops/gops.html (404, my wrong address). Goofspiel is covered in notes: small-choice.md.
- A child or a screen-reader user trying the pick. No study was found of children choosing a card in War.
- A shop or browser game with exactly this rule: two searches found none, which is weak evidence.

## Sources

S1 https://pmc.ncbi.nlm.nih.gov/articles/PMC8455118/ - preschool number study, 46 children in Experiment 1 - 2018-01-30 - 2026-12-23
S2 https://en.wikipedia.org/w/index.php?oldid=499921110 - War (card game), old revision, read through the API - 2012-06-29 - 2026-12-23
S3 https://en.wikipedia.org/wiki/Talk:War_(card_game) - talk page, "Gameplay contradiction" - 2012-07-01 - 2026-12-23
S4 https://pagat.com/invented/war_vars.html - reader variants: Psychic War, Trunks, save duel - updated 2015-01-15 - 2026-12-23 (another worker's saved copy)
S5 https://fr.wikipedia.org/wiki/Bataille_(jeu) - French War, "Bataille ouverte" - live - 2026-12-23
S6 https://www.w3.org/WAI/ARIA/apg/patterns/button/ - button keyboard pattern - live - 2026-12-23

Opened, nothing on a pick at a war: https://en.wikipedia.org/wiki/War_(card_game) (live; has "prisoner" choices),
https://www.ducksters.com/games/war_card_game_rules.php, https://www.gamesforyoungminds.com/blog/war-card-game,
https://www.regles-du-jeu.net/?p=9937, https://pmc.ncbi.nlm.nih.gov/articles/PMC3699460/ (school-age number study),
https://communities.springernature.com/posts/cocky-kids-sticky-overconfidence-among-4-to-6-year-olds (skimmed).

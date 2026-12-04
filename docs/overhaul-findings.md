# Overhaul findings

One row per finding. Status: fixed, refuted, deferred or declined. Deferred and declined rows give a reason:
needs-nick, risky-surface, off-limits, no-harness, too-large or low-value.

| Id | File:line | What | Status | Reason |
|---|---|---|---|---|
| P2-1 | warcardgame.html:780 | Holding Enter on Flip: once the game ends, focus moves to Play Again and the next key-repeat keydown clicks it, so a new game starts and the result is never seen. Reproduced in Chromium. | fixed | |
| P2-2 | warcardgame.html:697 | "+N cards" counts the whole pot, including the winner's own cards. Refuted: it reads fairly as "won the N cards in the pot"; any rewording is copy for phase 6. | refuted | |
| P2-3 | warcardgame.html:676 | The face-down war pile stays on screen after a war resolves and behind the game-over dialog. Refuted as a bug: it is design items 3 and 5 of docs/SWEEP-2026-11.md, left for phase 6. | refuted | |
| P2-4 | warcardgame.html:736 | Moving the speed slider does not change a delay already pending; the next step uses it (worst case 1200 ms late). | declined | low-value |
| P3-1 | warcardgame.html:677 | Mutation pass, redundant code: `updateCounts()` in `flip` (677) and after the deal in `battle` (689) are repeated on every path before anything renders; `return;` after `endGame()` in `finishRound` (730) changes nothing; the initial `let` values (570-573) are all overwritten by `newGame()`. Listed in tests\mutants-equivalent.txt; if phase 5 removes them, drop those keys. | deferred | low-value |

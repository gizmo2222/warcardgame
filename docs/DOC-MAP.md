# Doc map

One row per key symbol. Checked by `& $HOME\.claude\tools\Test-DocMap.ps1 -Quiet` (add `-Fix` to move drifted ranges).
Everything lives in `warcardgame.html`: CSS in `<style>`, markup in `<body>`, game logic in one inline `<script>`.

| Area | File | Symbol | Lines | What it is |
|---|---|---|---|---|
| entry | index.html | `Content-Security-Policy` | 5 | Meta CSP: the redirect page loads nothing |
| entry | index.html | `refresh` | 6 | Meta refresh that opens `warcardgame.html` |
| security | warcardgame.html | `Content-Security-Policy` | 7 | Meta CSP: nothing loads from outside the file; the script runs by its sha256 hash (guarded by tests/security.test.js) |
| css | warcardgame.html | `:root` | 13-18 | Colour custom properties |
| css | warcardgame.html | `.table` | 44-72 | Felt table panel |
| css | warcardgame.html | `.card-stack` | 119-174 | Face-down deck and its count |
| css | warcardgame.html | `.card` | 189-241 | Face-up card, deal animation, winner glow, loser dim |
| css | warcardgame.html | `.war-pile` | 266-284 | Face-down war cards |
| css | warcardgame.html | `.message-bar` | 290-313 | Result line and the WAR! pulse |
| css | warcardgame.html | `button` | 332-382 | Buttons and focus rings |
| css | warcardgame.html | `.game-over` | 372-408 | End-of-game dialog |
| css | warcardgame.html | `.auto-row` | 411-451 | Auto Play button and speed slider |
| css | warcardgame.html | `.fair-note` | 454-461 | The fairness line under the controls (B10) |
| css | warcardgame.html | `max-width` | 464-490 | Phone layout (560px breakpoint) |
| css | warcardgame.html | `max-height` | 493-500 | Short screens (landscape phones): smaller cards so Flip stays on screen |
| css | warcardgame.html | `prefers-reduced-motion` | 502-507 | Turns animations off |
| markup | warcardgame.html | `play-area` | 521-553 | Both player zones and the centre (card slots, war pile, message) |
| markup | warcardgame.html | `controls` | 555-564 | Flip, New Game, Auto Play, speed slider |
| markup | warcardgame.html | `fair-note` | 566 | One plain line: fair shuffle, the CPU makes no choices (B10) |
| markup | warcardgame.html | `game-over` | 569-574 | Game-over dialog markup, with the round-limit line `go-reason` |
| deck | warcardgame.html | `RANKS` | 580-586 | Ranks, suits, values and spoken card names |
| deck | warcardgame.html | `makeDeck` | 588-594 | Builds the 52 cards |
| deck | warcardgame.html | `shuffle` | 596-602 | Fisher-Yates shuffle in place (uses `Math.random`) |
| state | warcardgame.html | `p1` | 605-611 | Game state: decks `p1`/`p2`, round, busy, over, auto, timer; `MAX_ROUNDS` (500, B1) |
| state | warcardgame.html | `schedule` | 613-616 | The single pending timeout |
| state | warcardgame.html | `cancelTimer` | 618-621 | Drops the pending timeout |
| state | warcardgame.html | `newGame` | 623-639 | Shuffle, deal 26 each, reset the screen |
| ui | warcardgame.html | `updateButtons` | 641-651 | Flip `aria-disabled`, Auto Play label, live region off during Auto Play |
| ui | warcardgame.html | `cardHTML` | 654-668 | Card markup with its spoken name |
| ui | warcardgame.html | `clearSlots` | 670-673 | Empty card slots |
| ui | warcardgame.html | `updateCounts` | 679-689 | Card counts, round number, stack visibility |
| ui | warcardgame.html | `setMessage` | 691-693 | Writes the live-region message (HTML) |
| ui | warcardgame.html | `showWarPile` | 696-710 | Draws up to 12 face-down backs and a "+N" |
| rules | warcardgame.html | `flip` | 713-720 | Starts a round |
| rules | warcardgame.html | `battle` | 722-763 | One face-off: win, war, short-handed war, can't fight |
| rules | warcardgame.html | `finishRound` | 765-775 | Ends a round; ends the game on an empty deck or at the round limit (uneven counts from round 500), else schedules the next auto round |
| rules | warcardgame.html | `speedDelay` | 777-780 | Delay from the speed slider (1200 ms / speed) |
| rules | warcardgame.html | `endGame` | 783-794 | Win, lose or draw title; the round-limit line when the cap ended it |
| ui | warcardgame.html | `showGameOver` | 797-805 | Opens or closes the dialog, inert table, focus moves |
| rules | warcardgame.html | `toggleAuto` | 808-815 | Auto play on and off, also mid-war |
| events | warcardgame.html | `addEventListener` | 818-827 | Button handlers and the dialog's Tab trap |
| tests | tests/harness.js | `loadGame` | 129-187 | Runs the page script in vm with a fake DOM and clock; test helpers |
| tests | tests/mutate.js | `codeMask` | 41-67 | Marks the script's real code, skipping comments, strings and template text |
| tests | tests/mutate.js | `makeMutants` | 87-127 | Builds every one-token mutant of the inline script and its equivalents-file key |
| tests | tests/mutate.js | `isInside` | 150-154 | Guard that keeps `--out` and `--report` out of the repo |
| tests | tests/security.test.js | `csp` | 16-21 | Parses a page's meta CSP for the security guard tests |
| tests | tests/csp-hash.js | `scriptHash` | 26-28 | The CSP hash of the inline script, as the browser computes it |
| tests | tests/csp-hash.js | `withHash` | 37-40 | Writes the current hash into the page's CSP `script-src` |
| tests | tests/mutate.js | `main` | 156-201 | Runs the suite per mutant on a scratch copy, scores killed against survived |
| tests | tests/simulate.js | `playModel` | 61-169 | Rule model of the page with variant switches; plays one seeded game |
| tests | tests/simulate.js | `VARIANTS` | 227-247 | The rule variants the balance report compares |
| tests | tests/simulate.js | `judge` | 251-275 | Keeps a variant only for a clear gain with no loss against as built |

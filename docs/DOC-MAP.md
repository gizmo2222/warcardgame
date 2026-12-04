# Doc map

One row per key symbol. Checked by `& $HOME\.claude\tools\Test-DocMap.ps1 -Quiet` (add `-Fix` to move drifted ranges).
Everything lives in `warcardgame.html`: CSS in `<style>`, markup in `<body>`, game logic in one inline `<script>`.

| Area | File | Symbol | Lines | What it is |
|---|---|---|---|---|
| entry | index.html | `Content-Security-Policy` | 5 | Meta CSP: the redirect page loads nothing |
| entry | index.html | `refresh` | 6 | Meta refresh that opens `warcardgame.html` |
| security | warcardgame.html | `Content-Security-Policy` | 7 | Meta CSP: nothing loads from outside the file (guarded by tests/security.test.js) |
| css | warcardgame.html | `:root` | 13-18 | Colour custom properties |
| css | warcardgame.html | `.table` | 44-72 | Felt table panel |
| css | warcardgame.html | `.card-stack` | 119-174 | Face-down deck and its count |
| css | warcardgame.html | `.card` | 189-241 | Face-up card, deal animation, winner glow, loser dim |
| css | warcardgame.html | `.war-pile` | 265-283 | Face-down war cards |
| css | warcardgame.html | `.message-bar` | 284-307 | Result line and the WAR! pulse |
| css | warcardgame.html | `button` | 326-376 | Buttons and focus rings |
| css | warcardgame.html | `.game-over` | 366-402 | End-of-game dialog |
| css | warcardgame.html | `.auto-row` | 403-445 | Auto Play button and speed slider |
| css | warcardgame.html | `max-width` | 446-471 | Phone layout (560px breakpoint) |
| css | warcardgame.html | `prefers-reduced-motion` | 472-477 | Turns animations off |
| markup | warcardgame.html | `play-area` | 491-523 | Both player zones and the centre (card slots, war pile, message) |
| markup | warcardgame.html | `controls` | 525-534 | Flip, New Game, Auto Play, speed slider |
| markup | warcardgame.html | `game-over` | 537-541 | Game-over dialog markup |
| deck | warcardgame.html | `RANKS` | 547-553 | Ranks, suits, values and spoken card names |
| deck | warcardgame.html | `makeDeck` | 555-561 | Builds the 52 cards |
| deck | warcardgame.html | `shuffle` | 563-569 | Fisher-Yates shuffle in place (uses `Math.random`) |
| state | warcardgame.html | `p1` | 572-576 | Game state: decks `p1`/`p2`, round, busy, over, auto, timer |
| state | warcardgame.html | `schedule` | 578-581 | The single pending timeout |
| state | warcardgame.html | `cancelTimer` | 583-586 | Drops the pending timeout |
| state | warcardgame.html | `newGame` | 588-603 | Shuffle, deal 26 each, reset the screen |
| ui | warcardgame.html | `updateButtons` | 601-608 | Flip `aria-disabled`, Auto Play label |
| ui | warcardgame.html | `cardHTML` | 615-629 | Card markup with its spoken name |
| ui | warcardgame.html | `clearSlots` | 631-634 | Empty card slots |
| ui | warcardgame.html | `updateCounts` | 640-650 | Card counts, round number, stack visibility |
| ui | warcardgame.html | `setMessage` | 652-654 | Writes the live-region message (HTML) |
| ui | warcardgame.html | `showWarPile` | 657-671 | Draws up to 12 face-down backs and a "+N" |
| rules | warcardgame.html | `flip` | 674-682 | Starts a round |
| rules | warcardgame.html | `battle` | 681-722 | One face-off: win, war, short-handed war, can't fight |
| rules | warcardgame.html | `finishRound` | 727-736 | Ends a round, ends the game or schedules the next auto round |
| rules | warcardgame.html | `speedDelay` | 738-741 | Delay from the speed slider (1200 ms / speed) |
| rules | warcardgame.html | `endGame` | 743-753 | Win, lose or draw title |
| ui | warcardgame.html | `showGameOver` | 752-760 | Opens or closes the dialog, inert table, focus moves |
| rules | warcardgame.html | `toggleAuto` | 767-774 | Auto play on and off, also mid-war |
| events | warcardgame.html | `addEventListener` | 777-786 | Button handlers and the dialog's Tab trap |
| tests | tests/harness.js | `loadGame` | 129-187 | Runs the page script in vm with a fake DOM and clock; test helpers |
| tests | tests/mutate.js | `codeMask` | 41-67 | Marks the script's real code, skipping comments, strings and template text |
| tests | tests/mutate.js | `makeMutants` | 87-127 | Builds every one-token mutant of the inline script and its equivalents-file key |
| tests | tests/mutate.js | `isInside` | 150-154 | Guard that keeps `--out` and `--report` out of the repo |
| tests | tests/security.test.js | `csp` | 15-20 | Parses a page's meta CSP for the security guard tests |
| tests | tests/mutate.js | `main` | 156-201 | Runs the suite per mutant on a scratch copy, scores killed against survived |

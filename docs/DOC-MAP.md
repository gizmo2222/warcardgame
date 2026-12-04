# Doc map

One row per key symbol. Checked by `& $HOME\.claude\tools\Test-DocMap.ps1 -Quiet` (add `-Fix` to move drifted ranges).
Everything lives in `warcardgame.html`: CSS in `<style>`, markup in `<body>`, game logic in one inline `<script>`.

| Area | File | Symbol | Lines | What it is |
|---|---|---|---|---|
| entry | index.html | `refresh` | 5 | Meta refresh that opens `warcardgame.html` |
| css | warcardgame.html | `:root` | 11-16 | Colour custom properties |
| css | warcardgame.html | `.table` | 42-70 | Felt table panel |
| css | warcardgame.html | `.card-stack` | 117-172 | Face-down deck and its count |
| css | warcardgame.html | `.card` | 187-239 | Face-up card, deal animation, winner glow, loser dim |
| css | warcardgame.html | `.war-pile` | 263-281 | Face-down war cards |
| css | warcardgame.html | `.message-bar` | 282-305 | Result line and the WAR! pulse |
| css | warcardgame.html | `button` | 313-363 | Buttons and focus rings |
| css | warcardgame.html | `.game-over` | 364-400 | End-of-game dialog |
| css | warcardgame.html | `.auto-row` | 401-443 | Auto Play button and speed slider |
| css | warcardgame.html | `max-width` | 444-469 | Phone layout (560px breakpoint) |
| css | warcardgame.html | `prefers-reduced-motion` | 470-475 | Turns animations off |
| markup | warcardgame.html | `play-area` | 489-521 | Both player zones and the centre (card slots, war pile, message) |
| markup | warcardgame.html | `controls` | 523-532 | Flip, New Game, Auto Play, speed slider |
| markup | warcardgame.html | `game-over` | 535-539 | Game-over dialog markup |
| deck | warcardgame.html | `RANKS` | 545-551 | Ranks, suits, values and spoken card names |
| deck | warcardgame.html | `makeDeck` | 553-559 | Builds the 52 cards |
| deck | warcardgame.html | `shuffle` | 561-567 | Fisher-Yates shuffle in place (uses `Math.random`) |
| state | warcardgame.html | `p1` | 570-574 | Game state: decks `p1`/`p2`, round, busy, over, auto, timer |
| state | warcardgame.html | `schedule` | 576-579 | The single pending timeout |
| state | warcardgame.html | `cancelTimer` | 581-584 | Drops the pending timeout |
| state | warcardgame.html | `newGame` | 586-601 | Shuffle, deal 26 each, reset the screen |
| ui | warcardgame.html | `updateButtons` | 603-610 | Flip `aria-disabled`, Auto Play label |
| ui | warcardgame.html | `cardHTML` | 613-627 | Card markup with its spoken name |
| ui | warcardgame.html | `clearSlots` | 629-632 | Empty card slots |
| ui | warcardgame.html | `updateCounts` | 638-648 | Card counts, round number, stack visibility |
| ui | warcardgame.html | `setMessage` | 650-652 | Writes the live-region message (HTML) |
| ui | warcardgame.html | `showWarPile` | 655-669 | Draws up to 12 face-down backs and a "+N" |
| rules | warcardgame.html | `flip` | 672-680 | Starts a round |
| rules | warcardgame.html | `battle` | 682-723 | One face-off: win, war, short-handed war, can't fight |
| rules | warcardgame.html | `finishRound` | 725-734 | Ends a round, ends the game or schedules the next auto round |
| rules | warcardgame.html | `speedDelay` | 736-739 | Delay from the speed slider (1200 ms / speed) |
| rules | warcardgame.html | `endGame` | 741-751 | Win, lose or draw title |
| ui | warcardgame.html | `showGameOver` | 754-762 | Opens or closes the dialog, inert table, focus moves |
| rules | warcardgame.html | `toggleAuto` | 765-772 | Auto play on and off, also mid-war |
| events | warcardgame.html | `addEventListener` | 775-784 | Button handlers and the dialog's Tab trap |
| tests | tests/harness.js | `loadGame` | 129-187 | Runs the page script in vm with a fake DOM and clock; test helpers |
| tests | tests/mutate.js | `codeMask` | 41-67 | Marks the script's real code, skipping comments, strings and template text |
| tests | tests/mutate.js | `makeMutants` | 87-127 | Builds every one-token mutant of the inline script and its equivalents-file key |
| tests | tests/mutate.js | `main` | 155-200 | Runs the suite per mutant on a scratch copy, scores killed against survived |

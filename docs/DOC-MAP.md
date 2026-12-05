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
| css | warcardgame.html | `.card-stack` | 121-176 | Face-down deck and its count |
| css | warcardgame.html | `.card` | 191-243 | Face-up card, deal animation, winner glow, loser dim |
| css | warcardgame.html | `.war-pile` | 268-286 | Face-down war cards |
| css | warcardgame.html | `.message-bar` | 292-315 | Result line and the WAR! pulse |
| css | warcardgame.html | `button` | 334-384 | Buttons and focus rings |
| css | warcardgame.html | `.game-over` | 374-410 | End-of-game dialog |
| css | warcardgame.html | `.auto-row` | 413-459 | Auto Play button and speed slider |
| css | warcardgame.html | `.rules-menu` | 462-496 | Rules menu: summary with its disclosure arrow, select, hint, focus ring (B5b), the "Rules in use" list `.rules-head`/`.rules-text` (B12); closed by default, short-screen sizes in the max-height rows |
| css | warcardgame.html | `.fair-note` | 499-506 | The fairness line under the controls (B10) |
| css | warcardgame.html | `.site-footer` | 509-514 | The footer line under the table (B16) |
| css | warcardgame.html | `max-width` | 504-530 | Phone layout (560px breakpoint) |
| css | warcardgame.html | `max-height` | 546-555 | Short screens (landscape phones): smaller cards so Flip stays on screen |
| css | warcardgame.html | `prefers-reduced-motion` | 557-562 | Turns animations off |
| markup | warcardgame.html | `play-area` | 576-608 | Both player zones and the centre (card slots, war pile, message) |
| markup | warcardgame.html | `controls` | 610-620 | Flip, New Game, Auto Play, speed slider and its shown value `speed-value` (B3) |
| markup | warcardgame.html | `rules-menu` | 622-633 | Rules menu: <details> with the rule-set select `rules-select` and the shown name `rules-name` (B5b), and the "Rules in use" list `rules-text` (B12) |
| markup | warcardgame.html | `fair-note` | 636 | One plain line: fair shuffle, the CPU makes no choices (B10) |
| markup | warcardgame.html | `game-over` | 639-645 | Game-over dialog markup, with the round-limit line `go-reason` and the stats line `go-stats` (B11) |
| markup | warcardgame.html | `site-footer` | 649 | Footer under the table: "Free, no ads, no sign-up." (B16) |
| deck | warcardgame.html | `RANKS` | 653-659 | Ranks, suits, values and spoken card names |
| deck | warcardgame.html | `makeDeck` | 661-667 | Builds the 52 cards |
| deck | warcardgame.html | `shuffle` | 669-675 | Fisher-Yates shuffle in place (uses `Math.random`) |
| state | warcardgame.html | `p1` | 678-699 | Game state: decks `p1`/`p2`, round, busy, over, auto, timer; `RULES`: down, potOrder, maxRounds, overtime (B5a); this game's stats `wars`, `longestChain`, `biggestPot` (B11) |
| state | warcardgame.html | `RULE_SETS` | 692-698 | The rule sets the menu offers (standard, classic with no round limit (B13), one-down, low-first) and `POT_TEXT` for the fair note (B5b) |
| state | warcardgame.html | `schedule` | 703-707 | The single pending timeout; `pending` keeps its function so a speed change can re-arm it |
| state | warcardgame.html | `cancelTimer` | 709-712 | Drops the pending timeout |
| state | warcardgame.html | `newGame` | 714-732 | Shuffle, deal 26 each, reset the screen |
| ui | warcardgame.html | `showRules` | 735-748 | Writes the "Rules in use" list from `RULES` (down count, pot order, round limit); `newGame` calls it (B12) |
| rules | warcardgame.html | `changeRules` | 752-759 | Menu pick: copies the set into `RULES`, shows its name and fair note, deals a new game (B5b) |
| ui | warcardgame.html | `updateButtons` | 761-771 | Flip `aria-disabled`, Auto Play label, live region off during Auto Play |
| ui | warcardgame.html | `cardHTML` | 774-788 | Card markup with its spoken name |
| ui | warcardgame.html | `clearSlots` | 790-793 | Empty card slots |
| ui | warcardgame.html | `updateCounts` | 799-810 | Card counts, round number, war counter `war-count` (B11), stack visibility |
| ui | warcardgame.html | `setMessage` | 812-814 | Writes the live-region message (HTML) |
| ui | warcardgame.html | `showWarPile` | 817-831 | Draws up to 12 face-down backs and a "+N" |
| rules | warcardgame.html | `flip` | 834-842 | Starts a round |
| rules | warcardgame.html | `battle` | 844-889 | One face-off: win, war (`RULES.down` face-down), short-handed war, can't fight; counts wars, chain and biggest pot (B11) |
| rules | warcardgame.html | `orderPot` | 892-896 | How a won pot goes under the winner: shuffled, or sorted by `RULES.potOrder` (B5a) |
| rules | warcardgame.html | `finishRound` | 898-909 | Ends a round; ends the game on an empty deck or at the round limit (`RULES.maxRounds`, `RULES.overtime`), else schedules the next auto round |
| rules | warcardgame.html | `speedDelay` | 911-914 | Delay from the speed slider (1200 ms / speed) |
| rules | warcardgame.html | `dealMs` | 917-919 | Deal animation length: half the speed delay, at most 250 ms (B17) |
| rules | warcardgame.html | `changeSpeed` | 923-927 | Shows the slider value, sets the deal time `--deal` on `#table` (B17) and re-arms the pending timeout at the new speed (B3) |
| rules | warcardgame.html | `endGame` | 930-943 | Win, lose or draw title; the round-limit line when the cap ended it; the stats line (B11) |
| ui | warcardgame.html | `showGameOver` | 946-954 | Opens or closes the dialog, inert table, focus moves |
| rules | warcardgame.html | `toggleAuto` | 957-964 | Auto play on and off, also mid-war |
| events | warcardgame.html | `addEventListener` | 967-978 | Button handlers, the speed slider's `input` (B3) and the dialog's Tab trap |
| tests | tests/harness.js | `loadGame` | 132-199 | Runs the page script in vm with a fake DOM and clock; test helpers |
| tests | tests/mutate.js | `codeMask` | 41-67 | Marks the script's real code, skipping comments, strings and template text |
| tests | tests/mutate.js | `makeMutants` | 87-127 | Builds every one-token mutant of the inline script and its equivalents-file key |
| tests | tests/mutate.js | `isInside` | 150-154 | Guard that keeps `--out` and `--report` out of the repo |
| tests | tests/security.test.js | `csp` | 16-21 | Parses a page's meta CSP for the security guard tests |
| tests | tests/csp-hash.js | `scriptHash` | 26-28 | The CSP hash of the inline script, as the browser computes it |
| tests | tests/csp-hash.js | `withHash` | 37-40 | Writes the current hash into the page's CSP `script-src` |
| tests | tests/mutate.js | `main` | 156-201 | Runs the suite per mutant on a scratch copy, scores killed against survived |
| tests | tests/simulate.js | `playModel` | 69-179 | Rule model of the page with variant switches; plays one seeded game |
| tests | tests/simulate.js | `MENU_SETS` | 53 | The page's `RULE_SETS`, read from the page; `run` reports each set and checks it against the page (B5c) |
| tests | tests/simulate.js | `VARIANTS` | 238-258 | The rule variants the balance report compares |
| tests | tests/simulate.js | `judge` | 262-287 | Keeps a variant only for a clear gain with no loss against as built |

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
| css | warcardgame.html | `#p1-card-slot.pair` | 251-268 | Math War slots (B15b): the two face-up cards overlap, the sum `.sum` sits under them, room kept before the first flip |
| css | warcardgame.html | `.war-pile` | 290-308 | Face-down war cards |
| css | warcardgame.html | `.message-bar` | 314-337 | Result line and the WAR! pulse |
| css | warcardgame.html | `button` | 356-406 | Buttons and focus rings |
| css | warcardgame.html | `.game-over` | 396-432 | End-of-game dialog |
| css | warcardgame.html | `.auto-row` | 435-481 | Auto Play button and speed slider |
| css | warcardgame.html | `.rules-menu` | 484-518 | Rules menu: summary with its disclosure arrow, select, hint, focus ring (B5b), the "Rules in use" list `.rules-head`/`.rules-text` (B12); closed by default, short-screen sizes in the max-height rows |
| css | warcardgame.html | `.fair-note` | 521-528 | The fairness line under the controls (B10) |
| css | warcardgame.html | `.site-footer` | 531-536 | The footer line under the table (B16) |
| css | warcardgame.html | `max-width: 560px` | 539-570 | Phone layout (560px breakpoint); Math War pairs get smaller cards and the stacks drop below the sums (B15b) |
| css | warcardgame.html | `max-height` | 572-581 | Short screens (landscape phones): smaller cards so Flip stays on screen |
| css | warcardgame.html | `prefers-reduced-motion` | 583-588 | Turns animations off |
| markup | warcardgame.html | `play-area` | 568-600 | Both player zones and the centre (card slots, war pile, message) |
| markup | warcardgame.html | `controls` | 636-646 | Flip, New Game, Auto Play, speed slider and its shown value `speed-value` (B3) |
| markup | warcardgame.html | `rules-menu` | 648-659 | Rules menu: <details> with the rule-set select `rules-select` and the shown name `rules-name` (B5b), and the "Rules in use" list `rules-text` (B12) |
| markup | warcardgame.html | `fair-note` | 664 | One plain line: fair shuffle, the CPU makes no choices (B10) |
| markup | warcardgame.html | `game-over` | 667-673 | Game-over dialog markup, with the round-limit line `go-reason` and the stats line `go-stats` (B11) and this visit's tally `go-tally` (B18) |
| markup | warcardgame.html | `site-footer` | 678 | Footer under the table: "Free, no ads, no sign-up." (B16) |
| deck | warcardgame.html | `RANKS` | 682-688 | Ranks, suits, values and spoken card names |
| deck | warcardgame.html | `makeDeck` | 690-698 | Builds the 52 cards, the 32 from 7 to ace when `RULES.deck` is 32 (B14), or the 40 from ace (low, val 1) to 10 when it is 40 (B15a) |
| deck | warcardgame.html | `shuffle` | 700-706 | Fisher-Yates shuffle in place (uses `Math.random`) |
| state | warcardgame.html | `p1` | 709-730 | Game state: decks `p1`/`p2`, round, busy, over, auto, timer; `RULES`: down, potOrder, maxRounds, overtime, deck, up (B5a, B14, B15a); this game's stats `wars`, `longestChain`, `biggestPot` (B11); this visit's `tally` of wins, losses and draws, never reset (B18) |
| state | warcardgame.html | `RULE_SETS` | 725-732 | The rule sets the menu offers (standard, classic with no round limit (B13), quick 32-card deck (B14), one-down, low-first, Math War with deck 40 and two up (B15b)) and `POT_TEXT` for the fair note (B5b) |
| state | warcardgame.html | `schedule` | 741-745 | The single pending timeout; `pending` keeps its function so a speed change can re-arm it |
| state | warcardgame.html | `cancelTimer` | 747-750 | Drops the pending timeout |
| state | warcardgame.html | `newGame` | 752-773 | Shuffle, deal half the deck each (26, 16 for quick, 20 for Math War), reset the screen; marks the slots `pair` when two cards go up (B15b) |
| ui | warcardgame.html | `showRules` | 776-793 | Writes the "Rules in use" list from `RULES` (cards each, down count, pot order, round limit; the Math War deal, sum and war lines when two go up, B15b); `newGame` calls it (B12) |
| rules | warcardgame.html | `changeRules` | 797-804 | Menu pick: copies the set into `RULES`, shows its name and fair note, deals a new game (B5b) |
| ui | warcardgame.html | `updateButtons` | 806-816 | Flip `aria-disabled`, Auto Play label, live region off during Auto Play |
| ui | warcardgame.html | `cardHTML` | 819-833 | Card markup with its spoken name |
| ui | warcardgame.html | `clearSlots` | 835-838 | Empty card slots |
| ui | warcardgame.html | `updateCounts` | 844-855 | Card counts, round number, war counter `war-count` (B11), stack visibility |
| ui | warcardgame.html | `setMessage` | 857-859 | Writes the live-region message (HTML) |
| ui | warcardgame.html | `showWarPile` | 862-876 | Draws up to 12 face-down backs and a "+N" |
| rules | warcardgame.html | `flip` | 879-887 | Starts a round |
| rules | warcardgame.html | `battle` | 889-944 | One face-off: `RULES.up` cards each turned up and summed (B15a), with the equation under each pair and the sums in the result, war and screen-reader text (B15b), win, war (`RULES.down` face-down), short-handed war, can't fight; counts wars, chain and biggest pot (B11) |
| rules | warcardgame.html | `orderPot` | 947-951 | How a won pot goes under the winner: shuffled, or sorted by `RULES.potOrder` (B5a) |
| rules | warcardgame.html | `finishRound` | 953-964 | Ends a round; ends the game on an empty deck or at the round limit (`RULES.maxRounds`, `RULES.overtime`), else schedules the next auto round |
| rules | warcardgame.html | `speedDelay` | 966-969 | Delay from the speed slider (1200 ms / speed) |
| rules | warcardgame.html | `dealMs` | 972-974 | Deal animation length: half the speed delay, at most 250 ms (B17) |
| rules | warcardgame.html | `changeSpeed` | 978-982 | Shows the slider value, sets the deal time `--deal` on `#table` (B17) and re-arms the pending timeout at the new speed (B3) |
| rules | warcardgame.html | `endGame` | 985-1003 | Win, lose or draw title; the round-limit line when the cap ended it; the stats line (B11); counts the result in `tally` and shows it (B18) |
| ui | warcardgame.html | `showGameOver` | 1006-1014 | Opens or closes the dialog, inert table, focus moves |
| rules | warcardgame.html | `toggleAuto` | 1017-1024 | Auto play on and off, also mid-war |
| events | warcardgame.html | `addEventListener` | 1027-1038 | Button handlers, the speed slider's `input` (B3) and the dialog's Tab trap |
| tests | tests/harness.js | `loadGame` | 140-209 | Runs the page script in vm with a fake DOM and clock; test helpers |
| tests | tests/mutate.js | `codeMask` | 41-67 | Marks the script's real code, skipping comments, strings and template text |
| tests | tests/mutate.js | `makeMutants` | 87-127 | Builds every one-token mutant of the inline script and its equivalents-file key |
| tests | tests/mutate.js | `isInside` | 150-154 | Guard that keeps `--out` and `--report` out of the repo |
| tests | tests/security.test.js | `csp` | 16-21 | Parses a page's meta CSP for the security guard tests |
| tests | tests/csp-hash.js | `scriptHash` | 26-28 | The CSP hash of the inline script, as the browser computes it |
| tests | tests/csp-hash.js | `withHash` | 37-40 | Writes the current hash into the page's CSP `script-src` |
| tests | tests/mutate.js | `main` | 156-201 | Runs the suite per mutant on a scratch copy, scores killed against survived |
| tests | tests/simulate.js | `playModel` | 76-189 | Rule model of the page with variant switches; plays one seeded game |
| tests | tests/simulate.js | `MENU_SETS` | 60 | The page's `RULE_SETS`, read from the page; `run` reports each set and checks it against the page (B5c) |
| tests | tests/simulate.js | `VARIANTS` | 248-270 | The rule variants the balance report compares |
| tests | tests/simulate.js | `judge` | 274-299 | Keeps a variant only for a clear gain with no loss against as built |

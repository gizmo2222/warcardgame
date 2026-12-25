# Doc map

One row per key symbol. Checked by `& $HOME\.claude\tools\Test-DocMap.ps1 -Quiet` (add `-Fix` to move drifted ranges).
Everything lives in `warcardgame.html`: CSS in `<style>`, markup in `<body>`, game logic in one inline `<script>`. `warcardgame-share.png`
(drawn by `tools/make-share-picture.py`) is only for link previews.

| Area | File | Symbol | Lines | What it is |
|---|---|---|---|---|
| entry | index.html | `Content-Security-Policy` | 5 | Meta CSP: the redirect page loads nothing |
| entry | index.html | `refresh` | 6 | Meta refresh that opens `warcardgame.html` |
| entry | index.html | `canonical` | 7 | Full canonical address of the game page (B32) |
| entry | index.html | `icon` | 8 | Icon: the game page's 48x48 PNG as a data address (B27) |
| entry | index.html | `description` | 10-18 | Description and link preview text (`og:type`, `og:title`, `og:description`, and from B32 `og:url` and `og:image` with its size and alt text), its own copy because a preview reader does not follow the meta refresh (B27) |
| security | warcardgame.html | `Content-Security-Policy` | 7 | Meta CSP: nothing loads from outside the file; the script runs by its sha256 hash (guarded by tests/security.test.js) |
| head | warcardgame.html | `description` | 9-18 | Description and link preview text (`og:type`, `og:title`, `og:description`) for search engines and chat previews (B27); `og:url`, `og:image` (the share picture by full address, with width, height and alt text) and the full canonical link follow (B32), the only https addresses `tests/security.test.js` allows |
| head | warcardgame.html | `icon` | 19 | Icon: a 48x48 PNG (green felt, white card, red diamond) as a data address, allowed by `img-src data:` (B27) |
| css | warcardgame.html | `:root` | 23-28 | Colour custom properties |
| css | warcardgame.html | `.table` | 54-82 | Felt table panel |
| css | warcardgame.html | `.card-stack` | 131-135 | Face-down deck and its count; your own deck `#p1-stack` shows a pointer and takes a tap without zooming (B30) |
| css | warcardgame.html | `.card` | 204-269 | Face-up card, deal animation, winner glow, loser dim; the rank in sans-serif figures at 28% of the card height top left, one large suit bottom right, no upside-down index (B21) |
| css | warcardgame.html | `#p1-card-slot.pair` | 277-294 | Math War slots (B15b): the two face-up cards overlap, the sum `.sum` sits under them, room kept before the first flip |
| css | warcardgame.html | `.war-pile` | 316-323 | Face-down war cards |
| css | warcardgame.html | `.message-bar` | 340-363 | Result line and the WAR! pulse |
| css | warcardgame.html | `button` | 382-385 | Buttons and focus rings |
| css | warcardgame.html | `.game-over` | 422-458 | End-of-game dialog |
| css | warcardgame.html | `.auto-row` | 461-514 | The row under Flip: Sound, the speed slider, New Game (B28); it wraps (phones: Sound and `.speed-group`, then New Game; at 320px one per line); the Sound switch `#btn-sound` shares the style of Auto Play (beside Flip since B28), red when `aria-pressed="true"` (B19) |
| css | warcardgame.html | `.rules-menu` | 517-551 | Rules menu: summary with its disclosure arrow, select, hint, focus ring (B5b), the "Rules in use" list `.rules-head`/`.rules-text` (B12); closed by default, short-screen sizes in the max-height rows |
| css | warcardgame.html | `.fair-note` | 554-561 | The fairness line under the controls (B10) |
| css | warcardgame.html | `.site-footer` | 564-569 | The footer line under the table (B16) |
| css | warcardgame.html | `max-width: 560px` | 572-603 | Phone layout (560px breakpoint); Math War pairs get smaller cards and the stacks drop below the sums (B15b) |
| css | warcardgame.html | `max-height` | 607-616 | Short screens (landscape phones): smaller cards so Flip stays on screen |
| css | warcardgame.html | `prefers-reduced-motion` | 618-623 | Turns animations off |
| css | warcardgame.html | `max-height: 700px` | 627-630 | Short, wide windows (561px and wider, 521 to 700 px tall, such as a 1366x768 laptop's browser): less padding and gap, so the table fits 1366x650 without scrolling; last in `<style>`, so it wins (B29) |
| markup | warcardgame.html | `play-area` | 644-676 | Both player zones and the centre (card slots, war pile, message) |
| markup | warcardgame.html | `controls` | 679-692 | Flip and Auto Play; the row under them holds the Sound switch (B19), the `speed-group` (speed slider and its shown value `speed-value`, B3) and New Game last, away from Flip (B28) |
| markup | warcardgame.html | `btn-sound` | 685 | The Sound switch: `aria-pressed="false"`, `Sound: off` at every load (B19) |
| markup | warcardgame.html | `rules-menu` | 694-705 | Rules menu: <details> with the rule-set select `rules-select` and the shown name `rules-name` (B5b), the hint that a change deals again, a line for a grown-up playing with a child (B31), and the "Rules in use" list `rules-text` (B12) |
| markup | warcardgame.html | `fair-note` | 711 | One plain line: fair shuffle, the computer makes no choices (B10, B25) |
| markup | warcardgame.html | `game-over` | 714-720 | Game-over dialog markup, with the round-limit line `go-reason` and the stats line `go-stats` (B11) and this visit's tally `go-tally` (B18) |
| markup | warcardgame.html | `site-footer` | 725 | Footer under the table: "Free, no ads, no sign-up." (B16) |
| deck | warcardgame.html | `RANKS` | 729-735 | Ranks, suits, values and spoken card names |
| deck | warcardgame.html | `makeDeck` | 737-745 | Builds the 52 cards, the 32 from 7 to ace when `RULES.deck` is 32 (B14), or the 40 from ace (low, val 1) to 10 when it is 40 (B15a) |
| deck | warcardgame.html | `shuffle` | 747-753 | Fisher-Yates shuffle in place (uses `Math.random`) |
| state | warcardgame.html | `p1` | 756-789 | Game state: decks `p1`/`p2`, round, busy, over, auto, timer, and `tie`, the pot of a tie that waits for Flip (B24); `RULES`: down, potOrder, maxRounds, overtime, deck, up (B5a, B14, B15a); this game's stats `wars`, `longestChain`, `biggestPot` (B11); this visit's `tally` of wins, losses and draws, never reset (B18); `sound`, its lazily made AudioContext `audio`, noise buffers `noise` and play count `plays`, never reset or saved (B19) |
| state | warcardgame.html | `RULE_SETS` | 774-781 | The rule sets the menu offers (standard, classic with no round limit (B13), quick 32-card deck stopping at round 31 (B14, B22), one-down and low-first named by what they change (B22), Math War with deck 40 and two up (B15b)) and `POT_TEXT` for the fair note (B5b) |
| state | warcardgame.html | `schedule` | 793-797 | The single pending timeout; `pending` keeps its function so a speed change can re-arm it |
| state | warcardgame.html | `cancelTimer` | 799-802 | Drops the pending timeout |
| state | warcardgame.html | `newGame` | 804-827 | Shuffle, deal half the deck each (26, 16 for quick, 20 for Math War), reset the screen and say the goal, `Press Flip. Win the most cards!` (B26); marks the slots `pair` when two cards go up (B15b) |
| ui | warcardgame.html | `showRules` | 830-850 | Writes the "Rules in use" list from `RULES` (cards each, the card order low to high read from `makeDeck` (B26), down count, pot order, round limit; the Math War deal, sum and war lines when two go up, B15b); `newGame` calls it (B12) |
| rules | warcardgame.html | `changeRules` | 854-861 | Menu pick: copies the set into `RULES`, shows its name and fair note, deals a new game (B5b) |
| ui | warcardgame.html | `updateButtons` | 863-873 | Flip `aria-disabled`, Auto Play label, live region off during Auto Play |
| ui | warcardgame.html | `cardHTML` | 876-890 | Card markup with its spoken name |
| ui | warcardgame.html | `clearSlots` | 892-895 | Empty card slots |
| ui | warcardgame.html | `updateCounts` | 901-912 | Card counts, round number, war counter `war-count` (B11), stack visibility |
| ui | warcardgame.html | `setMessage` | 914-916 | Writes the live-region message (HTML) |
| ui | warcardgame.html | `showWarPile` | 919-933 | Draws up to 12 face-down backs and a "+N" |
| rules | warcardgame.html | `flip` | 936-947 | Starts a round; when a tie waits, plays its war in the same round instead (B24) |
| rules | warcardgame.html | `battle` | 949-1010 | One face-off: `RULES.up` cards each turned up and summed (B15a), with the equation under each pair and the sums in the result, war and screen-reader text (B15b), win (the line names both cards, or both sums, as "9 beats 4.", hidden from screen readers, B23), war (`RULES.down` face-down), short-handed war, can't fight ("You have no cards left for war.", B25); counts wars, chain and biggest pot (B11); a tie says `WAR! Press Flip` (plain `WAR!` in Auto Play and Math War) and is held for `tieDelay`, then waits for Flip (B24) |
| rules | warcardgame.html | `orderPot` | 1013-1017 | How a won pot goes under the winner: shuffled, or sorted by `RULES.potOrder` (B5a) |
| rules | warcardgame.html | `finishRound` | 1019-1030 | Ends a round; ends the game on an empty deck or at the round limit (`RULES.maxRounds`, `RULES.overtime`), else schedules the next auto round |
| rules | warcardgame.html | `speedDelay` | 1032-1035 | Delay from the speed slider (1200 ms / speed) |
| rules | warcardgame.html | `dealMs` | 1038-1040 | Deal animation length: half the speed delay, at most 250 ms (B17) |
| rules | warcardgame.html | `tieDelay` | 1044-1047 | How long a tie is held before its war can be played (B24): 500 ms in manual play, `max(500, 2200 - 200 * speed)` in Auto Play |
| rules | warcardgame.html | `changeSpeed` | 1051-1055 | Shows the slider value, sets the deal time `--deal` on `#table` (B17) and re-arms the pending timeout at the new speed (B3): a tie's hold at `tieDelay`, an auto round at `speedDelay` (B24) |
| rules | warcardgame.html | `endGame` | 1058-1077 | Win, lose or draw title; the round-limit line when the cap ended it; the stats line (B11); counts the result in `tally` and shows it (B18) |
| ui | warcardgame.html | `showGameOver` | 1080-1088 | Opens or closes the dialog, inert table, focus moves |
| rules | warcardgame.html | `toggleAuto` | 1091-1098 | Auto play on and off, also mid-war: on while a tie waits plays its war at once; off during the hold leaves the war waiting for Flip (B24) |
| ui | warcardgame.html | `toggleSound` | 1103-1112 | The Sound switch: flips `sound`, its label and `aria-pressed`; the first switch-on makes the AudioContext and its noise buffer (`webkitAudioContext` fallback, none: silent) and resumes it when suspended (B19) |
| rules | warcardgame.html | `SOUNDS` | 1123-1137 | Each sound as noise bursts [start, ms, attack, hold, noise, filter, Hz, to Hz, Q, peak], built from `slap` (a card landing: crack, paper rattle, table thump) and `tap` (squaring the deck): flip swish and slap, war's three face-down slaps, win's swelling rustle and two knocks, loss's fading rustle, draw's flam of two slaps; each over within 0.3 s (B19, B20) |
| rules | warcardgame.html | `makeNoise` | 1140-1149 | One second each of `hiss` (white noise) and `grit` (white noise to the 9th power: sparse crackle like paper) from its own Park-Miller generator (never `Math.random`, so the deal is unchanged), made once with the context (B20) |
| rules | warcardgame.html | `burst` | 1153-1170 | One burst: noise buffer source (read from the play's shift plus its start) to swept biquad filter to gain to destination; gain 0 to peak over the attack, held, then down to 0.001 (B20) |
| rules | warcardgame.html | `play` | 1173-1177 | Plays a sound from `SOUNDS` when sound is on and a context exists, each play reading the noise 0.1 s further on (round seven places, `plays`); `flip` (6x and slower), the war branch of `battle` and `endGame` call it (B19, B20) |
| events | warcardgame.html | `addEventListener` | 1180-1192 | Button handlers (the Sound switch's `click`, B19), a click on your own deck `p1-stack` that flips like Flip and does nothing in Auto Play (B30), the speed slider's `input` (B3) and the dialog's Tab trap |
| tests | tests/harness.js | `loadGame` | 199-275 | Runs the page script in vm with a fake DOM and clock; test helpers |
| tests | tests/mutate.js | `codeMask` | 68-94 | Marks the script's real code, skipping comments, strings and template text |
| tests | tests/mutate.js | `makeMutants` | 114-154 | Builds every one-token mutant of the inline script and its equivalents-file key |
| tests | tests/mutate.js | `stageLimit` | 63-66 | A stage's time limit: five times the baseline, at least 60 s, or `--timeout` |
| tests | tests/mutate.js | `testStages` | 163-170 | The test files as two stages: the quick ones, then `simulate.test.js` |
| tests | tests/mutate.js | `runFile` | 173-185 | Runs one test file in its own process against a page copy: pass, fail or timeout |
| tests | tests/mutate.js | `runStage` | 186-194 | A stage's files in turn under one limit, up to the first that does not pass |
| tests | tests/mutate.js | `baseline` | 204-219 | Times each file on the unmutated page: run order and limits |
| tests | tests/mutate.js | `runPool` | 221-236 | Runs a list of mutants, several at once |
| tests | tests/mutate.js | `isInside` | 237-241 | Guard that keeps `--out` and `--report` out of the repo |
| tests | tests/security.test.js | `csp` | 16-21 | Parses a page's meta CSP for the security guard tests |
| tests | tests/csp-hash.js | `scriptHash` | 26-28 | The CSP hash of the inline script, as the browser computes it |
| tests | tests/csp-hash.js | `withHash` | 37-40 | Writes the current hash into the page's CSP `script-src` |
| tests | tests/mutate.js | `main` | 243-298 | Runs every mutant on a scratch copy, runs the timed-out ones again, scores killed and timed out against survived |
| tests | tests/simulate.js | `playModel` | 76-189 | Rule model of the page with variant switches; plays one seeded game |
| tests | tests/simulate.js | `MENU_SETS` | 60 | The page's `RULE_SETS`, read from the page; `run` reports each set and checks it against the page (B5c) |
| tests | tests/simulate.js | `VARIANTS` | 248-270 | The rule variants the balance report compares |
| tests | tests/simulate.js | `judge` | 274-299 | Keeps a variant only for a clear gain with no loss against as built |
| docs | docs/research.md | `Ranked features` | 185-234 | Product research, refreshed 2026-12-23: comparables, counted reviews, ranked features (R ids are permanent, the backlog points at them), do not build, open questions; evidence and run log under docs/research/ |

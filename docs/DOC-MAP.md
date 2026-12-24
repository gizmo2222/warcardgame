# Doc map

One row per key symbol. Checked by `& $HOME\.claude\tools\Test-DocMap.ps1 -Quiet` (add `-Fix` to move drifted ranges).
Everything lives in `warcardgame.html`: CSS in `<style>`, markup in `<body>`, game logic in one inline `<script>`.

| Area | File | Symbol | Lines | What it is |
|---|---|---|---|---|
| entry | index.html | `Content-Security-Policy` | 5 | Meta CSP: the redirect page loads nothing |
| entry | index.html | `refresh` | 6 | Meta refresh that opens `warcardgame.html` |
| entry | index.html | `icon` | 8 | Icon: the game page's 48x48 PNG as a data address (B27) |
| entry | index.html | `description` | 10-13 | Description and link preview text (`og:type`, `og:title`, `og:description`), its own copy because a preview reader does not follow the meta refresh (B27) |
| security | warcardgame.html | `Content-Security-Policy` | 7 | Meta CSP: nothing loads from outside the file; the script runs by its sha256 hash (guarded by tests/security.test.js) |
| head | warcardgame.html | `description` | 9-12 | Description and link preview text (`og:type`, `og:title`, `og:description`) for search engines and chat previews; no `og:url`, `og:image` or full canonical address, which are Nick's decision (B27) |
| head | warcardgame.html | `icon` | 13 | Icon: a 48x48 PNG (green felt, white card, red diamond) as a data address, allowed by `img-src data:` (B27) |
| css | warcardgame.html | `:root` | 17-22 | Colour custom properties |
| css | warcardgame.html | `.table` | 48-76 | Felt table panel |
| css | warcardgame.html | `.card-stack` | 125-180 | Face-down deck and its count |
| css | warcardgame.html | `.card` | 195-260 | Face-up card, deal animation, winner glow, loser dim; the rank in sans-serif figures at 28% of the card height top left, one large suit bottom right, no upside-down index (B21) |
| css | warcardgame.html | `#p1-card-slot.pair` | 268-285 | Math War slots (B15b): the two face-up cards overlap, the sum `.sum` sits under them, room kept before the first flip |
| css | warcardgame.html | `.war-pile` | 307-314 | Face-down war cards |
| css | warcardgame.html | `.message-bar` | 331-354 | Result line and the WAR! pulse |
| css | warcardgame.html | `button` | 373-376 | Buttons and focus rings |
| css | warcardgame.html | `.game-over` | 413-449 | End-of-game dialog |
| css | warcardgame.html | `.auto-row` | 452-505 | The row under Flip: Sound, the speed slider, New Game (B28); it wraps (phones: Sound and `.speed-group`, then New Game; at 320px one per line); the Sound switch `#btn-sound` shares the style of Auto Play (beside Flip since B28), red when `aria-pressed="true"` (B19) |
| css | warcardgame.html | `.rules-menu` | 508-542 | Rules menu: summary with its disclosure arrow, select, hint, focus ring (B5b), the "Rules in use" list `.rules-head`/`.rules-text` (B12); closed by default, short-screen sizes in the max-height rows |
| css | warcardgame.html | `.fair-note` | 545-552 | The fairness line under the controls (B10) |
| css | warcardgame.html | `.site-footer` | 555-560 | The footer line under the table (B16) |
| css | warcardgame.html | `max-width: 560px` | 563-594 | Phone layout (560px breakpoint); Math War pairs get smaller cards and the stacks drop below the sums (B15b) |
| css | warcardgame.html | `max-height` | 598-607 | Short screens (landscape phones): smaller cards so Flip stays on screen |
| css | warcardgame.html | `prefers-reduced-motion` | 609-614 | Turns animations off |
| css | warcardgame.html | `max-height: 700px` | 618-621 | Short, wide windows (561px and wider, 521 to 700 px tall, such as a 1366x768 laptop's browser): less padding and gap, so the table fits 1366x650 without scrolling; last in `<style>`, so it wins (B29) |
| markup | warcardgame.html | `play-area` | 581-613 | Both player zones and the centre (card slots, war pile, message) |
| markup | warcardgame.html | `controls` | 670-683 | Flip and Auto Play; the row under them holds the Sound switch (B19), the `speed-group` (speed slider and its shown value `speed-value`, B3) and New Game last, away from Flip (B28) |
| markup | warcardgame.html | `btn-sound` | 676 | The Sound switch: `aria-pressed="false"`, `Sound: off` at every load (B19) |
| markup | warcardgame.html | `rules-menu` | 685-696 | Rules menu: <details> with the rule-set select `rules-select` and the shown name `rules-name` (B5b), and the "Rules in use" list `rules-text` (B12) |
| markup | warcardgame.html | `fair-note` | 701 | One plain line: fair shuffle, the computer makes no choices (B10, B25) |
| markup | warcardgame.html | `game-over` | 704-710 | Game-over dialog markup, with the round-limit line `go-reason` and the stats line `go-stats` (B11) and this visit's tally `go-tally` (B18) |
| markup | warcardgame.html | `site-footer` | 715 | Footer under the table: "Free, no ads, no sign-up." (B16) |
| deck | warcardgame.html | `RANKS` | 719-725 | Ranks, suits, values and spoken card names |
| deck | warcardgame.html | `makeDeck` | 727-735 | Builds the 52 cards, the 32 from 7 to ace when `RULES.deck` is 32 (B14), or the 40 from ace (low, val 1) to 10 when it is 40 (B15a) |
| deck | warcardgame.html | `shuffle` | 737-743 | Fisher-Yates shuffle in place (uses `Math.random`) |
| state | warcardgame.html | `p1` | 746-779 | Game state: decks `p1`/`p2`, round, busy, over, auto, timer, and `tie`, the pot of a tie that waits for Flip (B24); `RULES`: down, potOrder, maxRounds, overtime, deck, up (B5a, B14, B15a); this game's stats `wars`, `longestChain`, `biggestPot` (B11); this visit's `tally` of wins, losses and draws, never reset (B18); `sound`, its lazily made AudioContext `audio`, noise buffers `noise` and play count `plays`, never reset or saved (B19) |
| state | warcardgame.html | `RULE_SETS` | 764-771 | The rule sets the menu offers (standard, classic with no round limit (B13), quick 32-card deck stopping at round 31 (B14, B22), one-down and low-first named by what they change (B22), Math War with deck 40 and two up (B15b)) and `POT_TEXT` for the fair note (B5b) |
| state | warcardgame.html | `schedule` | 783-787 | The single pending timeout; `pending` keeps its function so a speed change can re-arm it |
| state | warcardgame.html | `cancelTimer` | 789-792 | Drops the pending timeout |
| state | warcardgame.html | `newGame` | 794-817 | Shuffle, deal half the deck each (26, 16 for quick, 20 for Math War), reset the screen and say the goal, `Press Flip. Win the most cards!` (B26); marks the slots `pair` when two cards go up (B15b) |
| ui | warcardgame.html | `showRules` | 820-840 | Writes the "Rules in use" list from `RULES` (cards each, the card order low to high read from `makeDeck` (B26), down count, pot order, round limit; the Math War deal, sum and war lines when two go up, B15b); `newGame` calls it (B12) |
| rules | warcardgame.html | `changeRules` | 844-851 | Menu pick: copies the set into `RULES`, shows its name and fair note, deals a new game (B5b) |
| ui | warcardgame.html | `updateButtons` | 853-863 | Flip `aria-disabled`, Auto Play label, live region off during Auto Play |
| ui | warcardgame.html | `cardHTML` | 866-880 | Card markup with its spoken name |
| ui | warcardgame.html | `clearSlots` | 882-885 | Empty card slots |
| ui | warcardgame.html | `updateCounts` | 891-902 | Card counts, round number, war counter `war-count` (B11), stack visibility |
| ui | warcardgame.html | `setMessage` | 904-906 | Writes the live-region message (HTML) |
| ui | warcardgame.html | `showWarPile` | 909-923 | Draws up to 12 face-down backs and a "+N" |
| rules | warcardgame.html | `flip` | 926-937 | Starts a round; when a tie waits, plays its war in the same round instead (B24) |
| rules | warcardgame.html | `battle` | 939-1000 | One face-off: `RULES.up` cards each turned up and summed (B15a), with the equation under each pair and the sums in the result, war and screen-reader text (B15b), win (the line names both cards, or both sums, as "9 beats 4.", hidden from screen readers, B23), war (`RULES.down` face-down), short-handed war, can't fight ("You have no cards left for war.", B25); counts wars, chain and biggest pot (B11); a tie says `WAR! Press Flip` (plain `WAR!` in Auto Play and Math War) and is held for `tieDelay`, then waits for Flip (B24) |
| rules | warcardgame.html | `orderPot` | 1003-1007 | How a won pot goes under the winner: shuffled, or sorted by `RULES.potOrder` (B5a) |
| rules | warcardgame.html | `finishRound` | 1009-1020 | Ends a round; ends the game on an empty deck or at the round limit (`RULES.maxRounds`, `RULES.overtime`), else schedules the next auto round |
| rules | warcardgame.html | `speedDelay` | 1022-1025 | Delay from the speed slider (1200 ms / speed) |
| rules | warcardgame.html | `dealMs` | 1028-1030 | Deal animation length: half the speed delay, at most 250 ms (B17) |
| rules | warcardgame.html | `tieDelay` | 1034-1037 | How long a tie is held before its war can be played (B24): 500 ms in manual play, `max(500, 2200 - 200 * speed)` in Auto Play |
| rules | warcardgame.html | `changeSpeed` | 1041-1045 | Shows the slider value, sets the deal time `--deal` on `#table` (B17) and re-arms the pending timeout at the new speed (B3): a tie's hold at `tieDelay`, an auto round at `speedDelay` (B24) |
| rules | warcardgame.html | `endGame` | 1048-1067 | Win, lose or draw title; the round-limit line when the cap ended it; the stats line (B11); counts the result in `tally` and shows it (B18) |
| ui | warcardgame.html | `showGameOver` | 1070-1078 | Opens or closes the dialog, inert table, focus moves |
| rules | warcardgame.html | `toggleAuto` | 1081-1088 | Auto play on and off, also mid-war: on while a tie waits plays its war at once; off during the hold leaves the war waiting for Flip (B24) |
| ui | warcardgame.html | `toggleSound` | 1093-1102 | The Sound switch: flips `sound`, its label and `aria-pressed`; the first switch-on makes the AudioContext and its noise buffer (`webkitAudioContext` fallback, none: silent) and resumes it when suspended (B19) |
| rules | warcardgame.html | `SOUNDS` | 1113-1127 | Each sound as noise bursts [start, ms, attack, hold, noise, filter, Hz, to Hz, Q, peak], built from `slap` (a card landing: crack, paper rattle, table thump) and `tap` (squaring the deck): flip swish and slap, war's three face-down slaps, win's swelling rustle and two knocks, loss's fading rustle, draw's flam of two slaps; each over within 0.3 s (B19, B20) |
| rules | warcardgame.html | `makeNoise` | 1130-1139 | One second each of `hiss` (white noise) and `grit` (white noise to the 9th power: sparse crackle like paper) from its own Park-Miller generator (never `Math.random`, so the deal is unchanged), made once with the context (B20) |
| rules | warcardgame.html | `burst` | 1143-1160 | One burst: noise buffer source (read from the play's shift plus its start) to swept biquad filter to gain to destination; gain 0 to peak over the attack, held, then down to 0.001 (B20) |
| rules | warcardgame.html | `play` | 1163-1167 | Plays a sound from `SOUNDS` when sound is on and a context exists, each play reading the noise 0.1 s further on (round seven places, `plays`); `flip` (6x and slower), the war branch of `battle` and `endGame` call it (B19, B20) |
| events | warcardgame.html | `addEventListener` | 1170-1182 | Button handlers (the Sound switch's `click`, B19), the speed slider's `input` (B3) and the dialog's Tab trap |
| tests | tests/harness.js | `loadGame` | 199-275 | Runs the page script in vm with a fake DOM and clock; test helpers |
| tests | tests/mutate.js | `codeMask` | 41-67 | Marks the script's real code, skipping comments, strings and template text |
| tests | tests/mutate.js | `makeMutants` | 87-127 | Builds every one-token mutant of the inline script and its equivalents-file key |
| tests | tests/mutate.js | `isInside` | 150-154 | Guard that keeps `--out` and `--report` out of the repo |
| tests | tests/security.test.js | `csp` | 16-21 | Parses a page's meta CSP for the security guard tests |
| tests | tests/csp-hash.js | `scriptHash` | 26-28 | The CSP hash of the inline script, as the browser computes it |
| tests | tests/csp-hash.js | `withHash` | 37-40 | Writes the current hash into the page's CSP `script-src` |
| tests | tests/mutate.js | `main` | 156-202 | Runs the suite per mutant on a scratch copy, scores killed against survived |
| tests | tests/simulate.js | `playModel` | 76-189 | Rule model of the page with variant switches; plays one seeded game |
| tests | tests/simulate.js | `MENU_SETS` | 60 | The page's `RULE_SETS`, read from the page; `run` reports each set and checks it against the page (B5c) |
| tests | tests/simulate.js | `VARIANTS` | 248-270 | The rule variants the balance report compares |
| tests | tests/simulate.js | `judge` | 274-299 | Keeps a variant only for a clear gain with no loss against as built |
| docs | docs/research.md | `Ranked features` | 185-234 | Product research, refreshed 2026-12-23: comparables, counted reviews, ranked features (R ids are permanent, the backlog points at them), do not build, open questions; evidence and run log under docs/research/ |

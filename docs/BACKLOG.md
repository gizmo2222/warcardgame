# Backlog

Built 2026-12-04 from the overhaul's "Deferred" list (docs/overhaul-state.md), the deferred and declined rows of
docs/overhaul-findings.md and the top-ten list in docs/overhaul-summary.md. There is no docs/research.md yet.
Duplicates are merged. Declined rows that stay declined (P5-2, P5-3, P5-9, P6-11, P7-2, P7-6) are left out.

Size: S under an hour, M a session, L several sessions. Value: 3 high, 1 low. Each `/backlog work` session takes
the first "todo" rows in order.

Decisions (Nick, 2026-12-04): B1 becomes the default rule; B5 is built in three steps; B4, B6, B7 and B8 are
struck; `/research` (B9) runs before the batches, and its findings land here as new rows.

Decisions (Nick, 2026-12-05): B13, B14 and B19 yes; B15 built now as B15a-B15b; B18 for this visit only (in memory).

2026-12-05: every done row is live on GitHub Pages (built f596bd7, checked in Chrome under the CSP hash); see
"Backlog land" in docs/overhaul-state.md. B13, B14, B15, B18 and B19 still need Nick.

2026-12-04: B10-B19 added by /research, see docs/research/log.md (evidence and R ids in docs/research.md).

| id | item | source | size | value | status |
|---|---|---|---|---|---|
| B10 | One plain line by the table: the shuffle is fair and the computer does not cheat (true today: pot shuffle, no CPU edge, 50% wins in docs/BALANCE.md) | R1 | S | 3 | done 2026-12-04: one line under the controls (`#fair-note`): fair shuffle, won cards shuffled under the winner's deck, the CPU makes no choices, you win about half. A ui test pins it to those claims, which the paths and simulate tests back. |
| B1 | Round cap with overtime: stop at round 500, then play on while the counts are level; mirror it in `tests\simulate.js` and regenerate docs/BALANCE.md | P7-4, top ten 1 | M | 3 | done 2026-12-04 (Nick: default rule): `MAX_ROUNDS = 500` in `finishRound`; from round 500 the first unequal round ends it, more cards wins, and the dialog says "Round limit: most cards wins." (`#go-reason`). Median 202, p99 500, max 501 rounds, player 50.6%; `classic` (uncapped) is now a simulator variant. For B5a: a rules object needs `maxRounds` (0 = classic, for B13) and `overtime`, as in `AS_BUILT`; new dialog ids go in `IDS` in `tests\harness.js`. |
| B2 | Swap CSP `script-src 'unsafe-inline'` for a sha256 hash, with a node test that recomputes it from the page | Deferred, P4-2, top ten 3 | S | 2 | done 2026-12-04: the CSP `script-src` is the script's sha256 hash (`tests\csp-hash.js`, checked by security.test.js). Every later row that edits the script must run `tests\Update-CspHash.ps1`, or the browser blocks the script. Mutants are unaffected, since security.test.js reads the repo page. |
| B3 | Speed slider acts at once (re-arm the pending timer) and shows its value; allow that one `input` listener in `tests\security.test.js` | P2-4, P6-10, top ten 5 | S | 2 | | done 2026-12-04: `changeSpeed` shows the value (`#speed-value`, e.g. "5x") and re-arms the pending war battle or auto round at the new delay (`schedule` keeps it in `pending`). security.test.js allows one `input` listener, on the slider only. For B17: scale the deal animation from `speedDelay()` the same way. |
| B11 | Game-over stats kept in memory (wars, longest war chain, biggest pot) and a wars counter during play; nothing saved | R7 | S | 2 | | done 2026-12-04: the scores row shows `Wars` (`#war-count`), wrapping whole at 320px; the dialog's `#go-stats` line gives wars, longest war chain and biggest pot. A both-out draw's pot is not counted. For B18: the stats live in `wars`/`longestChain`/`biggestPot` and reset in `newGame`; the model-vs-page check now also compares wars and longest chain. |
| B4 | Scripted browser checks at 320, 375x812, 812x375, 768x1024 and desktop (layout, focus, animation), run by a PowerShell wrapper | Deferred, top ten 4 | M | 2 | struck (Nick, 2026-12-04) |
| B5a | Rules menu step 1: one rules object shared by the page and `tests\simulate.js`, model-vs-page test per variant; no visible change | P7-7, top ten 2 | M | 2 | | done 2026-12-04: `MAX_ROUNDS` became `RULES = { down, potOrder, maxRounds, overtime }`; `orderPot` sorts the pot for 'highFirst'/'lowFirst' (stable). `AS_BUILT` in tests\simulate.js reads the page's RULES; `loadGame({ seed, rules })`, `playPage(seed, rules)` and `checkModel(n, first, rules)` take overrides, and 8 variants are compared seed by seed. The model now counts a repeat as a loop only without a cap or in overtime, so pot-played-order is judged unfair (55.1%) rather than stalling. For B5b/B5c: the menu only has to set RULES fields and call `newGame()`; 'rank' down and 'played' pot order are model-only. |
| B5b | Rules menu step 2: menu markup and a setting that survives New Game (in memory only), with tests and the CSP/security check | P7-7 | M | 2 | done 2026-12-04: `RULE_SETS` (standard, one-down, low-first) and `changeRules()` behind `<details id="rules-menu">`/`#rules-select`; the set lives in memory and survives New Game and Play Again, and the fair note follows the set. security.test.js allows one `change` listener, on the select only. A source test pins the `RULES` literal to the Standard set, so those mutants are killed, not marked equivalent (c72e107 on the B5b branch was dropped). |
| B12 | "Rules in use" text inside the rules menu, stating the exact rules of the chosen variant (needs B5b) | R5 | S | 2 | done 2026-12-04: `showRules()`, called by `newGame`, fills `#rules-text` ("Rules in use") from `RULES`: war cards face down, pot order, round limit or none; the summary keeps its disclosure arrow, checked at 320px. For B13: a set with `maxRounds: 0` already reads "No round limit". |
| B5c | Rules menu step 3: wire `cap-500-overtime`, `high-first-1-down` and `pot-low-first`, regenerate docs/BALANCE.md per variant, update README.md | P7-7 | M | 2 | done 2026-12-04: `MENU_SETS` in `tests\simulate.js` reads the page's `RULE_SETS`; docs/BALANCE.md has a row per set (all fair: 50.6%, 49.4%, 49.4%; median 202, 194, 168 rounds; page matches the model on 100 of 100 seeds each). README gains a Rule sets part and the Rules menu under Controls. For B13/B14: a new set in `RULE_SETS` gets its BALANCE row and tests automatically. |
| B13 | Name an uncapped "Classic (play to the last card)" choice beside the 500-round cap in the rules menu (needs B5c) | R4 | S | 2 | done 2026-12-05: `RULE_SETS.classic` ("Classic (play to the last card)", `maxRounds: 0`) is the second menu option; its rules text reads "No round limit". docs/BALANCE.md's menu table gains a Round limit column: Classic is fair (50.3%), median 202, p90 564, max 1978, page matches model 100 of 100. README lists four sets. For B14: add `deck` to `RULES` and every set, deal `deck.length / 2`, and update the 26s in game.test.js, the B5b set test and the B12 first line. CLAUDE.md still says "three sets" (its edit was refused by the permission check; Nick to update). |
| B14 | Quick game on a 32-card deck in the rules menu: median about 52 rounds against 204 (needs B5a; add the deck size to `tests\simulate.js`) | R6 | M | 2 | done 2026-12-05: `RULES.deck` (52 or 32) in every set; `RULE_SETS.quick` ("Quick game (32 cards)", 7 to ace, 16 each, cap 500) is the third option; `makeDeck` slices `RANKS` and `newGame` deals half the deck; the rules text says 16 cards. docs/BALANCE.md: fair (49.6%), median 53, p90 144, max 500 rounds, page matches model 100 of 100; the menu table gains a Deck column. For B15a: deck 40 (A-10, ace = 1) joins the same `deck` key. |
| B15 | Math War variant: two cards each, higher sum takes all, faces removed, ace = 1, equation shown | R15 | L | 2 | split into B15a and B15b (Nick, 2026-12-05: build it now) |
| B15a | Math War step 1: sum rule and 1-10 deck in the `RULES` object and `tests\simulate.js`, with the model-vs-page test | R15 | M | 2 | done 2026-12-05: `RULES.up` (cards turned up per battle, summed; 1 in every set) and `deck: 40` (A-10, ace = 1, only in that deck); `battle` turns up `RULES.up` cards each, higher sum wins, equal sums war as before; the slots show the cards side by side (flex). tests\simulate.js models both (`math-war` variant: 48.4% fair, median 38, max 352 rounds, 3.5 wars a game; page matches model seed by seed); new tests\mathwar.test.js. For B15b: the sum's start-value mutant is marked equivalent until the sum is shown; drop that key once it is. |
| B15b | Math War step 2: show the equation on the table and in the live region; add the set to the rules menu with its rules text (B12) | R15 | M | 2 | todo |
| B6 | Draw screen says why the game drew ("both ran out of cards in a war") | P6-12, top ten 6 | S | 1 | struck (Nick, 2026-12-04) |
| B7 | Label the war pile "cards at stake" while it stays on the table | P6-9, top ten 7 | S | 1 | struck (Nick, 2026-12-04) |
| B8 | Refresh README.md for players after the rule and control changes above | top ten 10 | S | 1 | struck (Nick, 2026-12-04) |
| B9 | Run `/research` (overhaul phase 8 was skipped) before features such as stats or saved settings | Deferred, top ten 8 | L | 1 | done 2026-12-04: docs/research.md, new rows B10-B19 |
| B16 | Short footer: "Free, no ads, no sign-up" | R10 | S | 1 | done 2026-12-04: `<footer class="site-footer">` under the table reads "Free, no ads, no sign-up." (markup and CSS only, script untouched). ui.test.js pins the text and that it says nothing about saving ("nothing saved" was not confirmed in research). Short screens: Flip stays in view, the footer scrolls below. |
| B17 | Scale the 0.25 s deal animation with the speed slider, so 5x and up do not cut it short (pair with B3) | R11 | S | 1 | done 2026-12-04: `dealMs()` = half of `speedDelay()`, at most 250 ms; `changeSpeed` (also run at init) sets `--deal` on `#table`, and `.card` uses `animation: deal var(--deal, 0.25s)`. 5x 120 ms, 10x 60 ms, 1-2x 250 ms; reduced motion still off. For B19: sound timing can reuse `dealMs()`. |
| B18 | Win/loss tally: for this visit only (in memory, S), or saved across visits (relaxes the no-storage guard in `tests\security.test.js`, M) | R13 | S | 1 | todo (Nick, 2026-12-05: this visit only, in memory; no storage) |
| B19 | Opt-in sound: 2-3 synthesized Web Audio sounds under 0.3 s, off by default, one visible switch, not saved | R17 | M | 1 | todo (Nick, 2026-12-05: yes) |

## How the L items split

**B5 Rules menu** (Nick agreed 2026-12-04 to all three variants, split as B5a-B5c). (1) Pull the rule choices in `battle`/`finishRound` into one rules object that the page and
`tests\simulate.js` share, with the model-vs-page test covering each variant; no visible change. (2) Add the menu
markup and a setting that survives New Game (in memory only, unless research and Nick agree to storage), with
tests and a CSP/security check. (3) Wire the three variants, regenerate docs/BALANCE.md per variant, and update
the README. If B1 lands first, step 1 starts from its cap code.

**B9 Research.** Done 2026-12-04; its findings are B10-B19.

**B15 Math War** (if Nick says yes). (1) Add the sum rule and a 1-10 deck to the B5a rules object and
`tests\simulate.js`, with the model-vs-page test. (2) Show the equation on the table and in the live region, and
add the variant to the menu with its rules text (B12).

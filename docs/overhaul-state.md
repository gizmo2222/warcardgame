# Overhaul state

Round 1, branch prefix overhaul/phase-. Base branch: `main`. Each phase branches from the previous phase's branch.

| Phase | Name | Status | Branch |
|---|---|---|---|
| 1 | Map | done | overhaul/phase-1 |
| 2 | Bug hunt | done | overhaul/phase-2 |
| 3 | Tests | done | overhaul/phase-3 |
| 4 | Security | done | overhaul/phase-4 |
| 5 | Clean-up | done | overhaul/phase-5 |
| 6 | UI | done | overhaul/phase-6 |
| 7 | Simulation or game balance | done | overhaul/phase-7 |
| 8 | Research | skipped | (run /research when Nick asks) |
| 9 | Wrap-up | done | overhaul/phase-9 |
| 10 | Land | done | main (merge 29cc277) |

## Which phases apply

- Phase 6 (UI) applies: the whole project is a browser front end.
- Phase 7 (simulation or game balance) applies: it is a game. War has no player decisions, so balance
  means game length, draws, stalls and the rule variants (pot order, short-handed wars), run by script.
- Phase 8 (research) does not run in this overhaul; `/research` does it when asked. Mark it skipped.

## Environment

- One file, `warcardgame.html`: CSS, markup and an inline `<script>` with no exports. `index.html` redirects.
- Tools on this machine: Node 24.15 (built-in `node --test` and `--experimental-test-coverage`),
  Python 3.14, npm. No global Playwright package; the Playwright MCP is available to sessions.
- Serve for browser checks: `python -m http.server 8791 --bind 127.0.0.1`, then
  `http://127.0.0.1:8791/warcardgame.html`.
- Harness (built in phase 2): `tests\harness.js` + `tests\*.test.js`, run by `tests\Run-Tests.ps1 -Quiet`.
  It runs the inline script in `vm` with a fake DOM (only the ids the script uses; `querySelector` handles
  `#slot .card` only; keydown bubbles from Play Again to the dialog) and a fake clock (`tick`, `runAll`).
  Seeded `Math.random` via `loadGame({ seed })`. Covers deck, state, rules, ui and events.
- No harness: css and markup (layout, real focus, animation). Use the Playwright MCP against the served page.
- Coverage: `tests\Run-Tests.ps1 -Quiet -Coverage` reports warcardgame.html lines correctly (the harness
  blanks the non-script text so V8 offsets match the file). Phase 2 baseline: 100% line, 95% branch.
- Mutation: no tool installed. Phase 3 should use a small script that mutates a scratch copy of
  `warcardgame.html` (operators, comparisons, constants) and runs the suite, rather than adding Stryker.
  Built in phase 3: `tests/Invoke-Mutation.ps1` (wraps `tests/mutate.js`). 147 mutants, about a minute at
  12 jobs; baseline after phase 3 is 137 killed, 0 survived, 10 equivalent (listed in
  `tests/mutants-equivalent.txt`). The harness reads `WAR_HTML` to load a copy of the page instead of the real one.
- Coverage after phase 3: 100% line, 100% branch for warcardgame.html (45 tests).
- Line endings: `.gitattributes` added (LF, CRLF for .ps1 and .cmd); renormalising changed nothing.
  `.gitignore` covers `.playwright-mcp/`, `node_modules/` and `coverage/`.

## Choices made

- Phase 1: the doc map has CSS and markup rows as well as script functions, since the one file holds all three.
- Phase 1: the earlier sweep's "Gameplay and design suggestions" in `docs/SWEEP-2026-11.md` (draw rule, pot
  order, war pile, speed label, shortcuts, screen-reader spam at 10x) are left for phases 2, 6 and 7 to judge;
  they are not logged as findings yet.

- Phase 2: the code is about 240 script lines, so one read-only finder covered every area and bug class
  in a single pass (plus my own read), and one skeptic judged all findings; no file-changing workers.
- Phase 2: P2-2 (pot wording) and P2-3 (war pile left on screen) were refuted as bugs and left to phase 6
  as copy and design, matching the sweep's design items 3 and 5.

- Phase 3: one module (a 245-line script), so I wrote the tests myself instead of fanning out workers.
- Phase 3: mutation operators are token-level (comparisons, equality, logical, booleans, ++/--, `!`,
  numbers +/-1, removing a single-call statement). Template and string text is skipped as copy, not logic.
  Equivalent mutants are kept in a file keyed by source text, not by line number, so they survive line moves;
  `tests/mutate.test.js` fails when a key goes stale.

- Phase 4: the repo is one static page and two test tools, so I reviewed it myself and one read-only Opus
  skeptic tried to disprove every verdict (it corrected P4-4 and found P4-7). No file-changing workers.
- Phase 4: the CSP keeps `script-src 'unsafe-inline'` rather than a sha256 hash: a stale hash silently kills the
  page in the browser while every node test still passes. It still blocks every outside load.
- Phase 5: the code is one 245-line script plus two test tools, so I did the review myself with scripted checks
  (CSS classes and ids used nowhere, harness exports used nowhere); no workers. There are no dependencies to update.
- Phase 5: of P3-1's redundant code I removed only the two `updateCounts()` calls; `return;` and the initial
  `let` values stay because they make intent and types plain (P5-2, P5-3).

- Phase 6: the page is one screen plus the dialog, so I ran the audit myself in the desktop app's built-in
  browser (the Playwright MCP timed out again); no workers. States were forced from the page console.
- Phase 6: declined sweep items 3, 6 and 7 and a draw subtitle as low-value (P6-9..P6-12); the draw rule and
  pot order (sweep items 1-2) are rules, left to phase 7.

- Phase 7: no workers. I wrote a rule model (`tests/simulate.js`) and proved it plays every seed exactly like the
  page, so balance runs at thousands of games a second. Variants are judged by fixed thresholds (fair within 3%,
  no stalls, draws at most 1%, a 20% gain on length, wars or lead changes with no 20% loss), not by taste.
- Phase 7: no rule changed in `warcardgame.html`. The as-built rules are fair and always end; the kept variants
  (P7-4, P7-7) are rule changes, so they wait for Nick.
- Phase 9: no workers and no code change. The summary's top-ten list is ranked by what unblocks most: Nick's two rule
  decisions first, then the CSP hash and browser automation.

## Notes for later phases

- Phase 2: state is in script-level `let`s, so a `vm` harness can read them via `vm.runInContext('p1', ctx)`.
  `Math.random` drives `shuffle`; seed it in tests by replacing `Math.random` in the context.
- Phase 3: 14 tests exist (`tests\game.test.js`, `tests\regressions.test.js`). Line coverage is already
  100%, so phase 3 should aim at branches and at the mutation pass on a scratch copy.
- Phase 6: open copy/design items from phase 2: P2-2, P2-3, P2-4 and the sweep's suggestions list.
- Phase 7: `loadGame({ seed })` plus `click('btn-auto')` and `runAll()` plays a full game by script in
  milliseconds; use it for the 200+ scenarios. There is no round cap, so a stalled game would run forever on Auto Play. Worth measuring.

- Phase 5: P3-1 lists redundant code the mutation pass found (repeated `updateCounts()`, a no-op `return;`,
  initial `let` values). If you remove any of it, drop its key from `tests/mutants-equivalent.txt`; the
  `mutate.test.js` stale-key test will name it. Rerun `tests\Invoke-Mutation.ps1 -Quiet -FailUnder 100` after
  any code change; a new survivor means a missing test.
- Phases 5-7: after changing `warcardgame.html`, run the doc-map check, since the line ranges shift.

- Phases 5-7: both pages now carry a meta CSP with `default-src 'none'`. Anything that loads from outside
  (fonts, images by URL, fetch) is blocked by design, and `tests\security.test.js` fails on outside URLs,
  on new input sources (location, storage, message listeners) and on listeners other than click and keydown.
  Inline styles and `el.style` still work. Keep the CSP meta ahead of the icon link and the styles.

- Phase 7: 56 tests now (`tests/ui.test.js` is new); mutation 146 mutants, 0 survivors, 8 equivalent. Round copy is
  now "You win this round and take N cards"; tests match it with regexes, so a copy change breaks them on purpose.
- Phase 7: to force states in the browser, page globals (`p1`, `p2`, `round`, `flip`, `newGame`, `makeDeck`,
  `RANK_VAL`) are reachable from the console; set `speedDelay = () => 1e7` to freeze a war on screen.
- Phase 7: sweep items 1 (draw: pot vanishes) and 2 (pot shuffled on a win, unshuffled on "can't fight") are open rules.

- Phase 9: 64 tests now (`tests/simulate.test.js` is new, 8 tests). Mutation 146 mutants, 0 survivors, 7 equivalent.
  `& F:\dev\warcardgame\tests\Invoke-Simulation.ps1 -OutFile F:\dev\warcardgame\docs\BALANCE.md` regenerates the balance report;
  CLAUDE.md and tools/README.md list it. Open for Nick: P7-4 (round cap with overtime) and P7-7 (rules menu).

## Deploy steps

GitHub Pages serves the repo from `main` at the root (https://gizmo2222.github.io/warcardgame/, legacy build).
Pushing `main` is the deploy: `git push origin main`, then wait for the Pages build
(`gh api repos/gizmo2222/warcardgame/pages/builds/latest`) and open the live page. There is no deploy config to keep.

## Phase log

- Phase 1 (map): added CLAUDE.md, docs/DOC-MAP.md (36 rows, checker clean), .gitattributes and .gitignore.
  No code changed, no tests exist yet; phase 2 builds the harness described under "Environment".
  Phases 6 and 7 apply; 8 is skipped.
- Phase 2 (bug hunt): built the `node --test` + `vm` harness (14 tests, no npm packages) and `tests\Run-Tests.ps1`.
  Four findings: P2-1 fixed (a held Enter on Flip dismissed the game-over dialog via key repeat; regression
  test seen failing first, fix checked in Chromium); P2-2 and P2-3 refuted; P2-4 declined. Rules logic is clean.
- Phase 3 (tests): 31 new tests (`tests/paths.test.js` 25, `tests/mutate.test.js` 6; 45 in all), so branch
  coverage went from 95% to 100%. Built a no-dependency mutation tool (`tests/Invoke-Mutation.ps1` + `tests/mutate.js`).
  The first run had 20 survivors: 10 real gaps, each now killed by a test, and 10 equivalent (logged as P3-1). Score: 100%. No bugs found.
- Phase 4 (security): no exploitable path in the game: it reads no outside input, so the innerHTML sinks only
  get constants (P4-1, 3, 5, 6 refuted). Fixed: a meta CSP on both pages (P4-2, checked in Chromium), mutate.js
  writing into the repo via a `..x` folder or `--report` (P4-4), a name in the state doc (P4-7). 51 tests, mutation 100%.
- Phase 5 (clean-up): no dead CSS, ids or dependencies. Removed two redundant `updateCounts()` calls (P5-1), `parseInt`
  -> `Number` (P5-4), the "+N" label's inline style -> `.war-more` CSS (P5-5, checked in the browser), unused harness
  exports (P5-6); fixed README's end rule (P5-7) and four wrong doc-map ranges (P5-8). 51 tests, 100/100 coverage, mutation 100% (145 mutants, 8 equivalent).
- For phase 6: the Playwright MCP did not connect in phase 5; the desktop app's built-in browser previewed the file and ran `showWarPile` fine.
- Phase 6 (UI): screenshots at 320, 375x812, 812x375, 768x1024 and desktop, in play, war and game-over states. Fixed eight
  issues (P6-1..P6-8): text contrast to WCAG AA, solid dimmed loser card, opaque end backdrop, 320px war pile, landscape
  fit, live region off during Auto Play, "take N cards" copy, empty-slot hint. 56 tests, 100/100 coverage, mutation 100%.
- Phase 7 (balance): 5000-game simulator with a rule model proven equal to the page, 17 rule variants, and a scripted
  judge; report in docs/BALANCE.md. As built is fair (50.3%), never stalls and never drew in 100,000 games; no code
  change. Kept variants (round cap with overtime, and two pot orders) are P7-4 and P7-7 for Nick. 64 tests, mutation 100%.
- Phase 9 (wrap-up): refreshed CLAUDE.md (test-file table, browser checks incl. the built-in browser and console globals,
  docs table, game-end rule, open decisions P7-4/P7-7) and wrote docs/overhaul-summary.md (per phase, what was left, top ten).
  No code change; 64 tests pass, 100/100 coverage, mutation 100%, doc map clean. For /land: merge overhaul/phase-9 (it holds 1-9).

- Phase 10 (land): Nick chose to merge as is and leave every open item for /backlog. Suite green on phase-9 and on
  main (64 tests, doc map clean). `main` had not moved; merged overhaul/phase-9 with `--no-ff` (29cc277), deleted the
  local phase branches 1-7 and 9 (none were pushed; no worktrees or worker branches existed), pushed `main`
  (a7c6be9..29cc277). Pages built 29cc277; smoke check on the live site: index redirects, CSP meta present, a
  round plays with the new "takes 2 cards" copy, no console errors.

- Backlog land (2026-12-05): the /backlog batches (B10, B1, B2, B3, B11, B5a-c, B12, B16, B17) were already merged
  and pushed to `main`; pushing was the deploy, and Pages had built f596bd7. No phase or worker branches and no
  worktrees were left. On f596bd7: 114 tests, 100/100 coverage, mutation 100% (192 mutants, 11 equivalent); the live
  `warcardgame.html` and `index.html` match `main` byte for byte. Smoke check in Chrome: the script runs under the
  sha256 CSP (`script-src` holds the hash alone, `'unsafe-inline'` is only in `style-src`), a clicked Flip plays a
  round, and the rules menu, fair note, wars counter, speed value and footer show, with no console errors.
  Still waiting on Nick: B13, B14, B15, B18, B19 (docs/BACKLOG.md).

- Second backlog land (2026-12-06): B13, B14, B15a, B15b, B18 and B19 were already merged and pushed to `main`; pushing
  was the deploy, and Pages had built 6fb5b4a on 2026-12-05. Nick accepted that build as the release. No phase or
  worker branches and no worktrees were left (`.claude/worktrees` is empty). On 6fb5b4a: 146 tests, 100/100 coverage,
  mutation 100% (342 mutants, 11 equivalent); the live `warcardgame.html` and `index.html` match `main` byte for byte.
  Smoke check in Chrome: index redirects, `script-src` holds the sha256 hash alone, the rules menu lists all six sets,
  Sound starts off, a clicked Sound turns it on, a clicked Flip plays a round, no console errors. Nick listened to the
  B19 sounds and wants the flip tick, war cue and win/loss/draw cues all changed; that is B20 in docs/BACKLOG.md.

## Deferred

Nick left these for /backlog on 2026-12-04. Line numbers are in `warcardgame.html` unless named; see
docs/overhaul-findings.md for the full rows and docs/overhaul-summary.md for the top-ten list.

- **P7-4 Round cap with overtime** (rule change, :703). Stop at round 500, then play on while level. It cuts the
  long tail (p99 about 1060 rounds, the longest 2667) with no draws. Touches `battle`/`finishRound`; mirror it in
  `tests\simulate.js` (the model-vs-page test fails otherwise) and regenerate docs/BALANCE.md.
- **P7-7 Rules menu** (`tests/simulate.js:227`). Offer the three variants that passed the judge: `cap-500-overtime`,
  `high-first-1-down` and `pot-low-first`. Needs markup, a setting that survives New Game, and the variants wired
  through the same model. This is the larger change, and design comes first.
- **CSP hash.** Swap `script-src 'unsafe-inline'` for a sha256 hash, with a node test that recomputes the hash from
  the page so a stale hash fails the suite (the P4-2 trade-off).
- **Scripted browser checks.** A Playwright pass at 320, 375x812, 812x375, 768x1024 and desktop. Layout, focus
  and animation are still checked by hand.
- **Speed slider** (P2-4, P6-10, declined as low-value but in the top ten). Make it act at once and show its value.
  Both need an `input` listener, so `tests\security.test.js` must allow that one listener.
- **Draw-screen reason** (P6-12) and a **"cards at stake" war-pile label** (P6-9). Optional copy polish.
- **Research** (phase 8 skipped). Run `/research` before features such as stats or saved settings. Saving anything
  means relaxing the "no storage" guard on purpose.
- Declined and staying declined unless Nick reopens them: P5-2, P5-3, P5-9, P6-11, P7-2, P7-6.

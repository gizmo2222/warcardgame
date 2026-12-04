# Overhaul state

Round 1, branch prefix overhaul/phase-. Base branch: `main`. Each phase branches from the previous phase's branch.

| Phase | Name | Status | Branch |
|---|---|---|---|
| 1 | Map | done | overhaul/phase-1 |
| 2 | Bug hunt | todo | |
| 3 | Tests | todo | |
| 4 | Security | todo | |
| 5 | Clean-up | todo | |
| 6 | UI | todo | |
| 7 | Simulation or game balance | todo | |
| 8 | Research | todo | |
| 9 | Wrap-up | todo | |
| 10 | Land | todo | |

## Which phases apply

- Phase 6 (UI) applies: the whole project is a browser front end.
- Phase 7 (simulation or game balance) applies: it is a game. War has no player decisions, so balance
  means game length, draws, stalls and the rule variants (pot order, short-handed wars), run by script.
- Phase 8 (research) does not run in this overhaul; `/research` does it when Nick asks. Mark it skipped.

## Environment

- One file, `warcardgame.html`: CSS, markup and an inline `<script>` with no exports. `index.html` redirects.
- Tools on this machine: Node 24.15 (built-in `node --test` and `--experimental-test-coverage`),
  Python 3.14, npm. No global Playwright package; the Playwright MCP is available to sessions.
- Serve for browser checks: `python -m http.server 8791 --bind 127.0.0.1`, then
  `http://127.0.0.1:8791/warcardgame.html`.
- Tested areas: none have an automated harness. The November 2026 sweep (`docs/SWEEP-2026-11.md`) was
  manual, in Playwright, forcing state through `browser_evaluate`.
- No harness: deck, state, rules, ui, css, markup (all of it). Phase 2 builds the smallest one first:
  a `tests/` folder with a `node --test` file that reads `warcardgame.html`, pulls out the `<script>`, and
  runs it in `vm` with a tiny fake `document` and fake timers, exposing `p1`, `p2`, `flip`, `battle` and the
  rest. No npm dependencies, so the game stays dependency-free. A `tests\Run-Tests.ps1` wrapper with a
  `-Quiet` switch should run it.
- Coverage: `node --test --experimental-test-coverage` works once the harness exists (it covers the `vm`
  script only if the code is given a filename; check that it reports the inline script's lines).
- Mutation: no tool installed. Phase 3 should use a small script that mutates a scratch copy of
  `warcardgame.html` (operators, comparisons, constants) and runs the suite, rather than adding Stryker.
- Line endings: `.gitattributes` added (LF, CRLF for .ps1 and .cmd); renormalising changed nothing.
  `.gitignore` covers `.playwright-mcp/`, `node_modules/` and `coverage/`.

## Choices made

- Phase 1: the doc map has CSS and markup rows as well as script functions, since the one file holds all three.
- Phase 1: the earlier sweep's "Gameplay and design suggestions" in `docs/SWEEP-2026-11.md` (draw rule, pot
  order, war pile, speed label, shortcuts, screen-reader spam at 10x) are left for phases 2, 6 and 7 to judge;
  they are not logged as findings yet.

## Notes for later phases

- Phase 2: state is in script-level `let`s, so a `vm` harness can read them via `vm.runInContext('p1', ctx)`.
  `Math.random` drives `shuffle`; seed it in tests by replacing `Math.random` in the context.
- Phase 7: there is no round cap, so a stalled game would run forever on Auto Play. Worth measuring.

## Deploy steps

None yet. The game is a static file; there is no deploy config in the repo.

## Phase log

- Phase 1 (map): added CLAUDE.md, docs/DOC-MAP.md (36 rows, checker clean), .gitattributes and .gitignore.
  No code changed, no tests exist yet; phase 2 builds the harness described under "Environment".
  Phases 6 and 7 apply; 8 is skipped.

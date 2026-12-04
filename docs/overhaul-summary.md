# Overhaul summary (round 1, 2026-12)

Nine phases over branches `overhaul/phase-1` to `overhaul/phase-9`, each cut from the one before; session 10
(`/land`) merges them into `main`. Every finding is a row in [overhaul-findings.md](overhaul-findings.md):
42 in all, 20 fixed, 10 refuted, 10 declined, 2 deferred for Nick. Phase 8 (research) was skipped.

Before the overhaul the repo was the page, a README and a manual sweep doc, with no tests. After it:
64 tests with no npm packages, 100% line and branch coverage of the page script, a mutation tool scoring 100%
(146 mutants, 0 survivors, 7 equivalent), a CSP, and a balance simulator proven to play like the page.

## What changed, per phase

| Phase | What changed |
|---|---|
| 1 Map | CLAUDE.md, docs/DOC-MAP.md (one row per symbol, checked by `Test-DocMap.ps1`), `.gitattributes`, `.gitignore`. No code change. |
| 2 Bug hunt | Built the `node --test` + `vm` harness (`tests\harness.js`, fake DOM and clock, seeded shuffle) and `tests\Run-Tests.ps1`. Fixed P2-1: a held Enter on Flip dismissed the game-over dialog through key repeat. The rules logic was clean. |
| 3 Tests | 31 new tests took branch coverage from 95% to 100%. Built `tests\Invoke-Mutation.ps1` + `tests\mutate.js` (mutates a scratch copy outside the repo); its first run found 10 real test gaps, all now killed. |
| 4 Security | Nothing exploitable: the page reads no outside input. Added a meta CSP (`default-src 'none'`) to both pages and `tests\security.test.js` to keep it so (P4-2). Fixed the mutation tool writing into the repo through a `..x` folder or `--report` (P4-4). |
| 5 Clean-up | Removed two redundant `updateCounts()` calls, `parseInt` to `Number`, an inline style to a `.war-more` rule, unused harness exports. Fixed README's end rule and four wrong doc-map ranges. No dependencies existed to update. |
| 6 UI | Screenshots at 320, 375x812, 812x375, 768x1024 and desktop. Fixed P6-1..P6-8: text contrast to WCAG AA, a solid dimmed losing card, an opaque game-over backdrop, the war pile at 320px, phones held sideways, the live region muted during Auto Play, "take N cards" copy, the empty-slot hint. |
| 7 Balance | `tests\simulate.js`: a rule model checked seed by seed against the page, 5000 games per rule set, 16 variants and a scripted judge; report in [BALANCE.md](BALANCE.md). As built is fair (you win 50.3%), never stalls and never drew in 100,000 games. No rule changed. |
| 8 Research | Skipped; `/research` runs it when Nick asks. |
| 9 Wrap-up | CLAUDE.md refreshed (test files, browser checks, docs table, open rule decisions) and this summary. No code change. |

## What was left

Deferred, needing Nick's decision:

- **P7-4** Round cap. The longest games are long: p99 about 1060 rounds, the longest of 100,000 ran 2667
  (about 11 minutes at the default speed). The judge kept `cap-500-overtime`: stop at round 500 and play on
  while level, which cuts the tail with no draws.
- **P7-7** Rules menu. Three variants passed the judge (`cap-500-overtime`, `high-first-1-down`,
  `pot-low-first`). Offering them needs a rules menu on the page.

Declined as low-value (reasons in the findings table): P2-4 (slider change waits for the next step),
P5-2 and P5-3 (redundant but clear code), P5-9 (p1/p2 lines not looped), P6-9 (war pile stays until the next
flip), P6-10 (speed label), P6-11 (Flip shortcut), P6-12 (draw title reason), P7-2 (draw rule), P7-6 (dead
"1 round" and draw screens, both tested).

Nothing was off-limits and there are no deploy steps: the game is a static file and the repo has no deploy
config, so wherever it is hosted just needs the new `warcardgame.html` and `index.html`.

## Top ten things to do next

1. **Decide P7-4** (round cap with overtime). If yes, add it to `battle`/`finishRound`, mirror it in
   `tests\simulate.js` (the model-vs-page test fails otherwise) and regenerate docs/BALANCE.md.
2. **Decide P7-7** (rules menu). It is the larger change: markup, a setting that survives New Game, and the
   variants wired through the same model.
3. **Swap `script-src 'unsafe-inline'` for a sha256 hash**, with a node test that recomputes the hash from
   the page so a stale one fails the suite instead of silently killing the page (the P4-2 trade-off).
4. **Automate the browser checks.** Layout, real focus and animation are still manual (docs/SWEEP-2026-11.md,
   phase 6 screenshots). A short scripted Playwright pass at the five widths would catch layout regressions.
5. **Let the speed slider act at once** (P2-4) and show its value (P6-10). Both need an `input` listener,
   so `tests\security.test.js` must allow that one listener on the slider.
6. **Say why a draw happened** on the draw screen (P6-12), if the draw rule stays.
7. **Label the war pile** as "cards at stake" (P6-9), so it reads clearly while it stays on the table.
8. **Run `/research`** (phase 8 was skipped) before adding features such as stats or saved settings. Saving
   anything means relaxing the "no storage" guard in `tests\security.test.js` on purpose.
9. **Keep the checks green on every change:** `Run-Tests.ps1 -Quiet -Coverage`,
   `Invoke-Mutation.ps1 -Quiet -FailUnder 100` and the doc-map check; a mutation survivor is a missing test.
10. **Refresh the README** for players when any rule or control changes; it is the only player-facing doc.

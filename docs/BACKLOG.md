# Backlog

Built 2026-12-04 from the overhaul's "Deferred" list (docs/overhaul-state.md), the deferred and declined rows of
docs/overhaul-findings.md and the top-ten list in docs/overhaul-summary.md. There is no docs/research.md yet.
Duplicates are merged. Declined rows that stay declined (P5-2, P5-3, P5-9, P6-11, P7-2, P7-6) are left out.

Size: S under an hour, M a session, L several sessions. Value: 3 high, 1 low. Each `/backlog work` session takes
the first "todo" rows in order.

| id | item | source | size | value | status |
|---|---|---|---|---|---|
| B1 | Round cap with overtime: stop at round 500, then play on while the counts are level; mirror it in `tests\simulate.js` and regenerate docs/BALANCE.md | P7-4, top ten 1 | M | 3 | needs-decision: adopt `cap-500-overtime` as the default rule? Recommended yes (cuts p99 from about 1060 rounds with no draws) |
| B2 | Swap CSP `script-src 'unsafe-inline'` for a sha256 hash, with a node test that recomputes it from the page | Deferred, P4-2, top ten 3 | S | 2 | todo |
| B3 | Speed slider acts at once (re-arm the pending timer) and shows its value; allow that one `input` listener in `tests\security.test.js` | P2-4, P6-10, top ten 5 | S | 2 | todo |
| B4 | Scripted browser checks at 320, 375x812, 812x375, 768x1024 and desktop (layout, focus, animation), run by a PowerShell wrapper | Deferred, top ten 4 | M | 2 | todo |
| B5 | Rules menu offering `cap-500-overtime`, `high-first-1-down` and `pot-low-first`; the choice survives New Game | P7-7, top ten 2 | L | 2 | needs-decision: build the menu, and which variants? Recommended yes, all three, design first |
| B6 | Draw screen says why the game drew ("both ran out of cards in a war") | P6-12, top ten 6 | S | 1 | todo |
| B7 | Label the war pile "cards at stake" while it stays on the table | P6-9, top ten 7 | S | 1 | todo |
| B8 | Refresh README.md for players after the rule and control changes above | top ten 10 | S | 1 | todo |
| B9 | Run `/research` (overhaul phase 8 was skipped) before features such as stats or saved settings | Deferred, top ten 8 | L | 1 | needs-decision: run `/research` now? It is its own multi-round run, not a backlog batch |

## How the L items split

**B5 Rules menu.** (1) Pull the rule choices in `battle`/`finishRound` into one rules object that the page and
`tests\simulate.js` share, with the model-vs-page test covering each variant; no visible change. (2) Add the menu
markup and a setting that survives New Game (in memory only, unless research and Nick agree to storage), with
tests and a CSP/security check. (3) Wire the three variants, regenerate docs/BALANCE.md per variant, and update
the README. If B1 lands first, step 1 starts from its cap code.

**B9 Research.** Not split here: `/research` runs its own rounds and adds its findings to this table as new rows.

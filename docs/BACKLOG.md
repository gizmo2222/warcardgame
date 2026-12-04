# Backlog

Built 2026-12-04 from the overhaul's "Deferred" list (docs/overhaul-state.md), the deferred and declined rows of
docs/overhaul-findings.md and the top-ten list in docs/overhaul-summary.md. There is no docs/research.md yet.
Duplicates are merged. Declined rows that stay declined (P5-2, P5-3, P5-9, P6-11, P7-2, P7-6) are left out.

Size: S under an hour, M a session, L several sessions. Value: 3 high, 1 low. Each `/backlog work` session takes
the first "todo" rows in order.

Decisions (Nick, 2026-12-04): B1 becomes the default rule; B5 is built in three steps; B4, B6, B7 and B8 are
struck; `/research` (B9) runs before the batches, and its findings land here as new rows.

| id | item | source | size | value | status |
|---|---|---|---|---|---|
| B1 | Round cap with overtime: stop at round 500, then play on while the counts are level; mirror it in `tests\simulate.js` and regenerate docs/BALANCE.md | P7-4, top ten 1 | M | 3 | todo (Nick: yes, make it the default rule) |
| B2 | Swap CSP `script-src 'unsafe-inline'` for a sha256 hash, with a node test that recomputes it from the page | Deferred, P4-2, top ten 3 | S | 2 | todo |
| B3 | Speed slider acts at once (re-arm the pending timer) and shows its value; allow that one `input` listener in `tests\security.test.js` | P2-4, P6-10, top ten 5 | S | 2 | todo |
| B4 | Scripted browser checks at 320, 375x812, 812x375, 768x1024 and desktop (layout, focus, animation), run by a PowerShell wrapper | Deferred, top ten 4 | M | 2 | struck (Nick, 2026-12-04) |
| B5a | Rules menu step 1: one rules object shared by the page and `tests\simulate.js`, model-vs-page test per variant; no visible change | P7-7, top ten 2 | M | 2 | todo |
| B5b | Rules menu step 2: menu markup and a setting that survives New Game (in memory only), with tests and the CSP/security check | P7-7 | M | 2 | todo |
| B5c | Rules menu step 3: wire `cap-500-overtime`, `high-first-1-down` and `pot-low-first`, regenerate docs/BALANCE.md per variant, update README.md | P7-7 | M | 2 | todo |
| B6 | Draw screen says why the game drew ("both ran out of cards in a war") | P6-12, top ten 6 | S | 1 | struck (Nick, 2026-12-04) |
| B7 | Label the war pile "cards at stake" while it stays on the table | P6-9, top ten 7 | S | 1 | struck (Nick, 2026-12-04) |
| B8 | Refresh README.md for players after the rule and control changes above | top ten 10 | S | 1 | struck (Nick, 2026-12-04) |
| B9 | Run `/research` (overhaul phase 8 was skipped) before features such as stats or saved settings | Deferred, top ten 8 | L | 1 | in-progress: Nick chose to run `/research` first, in its own session |

## How the L items split

**B5 Rules menu** (Nick agreed 2026-12-04 to all three variants, split as B5a-B5c). (1) Pull the rule choices in `battle`/`finishRound` into one rules object that the page and
`tests\simulate.js` share, with the model-vs-page test covering each variant; no visible change. (2) Add the menu
markup and a setting that survives New Game (in memory only, unless research and Nick agree to storage), with
tests and a CSP/security check. (3) Wire the three variants, regenerate docs/BALANCE.md per variant, and update
the README. If B1 lands first, step 1 starts from its cap code.

**B9 Research.** Not split here: `/research` runs its own rounds and adds its findings to this table as new rows.

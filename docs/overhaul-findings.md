# Overhaul findings

One row per finding. Status: fixed, refuted, deferred or declined. Deferred and declined rows give a reason:
needs-nick, risky-surface, off-limits, no-harness, too-large or low-value.

| Id | File:line | What | Status | Reason |
|---|---|---|---|---|
| P2-1 | warcardgame.html:780 | Holding Enter on Flip: once the game ends, focus moves to Play Again and the next key-repeat keydown clicks it, so a new game starts and the result is never seen. Reproduced in Chromium. | fixed | |
| P2-2 | warcardgame.html:697 | "+N cards" counts the whole pot, including the winner's own cards. Refuted: it reads fairly as "won the N cards in the pot"; any rewording is copy for phase 6. | refuted | |
| P2-3 | warcardgame.html:676 | The face-down war pile stays on screen after a war resolves and behind the game-over dialog. Refuted as a bug: it is design items 3 and 5 of docs/SWEEP-2026-11.md, left for phase 6. | refuted | |
| P2-4 | warcardgame.html:736 | Moving the speed slider does not change a delay already pending; the next step uses it (worst case 1200 ms late). | declined | low-value |
| P3-1 | warcardgame.html:677 | Mutation pass, redundant code: `updateCounts()` in `flip` (677) and after the deal in `battle` (689) are repeated on every path before anything renders; `return;` after `endGame()` in `finishRound` (730) changes nothing; the initial `let` values (570-573) are all overwritten by `newGame()`. Listed in tests\mutants-equivalent.txt; if phase 5 removes them, drop those keys. Phase 5: the two `updateCounts()` went (P5-1); `return;` and the initial values stay (P5-2, P5-3). | fixed | |
| P4-1 | warcardgame.html:652 | innerHTML sinks (`setMessage`, `cardHTML`, slots, war pile) could be XSS. Refuted: they only get constants, ranks and suits from fixed arrays, and numbers; the page reads no URL, storage, message, cookie or network input. Guarded by tests/security.test.js. | refuted | |
| P4-2 | warcardgame.html:7 | No Content-Security-Policy. Added a meta CSP (`default-src 'none'`, inline script and style, `img-src data:`, `base-uri`/`form-action 'none'`) to both pages; checked in Chromium (game plays, no violations, an outside load is blocked). `script-src 'unsafe-inline'` gives no XSS protection; a hash would, but a stale hash kills the page in the browser while every node test passes. | fixed | |
| P4-3 | index.html:6 | Meta refresh as an open redirect. Refuted: fixed relative target, no `<base>`, no query string read. | refuted | |
| P4-4 | tests/mutate.js:150 | `isInside` treated a repo folder named `..x` as outside, so `--out F:\dev\warcardgame\..x` wrote mutants into the repo; `--report` had no guard and could overwrite a tracked file. Both fixed with tests seen failing first. | fixed | |
| P4-5 | tests/harness.js:10 | `WAR_HTML` runs any page in node:vm, which is not a sandbox. Refuted: test-only, set by the local user or mutate.js. | refuted | |
| P4-6 | warcardgame.html:738 | `speedDelay` parses the slider with no clamp. Refuted: a range input yields 1-10, so no divide by zero; tampering only affects the tamperer. | refuted | |
| P4-7 | docs/overhaul-state.md:23 | A person's name in a repo doc, against the worker rules. Replaced with neutral wording. | fixed | |
| P5-1 | warcardgame.html:695 | From P3-1: `updateCounts()` in `flip` and right after the deal in `battle` ran again on every path before anything rendered. Removed both; their equivalent-mutant keys dropped. Tests, 100% coverage and 100% mutation score unchanged. | fixed | |
| P5-2 | warcardgame.html:736 | From P3-1: `return;` after `endGame()` in `finishRound` is redundant only because `endGame` clears `auto` and sets the buttons. Kept: the early exit says the round ends there, and removing it couples the two functions. | declined | low-value |
| P5-3 | warcardgame.html:577 | From P3-1: the initial `let` values are overwritten by `newGame()`. Kept: they show each variable's type where it is declared. | declined | low-value |
| P5-4 | warcardgame.html:743 | `speedDelay` used `parseInt` without a radix on the slider value. Now `Number(...)`; same result for a range input. | fixed | |
| P5-5 | warcardgame.html:672 | `showWarPile` set the "+N" label's look with an inline `cssText` string. Moved to a `.war-more` CSS rule beside `.war-card-back`; checked in the browser (same colour, size, alignment). Test updated to check the class. | fixed | |
| P5-6 | tests/harness.js:189 | `extractScript` and `seeded` were exported but nothing imports them. Dropped from the exports (both still used inside the harness). | fixed | |
| P5-7 | README.md:15 | README said the game ends when one player holds all 52 cards; it can also end in a draw when both run out in one war. Reworded. | fixed | |
| P5-8 | docs/DOC-MAP.md:32 | Rows for `updateButtons`, `flip`, `battle` and `showGameOver` had ranges overlapping their neighbours (the checker shifts ranges but cannot see a wrong start). Corrected by hand. | fixed | |
| P5-9 | warcardgame.html:645 | `updateCounts` and `clearSlots` repeat each line for p1 and p2. Kept: a loop over two players is no simpler to read. | declined | low-value |
| P6-1 | warcardgame.html:48 | Body text failed WCAG AA on the centre of the felt: labels, counts and the message (#e6d8a6 / #f0e0a0) measured 3.7-4.0:1 on #2d7a4a. Darkened the centre to #2a7346 and lightened the text (#f6edc8, #faf3d8, #dcefc8): now 4.7-5.2:1 at the lightest point (WAR! text #ffb3b3 is large bold text: 3.4:1, over the 3:1 it needs). | fixed | |
| P6-2 | warcardgame.html:218 | The losing card at 50% opacity let the felt show through and made its rank hard to read (sweep item 4). Now solid, dimmed by `filter: brightness(0.78) saturate(0.55)`. | fixed | |
| P6-3 | warcardgame.html:376 | The game-over backdrop (78% black) let the last two cards show through behind the title (sweep item 5, part of P2-3). Now 94% dark green. | fixed | |
| P6-4 | warcardgame.html:474 | At 320px wide the six face-down war cards wrapped, leaving one orphan on a second row. Smaller backs and gap in the phone breakpoint keep them on one row. | fixed | |
| P6-5 | warcardgame.html:481 | Phone held sideways (812x375): the page was 612px tall, so Flip and Auto Play sat below the fold. New `max-height: 520px` query shrinks cards and gaps; the page now fits (Flip bottom at 299px). | fixed | |
| P6-6 | warcardgame.html:631 | Auto Play rewrote the polite live region up to 8 times a second, so screen readers lag or drop it (sweep item 8). The region is `aria-live="off"` while Auto Play runs; the game-over dialog still announces the result. Tests in tests/ui.test.js. | fixed | |
| P6-7 | warcardgame.html:718 | Round copy "You win this round! +2 cards" read as a gain of 2 when the pot holds your own card too (P2-2). Now "You win this round and take 2 cards" / "CPU wins ... takes", with a test for the verb. | fixed | |
| P6-8 | warcardgame.html:247 | The "flip" hint in empty card slots was white at 15% (about 1.3:1). Raised to 45%; it is a decorative hint, `aria-hidden`. | fixed | |
| P6-9 | warcardgame.html:677 | The war pile stays on screen after a war resolves (sweep item 3, P2-3). Kept: it explains the "take 10 cards" message until the next flip. A "cards at stake" label is optional polish. | declined | low-value |
| P6-10 | warcardgame.html:435 | "Speed" label does not say it also paces manual wars (sweep item 6). "Auto speed" would be wrong, since it paces wars outside Auto Play too; showing the value needs an `input` listener, which the security guard forbids. | declined | low-value |
| P6-11 | warcardgame.html:796 | No keyboard shortcut for Flip outside the button (sweep item 7). The button keeps focus through wars, so Enter and Space already work. | declined | low-value |
| P6-12 | warcardgame.html:762 | The draw title gives no reason ("both ran out in a war"). Whether draws should exist at all is a rule for phase 7 (sweep items 1-2). | declined | low-value |
| P6-13 | warcardgame.html | Checked and fine: no horizontal overflow at 320px, buttons at least 24px (44px on phones), focus rings visible, dialog moves focus to Play Again, reduced-motion rules present, one file with no loads. | refuted | |

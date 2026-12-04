# Research log

One entry per run, newest first. A later session reads only the newest entry.

## 2026-12-04 - full run
27 workers (14 round one, 9 round two, 3 check, 1 writer; all Sonnet except the Opus check and writer),
2 rounds, about 410 pages opened, plus about 1,000 unique App Store War reviews pulled and tallied.

### Before this run
No research here yet. Overhaul phase 8 was skipped; this run is backlog row B9.

### Found
1. "Rigged / the computer always wins" is the top complaint: 124 of 999 War reviews, 97 of 280 low-star (35%);
   also 9 of 46 on Google Play. Pattern; re-counted by the check (36% of low-star War Free). research.md, What users say.
2. "Boring, no choice" is as common (127 of 999), but the same players praise War as calm and a time-killer. Pattern.
3. Game length is a real but smaller complaint (41 of 999; 6-12% in other samples). Makers answer with short modes
   (timed, half deck, 32 cards, first to 3 wars), never a skip button. Pattern (r2-skip-to-end, makers).
4. Ads are the main 1-star trigger since 2015 and "no ads" is praised (13 of 40 in the no-ads app). Pattern.
5. Requests for stats (3 real wishes), 2-player (asks are for online play) and sound (2-4 in 250) are rare. Pattern.
6. A shuffled pot guarantees the game ends; a fixed-order pot can loop (11.6% unfinished at 3,000 moves). Literature.
7. Simulator: a 32-card deck cuts the median from 204 rounds to 52; fewer face-down cards make games longer;
   high-first-1-down trims the tail but is not faster (median 194). Scratch model, not yet in tests\simulate.js.
8. Math War is a real classroom game (TPT bundle 1,121 ratings) with no browser version, but no app reviewer asks for it.
9. The page is already ahead on fairness numbers, accessibility (0 of 7 open-source War pages have any aria),
   no ads/account/network, and tests.
Surprise: the only before-and-after number for an anti-"rigged" measure is a backgammon app explaining its dice
(cheating claims fell from about 40% to 29%). Spotify's shuffle change made play less random, which a card game must not.

### Added to the backlog
| B id | R id | item | value | size | why |
|---|---|---|---|---|---|
| B10 | R1 | Fair-shuffle line by the table | 3 | S | Top complaint in 5 sources; check confirmed, page has no such copy |
| B11 | R7 | Game-over stats and wars counter, in memory | 2 | S | 2 web War pages show a wars counter; check confirmed (modest), partly built |
| B12 | R5 | "Rules in use" text in the rules menu | 2 | S | About 2-3% of reviews say the rules differ; check confirmed, small |
| B13 | R4 | Uncapped "Classic" choice beside the cap | 2 | S | 2 web pages offer it, Play reviews ask; confirmed. needs-decision (opts out of B1) |
| B14 | R6 | 32-card quick game | 2 | M | 2 War apps ship a short mode; median 52 reproduced; confirmed. needs-decision (new variant) |
| B15 | R15 | Math War (sum) | 2 | L | Real classroom game, 4 sources; demand weakened. needs-decision. L: split in BACKLOG.md |
| B16 | R10 | "Free, no ads, no sign-up" footer | 1 | S | No-ads praise confirmed; "nothing saved" weakened and left out |
| B17 | R11 | Scale the deal animation with speed | 1 | S | Gap drops below the 0.25 s animation from 5x; confirmed in the code |
| B18 | R13 | Win/loss tally (visit only, or saved) | 1 | S | Rare asks (3 of 999); saved form relaxes no-storage. needs-decision, recommend no saving |
| B19 | R17 | Opt-in sound, off by default | 1 | M | Confirmed as design, weak demand; CSP probe passed, untested end to end. needs-decision |

### Not added
- Already in the backlog: R2 round cap (B1, todo), R3 speed slider (B3, todo).
- Not checked: R9 correct the B5c labels (high-first-1-down is not faster; pot-low-first only with the cap). It
  touches B5c, which no new row may change: open question 7 in research.md.
- Weakened by the check: R8 expectation copy (no source shows it works; numbers need tests\simulate.js counters),
  R12 confirm New Game (1 of 250 reviews), R14 four-colour suits (0 of 500 reviews), R16 pass-and-play (asks are
  for online play), R18 finish-game button (0 asks; makers chose speed-up).
- Dropped as already built: card names in the live region (warcardgame.html:712, :638).

### Do not build
- Biased or streak-breaking shuffle; provably-fair crypto; replay seeds or seed URLs (banned input).
- Progress or rounds-left estimate; tutorial walkthrough.
- Fixed-order pot without a cap.
- Autoplay sound, shake, confetti, jingles; coins, levels, XP; gacha or near-miss tricks; ads.
- Accounts, leaderboards, online play, 3-4 player local play.
- Slapjack/Ratscrew, Casino War, Top Trumps; progressive face-down, peace, random choose-from-3 (no gain).

### Not reached
- Reddit (PullPush rate-limited; r2-reddit-voice is incomplete); most Google Play reviews; BGG (403); several PDFs.
- Kao et al. CHI 2024 full paper; sound and the CSP in a real browser and on iOS.
- Brief questions still thin: classroom digital demand for Math War; whether any anti-"rigged" copy works in War.

### Next
Nick decides the needs-decision rows (B13, B14, B15, B18, B19) and open question 7 (B5c labels); then run `/backlog`.

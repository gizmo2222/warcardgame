# Research log

One entry per run, newest first. A later session reads only the newest entry.

## 2026-12-23 - full run
40 workers in two rounds: 34 searchers (18, then 16), 5 checkers, 1 writer. 33 searchers ran on Sonnet, the rest of the
workers on Opus. The notes list about 575 different pages on 318 sites and count 810 reviews of War apps and 912 of other
children's and casual apps. No third round: the second changed the list by measuring and counting, its new sources
repeated the first, and what is still missing sits on sites that refuse automated readers.

### Before this run
Last full run 2026-12-04, 19 days earlier. Of its 18 ranked rows 12 went to the backlog (all done), 13 are in the product
and 5 are in neither: R8, R12, R14, R16, R18. The check had weakened all five then, and they were checked again now. R12
and R16 stay in the list at value 1; R8, R14 and R18 move to Do not build.

### Found
1. The cards are hard to read: the "10" is 6.3 px tall on a phone. Measured. Only 2 of 833 War reviews mention card size,
   but big cards are what people praise most in card apps for older players. R20, check-2026-12-23-cards-and-ties.md.
2. "Rigged" is still the top complaint: 104 of 810 War reviews, 37 of 211 since 2019. A pattern. The page already says
   the shuffle is fair (R1), but nothing shows that such a line changes minds.
   check-2026-12-23-voice-and-comparables.md.
3. "Nothing to decide" comes second: 87 of 810, about 20 of 211 since 2019. A pattern. Only 5 of 800 ask to choose a card,
   so a choice at war is a question for Nick (R33), not a row. check-2026-12-23-rules.md.
4. Length cuts both ways: 41 of 810 say too long and two ask for a shorter game, but three recent one-star reviews are
   angry that a game stopped before someone had every card. Our Quick set can run to 500 rounds. Measured (docs/BALANCE.md). R22, same file.
5. A tie is over in 246 ms at the default speed, while 5 of 11 War programs wait for the player. Measured, but no reviewer
   complains about it. R19, check-2026-12-23-cards-and-ties.md.
6. Ads are what people dislike in other casual apps: 148 of 912 reviews, 61 of the 255 low-star ones. A pattern, but only
   3 of the 192 reviews of children's apps are about ads. This page has none and says so. kids-app-reviews.md.
7. House rules split evenly on the war itself: 3 cards face down in 17 and 1 in 16 of 42 written rules. Both are in our
   menu already. house-rules-census.md.
8. War does not teach numbers by itself: two studies by one lab found a gain when an adult asked which card is more, and a
   trial with parents at home found none. So no learning claims. learning-evidence.md.

The surprise: in Math War the second card hides half of the first card's rank at every width tried. R20 mends it.
Changed since the last report: the reviews are counted again on 810 unique ones; R1 no longer rests on "40% to 29%", a
drop with no stated cause; R8, R14 and R18 are now Do not build; new ids R19 to R34.

### Added to the backlog
| B id | R id | item | value | size | why |
|---|---|---|---|---|---|
| B21 | R20 | Larger rank in plain figures | 3 | S | 6.3 px on phones, half hidden in Math War. Measured, confirmed |
| B22 | R22, R29 | Quick stops at round 31, most cards wins; two clearer set names | 2 | S | 1,500 games on the page: median 31 rounds, 753 won, 746 lost, 1 draw. Two reviews ask. Confirmed; names cut to two |
| B23 | R25 | Round line "9 beats 4. You take 2 cards" | 2 | S | 3 of 824 reviewers misread a round, so did one 4-year-old. Narrowed to this half |
| B24 | R19 | A tie waits for Flip; Auto Play holds it longer | 2 | M | 246 ms today, 5 of 11 programs wait. Narrowed: no outline, no held-key rule |

B23 and B24 are a judgment call: the check narrowed them instead of confirming them, and only the part that stood went in.
No row is size L.

Added the same day on Nick's yes, all value 1 and size S, true but asked for by almost nobody: B25 = R27 ("Computer"
for "CPU", the same line of code as B23), B26 = R24, B27 = R28, B28 = R12, B29 = R32, B30 = R26, B31 = R34.

### Not added
- Only if Nick wants them: R23 (numbers-only set), R16 (two people), R21 (countable pips), R33 (pick at war).
- Dropped by the check: R30, R31 and a 52-card set that stops at round 51.
- Already built: R1 to R7 (R7 in part), R9, R10, R11, R13, R15, R17.

### Do not build
D1 to D19 were checked again and hold. New, and each survived the check:
- The tie and the cards: bigger war effects or a separate speed for ties (D20); a large-print switch, 11 to 14 on J Q K
  A, or pips in fives (D21); four-colour suits (D22, was R14).
- Endings: one pass through the deck (D23); a "Stop here" button (D24); "Finish game" at once (D25, was R18); a clock
  (D26); first to three wars, or too few cards for a war loses (D27).
- Rules: jokers (D28); smaller card wins, ace low, the Russian deck (D29); a switch for every rule (D30); a hidden hand or
  a pick every turn (D31).
- Words and opponent: copy about losing streaks (D32, was R8, with the rest of R7's numbers); a face, name or chatter for
  the computer (D33); spoken cards (D34); a scored quiz or a timed question (D35); the claims "educational", "kid safe",
  "COPPA compliant" and "collects nothing" (D36).
- Reach: a kids mode or an age question (D37); translations, for now (D38); a web app manifest or offline worker (D39).

### Outside the repo
A share picture and the page's full address in link previews: Nick's decision, and no proof that it brings visitors (R28).

- Worth doing by hand: watch three to five people play, one a child and one an older adult; open the page on a real
  phone after R20; look in Google Search Console whether it is indexed.

### Not reached
Most Google Play reviews, Reddit, BoardGameGeek, Medium, six parent forums, AppleVis, the Alzheimer's Society, teacher
sites behind logins, the regulators' own pages (ICO, Ofcom, FTC, EUR-Lex), Bing results and many foreign rule pages. No
real phone, screen reader or rival app was run, and no child or low-vision player tried the page.

### Next
`/backlog` in a new session. Strike B22 or B24 first if unwanted: B22 changes a set people can pick today, and B24 adds
about 13 presses to a game. "Pick at war" (R33) needs a yes or no from Nick; the advice is not now.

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

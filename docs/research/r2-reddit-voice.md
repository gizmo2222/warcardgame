# r2-reddit-voice
Sonnet 5.5, 2026-12-04. INCOMPLETE ANGLE. The PullPush archive API refused every query this round (rate limit, message: no free scraping for agents), so the planned 8-subreddit by 5-query sample could not be pulled. Arctic Shift (another public Reddit archive) timed out on three tries. WebSearch returned no Reddit pages for two queries. What follows is a small re-read of cached PullPush results already on disk from round one (about 1,600 posts and comments, scratchpad), filtered for War-the-card-game, minus threads already in voice-forums.md. Pages opened: 0 live. Searches: 2 web, about 100 failed API calls, 4 other API calls. About 30 tool calls.

## Findings
F1. The requested tally by theme (length, rigged, ads, multiplayer, stats/streaks, sound) was NOT produced. No count in this file is a census; counts below are of the few new cached items (about 12 relevant posts and comments across r/cardgames, r/Parenting, r/AndroidGaming, r/gamedev, r/homeschool). Strength: n/a.
F2. Length complaint from a parent, new: r/Parenting 2026-01, a parent taught a 5-year-old War and "two hours into the first match" wondered about the Guinness record. 7 comments, 2 points. Single, but it is a real parent, the target audience, and it confirms voice-forums F2. S1.
F3. "Is War a game?" repeats: r/cardgames 2022-06, "Is war a self playing algorithm, and not a game?" (10 points, 5 comments), calls it "a drawn out coin flip". A second r/cardgames thread (2022, new) and r/cardgames 2025-02 "poker war" ("pretty bad/barely a game") and 2026-07 "which I've grown to understand is terrible so I remade it". Together with voice-forums F1 this makes the no-decisions view a pattern, and everyone's answer is a variant that adds a choice or a bet. Strength: pattern (3 new threads). S2,S3,S4.
F4. Variants invented this year, all aimed at kids or at adding decisions: "Oops: All Wars" (every round is a war; a Math Edition adds the two visible cards; 2026-07, r/cardgames, went over "great" with 5-6 year olds), poker between rounds of war (2025), red/black decks with a hand of five (2026-07). Math and addition variants also recur in r/homeschool and r/Teachers comments (Addition War, Multiplication War; kindergartener learned greater/less than). Strength: pattern for Math War as a family and classroom use. S5,S3,S4,S6.
F5. Developers keep building on War and report the plain game is the fun part: r/gamedev 2025-06 "playing War against the cpu was kinda fun" until a betting layer was added, which made it "overwhelmingly NOT fun" (15 comments); another reply, "The card game war can be fun if you give yourself over to it". Supports keeping the plain core free of add-ons. Strength: some. S7.
F6. A War-like mobile card game was judged on its lack of choice: r/AndroidGaming 2023, "complete lack of any strategy" and waiting or paying to improve cards. Another AndroidGaming 2026-04 thread recommends Uncivil War, a War-take with 13 cards per player, as a good "take on the card game War" (monetised with in-game currency). Not about War apps for kids. Strength: some. S8,S9.
F7. Nothing found on stats, streaks, sound, ads or multiplayer for War specifically in any of these items. Absence in a tiny sample is not evidence. Q3 and Q4 stay open for this angle.

## Candidates
C1. Rules menu variant "Math War" (two cards added, or multiplied; higher total wins): recurs in r/homeschool, r/Teachers, and "Oops: All Wars (Math Edition)". New against brief.md (planned B5 variants are cap, high-first-1-down, pot-low-first). Needs-decision; low code cost. (F4) New.
C2. Optional "every round is a war" or short-game variant for kids: only one thread, do not build on this evidence alone. (F4) New, weak.
C3. Keep B1 round cap with overtime: the 2-hour first match is the case it exists for. (F2) Exists as planned.
C4. Keep the plain game free of betting layers and meta systems; offer variants only behind the rules menu. (F5) Partly (the menu is planned).
C5. Re-run the PullPush pull once its rate limit lifts, for the 8 subs and 5 queries in the task, including r/WebGames and r/iosgaming, which this round could not reach at all. Run it serially, one query every few seconds. (F1) Not built; a research step.

## Detail
Method and what went wrong.
- First attempt: a serial loop over 8 subreddits, 6 queries, comments and submissions; moved to background after 10 minutes, stopped by me. Second attempt: 6 threads, 80 jobs of 5 queries; 80 of 80 returned the rate-limit error: "Rate limit exceeded. This website does not provide free scraping resources for agents. Please contact the administrator on Discord if you're interested in a paid scraping service." Three single retries later also failed. I treated that as a refusal and did not route around it (no proxies, no paid service).
- Arctic Shift (arctic-shift.photon-reddit.com) comment and post search: three calls, each "Timeout. Maybe slow down a bit".
- WebSearch (standard) on "reddit war card game app too slow..." returned app-store pages only (S10 in other notes); "reddit r/WebGames war card game play online" returned portal pages (vipgames, cardzmania, itch.io, IndieDB) and no Reddit. Not opened here; belongs to the direct-web angle.
- The scratchpad also holds other workers' files with the same names (an `all.json` and `pp.py` were not mine). I worked in my own subfolder and did not edit theirs.
- Cache re-read: 1,608 unique items from round-one pulls; 146 in my 8 subs plus related ones matched a loose "war" filter, mostly war board games (War of the Ring, Thursdays at War) and unrelated. After stricter filtering, about 45 were about the card game, of which 12 are listed here as new. Already in voice-forums.md and skipped: r/cardgames pfkj3q, no0fno, 12hyely, 142wzgn, 4g0fmi, bqoc5c, r/homeschool comments ibtc19j, j46cu2d, r/Showerthoughts, r/gamedesign, r/The10thDentist.
- Items with dates and scores: r/cardgames vf2zyj 2022-06 (10, 5 comments); 1ioqm0b 2025-02 (1); 1ulsypu 2026-07 (2, 5 comments); 1v54aq7 2026-07 (1); r/cardgames 8e06k8 2018-04 "War: what the hell happens now?" (7 points, 6 comments, title only; same last-card rules doubt as voice-forums F6); r/Parenting 1qi0afx 2026-01 (2, 7 comments); r/gamedev 1l1ora4 2025-06 (3, 15 comments); r/AndroidGaming j8963lg 2023-02 and ohfevdc 2026-04 (comments, 1 point each).
- Other Parenting mentions: one parent taught War to a child and a spouse objected to the word "war" ("no other name for it", r/Parenting 2024); a 6-year-old with meltdowns on losing at school War. Both single, tone only.
- Short quotes (verbatim, under 15 words): "a drawn out coin flip" (S2); "two hours into the first match" (S1); "playing War against the cpu was kinda fun" (S7); "complete lack of any strategy" (S8).
- Tally by theme requested in the task, for the 12 new items only: length 1 (S1), luck/no decision 4 (S2, plus poker war, red/black remake, AndroidGaming), variants 5, math/learning 3, nostalgia/family 3 (S1, remake, Oops), rigged 0, ads 0, multiplayer 0 (one 3-way variant), stats/streaks 0, sound 0.

## Not reached
- PullPush (api.pullpush.io) for r/WebGames, r/AndroidGaming, r/iosgaming, r/Parenting, r/Teachers, r/cardgames, r/boardgames, r/gamedesign with the five queries: rate limited. Wanted: a fresh sample and the theme tally.
- Arctic Shift archive: timeouts. reddit.com direct: refused in round one, not retried.
- Thread bodies of the new items beyond the first few hundred characters; no comment trees were read.

## Sources
S1. https://www.reddit.com/r/Parenting/comments/1qi0afx/i_taught_the_cardgame_war_to_my_5_year_old_it_was/ - post, 2026-01 - cached PullPush copy, opened 2026-12-04
S2. https://www.reddit.com/r/cardgames/comments/vf2zyj/is_war_a_self_playing_algorithm_and_not_a_game/ - post, 2022-06 - cached PullPush copy
S3. https://www.reddit.com/r/cardgames/comments/1ioqm0b/has_anyone_come_up_with_poker_war/ and /1ulsypu/ - posts, 2025-02 and 2026-07 - cached
S4. https://www.reddit.com/r/cardgames/comments/1v54aq7/oops_all_wars_math_edition/ - post, 2026-07 - cached
S5. same as S4 (Math Edition)
S6. r/Teachers comment oyz98wc (Multiplication War) and r/homeschool comments p4c7yui, mqdbqq6, l7wtbyj - cached PullPush comments, 2025-26
S7. https://www.reddit.com/r/gamedev/comments/1l1ora4/ - post, 2025-06 - cached; plus gamedev comments hpcgm0g and ne6fb14
S8. https://www.reddit.com/r/AndroidGaming/comments/ub24qa/old_mobile_game_little_alchemist/j8963lg/ - comment, 2023-02 - cached
S9. https://www.reddit.com/r/AndroidGaming/comments/1sr560h/ - thread, 2026-04, comment ohfevdc - cached

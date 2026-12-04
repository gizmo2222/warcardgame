# r2-review-tally
Sonnet 5.5, 2026-12-04. Pages opened: 0 web pages; 1,524 review rows pulled from the iTunes customer-review RSS by script. Searches run: 36 iTunes search API calls (us/gb/au/ca x 9 terms), 0 WebSearch.

## Findings
F1. One deduplicated tally: 1,012 unique App Store reviews (1,524 raw rows, deduped by review id) of 13 War-like apps that have any reviews (22 searched); 999 are classic-War apps and are the base of every count below (13 reviews are from 4 casino-style War apps, kept apart). Strength: pattern (script, re-runnable).
F2. War Free (id 317204423) is 855 of the 999 (86%). Everything "overall" is War Free in practice; the 11 other classic apps together give only 144 reviews. Source S1.
F3. Date skew: 813 of 999 are dated before 2015 (2011-2012 alone: 628). 186 are 2015 or later (36 from 2026). Treat the overall mix as a 2011-12 snapshot; era split is in Detail.
F4. Rigged/CPU always wins is the biggest complaint: 124 of 999 (12.4%); 97 of 280 one- and two-star reviews (35%). 81 of War Free's 215 one-two-star reviews (38%). Players read the long losing runs as cheating. Pattern.
F5. Boring/no choice: 127 of 999 (12.7%); 67 of 280 low-star (24%). Second biggest complaint, also the second-largest theme in 3-star reviews (23 of 107). Pattern.
F6. Too long/never ends: only 41 of 999 (4.1%); 21 of 280 low-star (7.5%). Smaller than "rigged" and "boring", but many "rigged" reviews are really about long swings (see Detail). Under-counted by design (precision first); see recall note. Pattern.
F7. Wants 2-player/multiplayer: 26 mentions (2.6%) but only 1 uses wish wording; most mentions praise an existing 2-player mode. Wants stats/records/save: 18 mentions (1.8%), 3 with wish wording, 3 of them in 1-2 star. Both are rare asks in this corpus. Pattern (single app dominates).
F8. Rules differ from how I play: 18 (1.8%). Named: no shuffle of won cards, 3 face-down vs fewer, "62 cards". Variants/options wish: 15 (1.5%). Small, but specific (deck designs, edit deck, option menu). Some.
F9. Ads: 31 (3.1%) overall but 23 of 186 reviews from 2015 and later (12%) vs 8 of 813 before 2015 (1%). Praise for no ads: 13 (all but 1 on the "No Ads!" app, 12 of 42). Ads matter to the newer apps only. Pattern.
F10. Crashes/bugs: 32 (3.2%); 16 of 186 in 2015+ (8.6%) vs 16 of 813 before (2.0%). Most from War - Fun Classic (12 of 39 reviews) and a few other new apps. Some.
F11. Sound 13 (1.3%), speed/animation too slow 7 (0.7%, recall low). Mentions of sound are mostly neutral or praise. Single-source: not a driver.
F12. Praise themes: time-killer 87 (8.7%), nostalgia 80 (8.0%), kids/family/teaching 43 (4.3%). Mostly 4-5 star: 75 of 87, 71 of 80, 37 of 43. Pattern.
F13. 505 of 999 reviews (51%) match no theme. 361 of those are 80 characters or fewer, 383 are rated 4-5. These are short "great game" reviews, not missing themes. 74 are rated 1-2: I read 18 of them and the misses were mostly rigged and crash wording, which I then added (rules v3).
F14. Mix by star band (n=280 / 107 / 612 for 1-2 / 3 / 4-5): low stars are 35% rigged, 24% boring, 8% crashes, 7% ads; 3 stars are 21% boring, 12% rigged, 6% too long; 4-5 stars are 12% nostalgia/time-killer each, 6% boring, 2% rigged.

## Candidates
- Make the CPU visibly fair: show that both decks come from one shuffle; say in the how-to or footer that nothing is rigged (F4, F5). Partly: balance simulator exists (fair, ~50%), but the page does not say so. New: one-line "Fair shuffle, no tricks" copy.
- Keep "boring" in mind as the main risk; Auto Play and speed slider address it (F5). Exists.
- Game length cap with overtime is a good match for F6 but evidence is smaller than for rigged; keep B1/B5 as planned (F6). Exists (B1, B5).
- Do not build multiplayer or stats on this evidence: 26 and 18 mentions out of 999, 1 and 3 wishes (F7). Exists as "not planned"; confirm the "no storage" rule stands.
- Rules menu: the asks are shuffle of won cards, number of face-down cards, deck designs (F8). Partly: B5a-c has pot-low-first and high-first-1-down; consider a deck-design or card-back choice only if cheap, since it is the single concrete visual ask (F8). New (low).
- No ads and no crashes are selling points for newer apps (F9, F10): say "no ads" on the page. Exists (no ads, CSP); partly stated.
- Kids and nostalgia are the praise base: large cards, touch targets and simple copy matter more than features (F12). Partly (phone layout, AA contrast).

## Detail
### Method
- Script: F:\temp\claude\2211c73b3848e634\66af1f38-4f63-48d0-a5f9-ee9dc1c27882\scratchpad\rev. Files: apps.json (app list), fetch.py, rules.py (rules, v3), tally.py, out.txt (full tables), reviews.json (1,012 reviews).
- Apps found by iTunes search API (country us, gb, au, ca; terms: war card game, war cards, battle card game, war - card game, war classic card game, war card game 2 player, war card game kids, war solitaire cards, card game war free). Filter on name containing war/battle/beggar and card in name, genre or description; strategy/CCG/casino-chip names dropped by name. 24 candidates; 2 non-card names dropped (SIEGE, Commander At War). Most small apps show 0 ratings; only 8 apps returned any reviews.
- Fetch: each app x each of us/gb/au/ca x sortby mostrecent and mosthelpful x pages 1-10 until empty (RSS holds at most 10 pages of 50 per sort). Dedupe by review id (id label). War Free: us 750, ca 75, gb 23, au 7. Others: us 44 + ca 3 + gb 1 (War - 2 Player), 40 + 2 (War card game No Ads!), 37 + 2 (War - Fun Classic), 6 (CardGames War), 5 (War Card Game Online), 2 (My First Card Game: War), 1 each (War | Card Game; Cards War Game). Casino group excluded from "overall": Casino War 5, War: Bounty Hunter 4, 5 Card War Table 3, 3 Card War Table 1.
- Limit: the RSS hands out about 500 per sort per country, so the oldest and the middle of War Free's history may be missing; it is a sample of the most recent plus most helpful, not every review.
- Classification: text = lowercased title + space + body, curly apostrophes folded. Each theme is one regex search; a review can hit several themes. Exception: if no_ads fires, ads is dropped for that review. "No theme" = no regex fired. Star bands 1-2 / 3 / 4-5. Era from the review's updated date: before 2015 / 2015 and later.
- Re-run: `cd` to the scratchpad `rev` folder, then `python -I -X utf8 fetch.py` (about a minute, writes reviews.json) and `python -I -X utf8 tally.py > out.txt`; `python -I -X utf8 tally.py sample <theme>` prints 9 random matches of a theme to check precision (`none` for unmatched).
### Rules (v3; the exact patterns are in rules.py)
- rigged: rigged, cheat*, scam, unfair, stacked, "always wins/beats", "(computer|cpu|ai|app) always/wins/cheats/takes/gets", never win/won, can't win, impossible/no way to win, gets the good/best/high cards, "even when i have the higher", "out of N games i win".
- too_long: never ends/ending, doesn't end, endless, goes on and on, takes forever/hours/too long/so long, forever to finish, infinite, drags on, stuck in a loop/war, stalemate, can't/won't/never finish, played N hours.
- boring: boring, bored of/with, gets old, no choice/decisions/skill/strategy, mindless, pointless, nothing to do, just tap/click, all luck, dull, tedious, repetitive, no point, what's the point, "all you do is tap", "real deck of cards".
- ads: ad/ads, adds, advert, commercial, pop-up(s), banner, interrupt.
- bugs: crash, freeze/froze, glitch, bug/buggy, won't load/open/start, doesn't work, not working, black screen, broken, lag, stopped working, resets, adds cards, exits/quits/shuts down, kicks me out, unexpectedly.
- multiplayer: 2/two player(s), multiplayer, pass and play, play with/against a friend/family/another person, online play/mode, head to head, more/3 players, bluetooth, wifi, game center. Sub-count "wants" = a wish phrase in the same review.
- stats: stat(s), record(s), scoreboard, leaderboard, keeps/track of wins or score, wins and losses, tally, streak, save/saved/saving, resume, achievement, high score. Sub-count "wants" as above.
- sound: sound, music, audio, sfx, volume, mute, voice.
- slow: too/so/very slow, slow to/on, loading, wish/make it/needs to be faster, speed up/slider/option, fast-forward, skip, auto play/flip, animation too slow/long, button to flip/speed.
- rules: rules are/aren't wrong, not how I/we play, version I know, doesn't follow the real rules, face down, 3 cards, ace high/low, no shuffl*, shuffl*, 62 cards.
- variants: variant, variation, more/few/no/any/some/the options, options to/for/menu, customise, difficulty, different deck/card backs/rules/version/designs, deck design, card design, edit deck, jokers, more features, add a/an option/mode/feature/setting, should add, please add, add a/an, number of cards, deck size, house rules, game modes.
- nostalgia: nostalgia, childhood, as a kid/child, when I was a kid/young, grew up, growing up, remember playing, brings back, memories, old school, used to play, reminds me, takes me back, like the real/actual/original, old favorite, classic.
- timekiller: time killer/waster/passer, kill/pass the time, waiting room/in line, while waiting/watching/on the bus, relaxing, calming, before bed, fall/go to sleep, unwind, keeps me busy/entertained, commute, doctor's office, boredom, downtime.
- no_ads: no ads, ad-free, without ads, doesn't have ads, free of ads, no pop-ups/commercials, not many ads, few/minimal/zero ads, doesn't show/force ads, no in-app.
- kids: kid(s) (but not "as a kid" / "when I was a kid" / "kid days"), child(ren), grandkids/grandson/daughter, my son/daughter/boys/girls/toddler/nephew/niece, N-year-old, little ones, family, teach/taught, math, number recognition, learn numbers, preschool, kindergarten, school, classroom, grandparent.
### Precision and recall
- Precision check by reading 9 random matches per theme: rigged 9/9, boring 8/9, ads 9/9, too_long about 7/9 (praise like "never ending trail of pleasure" and "62 cards" slip in), rules about 5/9 (shuffle praise counts; "rules" is a loose theme), kids 9/9 after the "as a kid" fix but still partly nostalgia, timekiller 7/9 after dropping "waste of time". Several themes were tightened after the first sample (versions v1 to v3); the final tables are v3.
- Recall is lower than precision: rules are narrow. Evidence: 18 low-star unmatched reviews read in v2 found 8 misses (rigged, crash, pop-ups, no point), all added in v3; slow (7) and variants (15) are the likeliest to be under-counted. Read the 7 and 15 as floors, not as rates.
- Stats and multiplayer "mentions" include praise ("love that you can play 2 player"), so they overstate the asks; the wish sub-count is the narrower number.
### Full tables (v3)
Columns: n, rigged, too_long, boring, ads, bugs, multiplayer(wants), stats(wants), sound, slow, rules, variants, nostalgia, timekiller, no_ads, kids, no theme.
- All classic: 999, 124, 41, 127, 31, 32, 26(1), 18(3), 13, 7, 18, 15, 80, 87, 13, 43, 505 (51%).
- War Free: 855, 107, 34, 114, 12, 18, 24(1), 17(3), 13, 5, 12, 10, 71, 81, 1, 36, 451 (53%).
- War - 2 Player Card Games: 48, 4, 1, 7, 7, 1, 1(0), 0, 0, 0, 2, 2, 2, 1, 0, 1, 24 (50%).
- War card game - No Ads!: 42, 4, 1, 3, 3, 0, 0, 1(0), 0, 0, 3, 1, 3, 4, 12, 4, 15 (36%).
- War - Fun Classic Card Game: 39, 5, 5, 2, 7, 12, 1(0), 0, 0, 2, 1, 2, 3, 0, 0, 1, 9 (23%).
- CardGames War 6, War Card Game Online 5, My First Card Game: War 2, War | Card Game 1, Cards War Game 1: too few to read; see out.txt.
- Casino group (13 reviews, excluded): see out.txt.
- Star band 1-2: 280, 97, 21, 67, 19, 23, 6(0), 6(3), 1, 5, 10, 5, 5, 6, 0, 5, 74 (26%).
- Star band 3: 107, 13, 6, 23, 1, 3, 7(1), 4(0), 4, 1, 0, 5, 4, 6, 0, 1, 48 (45%).
- Star band 4-5: 612, 14, 14, 37, 11, 6, 13(0), 8(0), 8, 1, 8, 5, 71, 75, 13, 37, 383 (63%).
- Before 2015: 813, 98, 33, 113, 8, 16, 23(1), 15(3), 13, 4, 12, 9, 68, 74, 1, 35, 431 (53%).
- 2015 and later: 186, 26, 8, 14, 23, 16, 3(0), 3(0), 0, 3, 6, 6, 12, 13, 12, 8, 74 (40%).
- War Free by band 1-2 / 3 / 4-5: n 215 / 99 / 541; rigged 81 / 12 / 14; boring 60 / 21 / 33; too_long 17 / 6 / 11; no theme 60 (28%) / 45 (45%) / 346 (64%).
- Other classic apps combined (144): rigged 17, too_long 7, boring 13, ads 19, bugs 14, rules 6, variants 5, nostalgia 9, timekiller 6, no_ads 12, kids 7, no theme 54 (38%).
- Stars overall: 5 stars 452, 4 stars 160, 3 stars 107, 2 stars 80, 1 star 200. Themes per review: 0 themes 505, 1 theme 349, 2 themes 117, 3 themes 20, 4 themes 8.
### Disagreement with round one
- Round one tallies were separate, overlapping keyword counts over the same War Free reviews; I did not re-read them. The rates here are on a single base and may differ from theirs, mostly on too_long (stricter here: 4.1%) and on "rigged" (wider here). Where a round-one note quotes a bigger "too long" share, my number is a floor under strict wording; many rigged complaints describe endless swings (for example a quote: "ITS AN ENDLESS LOOP OF YOU WINNING AND THEN THE COMPUTER WINNING"), so combine rigged and too_long (about 150 reviews, 15%) when sizing the "game feels stacked or endless" problem.
- The weight is on the 2011-12 era of one app. A 2015-and-later check shows a different mix: ads and crashes up, nostalgia/time-killer kept.

## Not reached
- Google Play pages for the same apps (do not render in WebFetch); wanted: recent reviews to balance the 2011-12 skew.
- Reviews beyond 10 pages x 50 per sort and country (RSS cap); wanted: War Free's middle years.
- No WebFetch/WebSearch used in this angle; the brief asked only for the RSS tally.

## Sources
S1. https://itunes.apple.com/us/rss/customerreviews/page=N/id=317204423/sortby=mostrecent|mosthelpful/json (also gb, au, ca) - War Free reviews - 2009-2026 - opened 2026-12-04.
S2. https://itunes.apple.com/search?term=...&country=us|gb|au|ca&entity=software&limit=50 - app discovery (36 queries) - opened 2026-12-04.
S3. Same RSS pattern for ids 997498692, 6471267698, 946926238, 1384083711, 1615531717, 433602658, 6484402446, 6451052474 (classic) and 1517310141, 1515055363, 1514897130, 1482498645 (casino) - opened 2026-12-04.

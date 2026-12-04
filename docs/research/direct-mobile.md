# direct-mobile
Sonnet 5.5, 2026-12-04. About 24 pages/feeds opened (iTunes search and lookup API, App Store pages, App Store review RSS x5, AppFollow, chrome-stats). 6 web searches. Google Play pages did NOT render through the fetch tool (title only), so Play installs come from search snippets and third-party mirrors; see Not reached. Review RSS returns at most one page per call here (5 to 44 entries per app), so counts are of the most recent public reviews, not thousands.

## Findings
F1. No dominant classic-War app exists on either store. The biggest classic ones are tiny: App Store "War Card Game for Two Players" has 938 ratings (4.48); next are 159, 124, 107. Play: best classic War found is 10K+ to 100K+ installs (search snippets, mirrors). Strength: pattern (S1, S2, S6, S9).
F2. Ads are the top complaint of free War apps, and "no ads" is the top praise of the paid-to-remove one. Old-app reviews: ads named in 7 of 44 (S3) and 7 of 37 (S5); in the no-ads app 14 of 40 reviews praise the absence (S4). Strength: pattern (S3, S4, S5, S7).
F3. "Boring / just tapping / no decision" is the standing complaint about the genre, in every app with enough reviews: 5 of 44 (S3), 2 of 37 (S5), 2 of 5 (S7), 2 of 2 one-star Play reviews (S10). Yet the same apps get 4.4-4.5 averages because the fans are the kids, grandparents and "calming tap game" people. Strength: pattern.
F4. "The CPU cheats / it is rigged / not random enough" is the second-biggest theme, though War has no hidden information: 10 of 44 (S3), 10 of 37 (S5), 5 of 40 (S4: #1, 9, 17, 21, 27). Reviewers see long win/loss ping-pong or lose several wars and conclude the AI is rigged. Strength: pattern (S3, S4, S5).
F5. Endless game complaints are real but small in count: "never ends / same card count / takes too long" 3 of 37 (S5, 2017-2022), 2 of 44 (S3), 3 of 40 (S4, one says two face-down cards make it long). Long-run fix seen in the wild: a PAID "preview two" mode that shortens games (S4, S8). Strength: some.
F6. Rule options in the better apps are small and cheap: deck 32 or 52 (+ optional jokers), card distribution (random or by colour), number of face-down cards in a war (S2, S6 AppFollow). Others: "first to win 3 wars" and Casino War (S7), 2- or 4-player and pass-and-play (S11, S12), landscape for bigger cards (S4). Strength: some (S2, S7, S11).
F7. Stats on the end screen exist only in the leading app (rounds, wars, wins per player, duration; S2). Zero of 126 reviews across four apps mention stats, sound or animation by name. Players neither ask for nor praise them. Strength: pattern (negative evidence).
F8. Monetisation norm: free with ads, one-time ad removal $1.99 (S2, S8); a "Pro" $1.99 that unlocks a dark table and preview-two (S8); or coins, spin wheel, store, online rooms (S7). The leading app's privacy label says it tracks across apps (S2). Our no-ads, no-tracking, no-storage stance is a differentiator that reviewers pay for (F2). Strength: some (S2, S7, S8).
F9. After launch, updates are mostly platform upkeep, not game changes: 23 versions in 11 years for the leader, 17 of them "iOS N update / device adaptation / minor fixes"; the only gameplay-visible changes were graphics (2016), free price (2016), stats/options earlier. Strength: single (S2) but unambiguous.
F10. The apps that changed the game moved toward gamification: Ironjaw went from classic to Instant War, Casino War, levels, store, coins and online rooms (v3.0-v4.0, 2025-2026, 17+ rating) and has 107 ratings and 2 of 5 recent reviews cite ads. Strength: single (S7); weak signal that it worked.
F11. The abandoned ones died on crashes: War - Fun Classic Card Game (last update 2020-01) has 17 of 37 reviews about crashing or exiting after the first card, 2018-2020, 1.97 stars (S5). A Play app (war.card.game, 2,370 installs) was removed 2025-04 after one version (S13). Strength: some.
F12. Who plays, from reviewer text: grandchildren/grandparents, siblings, a teacher, "bored in airports", "play until the phone dies", nostalgia for the real game. Kids named rarely by themselves; about 5 of 40 reviews in S4 mention playing with family or a teacher. Strength: some (S3, S4).
F13. A common small ask: reshuffle the won pile (2 reviews S3/S4 #1,#17; S5 #27 "not reshuffled so never ends"). We shuffle the pot into the bottom already, so this is a perception problem: say so on screen. Strength: some.
F14. Players also ask for real opponents/online (S3 #21, #24; S2 AppFollow), avatars/customisation (S4 #7), rewards for winning (S4 #30), "let me pick my card" (S3 #32, S4 #7). Choice variants answer the last. Strength: pattern for "want a decision", some for the rest.

## Candidates
- Do NOT add ads, tracking or coins; keep and advertise "no ads, nothing stored" on the page (F2, F8). Exists (no ads).
- Fix the "rigged CPU" perception: show the rule and a one-line note that shuffling is fair, e.g. in the rules dialog or game-over ("both decks shuffled, no hidden choices") (F4, F13). Not built.
- Keep B1 round cap with overtime; the market answer to length is a shorter paid mode, so a free cap is a plus (F5). B1 planned.
- Rules menu B5: add deck size 32/52 and "face-down cards in a war" (0-3) to the menu list; they are the options the leading app ships (F6). Partly (B5 variants differ).
- Pick-a-card or "preview two" variant to add a decision; one app sells exactly this, and "wants to pick own cards" shows up in 3 reviews (F5, F14). Partly (B5 `high-first-1-down`).
- End-of-game stats panel using only in-memory data: rounds, wars, longest war, game length; the leader has it, no reviewer asked, costs little and needs no storage (F7). Partly (round counter exists; summary not).
- Pass-and-play two humans option (F6, F12; S1 leader and S12 ship it). Not built.
- Not worth building: online multiplayer, levels, store, coins (F10, F14); relaxing "no storage" is not supported by reviews (F7).
- Landscape/large-cards layout on phone and big readable cards (F6, S4 #38). Partly (phone layout exists).
- Avoid the crash class: the dead app lost on exits after first card; our tests cover (F11). Exists.

## Detail
### Apps (iTunes lookup/search API, 2026-12-04)
| App | Seller | Ratings | Released | Last update | Price |
|---|---|---|---|---|---|
| War Card Game for Two Players (997498692) | Andre Castany | 4.48 / 938 | 2015-06-03 | 2026-11-14 v5.1.0 | free + ads, remove ads $1.99 |
| War card game - No Ads! (6471267698) | Fortuisoft | 4.55 / 159 | 2024-03-06 | 2024-10-26 v1.1 | free, Pro $1.99 |
| War Free (317204423) | Optime Software | 4.21 / 124 | 2009-09-13 | 2017-01-13 v1.45 | free |
| War Card Game Online (1615531717) | Ironjaw Studios | 4.45 / 107 | 2022-03-24 | 2026-12-04 v4.0 | free, ads, store, coins; 17+ |
| CardGames War (1384083711) | Kevin White | 3.31 / 16 | 2018-06-01 | 2023-12-28 v1.5 | free |
| War - Fun Classic Card Game (946926238) | Aparato | 1.97 / 30 | 2015-01-06 | 2020-01-31 v2.0 | free |
| The War - Card Game (6443624002) | Igor Chegodaev | none | 2022-10-01 | 2022-10-01 | free, ads "infrequent", 2 or 4 players, configurable |
| WAR! - Card Game (6478232396) | Ryan Kiapour | 3.0 / 2 | 2024-02-25 | 2026-10-21 | free |
| War | Card Game (6484402446) | Matthew Wood | 5.0 / 4 | 2024-04-16 | 2024-04-21 | free, themed decks, Game Center |
Not classic War (excluded): War Heroes (34,141 ratings), KARDS (7,058), War: Strategy Card Game variants.
Note: the App Store ratings count is far below Play installs; ratings are under 1% of users, so a 938-rating app is likely tens to low hundreds of thousands of users (estimate).

### Google Play (search snippets only)
- War.app/Warzone (com.warlight): 1M+, 23.6K reviews, strategy, not classic.
- Leaflock "War - card game" (com.leaflock.drunkard): 100K+, vs android or hotseat human (snippet).
- Frigate Studios War Card Game (com.frigatestudios.war): "simple offline", 82 ratings, last update 2021-05-02, "infrequent ads" (AppFollow); 100K+ per apkcombo snippet (unverified; page 410).
- DroidVeda War Card Game (com.war.game): 10K+, 3.6 stars / 132 reviews, online multiplayer plus offline AI.
- CardGames War (com.myGame.war): 10K+, contains ads, 63 ratings.
- Digital Century War Card Game (war.card.game): 2,370 downloads, 3.15 / 13 ratings, 1 version 2023-09, removed 2025-04-29; 2 one-star: "infinite cards", "pointless tapping".

### Review tallies (most recent public reviews, App Store US RSS)
- S3 Castany, 44 reviews, 2016-2025, 18 five-star, 14 one-star: rules/fairness 10, ads 7, boring/tapping 5, length 2, bugs 1, stats 0, sound 0, animation 0.
- S4 Fortuisoft, 40 reviews, 2024-11 to 2026-11, 32 five-star, 5 one-star: no-ads praise 14, rules/fairness 8, length 3, family/teacher mentions 5, bugs 0.
- S5 Aparato, 37 reviews, 2015-2023: crashes 17, rules/fairness 10, ads 7, length 3, boring 2.
- S7 Ironjaw, 5 reviews, 2025-2026: ads 2, simplicity 3, boring 1.
- Total 126 reviews: stats/sound/animation named in 0.
Quotes: "Boring because all you do is tap" (S3, 2023). "Calming tap game" (S4, 2026-06 title). "Wants the cards shuffled so they can win" (paraphrase, S4 2026-06). "Landscape view makes the cards larger" (paraphrase S4 2024-12).
Weighing: no playtime data exists on App Store; the long-time voices are the 2015 reviewers of S5 asking for "gameplay variations" and the 2024-25 reviewer who recommends the paid version (S4 #37, paying user).
Disagreement: S3 reviewers say "not random enough"; the app uses plain random. Believe the code, not the review: these are streaks and long ping-pong, normal for War (our own sim: median 200 rounds, longest 2667).

### Update history of the leader (S2 version table)
23 versions 2015-06 to 2026-11. 2016-05 graphics improvements and "new version made free"; all others iOS/device adaptation, "performance gains, minor fixes". Ads plus $1.99 remove-ads. Latest 5.1.0 adds iPhone Duo and "smoother menus and sounds". The stats screen and deck/face-down options are in the description, with no dated release note for them.
Ironjaw: v1.0 2022-03 already had Instant War/Casino War text in notes; 3.0 UI fixes; 3.5/3.7 online connectivity and "updated coin system" (2025); 3.8-4.0 (2026-10 to 2026-12-04, last 17 hours) store and ad removal re-announced.
Fortuisoft: 1.0 2024-03-07, 1.1 2024-10-26 dark table (Pro). Nothing since: tiny, stable, praised.

## Not reached
- Google Play listings (com.war.game, com.myGame.war, com.leaflock.drunkard, com.getech.cardwargame, com.frigatestudios.war): fetch returned title only; wanted installs, rating counts, data-safety, reviews. play.google.com search page likewise (one app visible).
- apkcombo Frigate page: HTTP 410. appbrain.com dev page: 403. toucharcade thread 309192: 403.
- AppFollow Android page for Frigate: request aborted.
- App Store RSS for 417733579 (War - The Card Game), 6443624002: feed returned no entries. 317204423 (War Free) reviews not pulled; 6484402446 (4 ratings) not pulled.
- Not covered: more than the latest page of reviews per app; Google Play reviews at volume; Reddit threads about mobile War apps (other angles).

## Sources
S1 https://itunes.apple.com/search?term=war+card+game&entity=software&country=us&limit=15 - App Store search API - live - 2026-12-04
S2 https://apps.apple.com/us/app/id997498692 - War Card Game for Two Players page, version history, IAP, privacy - live (last 2026-11-14) - 2026-12-04
S3 https://itunes.apple.com/us/rss/customerreviews/page=1/id=997498692/sortby=mostrecent/json - 44 reviews - 2016-2025 - 2026-12-04
S4 https://itunes.apple.com/us/rss/customerreviews/page=1/id=6471267698/sortby=mostrecent/json - 40 reviews - 2024-2026 - 2026-12-04
S5 https://itunes.apple.com/us/rss/customerreviews/page=1/id=946926238/sortby=mostrecent/json - 37 reviews - 2015-2023 - 2026-12-04
S6 https://apps.appfollow.io/ios/war-card-game-for-two-players/997498692?country=us - rating, options, review themes - 2026-08-30 snapshot - 2026-12-04
S7 https://apps.apple.com/us/app/-/id1615531717 and https://itunes.apple.com/us/rss/customerreviews/page=1/id=1615531717/sortby=mostrecent/json - Ironjaw page, history, 5 reviews - live - 2026-12-04
S8 https://apps.apple.com/us/app/id6471267698 - Fortuisoft page, version history, Pro $1.99 - live - 2026-12-04
S9 https://itunes.apple.com/lookup?id=6484402446,997498692,6471267698,1615531717&country=us - lookup API - live - 2026-12-04
S10 https://chrome-stats.com/d/war.card.game - Play app war.card.game stats, removed 2025-04-29 - 2025-04-29 - 2026-12-04
S11 https://apps.apple.com/us/app/id6443624002 - Chegodaev app page - 2022-10 - 2026-12-04
S12 WebSearch result snippets for Play listings (com.war.game, com.myGame.war, com.leaflock.drunkard, com.warlight; apptopia, appfollow, apkcombo for com.frigatestudios.war) - snippets only, not opened - 2026-12-04
S13 same as S10

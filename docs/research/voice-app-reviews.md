# voice-app-reviews
Sonnet 5.5, 2026-12-04. About 887 App Store reviews read by script (iTunes RSS, US storefront, most-helpful and most-recent, pages 1-10) across 6 War apps, plus 11 pages opened or fetched. About 14 searches and fetches. Google Play review text could not be reached (see Not reached).
Tallies are keyword counts over title plus text, not hand coding. Expect roughly +/-15% on each. Rigged and length counts were spot-read and hold up; "boring" and "praise" are looser.

## Findings
F1. Review sample is dominated by one old app: War Free (id317204423) gives 750 of 887 reviews, 90% written 2009-2013. Newer apps give 5-44 reviews each. Treat the themes as the genre's constant complaints, not as 2026 opinion. (pattern, S1-S7)
F2. "Rigged / the computer always wins" is the top complaint by far: 103 of 887 reviews (12%) and 74 of the 229 reviews rated 1-2 stars (32%). In War Free, 63 of 168 negatives (38%). Same complaint on every app, including 2024-2026 ones. It is pure luck, so this is perception: streaks, losing aces in a war, "same card 7 times". (pattern, S1-S7)
F3. Length: 55 reviews (6%) mention it, 27 of them in 1-2 star reviews (12% of negatives), and 21 in 4-5 star reviews. Words used: "takes forever", "never ends", "endless", "drawn out". It is a real but split complaint; some players like it ("I like that it takes a while for a winner"). A 2026 review still says "takes too long to end". (pattern, S1, S3, S5)
F4. Players who finish long games ask for a limit: "Needs a time limit for more excitement" (2012). A paid Pro upgrade ($1.99) in one 2024 app adds a "preview-two" mode a reviewer says "makes games shorter, akin to bumper bowling". Nobody asked for more than that. (some, S1, S2)
F5. Endless back-and-forth loops are blamed on the algorithm, not on luck: two apps (2018-2019) say the game "goes back and forth endlessly" or is "played in a manner to make games last longer". This matches War's known deck-order loops, and the pot-shuffle already built here addresses it. (some, S3, S4)
F6. "No decisions" is the second top complaint: 104 reviews (12%) say boring, pointless, no skill, "all you do is tap". 50 are 1-2 star. But the same fact is the praise: "calming tap game", "relaxing", "something for my hands". 297 reviews (33%) praise simple, relaxing, nostalgic play. Both camps accept it is luck. (pattern, S1, S2, S3, S5)
F7. Players are asked or ask for choice: 2 reviews want to "pick my own cards" or "choose" (2019), one wants "gameplay variations", one a dungeon-themed War. Weak. Choosing is how real-card War differs from apps. (single, S4, S3)
F8. Wanted extras, by count: more players or pass-and-play 20-ish mentions (3-4 players, "play with a friend"), different deck designs / card backs 27 (mostly cosmetic praise or wishes), sound/music 12 (mostly "good sound", 3 want more), stats/streaks/history only 9 and mostly unrelated hits (<5 real asks). Nobody in 887 reviews asks for stats or saved settings in so many words. (pattern for multiplayer, some for cosmetics, weak for stats, S1-S5)
F9. Ads: 31 mentions overall (4%). In no-ads apps it is praise ("no ads to interfere", 14 of 40 reviews in the "No Ads!" app). In ad-supported apps it is a 1-star trigger ("two dozen ads popped up", "ad pops up mid-game"). "No ads" is a selling point. (pattern, S2, S3, S6)
F10. Crashes and bugs: 21 reviews, 18 of them 1-2 star, concentrated in one 2018-2019 app (9 of 32 negatives: "exits out every time I get a war"). A bug in the war branch kills reviews. Also one 2013 review: closing the app resets the game, and one 2010 "resume game" bug. (some, S3, S1)
F11. Speed: 28 mentions. Complaints are "slow", "speed options made not a lot of difference" (via search result, not opened), and "game is slow". Praise: "way faster than real cards". Speed control is valued but weak speed settings are noticed. (some, S1, S3)
F12. Audience in the text: kids, grandparents and nostalgia show up in 60 reviews (7%), almost all 4-5 star: "first game my grandchildren pick", "used to play War with my grandpa", "I can let my son play with me". Teachers/math: 0 mentions. (pattern for family, none for math, S1, S6)
F13. Defenders push back on critics in the reviews: "Of course it's mindless, IT'S WAR." The game's identity is luck; players who want strategy leave. (some, S1)
F14. Landscape and big cards earn praise in the 2024 app ("cards are larger than portrait view"). (single, S2)

## Candidates
- Keep the round cap with overtime (B1): matches F3 and F4. Someone asked for a time limit and one paid app sells shorter games. exists as plan.
- Make the cap and "shorter game" visible and optional in the rules menu: B5 variants. exists as plan; F3 shows length is split, so an option fits better than forcing it.
- Show luck is fair: a small "lead changes / cards won" or per-game note, or a footer line "pure luck; shuffled fairly", to answer the rigged complaint (F2). new. Could be one sentence of copy only.
- Never reorder cards deliberately; keep the shuffled pot (F5). exists.
- Do not add stats, saved settings or streaks on this evidence alone: 0 clear asks in 887 reviews (F8). Keeps "no storage" rule. A session-only tally ("you 3, CPU 2 this session") needs no storage but is untested demand: needs-decision.
- Pass-and-play two humans on one screen: asked about 20 times (F8, F12). new. Not in brief's built list or backlog. Needs-decision.
- Card back / deck theme choices held in memory only (F8, F14): low priority, cosmetic. partly (no themes today).
- Keep no ads and no pop-ups as a feature, and say so on the page (F9). exists (no ads).
- Keep landscape phone card size large (F14). partly (phone layout exists; landscape size not checked).
- Test the war branch hard on touch and keyboard (F10): exists (tests, 100% coverage).
- Do not build a math or classroom mode from this source: 0 mentions (F12).
- Do not build a strategy or card-choice mode as default: players who want it leave and defenders prefer luck (F6, F7, F13). A "choose which card" variant is a maybe for the rules menu only (F7, single).

## Detail
Apps read (App Store US, ids), reviews captured / rating:
- War Free (317204423): 750 captured, 1-5 star counts 108/60/86/137/359. Dates 2009-2026, 313 from 2012, 247 from 2011.
- War card game - No Ads! (6471267698): 40 captured, 5 negatives (1: 5, 3: 1, 4: 2, 5: 32), 2024-11 to 2026-11. Pro $1.99.
- War Card Game for Two Players (997498692): 44, 18 five-star and 17 one-to-two-star, 2016-2025. Description: "No ads (really!)" is the sibling app wording; this one is "Classic 2-player".
- War - Fun Classic Card Game (946926238): 37, 28 one-star, 2015-2023. Ads, crash, endless loop.
- CardGames War (1384083711): 6, 4 one-star about "AI wins like 98% of the time". 2019-2024.
- War Card Game Online (1615531717): 5; Casino War (1517310141): 5. Too few to count.
- Cards Battle - War Card Game (1435696648): listing only, 0 reviews. Lists 2 timed modes of 3 minutes (S8) per the search result; lookup text shows vs AI and hot-seat (pass-and-play) modes.
- Whole sample: 887 reviews, 229 rated 1-2 stars, 497 rated 4-5.

Theme counts, all 887 (all / in 1-2 star / in 4-5 star):
- rigged, always wins, cheat, stacked: 103 / 74 / 16
- length (forever, endless, too long, time limit): 55 / 27 / 21
- boring, pointless, no skill, tap only: 104 / 50 / 36
- ads: 31 / 13 / 18
- multiplayer words (incl. "friend", "pass", so over-counts): 51 / 5 / 39; real asks for more players or for pass-and-play about 20
- stats (statistic, track, streak, high score, save, resume): 9 / 2 / 3
- speed, animation, auto: 28 / 7 / 17
- sound, music, volume: 12 / 1 / 8
- crash, freeze, bug: 21 / 18 / 3
- deck design, theme, graphics: 27 / 7 / 17
- praise words (relax, simple, nostalgia, classic, fun): 297 / 42 / 234
- kids, grandchildren, family: 60 / 5 / 53

Weighing voices: all reviews are one-off app-store ratings; none show hours played. Long-term voices are the "had the game for years" ones: one 2015 reviewer who loved it for years now says "95% chance the cpu will win" (reads as a streak perception, since the app does not change).

Quotes (verbatim, short):
- "This game is rigged for u to lose" (2019, S1)
- "takes forever, and both sides can bounce back from what seems like grim defeat" (2010, S1, defender)
- "Needs a time limit for more excitement." (2012, S1)
- "Seems to never end." (2012, S1)
- "takes too long to end" (2026, S1)
- "Calming tap game" (2026, S2 title) and "When I just need something for my hands" (S2)
- "I used to play War on cards with my grandpa" (2026, S2)
- "no ads to interfere" (2026, S2)
- "an endless back and forth" (2018, S3)
- "I want to pick my own cards." (2019, S4)
- "Would love to see some gameplay variations" (2015, S3)
- "different deck designs" (2026, S1)
- "Love the animation as well" (2011, S1)

Disagreements: War is accused both of being rigged (F2) and, by others, of being plain luck ("I saw alot of reviews about an impossible 2 player experience. On my first play through I won", 2011). I believe luck: the page's simulator shows about 50% and these apps cannot be audited either way. Even a fair game gets this review, so the answer is communication, not code.
Length: critics and praisers are in near-equal numbers (27 neg vs 21 pos). A forced cap risks the people who like long games, so make it a rule, not a surprise.

Other evidence read:
- Shorter-game house rules (S9): timer, half deck, single suit, no face-down card, fixed-round scoring. Site is low-quality; used only as the list of variants players use, not as evidence of demand.
- A search summary of Google Play listings (not opened, so not counted): a few "rigged" complaints and a developer adding timed modes for length. Mark unverified.

## Not reached
- Google Play review text for all War apps: pages return JS shells (about 1.3 MB with ratings but no review bodies); WebFetch returns only the title. Want: the same theme tally for Android (ratings seen: com.leaflock.drunkard 3.2 from 543, com.war.game 3.6 from 132, com.radefffactory.cardsbattle 3.4 from 201, com.myGame.war 3.5 from 73).
- Reddit: search returned no thread. Want: r/boardgames or r/cardgames threads on shortening War.
- Steam app 2225300 and toucharcade thread 309192, itch.io posts: appeared in search, not opened.
- Web game pages with comments (solitaired War, etc.): not opened.
- Counts here are US App Store only, and the RSS gives at most about 500 per sort order, so older War Free reviews beyond that are not read.

## Sources
S1. https://itunes.apple.com/us/rss/customerreviews/page=1/id=317204423/sortby=mosthelpful/json (pages 1-10 and mostrecent) - War Free reviews, 750 read - 2009-2026 - 2026-12-04
S2. same pattern, id=6471267698 - "War card game - No Ads!" reviews, 40 read - 2024-2026 - 2026-12-04
S3. same pattern, id=946926238 and id=1384083711, id=1615531717, id=1517310141 - four smaller apps, 53 read in all - 2015-2026 - 2026-12-04
S4. same pattern, id=997498692 - War Card Game for Two Players, 44 read - 2016-2025 - 2026-12-04
S5. https://apps.apple.com/us/app/id6471267698 - listing, Pro $1.99, no ads - n/a - 2026-12-04
S6. https://itunes.apple.com/lookup?id=6471267698&country=us and id=6484402446 - listing text - n/a - 2026-12-04
S7. https://itunes.apple.com/search?term=war+card+game&entity=software - app ids, ratings counts - n/a - 2026-12-04
S8. https://apps.apple.com/us/app/id1435696648 - Cards Battle listing, timed modes (seen via search summary and lookup, listing page itself not opened) - n/a - 2026-12-04
S9. https://rarepike.com/war/quick-variants/ - shorter-War variants list - n/a - 2026-12-04
S10. https://play.google.com/store/apps/details?id=com.leaflock.drunkard (and 4 other ids above) - ratings only - n/a - 2026-12-04

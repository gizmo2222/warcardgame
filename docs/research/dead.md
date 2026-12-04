# dead
Sonnet 5.5, 2026-12-04. Pages opened: 4 (WebFetch), plus 15 App Store RSS pages (420 unique reviews of one app), 1 HN query. Searches run: 6 (incl. 1 failed site:reddit.com).

## Findings
F1. Of 420 US App Store reviews of "War Free" (Optime, 2009-2026), 46 (11%) call it boring/no-skill and 27 (6%) say it never ends or takes too long; 134 (32%) praise it as a time-killer/fun. Length is the top real complaint, boredom is mostly accepted as the genre. pattern (S1, S5, S6)
F2. "Rigged / stacked / computer always wins" is the loudest complaint: 34 reviews mention cheating/unfairness, 21 of them 1-2 star (of 93 low-star reviews, 23%). It is luck-only, so these are perception, but players read streaks as cheating. pattern (S1)
F3. Defenders say length and no skill are the game itself ("supposed to be a game that passes time"). Complaint about length is partly about the app not letting you finish a session. some (S1)
F4. Ads: only 4 of 420 mention ads (3 low-star); crashes/won't open 10 (5 low-star); old-version breakage ("needs update", no longer opens) 6. Ads annoy when they interrupt mid-game, but are not the main driver here. some (S1)
F5. The app itself is a zombie: last release 1.45 on 2017-01-13, 1 rating in the AU store, yet still gets reviews through 2026, newest 2026-09-28 "fun, it just takes too long to end". Abandoned simple War apps persist because demand is steady. single (S1, S2)
F6. Requests seen in War Free reviews: win/loss record (1-2 reviews), 2-player (20 reviews mention it, mostly praise), different deck designs (2026), speed options that actually differ (2013 complaint that slow/fast barely differ). some (S1)
F7. Deck integrity bug report: game "randomly adds cards" to the deck after leaving and returning (2025). Persisted state with no validation can corrupt. single (S1)
F8. Why casual card and game apps die: platform death, not players. iOS 11 (2017) stopped launching 32-bit apps; Sword & Poker 2 removed after developer closure; Taito ended 5 apps for the same reason. pattern (S3, S7)
F9. Facebook/Flash era: FarmVille shut 2020-12-31 with Flash end of life; also fell on retention (farms too cumbersome, DAU ~a tenth of peak, notification change cut engagement by over a third) and failed iOS/web merge. Platform plus retention. some (S4, S8)
F10. Card Wars / Card Wars Kingdom (Cartoon Network) closed Dec 2019 - Jan 2020 despite ~4.5 stars; players had called them grindy unless paying; publisher gave no reason. Monetized-card apps die when IAP stops. single (S9)
F11. A single-file HTML page with no dependencies avoids the main death causes found (store delisting, 32-bit/OS cutoffs, Flash, server shutdown). single (inference from F8-F10)

## Candidates
- Keep the page dependency-free, no server, no plugin: this is what survives (F8-F11). exists.
- Make "finish the game" easy: B1 round cap with overtime and a skip-to-end/fast-forward; length is the top real complaint (F1, F3, F5). partly (cap and speed slider planned; Auto Play exists).
- Short copy near results explaining it is a fair shuffle and the game is luck-only; show streak/round stats at game end (e.g. longest war) to defuse "rigged" (F2). new, low cost. Needs-decision if it stores anything.
- Speed slider must visibly change pace (B3) (F6). planned.
- Win/loss record across sessions is requested only weakly (1-2 of 420); do not relax the no-storage rule for it (F6). 
- Two-player pass-and-play: mentioned and praised in 20 reviews (F6). new, needs-decision.
- Alternate card-back or deck designs requested once (2026) (F6). new, low priority.
- Do not add ads or interstitials: interrupting a flip is the one ad complaint with teeth (F4). exists (no ads).
- Do not persist and restore mid-game state: an old app corrupts decks that way (F7). exists (no storage).

## Detail
War Free (id 317204423, Optime Software, version 1.45, 2017-01-13): pulled sortby mosthelpful and mostrecent pages 1-5 each (500 rows, 420 unique). Ratings: 5-star 207, 4 73, 3 47, 2 36, 1 57 (mean about 3.8). Review years: 2012 192, 2011 80, 2013 38, 2010 30, 2009 28, 2014-2026 about 52 total. Skewed to early years, so complaints reflect 2009-2013 iPhone play. Theme tallies are keyword counts, so they overlap and undercount: boring/no-skill 46 (15 low-star); endless/long 27 (10); time killer/fun 134 (18); kids/nostalgia 43 (5); cheat/unfair 34 (21); two-player/online 20 (5); speed/auto 11 (4); crash/glitch 10 (5); stats/record 6 (3); ads 4 (3).
Version history (S2): 1.04 added launch video ads (2009); 1.20 added a Remove Ads button (2011); an older fix list is not visible.
Quotes: "It's supposed to be a game that passes time" (S1, 2012-01). "Good time waster" (S1, 2009-11, takes forever). "keeping record of players' wins and losses would be a plus" (S1, 2012-06). "takes too long to end" (S1, 2026-09).
Other War apps looked for: "War | Card Game" (id 6484402446) returns 1 review; "Cards Battle - War Card Game" (id 1435696648) returns none via RSS. Too thin to tally.
Not found: any named Flash or Facebook War game shutdown. Searches only returned FarmVille coverage. Do not claim one existed.
Reddit: site:reddit.com search returned no reddit threads.
HN: "war card game" stories are dev showcases (React, Haskell, a poker/War hybrid 2024) with 1-4 points; no demand signal.
iOS purge counts conflict: about 50,000 apps tied to abandoned-app cleanup (9to5Mac via search summary), 180,000+ 32-bit apps remaining (Sensor Tower, via summary). I did not open those pages, so treat as leads.

## Not reached
- https://mspoweruser.com/cartoon-network-adventure-time-card-wars-kingdom-shutting-down - 403; F10 rests on a search summary only.
- Google Play War apps - not tried; want review tallies for 3 top War apps.
- Wayback captures of dead War sites - not tried; want a dead Flash War page and its comments.
- Reddit threads on War apps being boring or too long - search did not surface any.
- https://tidbits.com/2017/07/17/the-problem-with-abandoned-apps/ and https://sensortower.com/blog/ios-11-incompatible-apps - not opened.

## Sources
S1 https://itunes.apple.com/us/rss/customerreviews/page=1..5/id=317204423/sortby=mosthelpful|mostrecent/json - App Store reviews, War Free - 2009 to 2026 - 2026-12-04
S2 https://apps.apple.com/au/app/war-free/id317204423 - listing, version history - v1.45 2017-01-13 - 2026-12-04
S3 https://www.pocketgamer.com/articles/061984/gone-but-not-forgotten-11-games-pulled-from-the-app-store-before-their-time/ - pulled App Store games - undated - 2026-12-04
S4 https://productmint.com/what-happened-to-farmville/ - FarmVille shutdown causes - undated - 2026-12-04
S5 https://hn.algolia.com/api/v1/search?query=war%20card%20game&tags=story - HN search - 2026-12-04
S6 https://apps.apple.com/us/app/id6484402446 - War | Card Game listing (RSS, 1 review) - 2026-12-04
S7 search summary of macrumors.com/2017/09/18/ios-11-no-32-bit-app-support/ and a Japanese itmedia column (Taito) - not opened
S8 search summaries of pcgamer/engadget FarmVille shutdown pieces (Flash and Facebook end 2020-12-31) - not opened
S9 search summary of mspoweruser Card Wars shutdown (2019-12 to 2020-01) - page 403

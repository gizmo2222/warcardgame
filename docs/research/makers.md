# makers
Sonnet 5.5, 2026-12-04. About 24 pages opened (several via a summarising fetch tool, so counts and quotes below are the fetch tool's tallies, not mine), 14 searches. Brief questions 4 and 5.

Honest summary: there are almost no postmortems, devlogs or Show HN posts by people who built War itself. Search found none. What exists is store listings, release notes, a few GitHub READMEs, and a handful of adjacent card-game devlogs. Findings are thin and say so.

## Findings
F1. No maker postmortem of a War clone surfaced on HN, itch.io, dev.to, Medium or Game Developer in about 10 targeted searches. War is built as a tutorial exercise (Udemy/Packt courses, GitHub repos, a student PDF), not shipped as a studied product. Strength: pattern (S1-S4, S18). The absence is itself the finding.
F2. The one recurring complaint about War apps is "rigged" or "the AI wins": 6 of 44 reviews (S11), 6 of 40 (S12), 10 of 37 (S14) name it. War has no AI, so this is perception of luck and of shuffling ("deck not reshuffled", "Shuffle the cards so I can win"). Strength: pattern (3 feeds, 121 reviews, about 22 mention it). Largest single negative theme next to ads and crashes.
F3. Ads are the other big complaint on ad-funded War apps: 7 of 44 (S11), 7 of 37 (S14), 2 of 5 (S15). A no-ads War app got 15 of 40 reviews praising "no ads" and 32 of 40 five-star (S12). Its own listing leads with "No ads (really!)". Strength: pattern (S11, S12, S14, S15, S9). Ad-free is a selling point makers lead with.
F4. Crashes and freezes dominate the old, abandoned apps: 16 of 37 reviews on a 2020 app (S14), 1 of 44 on a live one (S11). Not relevant to a static page except as a sign of why the dead ones died. Strength: some (S11, S14).
F5. Game length is mentioned but rarely: 2 of 44 (S11), 2 of 40 (S12), 1 of 37 (S14), 1 of 5 (S15). Where it is, one says "too long" and others praise short games. Other apps make it a feature: a 3-minute timed mode where most cards wins (S8), a "Quick" preview mode (S12), "Instant War" mode (S9 release notes), a hand cap of 12 (S17, a different game). Strength: some. Length is a smaller complaint in the wild than in the brief's framing. Boredom shows up instead ("Boring bc all you do is tap", "gets boring really fast").
F6. Endless games are a real mechanism, not just a perception. Fixed-order return of won cards can loop forever (one simulation: 11.6% of games never finished; another claims 1 in 6) (S5, S6). Shuffled return provably terminates; a 52-card game averages about 400 rounds, median 300, max 3,752 (S7). Makers of student projects cap at 1000-3000 rounds (S5). Our build (shuffled pot, median about 200, longest 2667) is consistent with this. Strength: pattern (S5, S6, S7, S19).
F7. Makers' own pitch for a zero-decision game is "relaxation, pure chance": Forge War says so and adds speed controls, auto-play and stat tracking "to keep it engaging" (S10). Other War makers add choice: spell per round (S13), gold and armies (S16), 2/4-player, 32- or 52-card deck and face-down count settings (S9, S8). Strength: some (S8, S9, S10, S13, S16).
F8. Common maker feature set across live War apps: vs computer plus same-device 2-player (S9, S8), configurable deck size and face-down count (S9), end-of-game stats including duration (S9), themed decks as paid cosmetics (S20), speed slider and auto-play (S10, S21). Our page has speed, auto, no two-player. Strength: pattern (S8, S9, S10, S20, S21).
F9. Kids and family are the audience makers and reviewers name: "grandparent playing with a grandson" (S11), 4 of 40 mention family or teacher (S12), "help young kids" (S20), a teacher context (S12). HN commenters call War the textbook no-choice kids game and a good teaching example (S22). Strength: pattern (S11, S12, S20, S22).
F10. HN commenters, when War comes up, say it has no choices and the result is fixed at the deal; one reports the thrill of a single win faded to disappointment; another says it "can drag on" (S22). Strength: some (10 comments, mostly incidental). A zero-agency game needs its own reasons to feel good.
F11. Adjacent makers on simple card games: players ignore long instruction pop-ups, so teach by a short goal line and click-around (S23); keep rules simple because players skip rules they do not understand (S24); an AI "only needs to appear intelligent" (S25). Strength: single each, different games. Weak for War.
F12. Math War is a teacher staple with many printed variants (addition, subtraction, multiplication, work mat) (S26). No maker of a digital Math War was found. Strength: single source family; this is the question 2 angle, not a maker finding.
F13. Disagreement: ad-free apps still draw rigged complaints (S12, 6 of 40) so ad removal does not fix perception. The apps with good scores (4.5+) are mostly the simple ones; the scores are driven by a few hundred ratings (S9 listing: 938 ratings, 4.48).

## Candidates
- Show the shuffle: a short "pot shuffled into the bottom" note or visible shuffle at round end, to answer the "rigged" perception (F2, F6). Partly exists: the rule is built, the message is not checked.
- Keep it ad-free and say so on the page (F3). Exists (no ads); a one-line statement may be missing.
- Round cap with overtime is supported by what makers do (F6, F5). Exists as B1; keep cap at 500 to 1000. Do not copy the 3000-round student cap.
- Offer a short game option, not just a cap: a timed or fixed-rounds mode as other apps ship (F5, F8). Partly covered by B5 rules menu; consider adding "first to N rounds" or a half deck as a variant. Needs-decision.
- Same-device two-player (pass-and-play) is the commonest extra in live War apps (F8, F9). Not built. Low cost: no AI, no storage. Candidate for the rules menu.
- Game-end stats limited to this game (rounds, wars, longest war) with no saving, as S9 does at game over (F8). Partly: round counter exists; game-over summary content not checked. No storage needed.
- Deck-size option (32 vs 52) and face-down count are simple, known variants in live apps (F8). Feeds B5 menu.
- Do not add choice mechanics (spells, gold, armies) to the base game (F7): those makers build a different game; keep War as a relaxation game.
- Do not add paid or cosmetic themes (F8, S20) - conflicts with no-storage and free; a colour-scheme choice at most.
- Do not pop up instructions (F11); a one-line goal and aria text suffice. Exists in spirit.
- Consider a visible "Fast forward / skip to end" for auto play beyond the 10x slider (F5, F10). Partly: slider exists (B3 improves it). Needs-decision.

## Detail
### Searches that found nothing on War makers
- "I built a war card game postmortem": returned only unrelated itch.io postmortems (Love Is War, Abbot's Gambol, Royal Match). No War clone.
- "Show HN war card game browser": no Show HN. Repos only: RolbitDev/War-web, ezzylan/WarCardGame, zachstence/war, a CodePen-like gist. Not opened beyond War-web.
- HN API, query "war card game": 22 matches; only relevant ones are Variables War (78 pts, 26 comments, 2018, a CS card game for kids, S27), a 2014 React War post (404 on open), a 2013 Haskell War, a 2024 poker-plus-war bidding game (S28). None is a War postmortem.
- dev.to/Medium infinite-loop search: no articles; only courses and repos.
- Google Play changelog searches (two): Play listings did not come up. Not reached.

### Store data (Apple, US, 2026-12-04, via iTunes search and review feeds)
War apps and what the maker says (S8 search result, S9 to S21):
- War Card Game for Two Players (Andre Castany, first release 2015-06-03, 5.1.0 2026-11-14, 938 ratings 4.48): vs CPU or same-device 2-player; 32/52 deck; card distribution; face-down count; end screen with winner, duration, statistics; ads with IAP to remove. Latest note: smoother menus and sounds. (S9)
- War card game - No Ads! (Fortuisoft, 1.1 2024-10-26, 159 ratings 4.55): "dark table color for the Pro version". Reviews 40: 32 five-star, 5 one-star, "no ads" praise 15, rigged 6 (1 positive fairness). (S12)
- War Card Game Online / War: Strategy Card Game (Ironjaw, 107 ratings 4.45): notes add Instant War, Casino War offline, level system, store, Remove Ads. Reviews fetched: 5 only (2x5, 1x4, 2x1; ads 2). (S15)
- War Free (Optime, 124 ratings 4.21, last update 2017-01-13): release note only "Updated for iOS 10". (S8)
- War - Fun Classic Card Game (Aparato, 30 ratings 1.97, last 2020-01-31): 37 reviews, 28 one-star; crashes 16, rigged or endless 10, ads 7, deck not reshuffled so never ends 1. This is the dead-app pattern. (S14)
- WAR! - Card Game (2 ratings), The War - Card Game (0 ratings; 2/4 players, double tap or swipe, "infrequent ads"), CardGames War (16 ratings 3.31), Cards Battle (3 ratings; AI or hotseat, 3-minute timed mode, ads, no accessibility listed). Tiny samples. (S8, S18)
- War | Card Game (Matthew Wood, 2024-04): $0.99 theme decks, Game Center, no data collected, 1.0 to 1.2 in 4 days. (S20)
Tallies (fetch-tool counts, small samples; first page of the feed only):
| Feed | Reviews | 1-star | Ads neg | Rigged | Length | Simplicity praise |
|---|---|---|---|---|---|---|
| Two Players (S11, 2016-2025) | 44 | 14 | 7 | 6 (+2 randomness) | 2 | 4 |
| No Ads (S12, 2024-2026) | 40 | 5 | 0 (15 praise no ads) | 6 | 2 | about 5 |
| Fun Classic (S14, 2015-2020) | 37 | 28 | 7 | 10 | 1 | 2 |
| Online (S15, 2025) | 5 | 2 | 2 | 0 | 1 | 3 |
Short quotes: "Way too many ads." (2024-05, S11); "Boring bc all you do is tap." (2023-03, S11); "the ai player had all the high card" (2026-08, S12); "Shuffle the cards so I can win!" (2026-06, S12); "Great game to play while waiting on flights" (2024-11, S12); "Love the simplicity of this classic game." (2015-01, S14).
Who: invested long-term users cannot be separated here (Apple feeds give no playtime). No developer replies appeared in any feed.

### Browser makers
- RolbitDev War-web (S21): vanilla HTML/CSS/JS, auto-play with speed slider, flip animation, Space key, 3 face-down plus 1 up, winner collects table. README says nothing on length or caps. Same shape as ours.
- Forge War (S10): speed controls, auto-play, card counts, stat tracking, "about 250 turns typical", loses the war if fewer than four cards. "Pure chance, for relaxation".
- War of Mages (S13): itch.io HTML5, Godot; spell per round; autoplay speeds on keys 1-4 and a cycle button; no comments on the page.
- Rogue's War (S16 devlog): deck-builder inspired by War; "many QoL upgrades" with no reasons given.

### Length math (makers' side)
- Arxiv (S7): 50,000 simulated games of 52 cards, classic war mean 397 rounds, median 302, max 3,752; coin-flip ties mean 628. Wars shorten games. Our own median about 200 is lower because the pot shuffle and 3-down rule differ; plausible, not contradictory.
- Fixed-order returns can cycle (S5, S6, Wikipedia S19). A shuffled return (ours) terminates in theory.

### Adjacent makers
- Pile-Up Poker (Game Developer, S23): dropped big instruction pop-ups; the first version "too dense" hurt retention more than depth helped.
- Tyrant (Game Developer, S30): short games under a couple of minutes make "one more game" easy; randomness players complain about, but "deep down they love it".
- Abbot's Gambol (itch.io, S25): about 15-minute games; "AI only needs to appear intelligent"; most players lose their first or second match then win most later ones.
- Royal Match (itch.io, S24): spoilsports and unclear rules break games; keep rules simple.
- Balatro feel claims (juice, layered effects) came only from search snippets and a critic; both full interviews failed to open or were headline-only. No evidence on animation speed settings, so F-level claims on juice are not made.

### Question 5 (who plays)
Reviews and listings: kids, parents and grandparents (S11, S12, S20), airport and waiting-time players (S12), teachers and classrooms via Math War (S26). HN: programming-exercise for kids and no-choice teaching game (S22). Same-device 2-player is common in apps (S8, S9, S18). More than 2 players: only The War - Card Game (2 or 4) (S18) and Wikipedia mentions 3-4 player versions (S19).

## Not reached
- biesnecker.com/2014/10/21/building-a-card-game-war-in-react/ (404): wanted a maker's lessons on War in React (HN 4 points).
- towardsdatascience.com/simulating-the-card-game-war-ebafb4462a6a (403): wanted game-length distribution; used the arxiv paper instead.
- apps.apple.com/us/app/id969482997 Spoken WAR (404 in fetch): wanted accessibility and sound features.
- Google Play listings and changelogs for War apps: searches did not surface them.
- Reddit r/gamedev, r/webdev, r/WebGames threads: search turned up none; direct Reddit was not tried (known 403).
- Balatro interviews (toucharcade 403; gamesradar headline only): wanted animation-speed and juice statements.
- Page 2 and later of the Apple review feeds; Two Players' mosthelpful feed returned no entries.
- Not done: 4-player/pass-and-play makers beyond listings; ads-backlash postmortems (none found); War apps' Steam pages.

## Sources
S1 https://itch.io/devlog/756244/lessons-learned-making-a-digital-card-game-abbots-gambol.amp - search hit, postmortem list - n/d - 2026-12-04
S2 https://www.packtpub.com/product/a-javascript-war-card-game-project-from-scratch-video/9781789809459 - course listing (search only) - n/d - 2026-12-04
S3 https://github.com/DevMountain/war - tutorial repo (search only) - n/d - 2026-12-04
S4 https://www.udemy.com/course/javascript-project-cardgame/ - course listing (search only) - n/d - 2026-12-04
S5 search-result summary for infinite War (github student projects with 1000/3000 caps; arxiv 1007.1371 "On Finiteness...") - 2026-12-04 (summary only, pages not opened)
S6 https://towardsdatascience.com/simulating-the-card-game-war-ebafb4462a6a/ - 11.6% never-ending claim, from search summary only; page 403 - n/d - 2026-12-04
S7 https://arxiv.org/html/2302.03535v2 - paper on length of War, simulations - 2023 - 2026-12-04
S8 https://itunes.apple.com/search?term=war+card+game&entity=software&country=us&limit=15 - app listing data - live - 2026-12-04
S9 https://itunes.apple.com/lookup?id=997498692&country=us - War Card Game for Two Players listing - live - 2026-12-04
S10 https://echoforge-arcade.pages.dev/games/forge-war/ - browser War game page - n/d - 2026-12-04
S11 https://itunes.apple.com/us/rss/customerreviews/page=1/id=997498692/sortby=mostrecent/json - 44 reviews 2016-2025 - 2026-12-04
S12 https://itunes.apple.com/us/rss/customerreviews/page=1/id=6471267698/sortby=mostrecent/json - 40 reviews 2024-2026 - 2026-12-04
S13 https://toastyburk.itch.io/war-of-mages - itch.io War with spells - n/d - 2026-12-04
S14 https://itunes.apple.com/us/rss/customerreviews/page=1/id=946926238/sortby=mostrecent/json - 37 reviews 2015-2020 - 2026-12-04
S15 https://itunes.apple.com/us/rss/customerreviews/page=1/id=1615531717/sortby=mostrecent/json - 5 reviews 2025 - 2026-12-04
S16 https://thesocialzombie.itch.io/rogueswar/devlog/1037137/beta-v03-released-the-qol-update - Rogue's War devlog - n/d - 2026-12-04
S17 App Store release note for Hounds of War (id 6837132139), via S8 - 2026-11 - 2026-12-04
S18 https://apps.apple.com/us/app/id6443624002 and https://apps.apple.com/us/app/id1435696648 - two small War apps - live - 2026-12-04
S19 https://en.wikipedia.org/wiki/War_(card_game) - rules, length, infinite - live - 2026-12-04
S20 https://apps.apple.com/us/app/id6484402446 - War | Card Game listing - 2024-04 - 2026-12-04
S21 https://github.com/RolbitDev/War-web - browser War README - n/d - 2026-12-04
S22 https://hn.algolia.com/api/v1/search?query=%22card%20game%20war%22&tags=comment&hitsPerPage=30 - HN comments mentioning War (ids 1505808, 2457694, 23813632, 38255317, 46259115, 48299618) - 2010-2026 - 2026-12-04
S23 https://gamedeveloper.com/design/how-pile-up-poker-survived-cancellation-to-become-a-puzzmo-hit - postmortem-style article - n/d - 2026-12-04
S24 https://itch.io/devlog/115062/3-lessons-from-designing-my-first-card-game.amp - Royal Match lessons - n/d - 2026-12-04
S25 https://mrmeowmurs.itch.io/abbots-gambol/devlog/756244/lessons-learned-making-a-digital-card-game-abbots-gambol - devlog - n/d - 2026-12-04
S26 search results (Scholastic, OISE Toronto, Games for Young Minds, Manitoba): Math War variants - n/d - 2026-12-04 (summary only, pages not opened)
S27 https://hn.algolia.com/api/v1/items/18081212 - Show HN Variables War, 78 points - 2018-09-26 - 2026-12-04
S28 https://hn.algolia.com/api/v1/items/42413762 - Show HN style post, poker plus war bidding game - 2024-12-14 - 2026-12-04
S29 https://ashwoodgames.itch.io/war-dealux/devlog/763136/dev-log-polishing-final-features - War Dealux devlog (bug fixes only) - n/d - 2026-12-04
S30 https://gamedeveloper.com/design/an-ode-to-war-metal-tyrant-s-game-design - Tyrant design article - n/d - 2026-12-04

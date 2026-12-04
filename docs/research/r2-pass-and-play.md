# r2-pass-and-play
Sonnet 5.5, 2026-12-04. About 40 tool calls; about 28 pages opened (App Store listings, Wikipedia, pagat x2, Helpshift rules page, 148apps review, itch.io pages, vipgames); 8 searches; iTunes review RSS pulled for 6 apps (reviews only exist for 3 of them, 88 + 74 + 12 + 10 reviews). PullPush returned off-topic recent posts for every query (the q filter did not narrow), so no Reddit evidence this round.

## Findings
F1. Same-device two-player is the commonest extra in live War apps: War Card Game for Two Players (938 ratings, 4.48), Simply War! (iPad, $19, "pass-and-play"), Cards Battle ("HotSeat"), Leaflock (hotseat vs Android), War Free (1 or 2 player), My First Card Game War (2 players), The War - Card Game (2 or 4 players). Strength: pattern (S1, S2, S3, S4, S5, S6, S7).
F2. How it works in a zero-decision game is almost never explained on store pages. Two shapes appear: (a) each player gets a screen half or own deck and taps their own card, then both reveal (Duckie Deck Card Wars, S9; "double tap or swipe", S7), (b) one shared Flip tap. The only written rule about hidden info: draw in turn, the second player cannot draw until the first has, only the two latest cards visible (S10, a Belot-site War, 2 players only). Strength: some (S7, S9, S10); listings mostly silent.
F3. Hidden-until-both-have-played is the one design point that makes a turn-taking mode make sense (S10). Without it, the second player sees the first card before choosing to flip, which is pointless but harmless since flipping is not a choice. Strength: single (S10), reasoning mine.
F4. 3-4 player War is an established rule, not a niche: pagat and Wikipedia give 17 cards each for 3, 13 for 4; all flip together, highest takes all; on a tie, every player (not only the tied) plays one down and one up; a player out of cards drops out; last with cards wins. Strength: some (S11, S12; Dice Game Depot via search snippet only).
F5. Only one live app was found offering 4 players on one device: The War - Card Game (2022, Klondike Software, "2 or 4 players", infrequent ads, no ratings, no reviews). Simply War, Cards Battle, Leaflock, CardGames War are 2 only. Plus My First Card Game War lists 2 players in its description and a 2011-era Unity/other app lists 1-3 opponents (against bots). Strength: single for 4-human local (S7).
F6. Reviews do not clearly show demand for local play specifically. In the app that has it (War Card Game for Two Players, 88 reviews read, 22 keyword hits), the multiplayer asks are for online or real person: 3 reviews (2019-08 "play with actual people online", 2019-11 "wish you were actually playing with a real person", 2020-03 "do it against your friends"). Two 5-star reviews call it a 2 player game for family (2019-03, 2022-12 "Great game with the grandson"). The mode exists in that app yet users still ask for people, so it is probably not found or not obvious. Strength: some (S1, S13).
F7. Round-one's "about 20 asks for more players or pass-and-play" is mixed: my reading of the 3 apps with reviews finds only a handful that clearly ask for human-vs-human on one device; most ask for online or friends in general. Treat the 20 as upper bound on demand for local play. Strength: some, contradicts F8 of voice-app-reviews.md in degree.
F8. Who uses it: kids, parents, grandparents, siblings. Evidence is anecdotal: "Play with nieces and nephews all of the time" (War Free 2016), "playing against the computer and my son" (2014), "Great game with the grandson" (2022), 148apps parent review of Duckie Deck (2014, 4.5 stars, "true cooperative play"). Strength: pattern (S1, S8, S9, S13) for family use, weak on counts.
F9. Complaints about two-player in particular: very few. The most repeated complaint on War apps is that tapping is passive ("The only thing the player can do is tap for the next card", My First Card Game, 2011; "you just click through cards", 2019; "no skill involved", War Free). A second human does not fix this; reviews pair "boring" with both modes. Ad complaints are heavier in the apps with 2P (more than two dozen ads while playing with kids, 2016). Strength: pattern (S1, S4, S8, S14).
F10. Money signal: Simply War is $19 (iPad) with pass-and-play as headline; its 1.5 note fixes "sound and haptics in pass-and-play", i.e. a small mode needs polish. Ironjaw's War Card Game Online (4.4, 107 ratings) lists "2 Player Mode" and "Local Multiplayer" but does not say whether it is same device. Strength: single each (S3, S15).
F11. Web: no browser War page found that clearly offers two humans on one screen. Found: Mini Game Planet (CPU only), VIP Games (online matches only; its rules text says War is for two players), GitHub clones with one Space key. The only local-two-human War-like web game found is War Plus (itch.io, Unity HTML5): both players share one keyboard (Q/A/Z/S vs P/L/comma/K) but it is War with abilities, not War. Strength: some (S16, S17, S18); search could not prove absence.
F12. Math War, the classroom form, is played by partners at a desk; I found no digital shared-device version. Strength: single (S19).

## Candidates
C1. Pass-and-play "2 players" switch in the rules menu (B5): each player has own Flip button on their half, hidden until both have flipped, then reveal. New against brief.md (brief lists no two-player). Smallest form below. (F1, F2, F3, F6)
C2. Do NOT build 3-4 player War in this pass. Rules exist (17/13 cards, all join wars) but only one live app has 4 local players, zero reviews ask for it by number, and it needs a new layout for 4 piles and elimination UI. Revisit only if C1 ships and anyone asks. (F4, F5, F7)
C3. Do not build online play, accounts or rooms: conflicts with CSP default-src none and the no-network rule; asks for "real people online" (F6) are not served by C1 anyway. (F6, F11)
C4. If C1 ships, label it on the first screen as a visible choice ("1 player / 2 players"), since an app that has it still got "wish you were playing a real person" reviews. Partly new (menu planned; label wording not). (F6)
C5. Avoid decisions-as-fix: a second human does not make War less passive (F9); keep the zero-decision identity, and leave choice variants (pagat Psychic War etc.) out. Consistent with brief. (F9)
C6. Keep scores in memory only (exists): a two-player session score across rematches is something Simply War added in 1.5; in-memory match score is storage-free and optional. Partly (game-over stats exist; per-session rematch tally does not). (F10)

Smallest form of C1: a menu toggle "Players: 1 (vs computer) / 2 (same device)". In 2P mode there is no CPU label; the Flip button splits into two (one per player zone, large touch targets, stacked top/bottom on phone, with the top zone rotated or not as a later choice). Each tap marks "ready" and keeps that player's card face down; when both are ready both cards flip, the existing battle code runs. Wars: each tap lays the war cards, then one more tap each for the face-up card, or auto-resolve the war with one tap each to keep taps few. Keyboard: one key per player (for example A and L) beside Enter/Space. Auto Play stays off in 2P. No new state beyond two ready flags; the round logic is unchanged, so the coverage and mutation gates need only a few new tests. About 60-120 lines of the page.

## Detail
Store pages opened (date of data as shown by the listing):
- War Card Game for Two Players (997498692, Andre Castany, 2015, v5.1.0 2026-11-14): vs CPU or "the same device"; 32 or 52 cards; card distribution; face-down count; end screen with winner, length, rounds, wars, wins; free with ads, $1.99 removes. Listing does not explain turn flow.
- Simply War! (6756462430, Violet Rome, iPad, v1.0 2025-12-15, v1.5 9 March): vs AI, pass-and-play, Auto-Play; tap anywhere to draw; card balance bar; streak notice every 5 rounds; round history; session score across rematches; no ads or accounts; $19 on the Mexico store; no ratings yet. 1.5 fixed "sound and haptics in pass-and-play".
- Cards Battle (1435696648): vs AI or HotSeat; one 3-minute timed mode (player with more cards wins); 3.0 from 3 ratings; ads and tracking; updated 2025-11-15.
- The War - Card Game (6443624002, Igor Chegodaev, c 2022): "Player vs player", "2 or 4 players", "double tap or swipe", configurable rules, infrequent ads; no ratings.
- War: Strategy Card Game / War Card Game Online (1615531717, Ironjaw, 4.4 from 107): AI, private rooms, "2 Player Mode", "Local Multiplayer", war = 3 down 1 up, first to win three wars; level system, store, coins; 18+ rated. Review 2026-05-02 4 stars: "It gets boring really fast."
- War Free (317204423, 4.2 from 124 in this listing, last update 2017-01): "1 player and 2 player"; 2P not explained. Reviews I read: "Play with nieces and nephews all of the time" (2016), a 2014 mother-and-son one, "can like this with ur friend so class like I do" (2016, classroom use), 2019 "take a pass on this app" (not pass-and-play).
- My First Card Game: War (433602658): kids 0-5, decks of 16, 32, 52; v3.0 improved two-player by adding a button to collect cards after each turn (the winner collects by hand); 3.3 from 6.
- War - Fun Classic Card Game (946926238): 74 reviews read, 8 hits: 2015 "A great way to spend some time with another person while standing in line"; 2016 1-star: over two dozen ads while playing with kids; 2023 2-star: lost first 3 games.
- CardGames War (1384083711): 12 reviews, one 1-star "AI wins like 98%" (2024-09).
- Leaflock com.leaflock.drunkard: search snippet only: "against the android and against the human (hotseat)", six beats ace.
- Duckie Deck Card Wars (148apps review, 2014, $2.99): screen split blue and pink, each player taps own card to the middle where it flips, then both drag to winner; reviewer calls it cooperative family play, no complaints.
- Belot-site rules page (casualino Helpshift): War, 2 players, random starter, second cannot draw before first, only two latest cards visible, bot replaces a timed-out player, rounds to 50 points.
- Rules: pagat war.html (3-4 players, all join wars, last with cards wins; "no strategy"); pagat war_vars (choice variants listed: Psychic War, Push It, Rocky etc; several for more players: Poker War any number, Mom's Bluff 3-5, Trunks 2-6, 5 Man Melee 2+); Wikipedia (17/13 cards; "often played by children"; 10-40 minutes; "theoretically might be infinite").
- iTunes RSS tallies (this round): 997498692: 88 reviews fetched (sortby mostrecent + mosthelpful, duplicates possible), 22 keyword hits, of which clear online or real-person asks 3, 2-player praise 2, "boring/click through" 3, ads 1. 946926238: 74 fetched, 8 hits. 1384083711: 12, 2 hits. 1615531717: 10, 2 hits. Apps 6756462430, 6443624002, 1435696648, 969482997: 0 reviews.
- Length note: Wikipedia 10-40 minutes plus the page's median 200 rounds means a two-person session needs the B1 cap in 2P as well.

## Not reached
- Google Play listings and reviews (Leaflock, DroidVeda, War Card Game by others): pages do not render in WebFetch; wanted review text on local play and its complaints.
- Reddit threads about War apps and pass-and-play: PullPush q filter returned unrelated posts; direct Reddit 403.
- Microsoft Store War app (9n3g370r8dbn): page returned title only; wanted "2 Player Mode" and "Local Multiplayer" wording and reviews.
- itch.io two-player list: 403. mini-game-planet and cardzmania War pages: not opened.
- War Card Game Online's meaning of "Local Multiplayer": not stated on the listing.
- Spoken WAR (969482997): 404 on first fetch, no reviews in RSS.

## Sources
S1 https://apps.apple.com/us/app/id997498692 - War Card Game for Two Players listing - v5.1.0 2026-11-14 - 2026-12-04
S2 https://apps.apple.com/mx/app/simply-war/id6756462430 - Simply War listing, v1.5 2026-03-09 - 2026-12-04
S3 same as S2 (what's new text) - 2026-12-04
S4 https://itunes.apple.com/us/rss/customerreviews/page=1/id=997498692/sortby=mostrecent/json - reviews 2016-2022 - 2026-12-04
S5 https://apps.apple.com/us/app/id1435696648 - Cards Battle listing, v2.6 2025-11-15 - 2026-12-04
S6 https://apps.apple.com/us/app/war-free/id317204423 - War Free listing, v1.45 2017-01-13 - 2026-12-04
S7 https://apps.apple.com/us/app/id6443624002 - The War - Card Game listing - 2026-12-04
S8 https://itunes.apple.com/us/rss/customerreviews/page=1/id=317204423/sortby=mostrecent/json and .../id=946926238/... (War Free, War Fun Classic reviews 2014-2023) - 2026-12-04
S9 http://www.148apps.com/reviews/duckie-deck-card-wars-review/ - parent review of Duckie Deck Card Wars - 2014 - 2026-12-04
S10 https://casualino-jsc.helpshift.com/hc/en/3-belot-bg/faq/3563-how-to-play-war - War rules page of a card app - undated - 2026-12-04
S11 https://www.pagat.com/war/war.html - pagat War rules, 3-4 players - undated - 2026-12-04
S12 https://en.wikipedia.org/wiki/War_(card_game) - 2026-12-04
S13 https://itunes.apple.com/us/rss/customerreviews/page=1/id=1615531717/sortby=mostrecent/json (and 1384083711) - 2026-12-04
S14 https://apps.apple.com/us/app/my-first-card-game-war/id433602658 - kids' War listing with 2011 reviews - 2026-12-04
S15 https://apps.apple.com/us/app/id1615531717 - War Card Game Online (Ironjaw) listing - 2026-12-04
S16 https://vipgames.com/war - online War page - 2026-12-04
S17 https://macjcoding.itch.io/war-plus - War Plus, local keyboard multiplayer - 2026-12-04
S18 https://github.com/RolbitDev/War-web and https://github.com/nuetzi/warCardGame - search snippets only (not opened)
S19 https://www.oise.utoronto.ca/robertson/lesson-plans/war and scholastic Math War - search snippets only (not opened)
S20 https://pagat.com/invented/war_vars.html - War variations list - 2026-12-04

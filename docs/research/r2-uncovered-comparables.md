# r2-uncovered-comparables
Model Sonnet 5.5, 2026-12-04. About 45 tool calls; 27 pages opened (WebFetch), 9 searches, 3 Play page pulls by curl, 1 Play review pull (one app). Round-one notes checked only by grep for these names.

## Findings
F1. The three web pages round one named are now read in full. CardzMania War is a trick-taking-style multiplayer War (2-12, points or rounds, timers, blind toggle), not classic War. gamesvora and playboardgames are close to ours (CPU, auto play, speed, length control). Strength: some. S1 S2 S3
F2. Length controls found on web: playboardgames caps at 50/100/200 battles (more cards wins), gamesvora has a round-limit mode (more cards wins), CardzMania ends by points or rounds plus a 7/15/30/60 s turn timer. All three decide a capped game by card count. None has overtime. Strength: pattern. S1 S2 S3
F3. playboardgames says its standard game is about 250-270 battles and short war (1 down) about 430. Page claim, method not given; contradicts the idea that fewer face-down cards is faster. Strength: single. S3 (also round one S4/S19)
F4. gamesvora saves settings, best scores and statistics in the browser, works offline after first visit, shows a wars-fought counter and card counts. It is the only web War page with stats. We forbid storage. Strength: single. S2
F5. Google Play, com.war.game (DroidVeda, 3.6 stars, 132 ratings, 10K+ installs, ads plus coin economy). Of 46 reviews pulled (25 one-star, 13 five-star): 9 say rigged or "CPU always wins", 5 say the rules are not the real/classic ones (wants unlimited wars, play to the last card), 3 complain about ads (2 tolerate them), 3 about multiplayer/disconnects, 3 about coins/gambling feel, about 6 praise relaxing/simple/nostalgia. Strength: some (one app, 46 reviews). S5
F6. Perceived rigging is the top complaint on Android War apps too: 9 of 46 (com.war.game); 3 of about 8 shown for com.myGame.war (3.5 stars, 73 ratings: "kept getting a 2 card every time it was a war"). Fits round one's 23 of ~100 App Store reviews. Strength: pattern. S5 S6 (+ round one)
F7. Players ask for the opposite of a cap: "Needs to be an option to set the rules to unlimited wars so you have to play until one person has all the cards" and "pure classic mode" (developer reply promises one). One review calls a short version "too short". Strength: some (2 reviews, 1 dev reply). S5
F8. Other Android War apps are thin: Cards Battle (3.4 stars, 201 ratings) has a timed 3-minute mode where more cards wins; Frigate Studios (configurable rules, 2 or 4 players) shows 2.9-3.2 stars and a complaint that ties did not follow the 3-down rule; WAR Cards (19 ratings) is 2-4 players. Strength: single each (listing text from search; Frigate page would not load). S7 S8
F9. Steam has almost nothing: WAR Card Game_uvr (app 2225300, $0.99, Feb 2023, medieval theme, auto play, pause, save/load, spoken voice) has 1 review, a refund at 14 min ("carpal tunnel along with the achievements"). Wagers of War (891950) has 0 reviews. A storesearch for war card game finds no other classic War on Steam. Strength: pattern for "no market". S9 S10 S11
F10. itch.io has roughly 10 browser War clones and none with ratings or useful comments; the only War comment read asked for a card counter, and the author added it (we already have counts). Variants made there: War with abilities (War Plus), multiplayer Royal War, poker/step War. Strength: single. S12 S13
F11. Microsoft Store War apps could not be read beyond the title (War: Fun Card Game by Card Guru Game Studio, free, 2022, online multiplayer; WAR - Grow, free with purchases). No ratings or reviews. Strength: single (search snippet). S14
F12. Ads: CardzMania advertises No Ads/No Sign Up/No Downloads; our page has the same pitch. On Play, ads are the cost of free: banner plus a video ad after every game, with one reviewer kicked out of a game by an ad. Strength: some. S1 S5
F13. Google Play review text is reachable: a plain page fetch (curl, browser user agent) returns about 10 reviews inline; one app's reviews also came from Google's unofficial review RPC (46 reviews). A wider pull was denied by the permission layer, so it is not done. sources.md should list the page fetch. Strength: method note.

## Candidates
C1. Keep an uncapped "play to the last card" choice in the B5 rules menu beside the cap. Players ask for it (F7); every web page that has a cap is capped at 200 or fewer, which cuts off most games (median about 200 rounds). Partly (B1/B5 exist, uncapped option not named). F2 F5 F7
C2. When a cap ends the game, say who wins and why ("more cards"), the rule all three web pages use; add overtime only as our own choice. Partly (B1). F2
C3. Add a wars-fought counter next to the round counter (gamesvora has it; cheap, in memory only). New. F4
C4. Add one plain line that the shuffle is random and fair, with the measured 50% win rate, to answer "rigged". Cheaper than any feature and the most common complaint. New (BALANCE.md exists, page copy does not). F5 F6
C5. Do not add a coin or points economy; reviewers read it as gambling. Never build. F5
C6. Do not add stats or best scores unless Nick relaxes the no-storage rule; only gamesvora has them and no review asks for them. Needs-decision. F4
C7. Check the `high-first-1-down` variant against playboardgames' claim that 1 face-down is slower (F3); our simulator can test it in a minute. Partly (variant planned). F3
C8. Larger-card option: "cards look a little too small" (1 Play review). Partly (phone layout exists; large cards is a brief question). F5 F6
C9. Do not add multiplayer, chat, avatars or timers: CardzMania needs a server and its timer rules exist to force pace in a multiplayer game. Never build in this product. F1
C10. Optional low-cost idea: a visible "pause between wars" is not needed; nobody asked. Skip.

## Detail
CardzMania War (cardzmania.com/War, read 2026-12-04). 2-12 players, solo or Teams. Aces high. Winner of the pile leads. Ties: First Card Wins option, otherwise the second card played wins; there is no war (no face-down cards). No reshuffle or redeal, so this is trick-taking with points. End: point total or number of rounds. Timer Fast 7 s, Standard 15, Slow 30, Very Slow 60 (off only at private tables). Options: Blind, First Card Wins, Winner by value or suit rank, Trump cycling, Double Deck. Claims: no ads, no sign-up, 24K users, 37M clicks, 175 variations, about 30 minutes per game, one praising user review. Page is mostly generic trick-taking text. Cookie notice shown. Lesson: it solves length by ending on points or rounds and by not having wars.
gamesvora War (gamesvora.com/games/war). CPU only, called pure luck. Flip by tap, Space or Enter. Wars: 3 down 1 up, chains; short-handed player plays last card face up. Auto play with speed; round limit (more cards wins); card counts and wars-fought. Saves settings, best scores and stats locally; offline after first visit. Thumbs up/down and share. Sound and ads not stated.
playboardgames War (playboardgames.org/play/war). CPU or friend by room code; click or space; wars auto resolve. War length 3-down or short (1-down). Battle limit none/50/100/200, more cards wins. Speed four steps to Blitz. Typical game about 250 battles; short war about 430 (claim). Anti-loop: captured cards shuffled. No stats, sound or ads text.
Steam: storesearch "war card game" and "card war" gave 17 titles; the only classic-War one is 2225300. Instinct War (1627330, $0.99) and others are not War. Reviews: 2225300 one negative (14 min refund). 891950 Wagers of War: none.
itch.io: War card game by m1n1ster (Godot, 2 comments: card counter asked and fixed), War by mapsandapps (Construct jam entry, Kenney sound), card war by thornido (Godot, in development), War Plus (abilities, hotseat keys), Royal War (multiplayer, may freeze after a loss), War! A card game beta (listed, not opened), War!!! A Card Game (search snippet). Ratings and comments are empty except the one thread.
Google Play, com.war.game (DroidVeda LLP), pulled 46 reviews (most relevant order): stars 1:25, 2:2, 3:1, 4:5, 5:13. Themes (a review can count twice): rigged or CPU always wins 9; not classic rules or wants unlimited wars 5; ads 5 (3 complaints, 2 tolerant); multiplayer/disconnect/local play 3; coins or gambling feel 3; bug (opens Play Store apps, cannot type name) 2; praise for simple/relaxing/childhood memory about 6. Developer replied it will consider a pure classic mode and added "Instant War" and "Casino War". Features from the listing: online, private rooms, offline AI, local two-player, level system, store. Example quotes: "Needs to be an option to set the rules to unlimited wars" (S5); "Not the real rules of war" (S5). Weigh: ratings skew to one-star in this sample (relevance sort), so 54% one-star overstates dislike; the listing average is 3.6.
com.myGame.war (KL, 3.47, 73 ratings), 7 reviews inline: rigged 3, "can last awhile" 1 (positive), cards too small 1, good 2.
Others from listing text: Cards Battle radefffactory (3.4, 201 ratings, two reviews inline both nostalgic positive), WAR Cards game.cards.war (5.0, 19 ratings, one review), War - Card War ProMM (3.0, 46 ratings, no text), com.war.game page showed 3.6/132.
Microsoft Store: War: Fun Card Game 9n3g370r8dbn (free, released 2022-04-18, about 165 MB, Card Guru Game Studio, 2-player and private rooms per search summary).

## Not reached
- apps.microsoft.com detail pages for 9n3g370r8dbn and 9p3lhn4m1vd2: title only or timeout; wanted rating and reviews.
- com.frigatestudios.war, com.Verednet.WarCard, com.mksoftsi.cardwar, com.Gameyantra.WarTheCardGame on Google Play: page returned an error stub; wanted reviews. Frigate numbers come from search text only.
- appfollow review pages (Android Frigate, iOS War Fun Classic): timeout.
- Wider Google Play review pull (newest and lowest sort for 11 apps): blocked by the permission layer as unauthorized access, so I did not retry. Nick can allow it if he wants the volume.
- itch.io: War! A card game (Cute Robot Studios) not found; no itch comments beyond the one thread.
- appbrain search: 403.

## Sources
S1 https://cardzmania.com/War - web War page - undated - 2026-12-04
S2 https://gamesvora.com/games/war - web War page - undated - 2026-12-04
S3 https://playboardgames.org/play/war - web War page - undated - 2026-12-04
S4 https://store.steampowered.com/api/appdetails?appids=2225300 - Steam details - 2023-02 - 2026-12-04
S5 https://play.google.com/store/apps/details?id=com.war.game - Play listing, inline reviews, plus review RPC pull of 46 - 2025-2026 - 2026-12-04
S6 https://play.google.com/store/apps/details?id=com.myGame.war - Play listing, 73 ratings - 2026-12-04
S7 https://play.google.com/store/apps/details?id=com.radefffactory.cardsbattle and game.cards.war - Play listings - 2026-12-04
S8 web search results (Play War apps, Frigate Studios text) - 2026-12-04
S9 https://store.steampowered.com/ajaxappreviews/2225300?json=1 - 1 review - 2026-12-04
S10 https://store.steampowered.com/api/storesearch/?term=war%20card%20game - 2026-12-04
S11 https://store.steampowered.com/ajaxappreviews/891950?json=1 - 0 reviews - 2026-12-04
S12 https://m1n1ster.itch.io/war-card-game , https://mapsandapps.itch.io/war , https://thornido.itch.io/card-war - itch pages - 2026-12-04
S13 https://macjcoding.itch.io/war-plus , https://dragonmemo.itch.io/royal-war , https://itch.io/games/tag-card-game/tag-war - 2026-12-04
S14 https://microsoft.com/en-us/p/war-fun-card-game/9n3g370r8dbn and web search - Microsoft Store (title only) - 2026-12-04

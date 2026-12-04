# direct-web
Sonnet 5.5, 2026-12-04. About 24 pages opened (via WebFetch, which summarises with a small model; I did not play any page), 10 searches. Angle: browser War pages plus the store listings and App Store reviews that show what War players say.
Caveat: WebFetch gives a summary of each page, not the live game. Features marked "page says" come from marketing or help text. First-minute notes are from page text only.

## Findings
F1. Browser War pages are thin: one button, card counts, sometimes a speed setting. Of 9 pages read, only 3 (playboardgames.org, gamesvora.com, War-web repo) have auto play. Strength: pattern. S3-S11
F2. The only pages with a game-length control: playboardgames.org (battle cap 50/100/200, higher card count wins at the cap), gamesvora.com (round-limit mode, more cards wins) and a 2009 iOS app (smaller deck for quick games). Another iOS app has a paid "preview-two" mode that reviewers say shortens games. Strength: pattern. S4, S5, S12, S14, S15
F3. Capped endings use "more cards wins". That matches the planned B1 overtime idea only partly: nobody else does overtime. Strength: some. S4, S5
F4. Game length is a stated complaint, but a small one. In 50 recent-sorted War Free iOS reviews, 3 say slow or long (10 minutes; "takes too long to end"). In 50 helpful-sorted reviews, 8 say slow, boring or repetitive. "Rigged" or "computer always wins" is the biggest complaint: about 14 of 50 (helpful sort), about 9 of 50 (recent sort). Strength: pattern. S12, S13
F5. Fairness suspicion is the main trust issue in a pure-luck game. Players think the CPU is stacked, that shuffling is missing, that "the winning card always goes to the bottom, so it's predictable". In the newest app (Fortuisoft, 40 reviews, 2024-2026) 6 raise fairness, 2 specifically ask for shuffling. Strength: pattern. S12, S13, S16
F6. No ads is itself a feature. 15 of 40 reviews of a no-ads War app praise the absence of ads, none complain. Ad complaints in other War apps: 2 of 50 (War Free), 2 of 5 (id1615531717). Our "no ads, no account" is valued. Strength: pattern. S13, S16, S17
F7. Nostalgia and time-killing dominate praise: "brings back memories", playing with kids, grandparents, waiting rooms. About 20 of 50 War Free reviews call it fun or good for passing time; 5 of 40 Fortuisoft reviews mention playing in real life or with family. Strength: pattern. S12, S13, S16
F8. Rule mismatch with the version people grew up with produces 1-star reviews: 3 of 50 (War Free) say the rules differ; 2 say a player with fewer than 4 cards "unfairly" wins or loses; 2 want 2s to beat aces; one notes double wars missing. Showing the rules in-page matters. Strength: some. S12, S13
F9. Two of the three auto-play pages describe auto play as resolving the wars or flipping continuously with a speed slider. Our existing Auto Play plus speed slider is at parity or ahead. Strength: some. S4, S6, S7
F10. Stats and saved settings: only gamesvora.com saves best scores and stats in the browser (page says), and playboarded.com / 2player.gg save game progress. cardgames.io has a Statistics menu for its other games. War Free users asked for stats once in 50 reviews (a 2013 review). No War page shows streaks. Demand evidence for stats is single. Strength: single. S6, S8, S13
F11. Multiplayer is available on 4 of 9 pages (2player.gg friend room, cardzmania 2-12, vipgames global and private tables, playboardgames room code). Since War has no decisions, multiplayer War is only a social wrapper. Not a gap in a no-network page. Strength: pattern. S2, S4, S8, S9
F12. cardgames.io, the best-known card site, lists War but says it is in beta and not playable (page text, 2026-12-04). Its options (special effects, game speed, Photosensitive Mode, spread cards) show what a mature card site thinks belongs in settings. Strength: single. S3
F13. Variants that add decisions are numerous in the pagat list (about 28 named) but almost none appear on web War pages. cardzmania offers trump cycling, suit-rank ties and "first card wins" ties; playboardgames offers short war (1 face-down). Players asking for card choice in reviews: 2 of 40 (Fortuisoft), 1 of 50 (War Free: "wants 2s to beat aces"). Strength: some. S1, S4, S8, S16
F14. A rule-variation claim to check: playboardgames says short war (1 down) makes games longer (about 430 battles vs 270 for standard 3 down). The erikras sim also finds fewer face-down cards means longer games and more never-ending ones. This points the opposite way from "fewer cards down = faster". Our planned `high-first-1-down` variant should be checked against that. Strength: some (two independent sims). S4, S19
F15. Math War is a real, widespread classroom use (Scholastic, PBS, Education World, Lakeshore decks; add, subtract, multiply, integer versions). No browser War page offers it. Strength: single (search result snippets only, pages not opened). S20
F16. Distinctive features found: avatars and chat (cardzmania, cardgames.io), offline-after-first-visit (gamesvora, fastplaygames), vibration on war (War Free iOS), pause-between-battles and saved pending wars (2player.gg), Photosensitive Mode and confetti toggles (cardgames.io), dark table colour (paid, Fortuisoft). Strength: single each.

## Candidates
- Keep Auto Play and speed slider; both are at parity or ahead of the field (F1, F9). exists.
- Round cap B1: other pages cap by battle count (50/100/200) and decide by card count. Consider showing "cards: you X, CPU Y" at the cap and ending by more cards, with overtime only as the tie-break. (F2, F3). partly.
- Before building `high-first-1-down`, run the simulator on 1-down vs 3-down; two sources say fewer face-down cards lengthens games (F14). Do not claim it speeds the game.
- Add a short "Rules" panel or Rules menu entry stating exactly what is built (3 down, pot shuffled, short-handed war loses) to head off the "rules differ" 1-stars (F8). Not built.
- A trust line in the page, e.g. "cards are shuffled with a fair shuffle; the CPU sees nothing" and possibly a visible shuffle moment at deal and at pot collection (F4, F5). partly (pot shuffle exists, not signposted).
- Say "no ads, no account, nothing saved" on the page; reviewers value it (F6). Not built.
- A Math War option (compare sums or products, integer version) as a rules menu variant for teachers (F15, F13). Not built; needs-decision for scope.
- Do not build multiplayer, chat, avatars or accounts (F11, F16): out of scope with default-src 'none'.
- Stats / streaks: evidence is weak (F10). If wanted at all, in-memory session tally only (wins, losses, longest war this visit). Anything that saves is needs-decision.
- Option for 2s beat Aces ("low card high" / RAW) is requested by 2-3 reviewers; `pot-low-first` is a different thing (F8, F13). Not built.
- Photosensitive / reduce-effects style toggles exist on cardgames.io (F12); reduced motion is supported already. exists.

## Detail

### Comparables read (all opened 2026-12-04)
| Site | Mode | Features seen in page text | Ads / money | Distinctive |
|---|---|---|---|---|
| cardgames.io/war | vs CPU, multiplayer lobby | Options: Special effects, Game speed (Slow-Fast); global: spread cards, dark theme, Photosensitive Mode, confetti, holiday themes, ten languages. Statistics page linked. | Banner ads, interstitial ads toggle, cookies for ads | Page says War is in beta and not playable (v0.1). Rules: 26 each, 3 down + 1 up, run out in war loses. |
| vipgames.com/war | global and private tables | Leaderboard, club play, ten languages. Round ends at all 52 cards (the "30 tricks" text came from a search snippet; a later fetch did not find it). | Virtual chips store (buy); no ad text | Rules page; no auto play, speed or variants |
| cardzmania.com/War | 2-12 players, Solo War | Turn timer 7/15/30/60 s (auto plays at timeout); game length by points or rounds; first-card-wins ties; trump cycling; double deck | Says "no ads, no sign-up" | Teaches trick-taking; 175 variations; chat and avatars. Page stats: 24K users |
| playboardgames.org/play/war | vs CPU or friend room code | Standard or Short war (1 down); battle cap 50/100/200, more cards wins; speed Slow to Blitz; auto play of wars; space bar | No ad text | Cap is the nearest thing to our B1 |
| onlinesologames.com/war | vs CPU | Restart, Help, share links | None seen | Rules text contradicts itself (win condition) |
| playboarded.com/games/war_cards | vs CPU, "easy to very hard" | Saves progress; installable; alternating flips | None seen | Difficulty levels on a luck game, unexplained |
| gamesvora.com/games/war | vs CPU | Auto play with speed, round-limit mode, wars-fought counter, best scores saved in browser, offline | None seen | Closest to our feature set |
| 2player.gg/war-online | same device, vs CPU, friend room | Saves games with pending wars; Easy/Medium/Hard = CPU reply speed only; draw at 10,000 battles; pause between battles | None seen | Same-device two-player; 10,000-battle draw cap |
| fastplaygames.com/games/war-card | vs CPU | Large cards, keyboard and touch, offline after first visit | Says no data collection | No auto play, no speed; page says Ace low, King high (odd) |
| RolbitDev/War-web (GitHub) | repo | Deal/Next plays one full battle incl. wars; Auto + speed slider; flip animation; space key | n/a | 0 stars, 2 commits, demo "coming soon" |
| solitaired.com/war | - | 404 (no such page) | - | - |
| CrazyGames, Poki | - | Search found no classic War page on CrazyGames (only unrelated "Cards War" titles). Poki not found in search. | - | Not reached |

### Store apps (user voice)
War Free (iOS, Optime, id317204423): 124 ratings, avg 4.2 (page). Features: 1p/2p, animations, sound, autosave, vibration on war. Version history: 1.02 (Oct 2009) "smaller deck option for quick games" and a speed setting; 1.05 (2009) launch video ads; 1.20 (2011) Remove Ads button. Last update 2017.
Reviews read: 50 helpful-sorted (2009-2026) and 50 recent-sorted (same feed; the "recent" feed turned out to hold the same 50 as the most recent 50 entries).
Tally of the 50 (helpful sort; themes overlap): unfair or rigged or unwinnable about 14; fun or time-killer about 20; slow, boring or repetitive about 8; feature requests about 10 (deck designs, multiplayer, 2s over aces, shuffle and stats, manual/auto modes); card-count bug 2 (cards added after relaunch, game reached 72 cards); rules differ from classic about 3.
Tally of the 50 (recent sort): too long 3; rigged by name 3 plus about 6 "always wins"; ads 2; fun about 10.
Dates: complaints about rigging cluster 2011-2019; the three length complaints include 2015 and 2026-09. The "speed options are weak" and "wants automated and manual modes, shuffling, stats" review is 2013.
Quotes: "Yeah it gets boring, but I still like it" (title, 2010); "You can't win and it is ENDLESS" (title, 2012). Both from S12.
Fortuisoft "War - No Ads!" (iOS id6471267698): 4.6 of 159 ratings; Pro $1.99 adds dark table and a preview-two mode (per a reviewer). 40 reviews 2024-11 to 2026-11 read: 32 five-star, 2 four, 1 three, 5 one. Ads praised 15 of 40, ad complaints 0. Fairness doubts 6 (two ask for shuffling; one says no card choice, "unfair"). Shorter-game mode mentioned 3 (one says two face-down cards felt too long at first). Teacher-played 1; calm "tap game" 1; "can play until phone dies" 1. Feature requests: avatars, win rewards, dungeon theme.
id1615531717 "War: Strategy Card Game" (5 reviews): 2 say too many ads, 2 say boring or basic, 2 say fun. Very small sample.
id6484402446 "War | Card Game": 1 review (2024-05-15), 5 stars, "easy to follow".
Google Play: com.frigatestudios.war page 404; search found rating counts only (82 ratings Frigate; CardGames War 15 one-star of 63) with no review text. Not reached.

### Game length evidence
- Pagat (S18): standard War "can take a long time"; names fast-play (first Ace takes cards), Tod und Leben (one pass), P'yanitsa (set number of tricks).
- arXiv 2302.03535: all variants studied have expected length of order n^2 in the card count n (abstract only read).
- erikras/war (S19): with 1/2/3 face-down cards, 50% chance of ending at about 3000/1250/450 flips; plateau at about 60/73/90% ending when played forever. Note: that sim does not shuffle the pot, so it overstates endlessness for our rule (our pot is shuffled; our simulator never stalls).
- playboardgames page: standard about 270 battles, short war about 430 (page claim; method unknown).
- Our own numbers (brief.md): median about 200 rounds, p99 about 1060, longest 2667.
- Tools others use: battle caps (50/100/200 playboardgames, round limit gamesvora), draw at 10,000 battles (2player.gg), smaller deck (War Free 2009), paid preview mode (Fortuisoft), turn timer that auto plays (cardzmania), speed up to Blitz (playboardgames). No page offers skip to end.

### Variants and who plays
- Pagat variation list (S1) has about 28 named games. Decision-adding ones: Psychic War (choose card; Ace beats King but loses to all else), 5 Man Melee (secret ordering), Minor Warfare (secret choice of 5 of 15), Napoleon's War, Prisoner of War, Casino War surrender-or-war. Shortening: Speed War (ranks removed as they appear), Progressive War (each war adds one face-down), Clone War (only J Q K; author's games 22 and 47 minutes).
- rarepike (S10): Three-Player War ends sooner than two-player; Slap Jack, Ratscrew and Casino War add decisions; Speed War is reflex.
- Pagat main (S18): 3-4 player rules (17 or 13 each, all flip, drop out); Steal War lets winner order won cards.
- Classroom: Math War (add, subtract, multiply, integer, three-card sums) from Scholastic, PBS, Education World, Lakeshore, School Zone (S20). A real, paid-for audience.
- Kids: reviewers play with nieces, nephews, grandparents; one teacher; one YouTuber group. Evidence of adult nostalgia and short waits is larger than kids/teacher evidence.

### Showing War on screen (Q4, thin)
Pages mention: opponent card turns after a short pause, pairs stay face up before the winner collects (playboardgames); flip animation and result badges (War-web); special effects and confetti toggles (cardgames.io); vibration on war (War Free); suspense of big pots and ivory cards on felt as the pitch (2player.gg). Reviewers: "suspenseful and fun" (2020, S12), "calming tap game" (2026, S16). Complaint: "Only taps one button; feels solitary and repetitive" (2011). No page claims sound is a draw; War Free lists sound effects. I did not hear any page.
Other complaint: intro screen too fast to reach options (2009 review): onboarding of settings matters.

## Not reached
- solitaired.com/war: 404. CrazyGames and Poki War pages: none found by search; opened only a search result list.
- Google Play listing com.frigatestudios.war: 404; no Play review text read.
- apps.microsoft.com War: Fun Card Game: page returned only a title.
- Reddit threads on War house rules and length: not searched with site:reddit.com (search tool returned no Reddit hits; not tried further).
- arxiv.org full text and the Integers paper: only the abstract read.
- Live play of any page (animations, sound, ads on screen): not done; all feature claims are from page text.
- Pages about 247 card sites and Arkadium War: not found.

## Sources
S1 https://pagat.com/invented/war_vars.html - War variations list - undated - 2026-12-04
S2 https://vipgames.com/war - VIP Games War page - undated - 2026-12-04
S3 https://cardgames.io/war/ - cardgames.io War (beta text, options) - undated - 2026-12-04
S4 https://playboardgames.org/play/war - PlayBoardGames War - undated - 2026-12-04
S5 https://www.onlinesologames.com/war - OnlineSoloGames War - undated - 2026-12-04
S6 https://gamesvora.com/games/war - GamesVora War - undated - 2026-12-04
S7 https://github.com/RolbitDev/War-web - War-web repo - undated - 2026-12-04
S8 https://2player.gg/war-online/ - 2player.gg War - undated - 2026-12-04
S9 https://www.cardzmania.com/War - CardzMania War - undated - 2026-12-04
S10 https://rarepike.com/war/variants/ - War variants article - undated - 2026-12-04
S11 https://fastplaygames.com/games/war-card and https://playboarded.com/games/war_cards/ - two more War pages - undated - 2026-12-04
S12 https://itunes.apple.com/us/rss/customerreviews/page=1/id=317204423/sortby=mosthelpful/json - War Free reviews, 2009-2026 - 2026-12-04
S13 https://itunes.apple.com/us/rss/customerreviews/page=1/id=317204423/sortby=mostrecent/json - same app, recent sort - 2026-12-04
S14 https://apps.apple.com/us/app/war-free/id317204423 - War Free listing and version history - 2026-12-04
S15 https://apps.apple.com/us/app/id6471267698 - War - No Ads! listing, Pro features - 2026-12-04
S16 https://itunes.apple.com/us/rss/customerreviews/page=1/id=6471267698/sortby=mostrecent/json - War - No Ads! reviews, 2024-11 to 2026-11 - 2026-12-04
S17 https://itunes.apple.com/us/rss/customerreviews/page=1/id=1615531717/sortby=mostrecent/json - War: Strategy Card Game reviews - 2026-12-04
S18 https://www.pagat.com/war/war.html - Pagat War rules and variants - 2026-12-04
S19 https://github.com/erikras/war - War simulation by number of blind cards - 2026-12-04
S20 Search results: Scholastic, PBS, Education World, Lakeshore Math War pages (result list only, not opened) - 2026-12-04
S21 https://arxiv.org/abs/2302.03535v1 - "When will (game) wars end?" abstract - 2026-12-04

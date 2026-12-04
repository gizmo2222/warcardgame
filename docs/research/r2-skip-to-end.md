# r2-skip-to-end
Sonnet 5.5, 2026-12-04. About 17 pages opened (WebFetch), 750 unique US App Store reviews of War Free grepped (round-one feed re-pulled, 10 pages x 2 sorts), 4 other War app feeds pulled (5, 2, 1, 0 usable reviews), 13 searches, 1 HN query. About 40 tool calls. Angle: settle "build skip-to-end" (adjacent-watching C4, dead.md) against "cap + speed" (voice-forums C7).

## Findings
F1. No War user in the evidence asked for skip-to-end, instant result or finish-game. Of 750 unique War Free reviews (2009-2026) none names skip, fast-forward, instant, simulate or finish; the only "Skip" hit is a request for Skip-Bo. Length is named in about 33 (4%). Pattern of silence (S1; keyword grep, rough).
F2. The one War review that comes near it (2013-09-02, 1 star) asks for "a fully automated mode (perhaps even with an extra fast mode)". That is Auto Play plus a speed that really differs, which the page already has (B3 makes it act at once). It also says slow, medium and fast barely differ. single (S1).
F3. The people who say it "never ends" mostly have the manual-tap version: "played it for over 6 hours and it's still on the first game" (2009), "55 minutes... and lost" (2009). They want it to end, but the fix they would reach for is automation or a cap, not a result button. 2011-2013 reviews. some (S1).
F4. Every free War page and app with an auto mode ships Auto Play plus a speed slider and nothing more: smartersources page (50-200 rounds, "about 30 seconds" on fast, no skip), RolbitDev War-web (auto + slider, 0 stars), Steam WAR Card Game_uvr (auto to the end or to the next war, delay slider, $0.99, 1 review). None offers skip or instant finish. pattern (S2, S3, S4).
F5. Makers who hit length fixed it with shorter games, not a skip: Cards Battle added a 3-minute timed mode (most cards wins), Spoken WAR has a half-deck Quick Game, itch.io "A Game of War" dev added Auto-Play "for duration" and a commenter asked for a 32-card deck, teaching guides use a timer then count cards (15 minutes) or a half deck. pattern (S5, S6, S7, S8, S9).
F6. In zero-input games where the result is fixed, players do ask for skip, loudly: Hearthstone Battlegrounds threads (2023-09, 2024-11; "when the outcome is known" skip the fight), Pokemon TCG Pocket coin-flip animations (2025-01: speed up, skip or remove; "I actually stopped battling" for this reason). Both threads are small (2 likes; 1 reply) but the Pocket story ran in press. Blizzard's answer in patch 31.6 was a combat speed-up (faster as a fight goes on, slower at the end), billed as "a much requested feature", not a skip. Pocket: "no plans" for any fix. pattern (S10, S11, S12, S13).
F7. The speed-up beat the skip in the one case a maker shipped: Blizzard kept the fight visible but compressed it. A forum voice in the same thread says the animation "is still useful to see how you compare to others". some (S10, S12).
F8. Where skipping costs information, designers warn against it: a strategy auto-battler's guide says skipping to the outcome gives up all control (Hero's Hour; page 403, from search summary only). In War there is nothing to lose: no round holds a decision, so a skip loses only the show. single, weak (S14 search summary).
F9. Closest genre analogue that shipped and is liked: Solitaire "Auto Complete". Brainium's button appears only once the outcome is certain (all cards face up; Draw 3: stock empty) and completes the game on one tap. Reviewers of other solitaires ask for it; AisleRiot refused auto-play in 2003 as "unexpected". Lesson: the finish button is welcome when it is offered after the game is decided, and optional. some (S15, S16 search summary).
F10. War has no "decided" moment until late, but a leader signal exists: card counts (both sides shown on the page), a running round and war tally on the web comparator, Steam game announces who leads and by how much. No review or thread was found asking for a "who is winning" indicator or a "typical game length" hint. single (S3, S4). Players do quote lengths from simulations (voice-forums F3).
F11. Length hints in games generally: Board Game Arena users asked for game length in the lobby (bug #112342), and a BGA progress bar stuck at 100% while the game ran on was filed as a bug because it tracked one win condition. A progress estimate that is wrong is worse than none. some (S17 search summary).
F12. A fair-play risk: War Free users read streaks as rigging (round one: 17% of low-star reviews). An instant result button shows a bare outcome with no streak, so it could feed "rigged" talk; an end summary (rounds, wars, longest war) is the defence round one already proposed. some (inference from round one F1; no direct evidence either way).
F13. Waiting on an auto-driven turn is itself a complaint: Ludo King reviewers dislike long waits in auto-played turns. Auto Play's pacing matters as much as a finish button. single (S18 search summary).

## Candidates
C1. Settle: do both, in this order. First the cap (B1, exists as planned) and fast, working speed (B3, exists as planned); both have direct support (F2, F3, F5). Then a small "Finish game" action as a second step, not before. Evidence for a skip button in War itself is nil (F1, F4), so it is a judgement from sister genres (F6, F9), not a demand. (F1-F9)
C2. If built, "Finish game" appears only while Auto Play is running or from round 1 onward as a quiet text button beside Auto Play; it runs the remaining rounds with no animation using the same rule code, then opens the game-over dialog with a stats line. Never a default and never on the Flip button. new. (F6, F9, F12)
C3. Make the top speed step itself near-instant (no card animation, counts and war pile still update every round) before adding a button: it gives most of a skip and matches Blizzard's choice of speed-up over skip. partly (slider exists; B3 planned). (F4, F6, F7)
C4. Game-over dialog or end line: rounds played, wars, longest war. Display only, no storage. Answers "rigged" talk and makes an instant finish feel earned. partly (round counter exists; no end stats). Same as adjacent-watching C5. (F12)
C5. Do not add a "typical length" hint or a progress bar or lead meter: no one asked, card counts already show the lead, and a wrong progress bar is a known annoyance. A one-line "most games take about 200 rounds" in the rules text is cheap if wanted. new, low priority. (F10, F11)
C6. Shorter-game options belong in the rules menu (B5) rather than a skip: a timed or half-deck variant is what makers and guides use (F5). partly (B5 has a cap variant; a half deck (26-card) or "first to N wars" is not on the list; one itch.io commenter, one guide each). new variant. (F5)
C7. Do not copy gacha skip rationing (keep animation for big pulls): in War the big moment is a war, so keep the war flip and pile visible at speeds below top. exists in spirit (war pile shown). (F6, F7)

## Detail
Counts. War Free (id 317204423, US store, sortby mostrecent and mosthelpful, pages 1-10): 750 unique reviews. Keyword greps (case-insensitive, overlap between lists):
- skip, fast-forward, instant, simulate, finish the game: 0 asking for it (1 Skip-Bo mention, 2012).
- "automat": 1 relevant (2013-09-02, 1 star, quoted in F2). Full text begins "I understand that war is a boring game" and asks for an automated mode, possibly extra fast.
- length words (too long, forever, never end, endless, takes long, so long, drawn out, goes on): 33 of 750 (4%). Round one counted 27 of 420 (6%) on a different sample; both agree length is a minority complaint.
- Other apps returned almost nothing: War: Strategy Card Game (5 reviews, 1 hit, ads/"lazy"), My First Card Game War (2; 2011 "How is this educational?" - app only lets you tap), War Card Game 6484402446 (1). Cards Battle (3 ratings, no text). The RSS feeds return few reviews for new apps.
- PullPush (Reddit mirror) now answers "does not provide free scraping resources for agents" with a rate-limit error; I stopped after one retry. So no new Reddit evidence this round.
Per comparable.
- smartersources.pages.dev/tools/war: Flip, Auto Play, Speed slider, New Game; "50 to 200 rounds"; fast speed about 30 s; shows each side's card count and rounds and wars tally. No skip.
- Steam WAR Card Game_uvr (appid 2225300, Feb 2023, $0.99): Auto-play runs "to the end of the game or until a WAR occurs" with delay slider; Pause; character announces who is leading and by how much. 1 review.
- RolbitDev/War-web: Auto toggle plus speed slider, Deal/Next, result badges, flip animation. 0 stars, 2 commits.
- mrcoles/war-js: not a player page; Monte Carlo of deterministic games counting flips (4 stars). Shows people build simulators for length, not skip buttons.
- itch.io "A Game of War" (privateer-games): Space Bar only, idle option. A commenter wants 32 or 52 card decks "to make games shorter"; the developer: "The duration of play is one reason I added the 'Auto-Play' option". No skip request.
- Cards Battle (id 1435696648): hot-seat, 2 timed modes (3 minutes; most cards wins). No skip stated.
- Spoken WAR (id 969482997; page returned 404 on direct open, so settings come from a search summary only): Quick Game half deck, sound toggles, speaks card names.
- Teaching guides (search snippets, pages not opened): Rarepike and GameOnFamily advise a timer then count cards, or half deck (about twice as fast). OISE lesson plan plays the full deck.
Zero-decision outcome games.
- Battlegrounds: thread 113631 (2023-09-21; asks for skip button and animation off; reply 2024-01-03 suggests keeping the animation as the default for those who want it). Thread 138551 (2024-11-27; skip so recruit time is not lost; no replies). Patch 31.6: "combat speed-up" (speeds up as fight goes on, slows near the end); no skip.
- Pokemon TCG Pocket (Dexerto, 2025-01-03): 12+ flips possible; asks for faster, skip or removal; "no plans" quoted. A second Dexerto piece (2025-01-10) is about default pack choice, not skip.
- Solitaire auto complete: Brainium help page says the button appears once all tableau cards are face up and completes the game on tap. Search summaries also cite a Chrome Web Store reviewer wishing for it and a GNOME AisleRiot 2003 refusal. Treat as search summaries (not opened) except Brainium.
- Ludo King (search summary): waiting on auto turns is a complaint; dice fairness dominates.
Weighing the contradiction. adjacent-watching C4 rests on Battlegrounds and Pocket threads (F6): a different genre where there is play to skip. voice-forums C7 rests on the fact that War users ask for caps and timers (F5) and on a thread telling a War poster to skip the animation. Both are right about their own evidence. In the 750 War reviews and the free War pages, the demand and the supply of a skip are both zero; the supply of Auto Play with speed is universal; the supply of shorter modes is common. I believe the cap-and-speed side on evidence, and the skip side as a low-cost extra with a sister-genre precedent (Solitaire Auto Complete, Blizzard's speed-up). A skip is cheap here because the code already runs rounds without UI in the test harness (runAll), but that is a build-cost note, not user evidence.

## Not reached
- https://progameguides.com/heros-hour/should-you-choose-control-battle-or-skip-to-outcome-in-heros-hour/ - 403; wanted the skip-to-outcome tradeoff text (used the search summary only).
- https://songsofconquest.featureupvote.com/suggestions/300133/autobattle-redo - 403; wanted votes and comments.
- https://apps.apple.com/us/app/id969482997 (Spoken WAR) - 404; wanted settings and reviews.
- https://solitaireforum.com/?p=151 - 404; wanted auto complete opinions.
- https://www.pocketgamer.biz/marvel-avengers-alliance-2-needs-an-autoplay-feature-if-it-doesnt-want-to-lose-players - redirect not followed (out of budget); wanted retention argument for autoplay.
- Reddit via PullPush - refused ("no free scraping for agents"); wanted War app threads mentioning skip.
- Google Play War apps - pages do not render; wanted reviews mentioning skip or speed.
- Search-summary-only items not opened: GNOME AisleRiot issue 397, Chrome Web Store solitaire reviews, BGA bug 112342 and 141199, Ludo King reviews.

## Sources
S1. https://itunes.apple.com/us/rss/customerreviews/page=1..10/id=317204423/sortby=mostrecent|mosthelpful/json - War Free App Store reviews, 2009-2026 - opened 2026-12-04.
S2. https://smartersources.pages.dev/tools/war - War web page - undated - 2026-12-04.
S3. https://store.steampowered.com/app/2225300 - WAR Card Game_uvr store page - 2023-02-01 - 2026-12-04.
S4. https://github.com/RolbitDev/War-web - open-source War page - undated - 2026-12-04.
S5. https://privateer-games.itch.io/a-game-of-war - itch.io War game with comments - undated - 2026-12-04.
S6. https://apps.apple.com/us/app/id1435696648 - Cards Battle store page (timed modes) - undated - 2026-12-04.
S7. Search result summary (not opened) for Spoken WAR Quick Game half deck, apps.apple.com id969482997 - 2026-12-04.
S8. Search result summaries (not opened) for rarepike.com/war/quick-variants and gameonfamily.com/play-war-card-game - 2026-12-04.
S9. https://github.com/mrcoles/war-js - War flip-count simulator - undated - 2026-12-04.
S10. https://us.forums.blizzard.com/en/hearthstone/t/battlegrounds-skip-combat-button-and-skip-animation-option/113631 - 2023-09-21 - 2026-12-04.
S11. https://us.forums.blizzard.com/en/hearthstone/t/need-to-add-skip-play-rounds-in-battlegrounds/138551 - 2024-11-27 - 2026-12-04.
S12. https://news.blizzard.com/en-us/article/24179332/31-6-patch-notes - Battlegrounds combat speed-up - date not shown - 2026-12-04.
S13. https://dexerto.com/gaming/irritating-pokemon-tcg-pocket-mechanic-is-turning-players-off-the-game-3020518 - 2025-01-03 - 2026-12-04.
S14. Search summary (not opened, 403) progameguides.com Hero's Hour skip to outcome - 2026-12-04.
S15. https://brainium.helpshift.com/hc/en/3-solitaire/faq/556-where-is-the-auto-complete-button - Solitaire auto complete help - undated - 2026-12-04.
S16. Search summary (not opened) solitaire auto-complete results: gitlab.gnome.org/GNOME/aisleriot/-/issues/397, Chrome Web Store reviews - 2026-12-04.
S17. Search summary (not opened) BGA bug 112342 and 141199, NME "Netflix style duration listing" - 2026-12-04.
S18. Search summary (not opened) Ludo King App Store reviews, apps.apple.com id993090598 - 2026-12-04.
S19. Other App Store feeds: ids 1615531717, 433602658, 6484402446 (few reviews) - 2026-12-04.

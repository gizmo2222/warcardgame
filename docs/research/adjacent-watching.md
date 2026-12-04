# adjacent-watching
Sonnet 5.5, 2026-12-04. About 14 pages opened, 4 App Store review feeds pulled (2 usable), 1 Steam endpoint, 11 searches. About 30 tool calls. Angle: zero-decision outcome games (Casino War, idle, auto-battlers, gacha/slot reveals, Beggar-my-neighbour apps). Brief Q4.

## Findings
F1. War apps' own reviews (287 App Store reviews, 2 apps, 2012-2026): the top complaint is not pacing but "rigged / CPU always wins": 23 of 287 (17 of 83 low-star). Perceived unfairness is read off streaks and lost wars. Pattern (S1, S2, S3).
F2. Length complaints are real but secondary: 12 of 287 name "too long / never ends / endless loop" (8 of 83 low-star reviews). Several say the game "seems to never end"; one blames a missing reshuffle. Some (S2). One 4-star: "fun but takes forever".
F3. Interrupting ads are the other big 1-2 star driver: 10 of 83 low-star reviews. Not applicable here (no ads) but a selling point. Pattern (S1, S2).
F4. Praise is nostalgia, passing time and sound/graphics: of 176 reviews at 4-5 stars, 13 cite childhood/family memories, 9 praise sound or graphics; only 1 of 83 low-star reviews mentions sound. Reviewers asking for "more sound effects" exist. Some (S1).
F5. "Just tap the same card" boredom: 19 of 287 say boring / no skill / only a button (8 low, 6 high). A defence exists: "supposed to pass time". Pattern (S1, S2, S6 search snippets).
F6. Slow card speed is rarely named: 4 of 287 (one: "a little slow even on fast"; another "not a lot of difference" between speeds). Weak but supports B3 (slider that acts and shows its value). Some (S1).
F7. Players want one-tap fast forward in outcome-predetermined games: Hearthstone Battlegrounds threads 2023-2026 ask for skip, 1x/1.5x/2x speed and an animation-off option; no developer reply. Pattern (S4, S5, S7, search results for Chaos Zero Nightmare, SWGoH, Gems of War).
F8. Core complaint wording is "result is already decided, why am I waiting": said of Pokemon TCG Pocket pack and coin-flip animations (2025) and Battlegrounds combat. War is the same: the outcome of every round is fixed at flip. Pattern (S4, S7, S8).
F9. Skip behaviour is rationed, not absent: veteran gacha players skip routine pulls and keep the animation for ones that matter. Skip needs to exist from the first frame; one-tap skip current, second tap summary. Some (S9, S10; designer opinion, no telemetry).
F10. Tension comes from an early, legible tell then a slow hold: rarity colour shows in under 3 s before the item; anticipation = slowing before reveal; sound or colour shift. Some (S9, S11; opinion pieces).
F11. Silence or a pause before a reveal works only if timed; extra transitions and loud effects on small results feel cheap or slow ("slow game with more particles is still slow"). Some (S12, S13).
F12. Sound: soft tick during resolution, a deeper cue for a big moment; repeated win loops become noise. Some (S12, S13). No evidence found on War-specific sound.
F13. Idle games: pleasure is progress that continues without you plus a "welcome back" payoff; but acclimatisation weakens the same growth, so they add new layers. Some (S14, S15). Mostly design essays, not user voice.
F14. Juice has a known cost: effects on every event become noise; hit-pause is tens of ms (50-100 ms flash, 3-5 frames). Single-ish (S16 search summary; unopened pages).
F15. Fix patterns for endless Beggar-my-neighbour loops used by makers: reshuffle/redeal, forced-progress rule, turn limit. Single (S17 itch.io comments via search; not opened).
F16. Free web War pages already pitch Auto Play + speed slider as "zero stress, watch while doing something else", full game about 30 s on fast. So the page's auto play is table stakes, not a differentiator. Single (S18).
F17. Steam "WAR Card Game_uvr" has one review: refund, "carpal tunnel", i.e. a manual-click grind with no fast path. Single, low weight (S19).

## Candidates
C1. Treat Auto Play as the main product and tune its pacing, not extra effects: keep flip, resolve, collect legible; fast speeds must still show who won each round. (F7, F8, F10; Auto Play exists, speed slider exists.)
C2. Add a visible tell for a war before the face-up flip (tie highlight, short pause, optional soft tick). Early and legible, no longer than a beat. (F10, F11; war pile exists; the pause itself is new, partly.)
C3. Make speed changes immediate and show the value; at top speed skip card animation and keep only the result and counts. (F6, F7; B3 planned.)
C4. Add a "skip to end" / "finish game" action next to Auto Play (runs the remaining rounds without animation, shows the result dialog). Directly answers the length complaint and the "result already decided" complaint. (F2, F7, F8, F9; not built, and not in B1-B5; needs-decision as rule-neutral UI.)
C5. Counter the "rigged" perception: show a one-line fairness note or round/war stats at game end (cards won, wars won, longest streak) so streaks read as chance. Display only, no storage. (F1; partly: round counter exists, no end-of-game stats.) Needs Nick's call on copy.
C6. Do not add ads, interstitials or pop-ups; say "no ads" on the page if there is room. (F3; already true.)
C7. Optional, off by default: very quiet sound (card flip, small war cue), with a mute toggle that does not persist. Weigh against CSP and "nothing stored"; WebAudio needs no network. (F4, F12; not built; needs-decision.)
C8. Never put animation or sound on every event; keep the big cue for wars and the finish only. (F11, F12, F14.)
C9. Do not copy gacha near-miss or delayed-rarity tricks: they are built to push repeat pulls and fit badly with a kids' game. Game-feel only. (F10.)
C10. Round cap and overtime (B1) answers F2 and F15; the evidence supports it as default. (F2, F15; planned.)

## Detail
### Tally method
Pulled App Store RSS (mostrecent, pages 1-5) for four War apps: War Free (id 317204423): 250 reviews, 2012-06 to 2026-09; War - Fun Classic Card Game (946926238): 37 reviews, 2015-2023; id 6484402446: 1 review; id 433602658: 2 reviews (last two too few, ignored). Counted 287 reviews across the first two. Star split: 1* 60, 2* 23, 3* 28, 4* 53, 5* 123. Themes by keyword regex, then spot-read; counts approximate (+/- 3). Reviews are skewed to old posts (War Free mostly 2012-2015); recent coverage is thin. Reviews from other apps are older than the 2026 context, so ad and rigged complaints reflect ad-supported apps.
Counts (all / 1-2 star / 4-5 star): rigged-unfair 23/17/5; too long-endless 12/8/3; ads 12/10/2; slow-speed 4/3/1; sound-graphics 10/1/9; nostalgia-family 15/1/13; boring-no skill 19/8/6; bug-glitch-crash-extra cards 20/14/6; stats-save-reset 4/0/3.
Notable verbatim: "Games never end one way or another." (S1, 2013); "Seems to never end." (S1, 2012); "takes forever to finish" (S1, 2013); "Could use some more sound effects." (S1, 2012); "It's a little slow for me even on fast." (S1, 2015). One reviewer lost a game when closing the app: "it resets" (2013), i.e. a save request that this project rules out by design.
Weigh: long-term users (War Free "had the game for years") complained about CPU luck in 2015; most 1-star reviews are first-session. Bugs (cards added to deck, 62 or 72 cards) in 2012 and 2023 show deck integrity matters; this page's tests cover it.

### Hearthstone Battlegrounds (auto-battler, combat is automatic)
- Thread, 2023-09 original, reply 2024-01: skip-combat button and animation off. Reply proposes "done" button to start combat early. 2 likes. (S4)
- Thread 2025-06 to 2026-09: 17 posts, asks for faster animations, 1x/1.5x/2x speeds, skip. No staff reply; only workaround is quit and reopen app. (S5)
- Thread 2025-05-13: toggle or fast-forward; "tedious when outcome is predictable". 1 like, no replies. (S7)
- Search results also showed: Chaos Zero Nightmare thread asking 2x card animation speed; SWGoH report that 4x runs as 1x; Gems of War requests to skip AI-turn animation. Snippets only; pages not opened.
- Read: demand for skip is steady across years and games; low counts per thread, so "pattern" rests on number of games, not volume.

### Pokemon TCG Pocket (pack reveals)
Article 2025-01-09: promo pack takes 3-5 screens; animations "unnecessary" as results are predetermined; developer made no change. (S8)

### Gacha and slot reveal design (opinion, not user counts)
- Rarity colour tells within the first moment; standard code means "no tutorial". Veterans ration the animation (S9, undated).
- Tiered skip, 400 ms early tell (from search summary of a Medium design piece; page returned 403, so not opened: use as a lead only).
- Anticipation by slowing, sound/colour shift; delayed rarity and near-miss layouts are used to prompt repeat plays (S11, 2026-07-28). This is the part C9 declines.
- Card-flip feel: sliding and flipping makes it physical; sound removal "loses much of the atmosphere"; short delays build anticipation (S13, undated).

### Casino War online
No Casino War player reviews or forum threads found; searches returned only generic casino-feel essays (S12: sound as signal, no fake epic music on small results, silence before reveal). Treat Casino War as unreached.

### Idle games
Design essays only: offline progress and the welcome-back screen are the loved moments; pacing should follow decaying engagement (S14); acclimatisation weakens same-size growth (S15 search summary). No user-voice sample taken.

### Juice
GDC 2012 "Juice it or lose it" is the canonical reference (named in search results, not opened). Warnings: constant shake becomes noise. Vampire Survivors lets a key skip the chest celebration after the first chests (itch.io dev post via search, not opened).

### Beggar-my-neighbour
Academic papers confirm non-terminating games exist (2024 paper, search result only). Makers' fixes (S17): reshuffle, forced attack card, turn limit. No consumer-app reviews found.

### Free web War page
S18 (smartersources.pages.dev/tools/war): Auto Play button, speed slider, Rounds and Wars counters, card counts, no sound mentioned, claims 50-200 rounds and about 30 s on fast. Note: this claim is lower than this project's measured median (about 200 rounds), so its rules differ or the claim is loose.

## Not reached
- https://medium.com/n3twork/choreographed-emotion-6-steps-to-a-great-card-reveal-ux-a6e6bb8487dd - 403; wanted the tiered-skip and 400 ms claims first-hand.
- https://www.pcgamer.com/honkai-star-rails-gacha-animations-have-no-right-to-go-this-hard/ - body truncated; wanted the author's view on tiered reveals and skip.
- Reddit threads (r/incremental_games, r/boardgames War threads): not searchable via this search tool; no thread opened.
- Casino War player reviews and forums (e.g. Wizard of Odds forum, casino app reviews): no source found.
- Google Play reviews of War apps: no endpoint tried.
- Pages seen only as search snippets: Gems of War skip threads, Chaos Zero Nightmare thread, Hearthstone combat-length threads, GDC "Juice it or lose it", hackread juice article, itch.io Beggar-my-neighbour comments, Casella paper.
- Left to do: Google Play review tallies, Casino War, Slapjack/Egyptian Ratscrew apps, a user-voice sample for idle games.

## Sources
S1 https://itunes.apple.com/us/rss/customerreviews/page=1/id=317204423/sortby=mostrecent/json (pages 1-5) - War Free App Store reviews, 250 - 2012-2026 - 2026-12-04
S2 https://itunes.apple.com/us/rss/customerreviews/page=1/id=946926238/sortby=mostrecent/json - War - Fun Classic Card Game reviews, 37 - 2015-2023 - 2026-12-04
S3 https://apps.apple.com/au/app/war-free/id317204423 and related listings - only seen as search results, not opened - n/a - 2026-12-04
S4 https://us.forums.blizzard.com/en/hearthstone/t/battlegrounds-skip-combat-button-and-skip-animation-option/113631 - forum thread - 2023-09 to 2024-01 - 2026-12-04
S5 https://us.forums.blizzard.com/en/hearthstone/t/please-speed-up-animations-in-battlegrounds-for-the-love-of/147690 - forum thread - 2025-06 to 2026-09 - 2026-12-04
S6 web search "War card game app review too long boring no skill" - App Store listings seen as snippets - 2026-12-04
S7 https://us.forums.blizzard.com/en/hearthstone/t/feature-request-animation-turning-off-and-battle-skip/145908 - forum thread - 2025-05-13 - 2026-12-04
S8 https://comicbook.com/gaming/news/pokemon-tcg-pocket-slow-app-wastes-time - news article - 2025-01-09 - 2026-12-04
S9 https://hostedgg.com/blog/gacha-pull-reveal-color-culture - blog on reveals - undated - 2026-12-04
S10 web search "gacha pull animation skip button" - summary of design pieces - 2026-12-04
S11 https://gurugamer.com/reviews/same-machine-different-skin-what-gacha-pulls-and-slot-reels-have-in-common-27099/amp - article - 2026-07-28 - 2026-12-04
S12 https://gametyrant.com/news/why-online-casino-games-need-better-feel-not-just-louder-effects - article - undated - 2026-12-04
S13 https://outof.games/news/10004-how-digital-card-games-recreate-the-feel-of-a-real-table/ - article - undated (about 2 months before opening) - 2026-12-04
S14 https://ericguan.substack.com/p/idle-game-design-principles - essay on idle pacing - undated - 2026-12-04
S15 web search "idle game offline progress satisfying" - summaries of several essays - 2026-12-04
S16 web search "Cookie Clicker Vampire Survivors juice game feel" - summaries only - 2026-12-04
S17 web search "Beggar my neighbour endless" - summaries (itch.io comments, 2024 paper) - 2026-12-04
S18 https://smartersources.pages.dev/tools/war - free web War page - undated - 2026-12-04
S19 https://store.steampowered.com/ajaxappreviews/2225300?json=1 - Steam reviews for WAR Card Game_uvr, 1 review - 2023-02 - 2026-12-04

# Research: War card game

- Date: 2026-12-04. First run, no earlier report.
- Workers: 27 (14 round one + 9 round two + 3 check + 1 writer). Rounds: 2.
- Pages opened: about 410, summed from the notes headers. Scripts also pulled about 11,000 overlapping
  review rows, about 1,000 of them unique classic War App Store reviews
  ([r2-review-tally](research/r2-review-tally.md)).
- Evidence lives under [docs/research/](research/); the check results are in
  [research/check.md](research/check.md). The brief is [research/brief.md](research/brief.md).

## Summary

1. War has no strong digital home. The leading iOS app was last updated in 2017-01 and still gets reviews in 2026.
2. The biggest complaint is "rigged": 124 of 999 War reviews say so, and 97 of the 280 low-star ones (35%).
3. Next comes "boring, no choice" at 127 of 999. Many of the same players praise it as calm or a way to kill time.
4. Game length is a real complaint but a smaller one: 41 of 999 reviews, rising to 6-12% in other samples.
5. Ads trigger 1-star reviews, and "no ads" gets praised. This page has no ads, no account and no network.
6. Makers fix length with shorter modes (timed, half deck, 32-card), not with a skip button.
7. The cheapest high-value step is one line saying the shuffle is fair and the computer does not cheat (R1).
8. The planned round cap (B1) and speed fix (B3) are supported. B5c's variant labels need correcting (R9).
9. A 32-card quick game cuts the median from 204 rounds to 52 (R6).
10. Math War is a real classroom game, but nobody asks for it in app reviews; it waits for B5 and Nick's call.
11. Never add coins, XP, ads, accounts, online play or a biased shuffle. They break the product or its rules.
12. Limits: most reviews come from one old app (2011-12), Reddit was blocked, and no anti-"rigged" fix has outcome data.

## Comparables

| Name | Kind | Price | Status | What it does best | Top complaint |
|---|---|---|---|---|---|
| War Free (Optime) | iOS app | Free, ads | Zombie: last update 2017-01, reviewed into 2026 | Simple, familiar; 855 reviews | "Rigged"; too long |
| War Card Game for Two Players | iOS app | Free, ads; $1.99 removes them | Active; 938 ratings, 4.48 | 32 or 52 cards, end stats, same-device 2P | Ads; tracks across apps |
| War - No Ads! (Fortuisoft) | iOS app | Free; Pro $1.99 | Active 2024-2026 | No ads (praised in 12 of 42 reviews); Pro adds dark table and a short mode | "the ai player had all the high card" (2026) |
| Ironjaw War Card Game Online | iOS app | Free, coins | Active; 107 ratings, 4.4 | Online play, levels | Rated 18+ "Simulated Gambling" |
| War - Fun Classic | iOS app | Free, ads | Dead: last update 2020-01; 1.97 stars | Two-person play in line | Crashes in wars (17 of 37 reviews) |
| War (com.war.game, DroidVeda) | Android app | Free, ads and coins | 3.6 stars, 132 ratings, 10K+ installs | "First to 3 wars" short mode | Rigged (9 of 46); rules not classic |
| Cards Battle | Mobile app | Free | Active | 3-minute timed mode; HotSeat | Not measured |
| Simply War | iPad app | $19 | New | Pass-and-play | Price; no reviews to speak of |
| WAR Card Game_uvr | Steam | $0.99 | 1 review | None found | The one review is a refund |
| playboardgames.org War | Web | Free | Live | Caps of 50/100/200 rounds; auto play | Not measured |
| gamesvora War | Web | Free | Live | Round limit, wars counter, works offline | Saves stats in browser storage |
| smartersources War | Web tool | Free | Live | Auto play, about 30 s on fast | Not measured |
| CardzMania | Web | Free, no ads, no sign-up | Live | 2-12 players, turn timers, points or rounds | Plays a trick-style War, not classic |
| VIP Games | Web | Free | Live | Online opponents | Online only |
| cardgames.io | Web | Free | Lists War as "in beta", not playable | n/a | n/a |
| Open-source repos | GitHub | Free | None above 16 stars | Ludicrous: seeded links and a scrubber | 0 of 7 browser repos have any aria |

Sources: [direct-mobile](research/direct-mobile.md), [direct-web](research/direct-web.md),
[market](research/market.md), [r2-uncovered-comparables](research/r2-uncovered-comparables.md),
[build-oss](research/build-oss.md), [dead](research/dead.md). Key pages:
https://apps.apple.com/us/app/war-free/id317204423, https://apps.apple.com/us/app/id997498692,
https://apps.apple.com/us/app/id6471267698, https://apps.apple.com/us/app/-/id1615531717,
https://play.google.com/store/apps/details?id=com.war.game, https://playboardgames.org/play/war,
https://gamesvora.com/games/war, https://smartersources.pages.dev/tools/war, https://cardzmania.com/War,
https://github.com/CodeManEthan/ludicrous.

Dead: the Flash portals and FarmVille went with Flash in 2020. Card Wars Kingdom closed in 2019-2020. Many
simple War apps went in the iOS 11 cutoff for 32-bit apps. A single HTML file avoids every one of these ways to die.

## What users say

Counts come from the 999 classic War App Store reviews tallied in round two
([r2-review-tally](research/r2-review-tally.md)), unless marked otherwise. War Free makes up 86% of them, and 813
are dated before 2015.

| Theme | Count | Quote (under 15 words) | Link |
|---|---|---|---|
| Rigged or "computer always wins" | 124 (12.4%); 97 of 280 low-star | "Shuffle the cards so I can win" (No Ads!, 2026) | [RSS](https://itunes.apple.com/us/rss/customerreviews/page=1/id=6471267698/sortby=mostrecent/json) |
| Boring, nothing to decide | 127 (12.7%); 67 low-star | "Of course it's mindless, IT'S WAR." (War Free) | [RSS](https://itunes.apple.com/us/rss/customerreviews/page=1/id=317204423/sortby=mosthelpful/json) |
| Time-killer praise | 87 | "a game that passes time" (War Free, 2012) | [dead](research/dead.md) |
| Nostalgia praise | 80 | "used to play War on cards with my grandpa" (2026) | [voice-app-reviews](research/voice-app-reviews.md) |
| Kids and family praise | 43 | "Great game with the grandson" (War for Two, 2022) | [r2-pass-and-play](research/r2-pass-and-play.md) |
| Too long | 41 (4.1%); 55 of 887 in round one | "takes too long to end" (War Free, 2026) | [craft-variants](research/craft-variants.md) |
| Crashes | 32, mostly one app | "exits out every time I get a war" (2018-19) | [voice-app-reviews](research/voice-app-reviews.md) |
| Ads | 31; 23 of 186 since 2015 | "two dozen ads popped up" | [voice-app-reviews](research/voice-app-reviews.md) |
| Two-player | 26 mentions, 1 wish | "spend some time with another person" (2015) | [r2-pass-and-play](research/r2-pass-and-play.md) |
| Stats | 18 mentions, 3 wishes | "keeping record of players' wins and losses would be a plus" | [dead](research/dead.md) |
| Rules differ from how I play | 18; 5 of 46 on Google Play | "option to set the rules to unlimited wars" | [Play](https://play.google.com/store/apps/details?id=com.war.game) |
| Wish for variants | 15 | "Needs a time limit for more excitement" (2012) | [craft-variants](research/craft-variants.md) |
| Sound | 13 | "Love the sounds of this game" (a solitaire app) | [r2-sound-feel](research/r2-sound-feel.md) |
| Speed | 7 | "a fully automated mode" (2013, 1 star) | [r2-skip-to-end](research/r2-skip-to-end.md) |

Forums ([voice-forums](research/voice-forums.md)): the commonest house rule is "add a choice". Stack Exchange
questions on short-handed wars have about 42k views, and players quote simulated means of 234-262 rounds. One
r/cardgames post calls War "a drawn out coin flip". A 2026-01 parent on r/Parenting was "two hours into the first match".

Who plays: kids, grandparents, people who remember it and people killing time. Teachers use Math War, but app
reviews mention teachers or maths 0 times ([voice-app-reviews](research/voice-app-reviews.md),
[r2-math-war](research/r2-math-war.md)).

Other apps for comparison ([classic-ux](research/classic-ux.md), 5,413 reviews): ads appear in 153 of 250 recent MS
Solitaire reviews, and sign-in or accounts in 55 of 912. "Game resets too easily" (MS Solitaire, 2026-10).

## What the makers learned

- No War maker has written a postmortem. The lessons are read off release notes and store pages
  ([makers](research/makers.md)).
- Most updates after launch are platform upkeep: 17 of the leader's 23 versions.
- Apps that changed the game itself moved towards coins, levels and online play. Ironjaw ended up rated 18+.
- Length is fixed with shorter modes: a 3-minute timed mode, a "Quick" preview mode in No Ads! Pro, a 32-card
  deck, "first to 3 wars". Nobody shipped a "skip to end" ([r2-skip-to-end](research/r2-skip-to-end.md)).
- Blizzard answered "a much requested feature: combat speed-up" with a speed-up, not a skip
  ([31.6 notes](https://news.blizzard.com/en-us/article/24179332/31-6-patch-notes)).
- Brainium shows Auto Complete only once the game is decided
  ([FAQ](https://brainium.helpshift.com/hc/en/3-solitaire/faq/556-where-is-the-auto-complete-button)).
- Spotify and Apple made shuffles less random so they would feel random: "we're making it less random to make it
  feel more random" (Jobs, on the iPod shuffle). Spotify's 2025 post explains the same thing
  ([Spotify](https://engineering.atspotify.com/2025/11/shuffle-making-random-feel-more-human)). That fits music,
  not a card game whose deck must stay fair ([r2-rigged-perception](research/r2-rigged-perception.md)).
- A backgammon maker says cheating claims fell from about 40% to 29% after it explained its dice
  ([aifactory](https://www.aifactory.co.uk/bg.htm)). This is the only before-and-after number found.
- Adjacent makers advise against popping up instructions ([access-onboard](research/access-onboard.md)).
- A r/gamedev maker added betting to plain War and found it "NOT fun" ([leavers-wishers](research/leavers-wishers.md)).

## Where this project is already ahead

- **Finite by design.** The pot is shuffled back into the winner's deck. With that rule, War is proven to end
  (Lakshtanov and Roshchina, AMM 2012, https://arxiv.org/abs/1007.1371). With a fixed order, 11.6% of deals had
  not finished at 3,000 moves (https://mathwizurd.squarespace.com/blog/2015/7/20/war).
- **Measured balance.** `tests\simulate.js` checks each seed against the page: 50.1% wins, median about 200 rounds,
  p99 about 1,060. No comparable publishes numbers like these ([docs/BALANCE.md](BALANCE.md)).
- **Accessibility.** There is a live region with card names, keyboard play, and Flip uses `aria-disabled`. 0 of 7
  open-source browser versions have any aria ([build-oss](research/build-oss.md)).
- **No ads, no account, no network.** This removes the class of complaint that most often sinks the apps.
- **Auto Play with a 1-10x slider.** This matches or beats the field. B3 makes it act at once.
- **Visible card counts.** These answer the "cards went missing" complaints (4 of 100 market reviews).
- **Tests.** 100% line and branch coverage plus mutation testing. The leader died from a crash in its war branch.
- **One file.** No store, no plug-in and no 32-bit cutoff can kill it.

## Ranked features

Ranked by evidence and by fit with the product: free, no ads, one file, no storage, no network. The number of
competitors with a feature did not count. Value 3 = high, 1 = low. Size: S = under an hour, M = a session,
L = several sessions. Check verdicts are in [research/check.md](research/check.md).

| Id | Feature | Evidence | Who has it | Status here | Value | Size | Check |
|---|---|---|---|---|---|---|---|
| R1 | One plain line by the table: the shuffle is fair and the computer does not cheat | 5 sources: [r2-review-tally](research/r2-review-tally.md), [r2-rigged-perception](research/r2-rigged-perception.md), [voice-app-reviews](research/voice-app-reviews.md), [direct-web](research/direct-web.md), [aifactory](https://www.aifactory.co.uk/bg.htm) | No War app | missing | 3 | S | [confirmed](research/check.md) |
| R2 | Round cap at 500, then overtime; the counts shown at the cap decide it | 4: [r2-simulate-variants](research/r2-simulate-variants.md) (max 501, 0% draws), [craft-variants](research/craft-variants.md), [makers](research/makers.md), [playboardgames](https://playboardgames.org/play/war) | playboardgames, gamesvora, Cards Battle | planned B1 | 3 | M | [not checked](research/check.md); C10 confirmed beside it |
| R3 | Speed slider acts at once and shows its value; top speed close to instant | 3: [r2-skip-to-end](research/r2-skip-to-end.md), [Blizzard 31.6](https://news.blizzard.com/en-us/article/24179332/31-6-patch-notes), [voice-app-reviews](research/voice-app-reviews.md) | smartersources, playboardgames | planned B3 | 2 | S | [not checked](research/check.md) |
| R4 | Name an uncapped "Classic (play to the last card)" choice next to the cap in the rules menu | 3: [Play reviews](https://play.google.com/store/apps/details?id=com.war.game) (5 of 46 want unlimited wars), [voice-forums](research/voice-forums.md), [r2-review-tally](research/r2-review-tally.md) | No comparable names it | partly (in B5) | 2 | S | [confirmed](research/check.md) |
| R5 | "Rules in use" text inside the rules menu | 3: [r2-review-tally](research/r2-review-tally.md) (18 say rules differ), [voice-forums](research/voice-forums.md), [access-onboard](research/access-onboard.md) | CardzMania, War for Two (rules pages) | missing; fold into B5b | 2 | S | [confirmed, small](research/check.md) |
| R6 | Quick game on a 32-card deck: median 52 rounds, p99 274 | 4: [r2-simulate-variants](research/r2-simulate-variants.md), [makers](research/makers.md), [War for Two](https://apps.apple.com/us/app/id997498692), [craft-variants](research/craft-variants.md) | War for Two, No Ads! Pro | missing; rides on B5a | 2 | M | [confirmed](research/check.md) |
| R7 | Game-over stats kept in memory: wars, longest chain, biggest pot; a wars counter during play | 3: [r2-review-tally](research/r2-review-tally.md) (3 wishes), [gamesvora](https://gamesvora.com/games/war), [smartersources](https://smartersources.pages.dev/tools/war) | gamesvora, smartersources, War for Two | partly (round count shown) | 2 | S | [confirmed, modest](research/check.md) |
| R8 | Expectation copy from the simulator, e.g. a 5-round losing run happens in 88% of games | 3: [r2-rigged-perception](research/r2-rigged-perception.md), [craft-math](research/craft-math.md), [aifactory](https://www.aifactory.co.uk/bg.htm) | None | missing | 2 | S (M with new simulator counters) | [weakened](research/check.md) |
| R9 | Fix B5c labels: high-first-1-down trims the tail (p90 454 vs 564) and is not faster; pot-low-first ships only with the cap | 2: [r2-simulate-variants](research/r2-simulate-variants.md), [craft-math](research/craft-math.md) | playboardgames (says 1 down is longer) | planned B5c | 2 | M | [not checked](research/check.md); D6 confirmed |
| R10 | Short footer: "Free, no ads, no sign-up" | 3: [voice-app-reviews](research/voice-app-reviews.md) (no-ads praise), [market](research/market.md), [CardzMania](https://cardzmania.com/War) | CardzMania, No Ads! | missing | 1 | S | [confirmed](research/check.md) for no ads; "nothing saved" weakened |
| R11 | Scale the 0.25 s deal animation with speed, so 5x and up do not cut it short | 2: [r2-sound-feel](research/r2-sound-feel.md), [NN/g](https://www.nngroup.com/articles/animation-duration/) | n/a | missing; pair with B3 | 1 | S | [confirmed](research/check.md) |
| R12 | Confirm before New Game if a game is under way | 2: [classic-ux](research/classic-ux.md) ("Game resets too easily"), [voice-app-reviews](research/voice-app-reviews.md) | MS Solitaire | missing | 1 | S | [weakened](research/check.md) |
| R13 | Tally for this visit only (wins and losses until the tab closes) | 2: [dead](research/dead.md), [r2-review-tally](research/r2-review-tally.md) | War for Two (saved) | missing | 1 | S | [optional](research/check.md) |
| R14 | Four-colour suits toggle | 2: [Wikipedia](https://en.wikipedia.org/wiki/Four-color_deck), [Steam thread](https://steamcommunity.com/app/2379780/discussions/0/4308327178400364606) | Poker sites, some solitaires | partly (red and black only) | 1 | S | [weakened](research/check.md) |
| R15 | Math War (sum): faces removed, ace = 1, equation shown | 4: [r2-math-war](research/r2-math-war.md), [Scholastic](https://www.scholastic.com/parents/school-success/learning-toolkit-blog/math-war.print.html), [RightStart](https://rightstartmath.com/war-game/), [PBS](https://www.pbs.org/parents/crafts-and-experiments/practice-math-through-card-game-war) | Classroom paper versions | missing; needs Nick | 2 | L | [confirmed as a game, weakened on demand](research/check.md) |
| R16 | Pass-and-play on one device | 3: [r2-pass-and-play](research/r2-pass-and-play.md) (44 reviews, none ask by name), [War for Two](https://apps.apple.com/us/app/id997498692), [Simply War](https://apps.apple.com/mx/app/simply-war/id6756462430) | War for Two, Simply War, Cards Battle | missing; needs Nick | 2 | M | [weakened](research/check.md) |
| R17 | Sound made in the page, off by default, switched on by the player | 3: [r2-sound-feel](research/r2-sound-feel.md), [Chrome autoplay](https://developer.chrome.com/blog/autoplay), [WCAG 1.4.2](https://www.w3.org/WAI/WCAG22/Understanding/audio-control.html) | Most apps (on by default) | missing; needs Nick | 1 | M | [confirmed as design, weakened as demand](research/check.md) |
| R18 | "Finish game" button that plays the rest at once and shows the result | 2: [r2-skip-to-end](research/r2-skip-to-end.md), [Brainium FAQ](https://brainium.helpshift.com/hc/en/3-solitaire/faq/556-where-is-the-auto-complete-button) | Solitaire apps (auto complete) | missing | 1 | M | [weakened](research/check.md) |

Notes on the table:

- R1 and R8 answer the top complaint. R1 has a measured before-and-after (40% to 29%) from a close neighbour. R8's
  numbers do reproduce, but no source shows that numbers reduce "rigged" claims more than one plain line does. Ship
  R1 first, and treat R8 as a follow-up if Nick wants it.
- R8's figures were made with a scratch model (sim2.js). Before they go on the page, `tests\simulate.js` needs a
  losing-streak counter and a deficit counter, so the numbers come from the checked simulator: 5+ losing run in
  88.4% of games, 8+ in 33.5%, 10+ in 9.4%; trail by 14+ in 77% and still win 35%.
- R2, R4, R6 and R9 all go through the B5 rules menu and the B1 cap. Build them together. R6 depends on B5a.
- R13 keeps nothing after the tab closes, so it stays within the no-storage rule. Saved stats are an open question.
- R15, R16 and R17 change scope. Each one is listed under Open questions.

## Do not build

All of these were confirmed by the check ([research/check.md](research/check.md)) unless noted otherwise.

| Id | Item | Why not |
|---|---|---|
| D1 | Bias the shuffle to beat "rigged" claims (streak-breaking, "luck") | It would make the claim true. Spotify-style smoothing fits playlists, not a fair deck ([r2-rigged-perception](research/r2-rigged-perception.md)) |
| D2 | Provably-fair crypto or a replay seed | Players who say "rigged" do not read hashes. A replay seed needs a typed seed, which is input the security test bans. Needs Nick's decision; recommend no |
| D3 | Progress bar or "rounds left" estimate | Length varies too much (median 200, p99 1,060) to estimate honestly |
| D4 | Tutorial walkthrough or pop-up instructions | Everyone already knows War; adjacent makers advise against it ([access-onboard](research/access-onboard.md)) |
| D5 | Seed links in the URL (as Ludicrous does) | URL input is banned by `tests\security.test.js`. Needs Nick's decision; recommend no |
| D6 | Fixed-order pot without a cap | Fixed order can loop forever. pot-low-first ships only with the B1 cap |
| D7 | Autoplay sound, screen shake, confetti, jingles | Chrome blocks autoplay. WCAG 1.4.2. Kao et al. (CHI 2024, 1,699 players): effects that ignore success do not help |
| D8 | Coins, levels, XP | Ironjaw ended up rated 18+ "Simulated Gambling". A betting layer made War "NOT fun" |
| D9 | Gacha, near-miss or loot tricks | Same machine as slots ([gurugamer](https://gurugamer.com/reviews/same-machine-different-skin-what-gacha-pulls-and-slot-reels-have-in-common-27099/amp)) |
| D10 | Ads | Ads named in 153 of 250 MS Solitaire reviews and a 1-star trigger in War apps |
| D11 | Accounts or sign-in | 55 of 912 MS Solitaire reviews name sign-in; needs network |
| D12 | Leaderboards | Needs network and accounts; War has no skill to rank |
| D13 | Online multiplayer | 2-3 of 44 reviews want it; the CSP blocks it |
| D14 | 3-4 player local play | 17 or 13 cards each; the one app with it has 0 ratings |
| D15 | Slapjack, Egyptian Ratscrew | Different games built on reflexes; out of scope |
| D16 | Casino War | Gambling, with a house edge of about 2.88% |
| D17 | Top Trumps style stats cards | A different game with licensed decks |
| D18 | Card names in the live region (was C14) | Dropped by the check: already built (warcardgame.html:712 and :638; tests\paths.test.js:67-73). The only gap left is a readable round log |
| D19 | Rules variants measured as no gain: progressive face-down, peace, random choose-from-3 | No gain in length or fairness ([r2-simulate-variants](research/r2-simulate-variants.md)) |

## Pricing and positioning

- The field is free with ads, sometimes with a paid "remove ads" ($1.99 at War for Two and No Ads! Pro). The two
  paid outliers have almost no reviews ($19 Simply War; a $0.99 Steam game with one refund review)
  ([market](research/market.md)).
- Nobody pays for War itself. People pay to make the ads go away. This page starts where those buyers end up.
- Position it as "War as you remember it: free, no ads, no sign-up, fair shuffle". Back up "fair" with R1 and the
  simulator. Do not promise "nothing saved" in the copy: the check weakened it, because players do not ask for it.
- Do not chase "more game" (coins, levels, online play). The apps that did so drew gambling ratings or died.
  Classic, calm and fair is the gap in the market.

## Open questions for Nick

1. **Saved stats across visits** (relaxes the no-storage rule and the security test). Recommend no. Ship R7 and R13
   in memory first. Revisit only if players ask for saved stats after that; so far 3 of 999 have.
2. **Math War (R15)**, which changes scope. Recommend deferring it until B5a-c land, then shipping the sum version
   only: faces removed, ace = 1, equation shown.
3. **Pass-and-play (R16)**, which changes scope. Recommend not now. Revisit after B5, if family players ask.
4. **Sound (R17)**. Recommend waiting until B3 and R11 land, then synthesized sound only, off by default, with a
   visible switch.
5. **Replay seed or seed in the URL (D2, D5)**, which needs input the security test bans. Recommend no.
6. **Name the uncapped choice in B5c (R4)**. Recommend yes: "Classic (play to the last card)" sits beside the
   500-round cap.
7. **B5c labels (R9)**. Recommend relabelling high-first-1-down as "fewer very long games", since it is not faster
   (median 194 vs 202). Recommend adding high-first-3-down too if a faster classic-feel option is wanted
   (median 123, p99 514).
8. **Expectation copy (R8)**. Recommend R1's single line first. Add R8 only after `tests\simulate.js` counts the
   streaks itself.

## Gaps and limits

- Most of the review base is one old app: War Free makes up 86% of the 999, mostly from 2011-12. Recent counts are
  small, e.g. 23 ad complaints in 186 reviews since 2015.
- Google Play pulls were limited, mostly to inline reviews. Some of the 9 "rigged" of 46 on com.war.game came from a
  pull the check did not repeat ([check.md](research/check.md), part 1).
- Reddit was blocked (PullPush returned 429), so [r2-reddit-voice](research/r2-reddit-voice.md) is incomplete. The
  Reddit lines above come from pages that were opened in other notes.
- No outcome data exists for any anti-"rigged" measure in War. The only before-and-after number is from a
  backgammon app.
- The variant and streak numbers came from sim2.js, a scratch model, not the repo's `tests\simulate.js`.
- Sound, the CSP with audio, and iOS behaviour were not tested in a real browser.
- The full Kao et al. paper was not read, only its abstract. BGA bug 112342 was not reached. Teacher pages that would
  show digital demand for Math War (TPT, Lakeshore) were not re-opened.
- Not checked by the check workers: B1 (R2), B3 (R3) and the B5c labels (R9). They stand on round-two measurements.
- C12 from the candidate list has no check verdict and is left out.
- Next time: re-run the Reddit pull serially; pull recent Google Play reviews; measure R1 in use, if any way to do
  that without network can be found.

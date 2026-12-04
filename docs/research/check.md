# Check - 2026-12-04

Three Opus checkers tried to knock down the top candidates (C ids) and every do-not-build claim (D ids). Merged from three parts.

---

## check-1 - knock-down pass on C1, C2, C4, C5, C14 and D1-D6
Opus 5.5, 2026-12-04. Pages re-opened: 14 (5 App Store review RSS pages, 3 Google Play listings, 6 web pages); 1 not reached. One independent scratch simulation (20,000 games, scratchpad only). Code read by DOC-MAP ranges only.

### C1 - A truthful one-line fair-shuffle signpost answers the "rigged / CPU always wins" complaint
**Verdict: confirmed** (the complaint is real and the line is true and cheap), with one caveat: no source shows a line like this settles it; the one outcome figure shows a drop, not an end.
- Evidence re-opened:
  - https://itunes.apple.com/us/rss/customerreviews/page=1/id=317204423/sortby=mosthelpful/json (pages 1-2) and sortby=mostrecent page 1 (War Free): 150 reviews, 2009-2026. Rigged wording in 29 of 150 (19%) and in 19 of 53 one-two-star (36%). That matches r2-review-tally F4 (35% of low stars). The overall share runs higher than 12.4%, likely because helpful-sorted pages lean to complaints.
  - https://itunes.apple.com/us/rss/customerreviews/page=1/id=6471267698/sortby=mostrecent/json (No Ads!, 2024-11 to 2026-11): rigged in 3 of 40, all 3 one-two-star. One 2026 one-star complains of "no shuffling", one asks to "Shuffle the cards so I can win". So the newest apps still get it, and shuffling is part of what players are thinking about.
  - https://play.google.com/store/apps/details?id=com.myGame.war: 1 of 3 inline reviews says it feels "kinda rigged". com.war.game: 3 inline reviews show no rigged wording; the 9 of 46 in r2-uncovered-comparables F5 came from an RPC pull I did not repeat.
  - https://www.aifactory.co.uk/bg.htm: the page says cheating claims fell from about 40% to 29% of reviews (as of 2025-09). It credits this partly to certification, published statistics and detailed explanations. That is a before/after figure, which r2-rigged-perception F4/F6 said no source had. It is the maker's own number, uncontrolled.
  - https://mtgrocks.com/according-to-data-mtg-games-arent-rigged-after-all/: the shuffler was confirmed on several hundred thousand games, yet many players still reject the result.
- Pattern? Yes. 4 independent apps on the App Store (War Free, No Ads!, Fun Classic, Two Players) and 2 on Google Play name rigging.
- Still true? Yes. Rigged reviews are dated 2024-2026 on both stores.
- Status here: **missing**. The page has no fairness, rules or shuffle copy (grep of warcardgame.html finds no "fair" or "rules"). The facts behind the line hold in code:
  - one shuffle of one deck is split 26/26 (warcardgame.html:609-611, `newGame`);
  - won pots are shuffled into the bottom (`battle`, :719);
  - the CPU makes no choices (`battle` :703-744 is symmetric);
  - the measured win rate is 50.1% (docs/BALANCE.md; my scratch run gave 49.8%).
  Caveat for the copy: the "can't fight" pot is added unshuffled (:727), but the game ends then, so "won cards are shuffled" is still true in effect.
- Value 3, size S (one line of markup and a test). Not needs-decision.

### C2 - Expectation copy with simulator numbers reduces the "rigged" feeling
**Verdict: weakened.** The numbers are right, but tests/simulate.js does not produce them, and the effect of such copy is untested.
- Numbers checked: tests/simulate.js has no streak or "trailing then winning" output. It has `leadChanges` (:148-150), `maxDeficitWinner` (:167) and comebacks from 16 down (:218), so as the repo stands the figures are **unverified by the repo**. I re-ran the rules as built in an independent scratch model (20,000 games, Math.random): lose 5+ rounds in a row in 88.4% of games (claim 88%), 8+ in 33.5% (33%), 10+ in 9.4% (10%); trail by 14+ cards in 77.1% (77%) and still win 34.8% of those (35%); median 206 rounds. So the numbers reproduce. Before shipping copy, add a streak and a deficit counter to `playModel` so `Invoke-Simulation.ps1` regenerates them.
- Evidence re-opened:
  - https://www.gamedeveloper.com/pc/analysis-soren-johnson-on-playing-the-odds: says showing exact odds "drastically increased player satisfaction with the underlying mechanics". This is the designer's claim, with no numbers.
  - mtgrocks (above): data alone did not convince players.
  - https://js13kgames.com/p/games-feel-rigged.html: argues that players should understand that streaks are normal. Opinion, no data.
- Pattern? No outcome pattern. There is mechanism evidence (alternation bias, F1) and one designer's claim (Civ IV). The MTG case cuts the other way.
- Still true? n/a (design claim).
- Status here: **missing**. The game-over dialog (:554-558, `endGame` :762-772) shows only the title and the round count.
- Value 2, size S for the copy. Wiring the numbers into simulate.js plus a test is M, still under ~150 lines. Not needs-decision. Recommend: build after C1, phrase it as plain expectation ("about 9 games in 10"), and put it in the rules text or the dialog, not on the table.

### C4 - A rules panel stating the exact rules in use (about 3 of 50 reviews say "rules are different / wrong")
**Verdict: confirmed, small.** The rules-mismatch complaint is real but low in volume, and most of it is about shuffling, which this page already does.
- Evidence re-opened:
  - War Free RSS (150 reviews above): 3 to 4 rules-mismatch reviews (about 2-3%), not 3 in 50. Two want won cards shuffled or a separate discard pile (2010, 2011); one wants a shuffle option (2013). One 5-star praises "the rules are as I remember them" (2011).
  - Google Play com.war.game: 1 of 3 inline reviews says how you are "supposed to" play. com.leaflock.drunkard: 1 of 3 disputes the rules ("6 doesn't beat an ace").
  - r2-review-tally F8 (18 of 999, 1.8%) agrees with my count. The "3 of 50" figure overstates the rate.
- Pattern? Yes, on both stores and several apps, but a small share.
- Still true? Yes (Play reviews from 2025-2026; the No Ads! 2026 review asks for shuffling).
- Status here: **missing** as visible text. **Partly planned**: B5b (docs/BACKLOG.md:20) adds rules-menu markup. Recommend folding a short "Rules in use" block into B5b: 26 each, 3 down keeping one, won cards shuffled, no card to flip loses the war. Many mismatch complaints are about shuffling, so the same text also serves C1.
- Value 2, size S (S to M if built inside B5b). Not needs-decision (copy only; B5 is already approved).

### C5 - "No ads, nothing saved" positioning copy
**Verdict: confirmed for "no ads", weakened for "nothing saved".**
- Evidence re-opened:
  - No Ads! RSS (id6471267698): 13 of 40 reviews (2024-2026) praise no ads. That matches r2-review-tally F9 (12 of 42).
  - Google Play com.war.game: 2 of 3 inline reviews are about ads, one says an ad kicked them out of the game.
  - War Free RSS: 10 ad complaints in 150. No review in any of these sources asks for "nothing saved" or raises privacy. Crashes dominating post-2015 complaints holds in my recount of Fun Classic (id946926238): 12 of 37 name a crash or freeze, 28 are one-star.
- Pattern? Yes for ads (3+ apps, both stores). None for privacy or "nothing saved".
- Still true? Yes.
- Status here: **missing** as copy. The facts exist: no ad code, and the CSP is `default-src 'none'` (warcardgame.html:7), guarded by tests/security.test.js.
- Value 1, size S. Not needs-decision (copy only, saves nothing). Recommend "Free, no ads, no sign-up" in one footer line. Drop "nothing saved": no one asks, and it invites "why don't you keep my stats" (stats demand was 18 of 999 in r2-review-tally F7).

### C14 - Card names in the screen-reader live region
**Verdict: dropped. It already exists.**
- Status here: **exists**.
  - warcardgame.html:712 builds an sr-only "You: King of hearts. CPU: 10 of clubs." in front of each result in the `role="status"` region (:527).
  - Each card also carries `aria-label` with its spoken name (:638, `cardName` :570).
  - tests/paths.test.js:67-73 asserts both.
  - The live region is muted on purpose during Auto Play (:631).
  - The one gap left from access-onboard F5 is a readable log of recent rounds, which is a different feature.
- Evidence re-opened: none needed (code check). Value 0 as new work, size none.

### Do-not-build claims
**D1 - bias the shuffle / rubber-band to feel fair: confirmed do-not-build.**
- https://engineering.atspotify.com/2025/11/shuffle-making-random-feel-more-human: Spotify says "We're not changing the math behind randomness". Fewer Repeats picks among random orders. It reports no measured effect.
- So Spotify 2025 is a weaker example of "less random" than r2-rigged-perception F3 says; the iPod example still stands on second-hand sources.
- Biasing would make the C1 copy false and break the seed-by-seed model test.

**D2 - provably-fair crypto/seed scheme: confirmed do-not-build, with a nuance.**
- aifactory (re-opened) offers manual seed, swapped-dice replay and third-party certification, and reports cheating claims falling from about 40% to 29%. That drop is credited partly to stats and explanations, not to crypto.
- That supports C1 and C2-style transparency, not commit/reveal hashing. A crypto scheme needs a server or a visible hash chain. War has no stakes, so it is casino-flavoured for no audience.
- An in-memory replay seed (r2-rigged-perception C4) is the only checkable form that fits. It still needs a typed seed, which tests/security.test.js forbids: needs-decision, recommend no for now.

**D3 - progress-to-end estimate: confirmed do-not-build.**
- No War review in any recount asks for it.
- The card counts already show the lead (`updateCounts` :660-670), and the length is extremely variable (p99 about 1060 rounds), so any bar would mislead.
- BGA bug 112342 (the only lead) was not reached.

**D4 - tutorial walkthrough: confirmed do-not-build.**
- Fun Classic RSS recount: 0 of 37 reviews mention a tutorial or instructions. War Free (150 reviews): none ask for one.
- The C4 rules text covers what a newcomer needs.

**D5 - seed URL links: confirmed do-not-build, needs-decision only if Nick wants replay.**
- https://github.com/CodeManEthan/ludicrous (re-opened) does have seeded share links (`?seed=1&max_rounds=0`), but 0 stars, 0 forks and no user feedback, so there is no demand evidence.
- Reading the URL breaks the "no outside input" test.
- Question for Nick: allow URL input for replay links? Recommend no.

**D6 - fixed-order pot without a round cap: confirmed do-not-build.**
- https://mathwizurd.squarespace.com/blog/2015/7/20/war (re-opened): 11.565% of 200,000 fixed-order games had not ended by 3,000 moves.
- The planned `pot-low-first` (B5c) is a fixed order, so it must ship only with the cap or a cycle guard. craft-math says the same.

## Not reached
- https://en.boardgamearena.com/bug?id=112342 - returned a stylesheet error page. Wanted: the game-length or progress request (D3).
- Google Play review RPC pull (46 reviews of com.war.game) not repeated. Only the 3 inline reviews per listing were seen.

---

## Check 2 - C3, C6, C7, C13, C15, C16, D7-D10
Opus 5.5 check worker, 2026-12-04. Pages re-opened: 12 (gamesvora, smartersources, NN/g, Chrome autoplay, WCAG 1.4.2, Wikipedia four-colour deck, Balatro thread, Blizzard 31.6, Brainium help, gurugamer, Ironjaw App Store page, Kao CHI 2024) plus 5 App Store review feeds re-pulled (MS Solitaire 250, War Free 250, Fortuisoft 40, Ironjaw 5, War for Two 44). Code read by DOC-MAP ranges only; one local browser probe.

### C3 - In-memory end-of-game stats (wars, longest war chain, biggest pot, rounds) and a wars counter in play
- Verdict: confirmed (as a cheap display item), value modest. Comparables have it; no War reviewer asks for it.
- Evidence re-opened: https://gamesvora.com/games/war says its counters show "how many wars have been fought" and that stats are "saved in your browser". https://smartersources.pages.dev/tools/war shows "Rounds: 0 · Wars: 0". Neither shows an end-of-game summary.
- Pattern? Wars counter: two independent web pages (pattern of two). End stats as a fix for "rigged": reasoning from r2-rigged-perception F2/F5 and adjacent-watching C5, no outcome data (r2-rigged F4 says none exists anywhere). War Free re-pull: "stats" in 2 of 250 reviews.
- Still true? Yes, both pages live today.
- Status here: partly. Rounds shown in play (`updateCounts`, warcardgame.html:660-670) and in the dialog (`go-rounds`, :556, set at :767). No wars count, longest chain or biggest pot; the data is available in `battle` (:703-744, the war branch at :734-743 and `pot.length` at :715).
- Value 2, size S (counter in markup, three variables reset in `newGame`, one dialog line, tests). Not needs-decision while it stays in memory; any cross-game tally that survives reload is needs-decision (CSP and tests/security.test.js forbid storage).

### C6 - Scale the 0.25 s deal animation with the speed slider
- Verdict: confirmed, with a correction: the gap falls below the animation from 5x, not 6x.
- Evidence: code. `.card` runs `animation: deal 0.25s ease-out` (warcardgame.html:203); `speedDelay` is `Math.round(1200 / v)` (:757-760), used for the next auto round (:754) and the next war battle (:743). 4x = 300 ms, 5x = 240, 6x = 200, 8x = 150, 10x = 120. The slider default is 5 (:549), so the default Auto Play already cuts the fade 10 ms short (invisible); the visible cut starts around 6-8x, and at 10x each card is replaced at about half the animation. NN/g re-opened (https://www.nngroup.com/articles/animation-duration/): "the more frequent the animation, the more subtle and shorter" it should be.
- Browser probe: inconclusive. In the desktop browser pane the animation clock stayed at 0 and timers were throttled (pane not rendering), so no opacity figures. The arithmetic above stands on its own.
- Pattern? Code fact plus one guideline source; player complaints about speed run both ways (r2-sound-feel F10).
- Still true? Yes, as of the current file.
- Status here: missing. Reduced motion already turns it off (:489-490).
- Value 1, size S (set `animation-duration` from `speedDelay()` when the card is drawn, or a CSS variable; one test). Pairs with B3, which re-arms the timer when the slider moves. Not needs-decision.

### C7 - Opt-in sound, off by default, one switch, not saved, 2-3 synthesized sounds under 0.3 s, none per round at speed
- Verdict: confirmed as the right design if sound is built; weakened as a demand. Sound is rarely praised or asked for.
- Evidence re-opened: https://developer.chrome.com/blog/autoplay: a context made before a gesture is "created in the 'suspended' state"; resume it in a click. https://www.w3.org/WAI/WCAG22/Understanding/audio-control.html: 1.4.2 covers audio that "plays automatically for more than 3 seconds"; short effects fall outside it, but the Intent discourages autoplay. Feeds re-pulled: sound named in 2 of 250 recent MS Solitaire reviews and 4 of 250 War Free reviews; no sound words in 89 reviews of 3 other War apps.
- Pattern? Off-by-default and honour-the-mute: pattern (Chrome policy, WCAG intent, classic-ux F3, r2-sound-feel F2/F7). Demand for sound: weak.
- Still true? Yes.
- CSP: the meta CSP (warcardgame.html:7) is `default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:; ...`. CSP has no directive for synthesized Web Audio; only fetching audio files would hit `default-src`/`media-src`. Probe on the served page: `new AudioContext()`, an oscillator and a buffer ran with no `securitypolicyviolation` event. Caveat: the probe ran through the devtools console, not the inline script, and nothing was heard (the pane was hidden). Call it likely to work, untested end to end.
- Status here: missing (no audio anywhere in the script).
- Value 1, size M (switch markup and CSS, 3 small synth functions, hooks in `battle`/`endGame`, tests that assert no `new Audio` and default off). Not needs-decision by the three tests (no storage, no network, no new mode), but it is a feel change: question for Nick: "Add sound at all?" Recommendation: not before B3 and C6. If built, synthesize the sounds, keep them off until clicked and silent per round at 6x and up.

### C13 - Four-colour suits toggle (in memory)
- Verdict: weakened. A real fix in other card games, but nobody in the War evidence asks for it.
- Evidence re-opened: https://en.wikipedia.org/wiki/Four-color_deck: "a somewhat popular option" in online poker; Caro's 1992 deck at first failed because the colours surprised players. https://steamcommunity.com/app/2379780/discussions/0/4308327178400364606 (Balatro, Mar 2024): 11 posts by 7 people. High-contrast mode did not separate hearts and diamonds; they asked for colour-blind sets, shapes and a palette.
- Pattern? Some: Wikipedia and one game thread. War-specific: 0 colour-blind or four-colour mentions in the 500 App Store reviews re-pulled (MS Solitaire, War Free).
- Still true? Thread is from 2024; Balatro changes after it were not checked.
- Status here: partly. Every card shows the rank and the suit glyph in both corners and the centre, plus red or black (`cardHTML` :635-649, `RED_SUITS` :567). In War only the rank decides a round, so suit confusion costs nothing.
- Value 1, size S (four colour classes, one toggle button, tests). Not needs-decision while it lives in memory; it resets each visit. Recommend low priority, behind the backlog.

### C15 - Confirm before New Game discards a game in progress
- Verdict: weakened. The code has no confirm, but the evidence is thin and comes from solitaire.
- Evidence re-opened: MS Solitaire App Store feed (https://itunes.apple.com/us/rss/customerreviews/page=1/id=1103438575/sortby=mostrecent/json, pages 1-5, Jul-Dec 2026): 1 of 250 is a clear case ("Game resets too easily", 4 stars, 2026-10-13). The notes counted 9 of 912 across both sorts. War Free: 0 of 250 ask for a confirm.
- Pattern? Some across solitaire apps (classic-ux F7, two apps). No War source.
- Still true? Yes for MS Solitaire, 2026-10.
- Status here: missing. `btn-new` calls `newGame` directly (warcardgame.html:799), and New Game sits next to Flip (:543-544), so a mis-tap on a phone is plausible. A War game carries no skill or progress, so the loss is only the rounds already played.
- Value 1, size S (confirm only when `round > 0 && !over`; an in-page confirm needs focus handling like the game-over dialog, `confirm()` is shorter). Not needs-decision.

### C16 - Optional "Finish game" button that resolves the rest at once and shows the end summary
- Verdict: weakened. No War player asks for it; sister genres show a speed-up is preferred.
- Evidence re-opened: https://news.blizzard.com/en-us/article/24179332/31-6-patch-notes: "a much requested feature: combat speed-up". Blizzard shipped acceleration, not a skip. https://brainium.helpshift.com/hc/en/3-solitaire/faq/556-where-is-the-auto-complete-button: Auto Complete appears only once all cards are face up, so only after the game is decided. War Free re-pull: 0 of 250 ask for skip, instant or finish; the 4 "finish" hits complain that games take forever.
- Pattern? Silence in War: pattern (r2-skip-to-end F1, F4 and this re-pull). Demand in sister genres: some.
- Still true? Yes.
- Status here: missing. Auto Play plus the 1-10x slider exist (:546-550, :786-793). B1 (cap 500) and B3 (slider acts at once) are planned and cover most of the need.
- Value 1, size M. It needs a resolver that runs rounds without timers or per-round DOM work, the same rules as `battle`, an end summary (C3), and tests. Not needs-decision by the three tests. Recommend waiting until B1 and B3 land, then revisiting with C3's end summary.

### D7 - Do not build: default-on or autoplay sound, loops, screen shake, confetti, per-round jingles
- Verdict: confirmed.
- Evidence re-opened: Chrome autoplay and WCAG 1.4.2 (above). https://spiral.imperial.ac.uk/entities/publication/253c32f5-d124-4a23-88b5-9aaaf114608d (Kao et al., CHI 2024, n=1,699, pre-registered): amplification "unexpectedly reduced" the motives tested, while success-dependent feedback raised them. The abstract does not report enjoyment separately.
- Pattern? Yes for sound (policy, guideline, reviews). For shake and confetti: one rigorous study plus design blogs.
- Status here: exists as policy. The page has no audio and no effects beyond the deal, glow and WAR pulse.

### D8 - Do not build: coins, levels, XP
- Verdict: confirmed, on scope more than on user complaints.
- Evidence re-opened: https://apps.apple.com/us/app/-/id1615531717 (Ironjaw): coins from "Spin and Watching Video", a level system and a store. It is rated 18+ with "Simulated Gambling", and scores 4.4 from 107 ratings, so gamification did not visibly hurt its rating. Apple feeds re-pulled: 0 of 89 War-app reviews complain about coins or levels. The Play listing for com.war.game, where the notes counted 3 of 46 reviews on coins or gambling, was not reached on re-open.
- Pattern? Weak as harm evidence. The reason is the product: XP needs storage (forbidden), and an age-gating "simulated gambling" label conflicts with a children's and classroom audience.
- Status here: none, and keep it that way. Adding any would be needs-decision (storage).

### D9 - Do not build: gacha or near-miss tricks
- Verdict: confirmed (single source, obvious fit).
- Evidence re-opened: https://gurugamer.com/reviews/same-machine-different-skin-what-gacha-pulls-and-slot-reels-have-in-common-27099/amp (2026-07-28): near misses "can increase arousal or motivation to continue"; delayed reveals are used to encourage repeat pulls.
- Pattern? Single article (adjacent-watching S9-S11 are design opinion). War has no pull loop to exploit, so nothing is lost.
- Status here: none.

### D10 - Do not build: ads
- Verdict: confirmed, strongest of the four.
- Evidence re-opened: ads named in 153 of 250 recent MS Solitaire reviews. In the no-ads War app (Fortuisoft id6471267698) 13 of 40 reviews praise the absence of ads; War for Two (id997498692) has 5 of 44 on ads. Ads would also need network calls the CSP blocks.
- Pattern? Yes (classic-ux F1, direct-mobile F2, direct-web F6, re-pull).
- Status here: none. No-ads is a selling point; any ad is needs-decision (network, scope).

## Not reached
- https://play.google.com/store/apps/details?id=com.war.game - WebFetch returned only navigation; wanted the coin and gambling reviews (D8) and the rating.
- Rendering in the desktop browser pane: the pane was hidden, so the animation clock stayed at 0. The C6 opacity figures and the C7 audible check are untested.
- Not re-opened, to save calls: the Pokemon TCG Pocket article (dexerto) and Hearthstone forum threads (C16), and the FreeCell stats feed (C3).

---

## check-3 - knock-down pass on C8-C11, C17, D11-D17
Opus 5.5, 2026-12-04. Pages re-opened: 12 (App Store id997498692 and Simply War listings, App Store review RSS id997498692, Scholastic, Right Start, PBS, Google Play com.war.game, gamesvora, playboardgames, rarepike variants, pagat war, Wikipedia Top Trumps). Local re-runs: scratch `sim2.js` (3000 games), cached App Store review JSON (887 unique War reviews, 912 MS Solitaire). Repo read: docs/DOC-MAP.md, docs/BACKLOG.md 10-34, warcardgame.html 506-620 and 694-783, tests/security.test.js (grep).

### C8 - Same-device two-player (pass-and-play), Flip per zone, hidden until both tap
- Verdict: **weakened**. Supply is a real pattern; the demand number was overstated and the asks are for online, not same-device.
- Evidence re-opened: https://apps.apple.com/us/app/id997498692 says "with two players on the same device" (938 ratings, 4.5). https://apps.apple.com/mx/app/simply-war/id6756462430 lists "Pass-and-play mode for two players" ($19) and a session score across rematches. https://itunes.apple.com/us/rss/customerreviews/page=1/id=997498692/sortby=mostrecent/json: 44 reviews.
- Pattern? Yes for supply (7 apps per r2-pass-and-play F1; 2 re-confirmed). Demand: the "88 reviews" are 44 unique (mostrecent and mosthelpful feeds are the same 44 ids). Of those, 1 says "do it against your friends", 2 ask for real people online; 1 grandparent review praises it. No review asks for local two-player by name.
- Still true? Yes, both listings live (id997498692 v5.1.0, Nov 2026).
- Status here: **missing**. One Flip button (warcardgame.html:543), labels "You"/"CPU" fixed in markup (512, 532), `battle` names CPU in copy (712, 718, 731).
- Value 2, size M (notes estimate 60-120 lines plus tests). **needs-decision** (new mode, new audience). Question for Nick: add a "2 players, same device" choice to the rules menu? Recommendation: not now; revisit after B5 ships, since nobody asks for it and the app that has it still gets "real person" asks.

### C9 - Math War variant: two cards each, higher sum/product wins, deck 1-10, equation shown
- Verdict: **confirmed** as a real home/classroom game; **weakened** on the spec details and on digital demand.
- Evidence re-opened: https://www.scholastic.com/parents/school-success/learning-toolkit-blog/math-war.print.html (ages 5-13, 2 cards each, sum/difference/product, "only use the digits 1 – 9", ties not covered). https://rightstartmath.com/war-game/ (two cards each, equation said aloud, tie = two down then two up). https://www.pbs.org/parents/crafts-and-experiments/practice-math-through-card-game-war (advanced: two cards with add/subtract/multiply; young players use 2-10, no faces or aces).
- Pattern? Yes for the rule (3 re-opened sources agree on two cards, highest result). No standard deck: 1-9 (Scholastic), 2-10 (PBS), 0-10 own deck (Right Start). "1-10, ace = 1" is our choice, not a standard. Digital demand thin (r2-math-war F9-F10; craft-variants F3: no review asks for it by name).
- Still true? Yes (pages live, undated).
- Status here: **missing**. `battle` compares one card each (warcardgame.html:704-715); `RANKS`/`RANK_VAL` (564-566) have no ace-low or face-removal; no equation copy.
- Value 2, size L (two-card flip UI, 4-card pot, war with two face-up each, screen-reader copy, simulator mirror, tests). **needs-decision** (new mode for a new audience: classroom/homeschool). Question: add "Math War (sum)" to the rules menu? Recommendation: defer until B5a-c land; if built, sum only, faces removed, ace = 1, equation shown ("7 + 9 = 16").

### C10 - Uncapped/classic option in the B5 menu beside the B1 500-round cap
- Verdict: **confirmed**, with a caveat on the review evidence.
- Evidence re-opened: https://play.google.com/store/apps/details?id=com.war.game - inline review: "option to set the rules to unlimited wars"; another objects to having to "win three rounds of war"; developer reply promises "a pure classic mode". https://playboardgames.org/play/war offers "Play it out" beside 50/100/200 caps. https://gamesvora.com/games/war makes round limit a mode under Options.
- Pattern? Yes: 2 web pages keep uncapped play beside their caps, plus 2 Play reviews and a dev reply (3 independent). Caveat: the Play asks react to that app's "first to 3 wars" rule, far harsher than a 500 cap; "5 of 46" was not re-counted (RPC pull not redone; 2 seen inline).
- Still true? Yes; com.war.game still says "Win by collecting all 52 cards or by winning 3 wars first".
- Status here: **partly**. The page is uncapped today (`finishRound` ends only on an empty deck, warcardgame.html:746-755). B1 makes the cap the default and B5c lists `cap-500-overtime` as a variant, but no backlog row names a "Classic (play to the last card)" choice.
- Value 2, size S (one flag in the B5a rules object). Not needs-decision by the rules (no storage, network or scope change). Note for Nick: B1 makes the cap default, so the uncapped choice has to be named in B5c.

### C11 - Short-game option: 32-card or half deck, median 53-67 rounds vs ~200
- Verdict: **confirmed** (numbers reproduced); scratch-model caveat.
- Evidence re-opened: re-ran `sim2.js` (3000 games): classic median 204 / p99 1006; half deck 66 / 331; 32-card (7-A) 52 / 274; all fair (48.8-49.7%), no draws. https://apps.apple.com/us/app/id997498692 offers a "32-card or 52-card deck". playboardgames (caps 50/100/200) and com.war.game ("3 wars first") show other short forms.
- Pattern? Yes: 4 comparables ship a shorter game (deck size, cap, timed or N-wars). Caveat: `sim2.js` is a scratch model, not checked seed by seed against the page the way `tests\simulate.js` is. Half deck has few wars (3.8 per game); 32-card has more per 100 rounds (11.0 vs 6.3), so it is the livelier short game. One Play review calls a short version "too short", so keep it optional.
- Still true? Yes.
- Status here: **missing**. `makeDeck` builds 52 (warcardgame.html:572-578); `newGame` deals `slice(0, 26)` (611-612); markup says "26 left" (516, 536). Overlap: B1 cuts only the tail (p99 ~500), not the median; B5c's variants do not shorten the median (r2-simulate-variants F2). So this is new, and it rides on B5a's rules object.
- Value 2, size M (page change is small; simulator mirror, model-vs-page test, BALANCE.md regen make it M). Not needs-decision.

### C17 - Win/loss tally and stats: session-only vs persistent
- Verdict: **confirmed** that asks are rare; session-only tally is optional, persistent is a decision.
- Evidence re-opened: re-counted cached App Store reviews: 887 unique; stat/record wishes found: "keeping record of players' wins and losses would be a plus" (2012), "additional statistics" (2013), "Please save the game" (2026). https://gamesvora.com/games/war says stats "are saved in your browser on this device" (only web War page with stats). id997498692 shows end-of-game stats (rounds, wars, wins) but keeps no history per its listing.
- Pattern? Supply: 3 apps/pages show stats (gamesvora, id997498692, Simply War session score). Demand: 2-3 wishes in about 900 reviews; classic-ux F5-F6 shows stats matter to daily-habit solitaire players, which transfers weakly to War.
- Still true? Yes.
- Status here: **missing**. `endGame` shows only the title and round count (warcardgame.html:762-772); state has no tally (589-593). tests/security.test.js:52 bans `localStorage`, `sessionStorage`, `indexedDB`, `document.cookie`.
- Session-only tally (wins/losses/draws this visit, plus wars in last game): value 1, size S, no decision needed. Persistent stats or saved settings: value 1, size M, **needs-decision**. Question: relax the no-storage rule for stats? Recommendation: no; ship the in-memory tally only if cheap.

### D11 - Do not build accounts
- Verdict: **confirmed**. 55 of 912 cached MS Solitaire reviews name sign-in/account (notes: 57). Accounts need a server; CSP `default-src 'none'` (warcardgame.html:7) forbids it. Zero War reviews ask for one.

### D12 - Do not build leaderboards
- Verdict: **confirmed**. Re-opened com.war.game sells "climb the leaderboard" next to coins and spin rewards; no review seen asks for one. Needs network and identity.

### D13 - Do not build online multiplayer
- Verdict: **confirmed**, with real but small demand: 2-3 of 44 unique id997498692 reviews want real or online opponents. Needs a server, banned by CSP; com.war.game reviews cite disconnects.

### D14 - Do not build 3-4 player local play
- Verdict: **confirmed** for now. Rules are real (pagat: "17 for 3 players, 13 for 4", all join wars, drop out; rarepike: 3-player games "tend to be shorter"). Supply is one app (The War - Card Game), zero ratings; no review asks by count. Size L (four-pile layout, elimination). Revisit only after pass-and-play.

### D15 - Do not build Slapjack / Egyptian Ratscrew
- Verdict: **confirmed**. rarepike calls ERS "the most popular War variant", but both are slap/reflex games for 2-8 humans; against a CPU it is a reaction-time game, a different product.

### D16 - Do not build Casino War betting
- Verdict: **confirmed**. rarepike: ante, surrender or go to war, house edge about 2.88%; a betting game. Play reviewers read coin economies as gambling (r2-uncovered F5); kids are the core audience.

### D17 - Do not build Top Trumps stat-choice mode
- Verdict: **confirmed**. Wikipedia: the player "selects a category from their topmost card"; cards carry themed numeric stats (since 1978). Needs new card data, so it is a different game, not a War variant.

## Not reached
- Google Play review RPC for com.war.game (the 46-review pull) - not redone; only inline reviews seen, so "5 of 46" is unverified.
- Cards Battle, Leaflock, War Free, The War - Card Game listings (C8 supply) - not re-opened; relied on 2 re-opened listings.
- Reddit items in r2-reddit-voice.md (C9) - not re-opened (cached PullPush copies only).
- TPT, Lakeshore and Fraction War app pages (C9 digital demand) - not re-opened.

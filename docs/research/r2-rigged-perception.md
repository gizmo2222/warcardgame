# r2-rigged-perception
Sonnet 5.5, 2026-12-04. About 17 pages opened with WebFetch (3 more failed or timed out), 15 searches, 1 scratch simulation (20,000 games of the rules as built, not a repo file). Round-one notes consulted only by grep for "rigged".

## Findings
F1. Humans expect random sequences to alternate more than they do and read long runs as non-random (alternation bias; clustering illusion; gambler's fallacy). Falk and Konold report a typical "random" alternation rate of about 0.6 against 0.5 for a fair source. Strength: pattern, but second-hand from search summaries, the primary PDF would not render. S1, S2, S13.
F2. In War specifically, streaks that look like rigging are the norm in a fair game. Simulated 20,000 games, as built: the player loses 5+ rounds in a row at some point in 88% of games, 8+ in 33%, 10+ in 10%. Loses 3 consecutive wars in 61% of games, 5+ wars in total in 65%. Trails by 14+ cards at some point in 77% of games and still wins 35% of those. Player wins 50.1%. Strength: single source (own sim), but exact. Detail table.
F3. Two big shuffle responses (iPod Smart Shuffle, Spotify 2014 and Fewer Repeats 2025) fixed the PERCEPTION by making the generator less random (spread artists apart). Jobs: "we're making it less random to make it feel more random". Spotify 2025: "statistical randomness doesn't always translate into perceived randomness". Strength: pattern (S3-S6). Neither source reports complaints before and after.
F4. No source found reports a measured drop in "rigged" complaints after any change: not Spotify, Apple, Civ, Trickster, GameDuell, Backgammon apps. The evidence base for every candidate is mechanism and design opinion, not outcome data. Strength: pattern (negative, 10+ sources checked).
F5. Telling players "it is random, we tested it" does not settle it. MTG Arena: a data analysis of several hundred thousand games showed the shuffler matched expectation, and the article says players still disagree. Governor of Poker 3 and Steam threads: dev "certified RNG" replies did not address players. Strength: some (S7, S10; BGA S17 admin answer also unpersuasive).
F6. Developers who go further publish checks the player can run: aifactory Backgammon offers manual-seed replay, swapped-dice replay, manual dice entry to prove the CPU cannot look ahead, plus third-party certification, and reports about 1,030 cheating claims in 2 years from about 440,000 users (0.04%, its own figure). No before/after. Strength: single (S16). Trickster offers Deal Statistics (your own deal log) (S9).
F7. One credible outcome claim exists for showing true odds: Civ IV designer Soren Johnson says a help mode showing exact combat odds "drastically increased player satisfaction with the underlying mechanics". Single, developer's own words, no numbers (S11).
F8. Rigging claims are sometimes right: Slay the Spire 2 had a real correlated-RNG bug found by a player after community complaints; MobilityWare filters deals by player setting. So a published, checkable method protects honest games and is the only thing that can distinguish them. Strength: single (S15) plus S8.
F9. Education about probability reduces gambler's-fallacy beliefs in controlled studies (adolescents n=72, regular gamblers n=94, undergrads n=397 preprint), but those are multi-week programs, with a control group improving too in one, and none tests a one-line in-app note. Strength: some, weak transfer (S14).
F10. The War case differs from music or loot: there are no decisions and no hidden CPU information, so "the CPU cheats" has nothing to attach to except luck, and players cannot blame their own play. Johnson/Kelly: players accept losses when they feel they are the active agent; perceived unfairness comes from randomness plus opacity. Strength: some, opinion (S11, S12). Round one: 12% of reviews, 32% of 1-2 star name rigged; 6 of 40 recent reviews in the newest app still do.
F11. Round-one reviewers ask for a shuffle ("winning card always goes to the bottom") although the pot is already shuffled here: the fix there is to signpost the existing rule, which costs one line and is truthful.

## Candidates
Mark is against brief.md.
- C1. Never bias the deal or the shuffle to "feel" fairer (no streak breaking, no balanced deals). War here is fair at 50.1% and the page can say so; F3's Spotify route would make the claim false and the tests (seed-by-seed model) would flag it. Do not build. (F2, F3, F8)
- C2. Expectation copy with real numbers, on the game-over dialog and the rules text: for example "In a fair game you will lose 5 rounds in a row about 9 games in 10, and 3 wars in a row about 6 in 10." Numbers come from tests\simulate.js, so they can be regenerated and checked. new. Best-fit cheap measure; evidence is mechanism (F1, F2, F9), not outcome data. (F1, F2, F9, F10)
- C3. One sentence on screen that states the facts that answer the top review lines: "Both decks were shuffled; winnings are shuffled into the bottom; the CPU has no choices and sees nothing." partly (pot shuffle exists, not signposted; round-one candidate already proposes it). (F5, F10, F11)
- C4. Show a short game code (seed) on the game-over dialog and let Play Again or a rules-menu field replay the same deal, in memory only. Lets a suspicious player check that the CPU makes no decisions and, with Flip only, that the same flips repeat. The nearest practice to "provably fair" in a non-gambling game (aifactory replay, F6). new, needs a seeded generator and an approval (changes deck/shuffle code, and "no outside input" test must allow a typed seed); evidence single. (F6, F8)
- C5. Game-over stats line: rounds, wars won/lost, longest losing streak, biggest deficit that you came back from (data already in memory). Reframes "unlucky" as normal and is closest to Civ IV's odds display and Trickster Deal Statistics. new. Evidence single, so treat as medium priority. (F2, F6, F7)
- C6. Do NOT build: a "provably fair" cryptographic commit/reveal (needs server or hash chain, no audience, casino-flavoured), a "fairness certified" badge, or a visible shuffle animation as the main answer (no source tested it; MTG data and GoP certified replies show assertions alone fail). (F5, F6)
- C7. Do NOT claim "tested" or "audited" in copy unless the claim is true and linkable: docs/BALANCE.md and the seed-by-seed test are real, so link to them from the rules dialog? needs-decision: the CSP forbids outside URLs, so only plain text mention is possible. new. (F5, F6)

Conclusion for Nick: no cheap measure has outcome evidence. The best-supported order is C3 (truthful signpost, one sentence), then C2 (numbers from our simulator), then C5 or C4 if he wants a checkable element; never alter the shuffle (C1).

## Detail

### The simulation (F2)
Scratch script in the session scratchpad, not in the repo. Rules as built: 26 each, aces high, higher takes both, pot shuffled into the winner's bottom, tie lays up to 3 down keeping one to flip, short-handed side loses war. 20,000 games, Math.random, capped at 5,000 rounds (none hit). A "round" is one top-level battle, a war counts as one round. "Wars in a row" means consecutive wars lost with any won plain rounds between; it is an upper reading, so say "wars" not "rounds" in copy. Trailing counts cards held by the opponent minus yours at any round end.
| Event for the human player in one fair game | % of games |
|---|---|
| Loses 5+ rounds in a row at some time | 88.2 |
| 6+ | 73.0 |
| 7+ | 53.4 |
| 8+ | 33.4 |
| 10+ | 9.8 |
| 12+ | 2.3 |
| Loses 2+ wars in a row (consecutive wars) | 81.2 |
| 3+ | 61.2 |
| 4+ | 35.8 |
| 5+ | 16.7 |
| Loses 1+ wars in total | 94.6 |
| 3+ wars total | 81.6 |
| 5+ wars total | 64.7 |
| Trails by 14+ cards at some point | 77.0 |
| Trails by 22+ cards at some point | 68.8 |
Other: median 12 wars and 202 rounds a game; player trailing 14+ cards at some point still wins 35.2% of those games (29.5% at 20+); lead changes median 5, 10th percentile 0, 90th percentile 17; overall player win 50.1%. Median rounds matches the repo's "about 200", so the sim agrees with docs/BALANCE.md.

### Perceived randomness science (F1, F9)
- Search summaries of Falk and Konold 1997, Falk 2007 and Yu et al. 2018: people produce and judge as random sequences with alternation about 0.6-0.7, underestimate streaks, treat them as non-random. Kahneman and Tversky "local representativeness" cited secondhand. The Falk and Konold PDF (S13) returned scanned images; Gilovich-Vallone-Tversky PDF failed on a certificate error. Marked secondhand.
- Hot-hand: GVT 1985 called it a cognitive illusion; Miller and Sanjurjo 2018 contest the original method (search summary only). Does not change the War point: War has no skill, so any streak is chance.
- One streak experiment (search summary): when the scenario was judged less random, people kept expecting the streak to continue. Not opened.
- Debiasing: Primi and Donati 2022 (72 adolescents, programme reduced distortions only in training group), Armstrong et al. 2020 (94 gamblers, 4 weeks, control also improved), Abel et al. 2020 dice game field experiment (effect varied), Bishop and Feltz preprint (397 students, d over 0.80, persisted 16 months). All from search summaries, not opened. None tests a one-line note.

### How apps answered (F3-F8)
- iPod 2005: Levy (Newsweek) believed his Steely Dan streaks and concluded the shuffle was truly random; Apple shipped Smart Shuffle; Jobs quote (PopSci S5, Kennedy S6). Apple never released the code (search summary of Froelich 2009, unopened). No complaint data after.
- Spotify: Fisher-Yates for about 5 years, then 2014 rewrite spreading artists (digitalmusicnews S4: "shuffle button is broken" complaints; Poláček wrote it in about 15 lines). PopSci credits Fiedler's 2007 algorithm instead; the sources disagree on credit and I did not open the Labs post (404 on my guessed URL). 2025 engineering post S3: Fewer Repeats now the default for Premium, Standard Shuffle (Mersenne Twister) kept; "no before-and-after data".
- GameDuell Canasta FAQ (S8): "always 100% random", tests regularly, but admits "some variations may happen" and rests on own testing. Tone is assurance; no evidence it worked.
- Trickster Cards (S9): Fisher-Yates plus cryptographically secure PRNG stated; Deal Statistics log for 60 days; says nothing about streaks. A documented method, but no complaint data.
- MobilityWare: store listing lets players choose a share of Winning vs Random deals (search summary only; the listing was not opened). Microsoft: no official fairness statement found; FreeCell analysis says over 85% of 32,000 deals solvable (search summary of a forum or blog, unverified).
- MTG Arena (S7): 17Lands data, several hundred thousand games, opening lands match expected; "players still disagree". Bo1 hand smoother exists and players confuse it with the shuffler (search summary, draftsim/mtgazone not opened).
- Backgammon apps (S16, S17): aifactory author gives Littlewood-style arguments with numbers (120,000 daily players, about 688 would see 40% or fewer doubles by chance; one user 67 vs 32 first-roll doubles is 1 in 4,900 yet inevitable across 440,000 users), offers replay-by-seed and certification (GLI). BGA admin: "humans are poor at judging randomness"; a poster says nobody claiming a problem has produced statistics. App Store listings: Backgammon One and The Backgammon show dice statistics (search summary).
- Civ IV (S11): minimum distance between iron sources solved the clustered-resource complaints; odds display "drastically increased player satisfaction". Both are developer claims.
- Slay the Spire 2 (S15): real correlated RNG, found by a fan analyst after complaints; dev said top priority. Shows rigged claims are testable and sometimes right.
- Pokemon TCG Pocket coin-flip tracking: search summary says game-wide RNG looked within expectation while players still raised fairness; the article itself returned 405.

### War app reviews, for context (round one, not recounted)
voice-app-reviews: 103 of 887 reviews (12%) and 74 of 229 at 1-2 stars name rigged; direct-web: about 14 of 50 helpful-sorted War Free reviews; direct-mobile: 10 of 44, 10 of 37, 5 of 40 in three apps. A War Free reviewer quoted in a search summary "I've won 3 to my computer opponent's 0 so,no it's not rigged"; the counter-voices exist.

### Disagreements
- Does explaining help? Opinion pieces (S11, S12, S17) say yes by making players feel agency or understand odds; outcome evidence (S7, S8 summaries) says assertion alone does not. I believe numbers plus a checkable element beat bare assertion, but none is measured.
- Is making it less random legitimate? Spotify and Apple say it is a feature. For a fair 50/50 game with a seed-by-seed test and a stated rule that the pot is shuffled, I would not.

## Not reached
- Poláček's 2014 Spotify Labs post (guessed URL gave 404); wanted his own wording and any complaint figure. Search for it returned only secondhand summaries.
- Falk and Konold 1997 PDF text (scanned images) and the GVT 1985 PDF (certificate error): wanted the exact alternation figures.
- Pokemon TCG Pocket coin-flip article (405) and the unopened search-only results (draftsim, mtgazone, Steam threads, Apple App Store listings for backgammon and MobilityWare, Microsoft Answers threads).
- PullPush Reddit search with a plain query returned unrelated 2026 posts; no War-specific Reddit evidence from this angle (round one has the Showerthoughts thread).
- Any dataset of complaint rates before and after a fairness change. I found none; it likely does not exist publicly.

## Sources
S1 https://www.gamedeveloper.com/pc/analysis-soren-johnson-on-playing-the-odds (Johnson on probability perception, Civ IV; opened 2026-12-04).
S2 https://www.gamedeveloper.com/design/take-a-chance-the-illusion-of-randomness-in-games (perceived randomness, dice; opened 2026-12-04).
S3 https://engineering.atspotify.com/2025/11/shuffle-making-random-feel-more-human (Spotify engineering, 2025-11; opened 2026-12-04).
S4 https://www.digitalmusicnews.com/?p=138838 (Spotify shuffle rewrite story; opened 2026-12-04).
S5 https://www.popsci.com/technology/shuffle-play-history/ (shuffle history, Jobs quote; opened 2026-12-04).
S6 https://www.denniskennedy.com/blog/2006/10/shuffle-logic/ (2006-10 blog, Levy and Jobs; opened 2026-12-04).
S7 https://mtgrocks.com/according-to-data-mtg-games-arent-rigged-after-all/ (MTG Arena shuffler data; opened 2026-12-04).
S8 https://gameduell.helpshift.com/hc/en/23-canasta/faq/1493-understanding-our-card-distribution-system (Canasta fairness FAQ; opened 2026-12-04).
S9 https://500.trickstercards.com/help/random-deals/ (Trickster random deals help; opened 2026-12-04).
S10 https://js13kgames.com/p/games-feel-rigged.html (why games feel rigged, opinion; opened 2026-12-04).
S11 https://gamedeveloper.com/design/opinion-fairness-is-a-perception (Kelly, 2011 opinion; opened 2026-12-04).
S12 https://www.gamedeveloper.com/design/perceptions-of-randomness-social-games-and-game-design (opinion; opened 2026-12-04).
S13 https://srri.umass.edu/sites/srri/files/FalkKonold1997/index.pdf (Falk and Konold 1997; PDF unreadable; claims via search summary).
S14 Search summaries of PMC8943676 and Springer s42330-022-00229-y and Bishop and Feltz preprint (debiasing studies; not opened).
S15 https://www.pcgamesn.com/slay-the-spire-2/correlated-rng (STS2 correlated RNG; opened 2026-12-04).
S16 https://www.aifactory.co.uk/bg.htm (Backgammon "do programs cheat", seeds and certification; opened 2026-12-04).
S17 https://forum.boardgamearena.com/viewtopic.php?p=62963 (BGA dice complaint thread; opened 2026-12-04).
S18 Search summaries only: Slashdot 2005 iPod thread, NPR 2005 piece (fetch timed out), Trustpilot MobilityWare, App Store listings.

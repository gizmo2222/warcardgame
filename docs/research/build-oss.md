# build-oss
Sonnet 5.5, 2026-12-04. About 45 pages/files opened (gh API repo trees, READMEs, source files; 8 web pages), 12 web searches, about 30 GitHub repo searches. Angle: open-source War builds on GitHub. Brief questions 1, 2, 6.

## Findings
F1. GitHub has no popular open-source War game. Best star counts found: 16 (a Beggar-my-Neighbour simulator), 11 (jQuery War), 4 (a 2013 simulator); nearly every War repo has 0-1 stars. The genre is learner exercises, not a field with a leader. Strength: pattern (about 25 repos listed in searches, 20+ inspected). S1-S20.
F2. Most "War" repos skip the long-game problem by changing the game: they play the 52 cards once and compare scores (no pot recycling), so the game always ends in 26 rounds. Seen in 4 of 14 inspected (ItsAl3xx, ZaneDalco, bartsw01 spec, adamsro style). Strength: pattern. S3, S4, S9.
F3. Of repos that do recycle the pot, only 3 of about 10 inspected guard against endless play: a 1000-round "toggle" draw (arjun120), a rounds parameter (johncmunson; the loop condition appears to ignore its own cap), and a 3000-move stop in a blog simulation. The rest are bare `while both have cards` loops (lethain, idbord, Ales). Strength: pattern. S6, S10, S12, S13.
F4. Pot order is the known cause of endless games. A 2015 simulation that put won cards on the bottom in fixed order found 11.565% of 200,000 games never ended (stopped at 3000 moves). Wikipedia says order is usually unspecified and a non-random order can change the outcome. vbabel/war (random order), Ales (random order) and this project (shuffled pot) avoid it. Strength: pattern. S11, S7, S5.
F5. One player-facing escape for endless games exists in the wild: a per-side "shuffle" button, because "scenarios can arise resulting in an endless loop" and the author's family did the same with real cards (nuetzi). A player-controlled shuffle of your own pile is a human answer to cycles. Strength: single. S14.
F6. The strongest OSS comparable for scale and replay is "Ludicrous" (updated 2026-11-21, 0 stars): seeded games, shareable links carrying a `max_rounds` parameter, playback at 1/3/10 rounds per second, a scrubber you can click to seek, a chart of card counts. Shows what a "watch the whole game fast" feature looks like. Strength: single. S15.
F7. Rule options that repos actually expose: 3 face-down vs 1 face-down (README text only), N-player with a rule that players eliminated mid-war (vbabel, tested with jest), configurable suits and ranks (vbabel, Pour la Science code), "cards in the war" counts of 4 (MisterTeeRoland: up to four drawn, last flipped). No repo had an in-page rules menu. Strength: some (3 repos). S2, S5, S16, S17.
F8. Stats in OSS War are simulators, not in-game: mean/median/percentile of game length (mrcoles 2013: median about 7.8 half-deck cycles, 99th percentile about 40.6; idbord 100k to 1M games; Go simulator gruen). None keeps a player's win history. Strength: pattern. S8, S18, S19.
F9. Card rendering splits three ways: image files per card (6 of 14: PNG or SVG sets, one repo ships 460 KB to 1.1 MB per face SVG), pure CSS/Unicode (RolbitDev, ezzylan, CSS-Playing-Cards using &spades; entities), and generated SVG (cardmeister, 500 KB raw / under 16 KB gzipped for 52). Unicode/CSS needs no network and fits a CSP `default-src 'none'`; embedded `data:` SVG would need `img-src data:`. Strength: pattern. S9, S20, S21, S22.
F10. Accessibility is essentially absent: 0 of 7 browser War repos inspected have `aria-*` or `role=`, 0 give card images alt text (MisterTeeRoland injects `<img>` with no alt), none mention reduced motion. Only 5 of 7 set `lang`. Card libraries: svg-cards and CSS-Playing-Cards state nothing on accessibility; CSS-Playing-Cards has a `fourColours` class; cardmeister has `suitcolor` four-colour setting but no four-colour mode. Strength: pattern. S9, S14, S20-S22.
F11. Test practice is thin: tests found in vbabel (jest, snapshot), arjun120 (Python and a CRA test stub), Ludicrous (Python/Rust parity tests with golden recordings, CI). The other repos have none. A 100% line, branch and mutation-tested single file is far beyond the field. Strength: pattern. S5, S10, S15.
F12. Auto play with a speed slider, space-bar advance and "any key advances" exist in small repos (RolbitDev, nuetzi). Animations lean on animate.css/jQuery slide-off (MisterTeeRoland: cards slide 2000px toward the winner, a "WAR" banner for 1 second). Strength: some. S14, S16, S23.
F13. Long-game research is rich and open: Beggar-my-Neighbour has a proven infinite game (2024, Casella et al.), records of 8,344 turns (published list), and a Mastodon bot posting it forever; War itself has a Pour la Science 2025 code release studying record lengths and cycles. This is trivia/interest content, not a feature request. Strength: some. S24, S25, S26.

## Candidates
C1. Keep the shuffled pot as the main anti-cycle rule; it is the documented fix (F4). Exists.
C2. B1 round cap with overtime: the field either has no cap or an unreliable one (F3); a cap decided by card count is a known pattern (johncmunson) but needs a tested loop condition. Our tests already cover; keep the 500/overtime plan. Partly exists (planned B1). F3
C3. Optional cycle guard in the simulator/cap: arjun120's check is deck sizes toggling for 1000 rounds. With a shuffled pot it is unnecessary; do not build. F3, F4
C4. Consider an optional "Shuffle my pile" action as a house-rule, mirrors nuetzi's family rule; low value because the pot is already shuffled. Needs-decision, probably do not build. F5
C5. "Skip to end / fast-forward" with replay scrub (Ludicrous): a Fast-forward at 10x or a "play to the end" button is the smaller version. Speed slider exists (1-10x); a "finish game" button is new. F6
C6. Rules menu variants: the field supports `3 face-down` vs `1 face-down`, 4-card war, and N players only as README text or code constants; our three planned variants (B5a-c) are already beyond OSS norms. N-player/3-player (17 cards each, Wikipedia) is the one common variant we do not plan. Partly exists. F7
C7. Seeded game and shareable seed link (Ludicrous) would let a player replay a long game; conflicts with no-network/no-URL-input rule (the test forbids reading the URL). Needs-decision, lean no. F6
C8. Card faces: stay with CSS/Unicode text rendering; no external or data: images, which suits the CSP. Add a four-colour suit option as a rules/menu toggle (in memory only), as CSS-Playing-Cards does with a single class. Four-colour: new. F9, F10
C9. Accessibility is a differentiator: aria-live region, aria-disabled Flip, reduced motion, contrast are already built and absent in all 7 sampled repos. Add readable card names (e.g. "Queen of hearts") in text for each card if not already present. Exists / partly. F10
C10. Do not build: multiplayer lobby, server, accounts (searches found none worth copying; arjun120 uses Flask+MySQL+React and has 0 stars); in-game stats that persist (no OSS War has them; conflicts with no-storage). F1, F8
C11. In-game stats of the current game only (longest war, wars so far, biggest pot) are not seen in OSS and need no storage; consider on the game-over dialog. New. F8

## Detail

### Search method
`gh search repos` for: war card game javascript/html/python/react/unity/android/rust, topic:war-card-game, beggar my neighbour, and others (several returned nothing or hit the rate limit). Web searches added 15 more repos. All star counts and push dates read from the GitHub API on 2026-12-04.

### Repos opened (stars, last push)
- MisterTeeRoland/war: jQuery + animate.css, 11 stars, 2017. Playable site linked. Up to 4 cards drawn in war; game ends when one player holds all cards. No aria, no alt, no storage, no tests. Cards slide off-screen toward the winner, WAR banner 1 s.
- RolbitDev/War-web: single HTML (13.8 KB), Bootstrap 5, 2025, 0 stars. Multi-war chains, auto-play with speed slider, flip animation, CSS-rendered cards, space shortcut, mobile-friendly; no variants, no tests, no aria; live demo "coming soon".
- nuetzi/warCardGame: HTML/CSS/JS, 2022. Player shuffle button per side, any key advances, reset button, Fisher-Yates; loser is the player short of cards in a war. No aria.
- vbabel/war: JS with jest and snapshot tests, 2023. Rules written down: one hidden card per war, loser if cannot contribute, stalemate splits spoils, spoils to bottom in random order, N players up to half the cards, configurable suits/ranks via CLI.
- arjun120/war-card-game: Flask + MySQL + React, 2023. Draw declared after 1000 rounds of deck sizes toggling between two values ("The threshold is arbitrarily initialized to 1000"). Has war-tests.py and a React test stub.
- johncmunson/war: JS CLI, 2018. Optional `rounds`; when set, the loop is `while (rounds !== 0 || both have cards)`, which looks as though it ignores the cap once rounds hit 0 (my reading of the snippet, not run). Winner at cap by card count, "Tie!" possible. To-do list wishes: configurable flags, learning game, tests.
- ItsAl3xx/war-card-game-javascript-project: 2024. One pass through the deck, score by round, ties give nobody a point. No war.
- ZaneDalco/WarCardGame-Python: tkinter, pygame music loop, 2024. Single pass, point scoring; ties replayed as "another round"; has rules screen and music. Future ideas listed: online multiplayer, better animation, mobile.
- bartsw01/GA-Project1-War-CardGame: 2020. Bootstrap, SVG card images per card (some 60+ KB), spec table; planned "variant: cards go into player decks instead of discard pile" (so the first build also scored).
- AlesChudarek/card_game_war_simulation: 100,000 games, recursion for wars, random table order, draws if short on cards; average length only.
- idbord/war_card_game: asyncio simulation of 100k to 1M games with a histogram, motivated by "wondering about the average length of the game".
- mrcoles/war-js (2013): deterministic simulator; stats in half-deck units; median 7.79, p95 26.8, p99 40.6, max 85.7 (about 2,200 flips).
- lethain.com Python article: `while a_cards and b_cards`, no cap, round counter for printing only.
- dirgepye/war-card-game-html5-javascript (2015): lodash, with a todo of "HTML CSS view, Card Graphics".
- KernFerm/War-Card-Game (2026-11-27): listed with a pyarmor-obfuscated binary (.pyd) and a "secure" claim; not run, not read as code; treat as untrusted.
- CodeManEthan/ludicrous (2026-11-21): see F6; CI, Python and Rust engines, parity tests, 1,000-player demo of 14.5 million rounds.
- cristal-smac/bataille (2025): Lille code for the Pour la Science paper, French War as integer arrays, parametric number of suits and values, records files.
- matthewmayer/beggarmypython (16 stars, 2025) and mscroggs bot: proven infinite Beggar-my-Neighbour game (2024), record 8,344+ turns table.

### Card libraries
- cardmeister: SVG via custom element, data: URI image, options for suit/rank colours, 52 cards about 500 KB raw, under 16 KB gzipped, Unlicense; no documented ARIA.
- selfthinker CSS-Playing-Cards: HTML entities for suits, `fourColours` class; accessibility not discussed; licence not on the page.
- htdebeer SVG-cards: 185 stars, LGPL-2.1, 169x245 natural size; a licence consideration for embedding.

### Tallies
- Inspected 14 War/Battle implementations in detail. Recycle the pot: 10. Cap or cycle guard: 3 (arjun120 1000-round, johncmunson rounds param, Ludicrous max_rounds). Single-pass scoring: 4.
- Browser War repos checked for ARIA, alt, reduced motion: 7 inspected, 0 with any.
- Tests present: 3 of 14.

### Disagreement
The web summary of one search claimed 16.67% of simulated games ended infinite; I could not open that source. The page I opened says 11.565% of 200,000. I use 11.565%. Both agree that fixed-order bottoms create cycles.

## Not reached
- https://towardsdatascience.com/simulating-the-card-game-war-ebafb4462a6a/ returned 403; wanted its game-length numbers.
- Github code search for "max rounds" in War repos: not run (rate-limit risk).
- Stack Overflow thread on War infinite loop only via a snippet from the search, not opened.
- gruen/wargames Go source: README empty; only listed.
- Live demos of repos (MisterTeeRoland, zachstence) were not played; no layout or touch behaviour observed. zachstence README only showed run instructions.
- Beggar-my-Neighbour records page (richardpmann.weebly.com) and the arXiv paper: referenced by READMEs, not opened.
- Per-repo issue lists: all repos have zero issues of note; none checked by votes.

## Sources
S1 https://github.com/MisterTeeRoland/war - jQuery War, 11 stars - 2017 - 2026-12-04
S2 https://github.com/vbabel/war - JS War with jest tests and written rules - 2023 - 2026-12-04
S3 https://github.com/ItsAl3xx/war-card-game-javascript-project - single-pass scoring War - 2024 - 2026-12-04
S4 https://github.com/ZaneDalco/WarCardGame-Python - tkinter War with music - 2024 - 2026-12-04
S5 https://github.com/matthewmayer/beggarmypython - Beggar-my-Neighbour simulator, 16 stars - 2025 - 2026-12-04
S6 https://github.com/AlesChudarek/card_game_war_simulation - War game-length simulation - 2025 - 2026-12-04
S7 https://github.com/AlesChudarek/card_game_war_simulation/blob/main/main.py - random table order code - 2025 - 2026-12-04
S8 https://github.com/mrcoles/war-js - 2013 simulator with percentiles - 2013 - 2026-12-04
S9 https://github.com/bartsw01/GA-Project1-War-CardGame - War with SVG cards - 2020 - 2026-12-04
S10 https://github.com/arjun120/war-card-game - Flask/React War with 1000-round draw rule - 2023 - 2026-12-04
S11 https://mathwizurd.squarespace.com/blog/2015/7/20/war - simulation, 11.565% infinite - 2015 - 2026-12-04
S12 https://github.com/johncmunson/war - CLI War with rounds option - 2018 - 2026-12-04
S13 https://lethain.com/war-card-game-in-python/ - War in Python, no cap - date not shown - 2026-12-04
S14 https://github.com/nuetzi/warCardGame - War with shuffle button and any-key advance - 2022 - 2026-12-04
S15 https://github.com/CodeManEthan/ludicrous - seeded large-scale War with replay - 2026-11 - 2026-12-04
S16 https://github.com/RolbitDev/War-web - single-file War with auto-play and speed slider - 2025 - 2026-12-04
S17 https://en.wikipedia.org/wiki/War_(card_game) - variants and pot order - n/a - 2026-12-04
S18 https://github.com/idbord/war_card_game - 100k-game simulation - 2024 - 2026-12-04
S19 https://github.com/cristal-smac/bataille - Pour la Science code, War length records - 2025 - 2026-12-04
S20 https://selfthinker.github.io/CSS-Playing-Cards - CSS/Unicode cards with fourColours - n/a - 2026-12-04
S21 https://github.com/htdebeer/SVG-cards - SVG deck, LGPL, 185 stars - n/a - 2026-12-04
S22 https://github.com/cardmeister/cardmeister.github.io/blob/master/README.md - SVG card web component - n/a - 2026-12-04
S23 https://github.com/ezzylan/warcardgame - pure CSS/JS War (index only) - n/a - 2026-12-04
S24 https://github.com/mscroggs/beggar-my-neighbour - Mastodon bot of the infinite game - 2024 - 2026-12-04
S25 https://github.com/KernFerm/War-Card-Game - obfuscated War binary, not run - 2026-11-27 - 2026-12-04
S26 https://github.com/gruen/wargames - Go War simulator, listed only - 2024 - 2026-12-04

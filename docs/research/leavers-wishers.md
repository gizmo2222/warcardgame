# leavers-wishers
Model Sonnet 5.5, 2026-12-04. About 12 pages opened via WebFetch, 144 App Store reviews read by script, 7 searches. Reddit and Google Play not reached.

## Findings
F1. Length is the top "leaver" theme in what I could reach, but it is boredom more than duration: 15 of 144 App Store reviews (10%) of 4 War apps say boring/repetitive/too long; only 3 name duration. Ads (21) outrank it. Strength: some (S1, S2).
F2. The complaint is "nothing to decide": reviews say "just click a card", "all you do is tap", "no strategy or tactics". 2 of 144 name strategy outright, more imply it. Pagat flags decision variants with [D] for 17 of 30. Strength: pattern (S1, S2, S3, S4).
F3. Length is real: sims report mean about 233-513 turns for finished games, and 3 blind cards ends the game far sooner than 1 (50% end by about 450 flips vs about 3,000). Our model (median about 200) matches the low end. Strength: pattern (S5, S6, S11).
F4. The fixes people name for length: fewer cards (half deck, single suit, 36-card, top-10 of deck), no face-down cards in wars, progressive face-down count, timer/stop at N, fixed rounds with scoring, play the deck once without recycling. Strength: pattern (S3, S7, S8, S12).
F5. The most-played skill variants are Egyptian Ratscrew and Slapjack (reflex, need 2+ humans or timing); Casino War adds surrender-or-war. The popularity claim is unsourced. Strength: single (S9).
F6. Cheap decision variants in the catalogs: choose-one-of-three cards (Trunks), secret hand order (5 Man Melee), play-or-fold (Mom's Bluff), hold prisoners (Prisoner of War), keep-own-row after a war (Syrian War). Strength: single each (S4).
F7. Math War is the classroom form: add, subtract, multiply two or more cards, or integers (red negative). Sold as commercial decks, on Scholastic, PBS, Lakeshore. Strength: pattern (S10).
F8. App users want a reward for winning, online play against real people, and a lower CPU difficulty (the "cheating AI" complaint). 6 wish-type comments of 144. Strength: some (S1, S2).
F9. One player blamed the CPU for "cheating" (win streaks). A fair shuffle produces streaks; no sim number is shown in-game to answer this. Strength: single (S1).
F10. What people build: dozens of GitHub simulators and blog write-ups on how long War lasts; none is a play-with-it game. Strength: pattern (S5, S6, S11).
F11. Some players find play-by-hand dull and prefer a simulation that resolves instantly (a 2009 essay). That supports Auto Play at speed. Strength: single (S13).

## Candidates
- Keep B1 round cap with overtime; it fits F3/F4 (exists as plan).
- Rules menu B5: add "no face-down" and "progressive face-down" as lengthening-free options; both are one-line rules (F4, F6). High-first-1-down is partly this.
- Add "half deck / 26 cards" or "single suit 13 cards" as a quick-game option; names appear most in F4 (not planned).
- One optional decision variant: choose 1 of 3 cards (Trunks-like). Only if Nick wants decisions; menu-only (F2, F6) (not planned).
- Math War mode (sum of two cards) for classrooms (F7); low code cost, new audience (not planned).
- Show a "typical game: about 200 rounds" hint and a fast-forward / skip to end. Auto Play speed exists (partly) (F1, F11).
- Do not build Slapjack or Ratscrew slapping against the CPU; reflex play needs humans or timing and adds a different game (F5).
- Do not add rewards/accounts for winning; storage and network are forbidden. Note F8 as a wish only.
- Do not chase online play (CSP forbids it) (F8).

## Detail
App Store (US RSS, sorted most helpful and most recent, pages 1-3 or 1-10): ids 317204423 (War Free) 50 reviews, 6471267698 (No Ads) 39, 997498692 (War for Two Players) 44, 1384083711 6, 1615531717 5. Total 144 unique.
Tally: ads 21, boring/long 15, wish/feature 8, multiplayer 6, stats/save 2, strategy 3, kids 4. Regex counts, so rough.
Quotes: "Step 1. Click a card" style complaint (S2); "gets boring fast" (S2); "I just wish you could get something if you win" (S2).
A reviewer of the No Ads app first thought the 2 face-down cards made it too long, then liked it. That is one data point for face-down count.
Sims: erikras/war, 1,000 games per trial: 1 blind card, end chance levels near 60%; 2 blind about 73%; 3 blind about 90%. Rule model differs from ours (we always keep a card to flip and shuffle the pot), so do not read it as our risk. Rust sim: about 233 turns mean over 100k games. Other write-ups: 247 mean (3,000 cap), 513 mean (TDS, via search snippet, page 403).
arXiv 2302.03535: variants have expected termination of order n squared in deck size.
RarePike claims (unsourced): Timer 5-15 min, half deck 8-15, single suit 3-5, no-sacrifice 15-20% shorter.
Pagat: Progressive War "goes a lot faster"; Speed War (low ranks removed) exciting; Fire "much more fun"; Poker War boring; RAW (reversed) still long.

## Not reached
- Reddit threads (search index returned none). Wanted: "war takes forever" and house-rule threads with upvotes.
- Google Play reviews for War apps (no endpoint). Wanted: volume of long-game/ad/feature wishes.
- towardsdatascience.com article (403). Used only its search snippet.
- ora.it.com game-length page (404). Used only its snippet.
- Steam discussions, itch.io War games' comments, BGG War forum.
- Only the first 1-10 pages of reviews for a few apps; the 938-rating app gave 44.

## Sources
S1 https://itunes.apple.com/us/rss/customerreviews/page=1/id=317204423 (and ids 6471267698, 997498692, 1384083711, 1615531717) - App Store reviews, 2019-2025 - opened 2026-12-04.
S2 as S1, aggregated tally.
S3 https://rarepike.com/war/quick-variants/ - variant list - undated - 2026-12-04.
S4 https://pagat.com/invented/war_vars.html - invented War variants - undated - 2026-12-04.
S5 https://github.com/erikras/war - blind-card simulation - undated - 2026-12-04.
S6 https://arxiv.org/abs/2302.03535v1 - termination time of War variants - 2023 - 2026-12-04.
S7 https://www.pagat.com/war/war.html - classic rules and variants - undated - 2026-12-04.
S8 https://itch.io/post/2479498 - unrelated game thread (top-10 deck idea); not War - undated - 2026-12-04.
S9 https://rarepike.com/war/variants/ - variants - undated - 2026-12-04.
S10 search result list (Scholastic, PBS, Lakeshore, Univ. of Toronto Math War pages) - snippets only, pages not opened - 2026-12-04.
S11 search results listing sambecker/rustwar, mathwizurd, TDS - snippets only - 2026-12-04.
S12 https://brandonhundt.com/the-card-game-war-is-lacking-try-sporadic-missile-fire-instead/ - blog variant - undated - 2026-12-04.
S13 https://buzzsawmag.org/2009/09/11/war-is-woefully-un-complex/ - essay - 2009-09-11 - 2026-12-04.

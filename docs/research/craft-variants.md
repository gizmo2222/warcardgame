# craft-variants
Sonnet 5.5, 2026-12-04. Pages opened: 8 (pagat War, pagat War Variations, pagat Beggar My Neighbour, Wikipedia War, rarepike variants, UToronto Math War lesson, battlecards blog, pagat World War III) via WebFetch (small-model summaries, not raw pages). Also pulled 546 App Store reviews (5 War apps) by endpoint. Searches run: 8. Reddit not reachable via search (no reddit.com hits).

## Findings
F1. Classic War has no decision at all; pagat says so, and the App Store reviews say it back (see F2). Every variant that "adds a decision" does it by giving a hand to choose from or a choice at a war. (pattern: S1, S2, S5, S9, S10)
F2. User voice, 546 App Store reviews across 5 War apps (rough keyword tallies, so counts are floors): "too long / endless / forever" about 67 (12%); "no strategy / no skill / no choice / luck" about 38 (7%); "kids / child / grandkids" about 58 (11%); "rigged / glitch / unfair / wrong" about 56 (10%); ads about 29. Only 18 (3%) mention variants, options, rules or jokers, and 15 mention multiplayer or 3+ players. Length and "nothing to do" outrank any variant request. (pattern: S9)
F3. Nobody in those reviews asks for a named variant (Math War, Ratscrew, Peace). The asks are: shorter games, a faster finish, card-deck designs, a reward for winning, saved games (a 2013 review says the game resets on exit). (some: S9)
F4. Distrust of the shuffle is common: "endless loop" and "game never ends" complaints often blame the app's algorithm. One 2018 review says cards were not reshuffled. Our build shuffles the pot into the bottom of the winner's deck, which is a different mechanism from classic bottom-order play. Players read long back-and-forth as rigging. (some: S9; FunClassic reviews 2017-2022)
F5. Only 1 of 5 apps has a visible "2 face-down" tweak: a 2026 review says the 2-down war "made the game too long, now I like it". (single: S9, NoAds 2026-01)
F6. Length is the genre's known weakness: Wikipedia says "theoretically might be infinite", pagat says Beggar My Neighbour "can run for a very long time, possibly indefinitely"; a 2024 paper shows a non-terminating BMN game. Variants that shorten: Speed War (lowest cards removed as they appear, "ends relatively soon"), Progressive War (war size grows), 3-4 player (one early elimination), Tod und Leben (single pass of 16 cards each, no recycling). (pattern: S1, S2, S3, S4, S6)
F7. Single-pass War (Tod und Leben, pagat) is a ready-made fixed-length mode: play 26 rounds each, no recycling, most cards won wins. Length is bounded by construction. (single: S1)
F8. Choose-from-hand variants are the best-known way to add a decision: "battlecards" blog (hand of 5, refill from deck, match to force a war), pagat's Trunks (3 cards, pick one per round), Psychic War, Strategy War. The blog author says it "needs a faster way of ending the game"; a reader's 7 and 10 year olds "love the game". All are small, informal designs; none has volume evidence. (some: S5, S7, S8)
F9. A hand of 3 to choose from, with refill from a face-down deck, adds a decision without touching the 26/26 deal and keeps AI easy to write (highest card, or lowest-if-losing). It works as a rule menu item but changes pace. An arXiv analysis finds random-choice hand play has expected length O(n squared), so choice alone does not shorten the game. (some: S5, S11)
F10. Math War is mainly a classroom/parent use: Addition, Subtraction and Multiplication War (two cards each, largest sum/difference/product wins), with early/primary/junior-level versions; commercial decks (School Zone, Lakeshore, grades 2-7) exist. Popularity is shown by retail listings and several free teacher PDFs, not by user counts. No fraction-specific War found. (pattern: S6, S12, S13)
F11. Slap games (Ratscrew, Slapjack) are called more popular than War by PokerNews (sleepovers, camps, dorms), but they are real-time, need a human opponent and fast reflexes, and cannot be a CPU-turn game without reaction-time design. Wikipedia-linked pagat sources describe ERS as "slightly more strategy than War". (some: S3, S14)
F12. Top Trumps adds the one decision that makes a War-like game satisfying: the player picks the stat. Original 1978; one manufacturer says about 2.5 million packs a year (production, not sales). It is a different game (stat cards, not ranks), so out of scope as a variant. (some: S15)
F13. Beggar My Neighbour is no-skill like War but turns on pay cards (A=4, K=3, Q=2, J=1) and alternate turns; pagat calls it a popular children's game. It is not a variant of our rules and is a separate game. (single: S4)
F14. Common house rules in the sources are tiny rule options: 3 face-down cards (pagat, Wikipedia, rarepike), jokers high (pagat, rarepike), Peace (low wins, Wikipedia, UToronto "smaller-number version"), Automatic War (a 2 triggers war, Wikipedia), last-card-flip when short in a war (pagat). (pattern: S1, S2, S6, S8)
F15. Casino War (surrender or go to war on a tie, ante) is a genuine decision, but it is gambling. Never build it here. (single: S3)

## Candidates
- Rules-menu variants worth adding after B5: `peace` (low card wins; one line, no new UI beyond a label, partly aligns with `pot-low-first` in B5); `jokers-high` (2 jokers, 54 cards, 27 each; trivial deck change). Evidence: F14. (partly planned: B5 has pot-low-first, high-first-1-down, cap-500-overtime)
- `last-card-flips` option for short-handed wars instead of loss (pagat names both). Evidence: F14. A visible option because it changes who wins a lot of wars.
- A "single pass" mode (play through the 26 each once, most cards won wins; Tod und Leben). Strongest length fix with no rules overhead beyond a counter. Evidence: F6, F7; belongs next to B1 cap (maybe replace it).
- A "choose from 3" mode (hand of 3, refill from deck; match to force war) as an opt-in decision variant. Medium cost, needs new CPU logic and UI; mark needs-decision. Evidence: F8, F9. Do not make it the default.
- Math War mode (two cards each, sum or product wins) for the classroom audience in the brief. Cheap on rules, but needs a two-card UI and scoring copy. Evidence: F10. Decide whether the audience goal justifies the surface.
- Copy/UI: a line explaining how the pot is shuffled into the bottom of the deck, since "rigged / endless loop" reviews blame the shuffle. Evidence: F2, F4. Related to the length/trust question, not a rule change.
- Do not build: Casino War betting (F15), Ratscrew/Slapjack as War variants (F11, needs real-time play), Top Trumps (F12, a different game), multi-player War beyond 2 (needs layout; evidence F2 is only 15 mentions of players).
- Not asked for at volume: no review set shows demand for Math War, Peace or Ratscrew by name. Treat all variant additions as nice-to-have; length (F2) is the ask.

## Detail
### Review tally (S9, App Store RSS, 5 apps, pulled 2026-12-04)
Apps and reviews pulled (mosthelpful + mostrecent, pages 1-5, de-duplicated by id):
- War Card Game for Two Players (id 997498692): 44
- War card game - No Ads! (6471267698): 40
- War Free (317204423): 420 (mostly 2009-2013 reviews, old app)
- War - Fun Classic Card Game (946926238): 37
- War Card Game Online (1615531717): 5
Total 546. Keyword themes (regex on title+text; floor counts):
| Theme | Two | NoAds | WarFree | Fun | Online | Total |
|---|---|---|---|---|---|---|
| too long / endless / boring / repetitive | 6 | 4 | 49 | 7 | 1 | 67 |
| no choice / no strategy / luck | 3 | 3 | 31 | 1 | 0 | 38 |
| variants / options / rules / joker / mode | 2 | 1 | 15 | 0 | 0 | 18 |
| multiplayer / 2-3 players / online / friends | 4 | 0 | 15 | 0 | 1 | 20 |
| ads | 5 | 14 | 4 | 4 | 2 | 29 |
| kids / children / grandkids | 3 | 3 | 48 | 4 | 1 | 59 |
| rigged / bug / unfair / glitch / wrong | 2 | 3 | 40 | 11 | 0 | 56 |
| speed / auto / skip / quick | 2 | 0 | 15 | 0 | 2 | 19 |
| stats / score / streak / save | 0 | 1 | 8 | 0 | 0 | 9 |
Caveat: "boring" and "options" regex also catch off-topic words; I read about 45 hits and the pattern held. The old War Free reviews (2009-2013) are a different era; the 2026 NoAds reviews are the freshest voice.

Quotes (short, S9):
- "The game is fun it just takes too long to end." (War Free, 2026-09)
- "you can't like choose the game chooses for you" (NoAds, 2026-09; reads as wanting a choice)
- "It's an endless back and forth" style complaint recurs in Fun Classic reviews 2017-2022.
- "I just wish you could get something if you win." (NoAds, 2026-01; a reward ask)
- A positive: "simple enough for a 5 year old to understand" (War Free, 2012). Simplicity is the thing players praise.

### Variant table (what it changes / adds a decision? / length effect / popularity evidence)
| Variant | Changes | Decision | Length | Evidence |
|---|---|---|---|---|
| 3 face-down wars (std) | 3 down, 1 up | no | longer wars | pagat, Wikipedia, rarepike; ours already |
| Jokers high | 54 cards | no | same | pagat, rarepike |
| Peace | low wins | no | same | Wikipedia, UToronto |
| Automatic War | a 2 triggers war | no | more wars | Wikipedia |
| Last-card-flips | short player flips last card | no | longer | pagat |
| Fast war | face-up till an Ace | no | much shorter | pagat |
| Progressive War | war size grows | no | wars big | pagat vars |
| Speed War | lowest cards removed as seen | no | ends "relatively soon" | pagat vars |
| Tod und Leben | single pass, most cards wins | no | fixed 16 rounds (32-card deck) | pagat |
| P'yanitsa | 36 cards, 6 beats Ace | no | long | pagat |
| 3-4 player | everyone flips | no | shorter (one early out) | pagat, rarepike |
| Steal War | match to steal piles | yes | not stated | pagat |
| Syrian War | alternate turns, ranks set war size | some | not stated | pagat |
| Prisoners of War | take a prisoner card | yes (keep/exchange) | not stated | Wikipedia, pagat vars |
| Trunks / Psychic War / Battlecards | hand of 3 to 5, you pick | yes | not stated; blog says too long | pagat vars, blog |
| Poker War | 7-card groups, 5-card poker | no | not stated | pagat vars |
| World War III | 5-card hand, decline with 2s, jokers target | yes | not stated | pagat |
| Mom's Bluff | fold or play | yes | not stated | pagat vars |
| Math War add/sub/mult | two cards each, larger result wins | no (maths effort) | similar | UToronto, retail decks |
| Casino War | ante, surrender or war | yes (bet) | fast | rarepike; house edge about 2.88% |
| Ratscrew / Slapjack | slap game, pay cards | yes (when to slap) | fast | PokerNews "most popular War variant" |
| Beggar My Neighbour | pay cards A4 K3 Q2 J1 | none | possibly infinite | pagat |
| Top Trumps | pick the stat | yes | medium | S15, 1978, about 2.5m packs/year |

Pagat's own Math War extension: UToronto lists early years (3-6), primary (6-9), junior (9-12) versions; face cards can count 11/12/13.

Battlecards blog (S8, 2012): hand of 5; first player plays any card; matching a played card forces a war; "needs a faster way of ending the game". Author's fix (remove lowest card each flip) is untested.

Wikipedia: rules rarely say what order won cards go back in; if not random, the choice can change the outcome. Our build shuffles the pot, so there is no choice there. That is a deliberate pick for fairness; a "choose the order of won cards" option is a cheap decision candidate (War of Kingdoms at pagat vars does this).

## Not reached
- Reddit threads (r/cardgames, r/boardgames "War" threads, r/teachers on Math War): search returned no reddit.com URLs; fetch tool not tried on reddit.
- Google Play reviews of War apps: no endpoint; wanted counts of variant requests there.
- BoardGameGeek pages and ratings for War, Ratscrew, Beggar Your Neighbour: search returned only mirror sites for other games.
- Richard Mann's longest-BMN list and the 2024 non-terminating paper: cited by pagat, not opened.
- solitaired.com War and other browser War pages: not opened (other workers' angle).
- Web pages were read through WebFetch summaries; quotes from them are paraphrase, not verbatim.

## Sources
S1. https://www.pagat.com/war/war.html - pagat War, variants - undated - 2026-12-04
S2. https://pagat.com/invented/war_vars.html - pagat reader-submitted War variants (28 listed) - undated - 2026-12-04
S3. https://rarepike.com/war/variants/ - War variants guide (ERS, Slapjack, Casino, Speed, 3-4 player) - undated - 2026-12-04
S4. https://pagat.com/war/beggar_my_neighbour.html - pagat Beggar My Neighbour - undated - 2026-12-04
S5. https://theroblog.blogspot.com/2012/07/battlecards.html - blog "battlecards" hand variant, with comments - 2012-07-02 - 2026-12-04
S6. https://www.oise.utoronto.ca/robertson/lesson-plans/war - UToronto lesson plan, Addition/Subtraction/Multiplication War - undated - 2026-12-04
S7. https://violinlloyd.itch.io/warfare - itch.io Warfare variant (search snippet only, page not opened) - undated - not opened
S8. https://en.wikipedia.org/wiki/War_(card_game) - Wikipedia War - undated - 2026-12-04
S9. https://itunes.apple.com/us/rss/customerreviews/ - App Store reviews, ids 997498692, 6471267698, 317204423, 946926238, 1615531717 (546 reviews, 2009-2026) - various - 2026-12-04
S10. https://www.pagat.com/invented/world_war_iii.html - pagat World War III - undated - 2026-12-04
S11. https://arxiv.org/html/2302.03535v2 - paper on War with random choice from hand, expected length O(n squared) (search snippet only) - 2023 - not opened
S12. https://scholastic.com/parents/school-success/learning-toolkit-blog/math-war.html - Scholastic Math War (search result only) - undated - not opened
S13. https://staples.com/school-zone-publishing-math-war-multiplication-game-cards-grades-2-7-szp05032/product_933144 - School Zone Math War deck, grades 2-7 (search result only) - undated - not opened
S14. https://www.pokernews.com/card-games/war/egyptian-rat-screw-card-game.htm - PokerNews ERS/Slapjack (search result; low-quality guide) - undated - not opened
S15. https://www.sapc.co.uk/top-trumps-facts-and-figures/ - Top Trumps facts and figures (search result only) - undated - not opened

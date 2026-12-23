# A counted census of how War is played (Q1)

Sonnet 5.6, 2026-12-23. 38 web searches. About 94 URLs fetched (some refused or empty); 62 texts coded.
Data: `F:/temp/claude/s/080138446951/scratchpad/house-rules-census/census.csv` (script `tools/census.py`
beside it; scratch, may be cleaned). Stopped at the worker's 80-call budget.

## Findings

- F1 (pattern) No face-down count is a majority. 42 plain War rule texts: 3 down 17, 1 down 16, 0 down 5,
  2 down 3, unstated 1.
- F2 (pattern) The split follows language. English: 3 down 14 of 24, 1 down 9, 0 down 1. Other languages:
  1 down 7 of 18, 0 down 4, 3 down 3, 2 down 3, unstated 1. [w_*, S31-S33, S36, S44, S45, S49, S68]
- F3 (pattern) Publisher and printed rules I opened say 1 down (3 of 3: S4, S32, S33). So do pagat and
  English Wikipedia as their base rule, with 3 as a variant [S1, S2].
- F4 (pattern) "3 face down" as the common house rule in old notes: craft-variants.md F14 cites pagat and
  Wikipedia for it. Their base rule is 1 down [S1, S2].
- F5 (pattern) Short of cards in a war: 24 of 42 say nothing. Of the other 18, losing is the rule or an
  option on 14, playing the last card on 6 [S1, S2, S6, S8, S9, S16]. The page uses the last-card reading.
- F6 (pattern) Won cards: added under the pile with no shuffle 27 of 42; separate or re-shuffled pile 10;
  score pile 3; unstated 2. Standard's "3 down and winnings get shuffled" matches 6 of 42.
- F7 (pattern) Ace high on 35 of 35 that say. 52 cards on 39 of 42. Winner takes all cards on 37 of 42.
- F8 (pattern) Jokers: put in or offered on 14 of 42, ruled out on 6, not mentioned on 22.
- F9 (pattern) Low card wins (Peace) is on 8 of 52 plain and school-maths texts, the most written rank
  twist. A low card beats the Ace on 4 of 42, but which card differs (2, 6, or 2 to 7) [S6, S45, w_ja, w_nl].
- F10 (pattern) A clock, then most cards, is offered on 9 of 62 [S9, S14, S16, S20, S44, S68]. I coded no
  limit on flips; the page's 500-round cap stands in for the clock.
- F11 (some) Ending on most cards (one pass or timer) is on 10 of 62, mostly Japanese and school texts.
- F12 (some) Parents and grandparents writing plain rules: 3 down 4, 1 down 2. Too few to generalise.

## Answers

**Is Standard what most people call the standard?** In parts. 52 cards, Ace high and play-to-all-cards:
yes. Three down: only a one-vote plurality overall, a majority (14 of 24) in English texts, rare elsewhere.
Shuffled winnings and the last-card rule: minority written rules. These are written rules, not observed
play. No reason to change the default for an English-speaking family; "One-down" already covers the other half.

**Which common rule does the menu not offer?** By count: "can't finish the war, you lose" (F5); then jokers
(F8); then Low card wins (F9). "Low cards first" in the menu is pot order only, not Peace.

## Candidates

- Keep Standard as the default; no change. exists (F1-F3, F7)
- One card down: already offered. exists (F1, F3)
- Strict short war as a menu entry: do not build; harsher for a child, and the rules text already states the
  page's rule. (F5)
- 0 or 2 down entries: do not build; old notes r2-simulate-variants.md: fewer down means longer games
  (0 down 443 rounds median, 2 down 269, 3 down 202). (F1)
- Jokers high, 54 cards: missing; needs joker card art and a new `deck` value. Old notes r2: 235 rounds,
  player 51.3%. (F8)
- Low card wins (Peace): missing; small change, no new art. research.md D19 says do not build (no gain in
  length or fairness) and the census does not change that measurement; reopen only as a choice people know. (F9)
- Short game, one pass then most cards: missing; old notes craft-variants.md lists it; r2: 22 rounds,
  15.8% draws. (F10, F11)
- Low card beats Ace: missing; weak, no agreed card. (F9)

## Detail

### Method

Search-driven sample, all opened 2026-12-23. One coder. The base rule is the first one a page states.
Copies counted once or dropped: academia-lab (= English Wikipedia), stayandplay PDF (= Bicycle), Rosetta
Code (= Bicycle), second pages from rarepike, ragnet and pagat. Groups: gen = plain War (42), math = school
adaptation (10), var = German 32-card relative (1), user = 4 forum askers and 5 app descriptions (9).
Country is mostly unknown; language is used instead. Speakers over all 62: reference 24, company 12,
adult 9, parent 8, teacher 8, grandparent 1. No child's own account found. Types: encyclopedia 15,
rules site 8, parent blog 6, app text 5, Q&A 4, others 24.

### Face-down cards (`down`)

| down | gen (42) | math (10) | user (9) | all 62 | RULES can express? | menu offers? |
|---|---|---|---|---|---|---|
| 0 | 5 | 3 | 0 | 9 (incl. var) | yes, `down: 0` | no |
| 1 | 16 | 1 | 1 | 18 | yes | yes (One-down) |
| 2 | 3 | 2 | 0 | 5 | yes | no |
| 3 | 17 | 2 | 6 | 25 | yes | yes (Standard) |
| 4 | 0 | 1 | 0 | 1 | yes | no |
| unstated | 1 | 1 | 2 | 4 | - | - |

By rank of the tied card: an option on 2 (S8, S9), base on none; `down` cannot express it.

Subsets of gen: encyclopedias (15): 1 down 6, 0 down 4, 2 down 3, 3 down 2. Rules and reference sites
(8): 1 down 4, 3 down 4.

### Short of cards in a war (no RULES field; page: last card flips, none left loses)

| reading (gen) | pages | RULES can express? |
|---|---|---|
| unstated | 24 | - |
| lose | 9 | no |
| page lists both or more | 5 | - |
| last card plays | 1 | built in |
| match the shorter player | 1 | no |
| game drawn (French Wikipedia) / other (Russian) | 1 / 1 | no |

### Won cards, jokers, ace, deck (gen, 42)

| item | counts | RULES can express? |
|---|---|---|
| won: under the pile, order not given | 27 | roughly, `highFirst`/`lowFirst` |
| won: separate pile, shuffled when needed | 9 | roughly, `shuffle` |
| won: reshuffle | 1 | roughly, `shuffle` |
| won: score pile, one pass | 3 | no |
| won: unstated | 2 | - |
| jokers: optional / high / in, rank not given | 10 / 3 / 1 | no |
| jokers: none / unstated | 6 / 22 | yes |
| Ace high / unstated | 35 / 7 | yes |
| Ace low (math group only, 2 of 10) | 2 | only in the 40-card deck |
| deck 52 / 54 | 39 / 3 | 52 yes, 54 no |
| deck 40 (math group, 6 of 10) | 6 | yes |

### Special rules (gen + math, 52, unless said)

| rule | texts | RULES can express? |
|---|---|---|
| two cards turned and added (maths) | 9 | yes, `up: 2` (Math War) |
| low card wins | 8 (gen 4: S1, S6, S9, S25; math 4: S54, S55, S58, S61) | no |
| a low card beats the Ace or high cards | 4 gen | no |
| a named card starts a war (Automatic War) | 2 (S1, S6) | no |
| face-down count by rank | 2 (S8, S9) | no |

I coded no red-over-black or same-colour rule. Subtraction and multiplication War (S55) are not expressible.

### Ending (all 62)

All cards 41, most cards 9, one pass 1, unstated 11. A time limit is offered on 9 (7 gen, 2 math):
`maxRounds` imitates it but is not a clock. Players: nearly all say 2, many allow more; out of scope.
Deck: 32 appears on the German relative [S80] and as a variant on French and Bulgarian pages.

### Quotes

- "Rule books disagree here, so agree on one of these before the game" [S9], on short wars.
- "we flip one additional card over (instead of the traditional three)" [S58], a parent.

## Not reached

Refused or failed, not worked round: dicegamedepot.com/war-card-game-rules (403); familyeducation.com
/fun/card-games/how-play-war (403); activityvillage.co.uk/war (403); educationworld.com lp339-02 (403);
communauteweb.cssdm.gouv.qc.ca PDF (403); hacemosescuela.cba.gov.ar PDF (403); euro.com.pl (403);
blogs.transparent.com (504); nordiccardgames.pages.dev, de.wikipedia Bettelmann, pt/es/it.wikipedia guesses
(404); sportmail.ru, lifehacker.ru, nastol.io, classicgamesandpuzzles.com (no response); instructables
(empty). Spanish, Portuguese, Italian, German and Chinese are thin or absent. No parent forum thread found.

## Sources

Opened 2026-12-23; publication dates not recorded. S<n> is row p<n> in the CSV; w_xx is that language's
Wikipedia article; all 62 URLs are in the CSV.

- S1 https://en.wikipedia.org/wiki/War_(card_game) - encyclopedia
- S2 https://www.pagat.com/war/war.html - card rules site
- S4 https://bicyclecards.com/how-to-play/war/ - publisher
- S6 https://www.ducksters.com/games/war_card_game_rules.php - kids site
- S8 https://www.dummies.com/article/how-to-play-war-193762 - reference
- S9 https://gamerules.com/rules/war-card-game/ - rules site
- S14 https://gameonfamily.com/play-war-card-game/ - parent blog
- S16 https://rarepike.com/how-to-play-war - rules site
- S20 https://www.scarymommy.com/war-card-game - parent site
- S25 https://groupgames101.com/war-card-game-rules - rules site
- S31 https://regles-du-jeu.net/regles-du-jeu-de-la-bataille/ - French rules site
- S32 https://cartamundi.fr/app/uploads/2018/06/729730_notice_BATAILLES.pdf - printed rules
- S33 Nathan card-game rules kit (PDF, grandiravec.nathan.fr) - printed rules
- S36 ja.wikibooks, S44 fr.wikipedia, S45 ru.wikipedia, S49 pl.wikipedia: War articles
- S54 library.pima.gov, S55 oise.utoronto.ca lesson plan: maths versions
- S58 https://fantasticfunandlearning.com/?p=9240 - parent blog
- S61 scholastic.com parents, Math War - teacher blog
- S68 https://alcuinfonds.be/blog/jeu-de-bataille-enfant/ - Belgian blog
- S80 https://gamerules.com/rules/life-and-death/ - 32-card relative

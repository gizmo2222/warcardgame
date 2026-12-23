# small-choice: does one small choice fix "nothing to decide"?

Model: Sonnet 5.6. Date: 2026-12-23. About 30 pages and feeds opened; 13 web searches, plus App Store, HN Algolia
and Stack Exchange API queries; a seeded Node simulation (method under Detail).

## Findings

F1. In War that keeps collecting, a hidden hand of 2 or 3, both picking at once, hardly changes who wins: 47.6-52.3% for every strategy
    pair tried, with 200+ picks a game and a median 160-500 rounds. single (own simulation).
F2. A choice matters when the player sees something first. Computer card shown, you pick from 2, one pass of
    26: careful wins 89%, loses 6%; random picker 42/44, the same as no choice (41/45). single (simulation).
F3. The same holds for a visible stake (Goofspiel): matching the prize beats a random opponent 93% in my run;
    Wikipedia gives the same advice and a 59.5-31.5 expected score. some. S8, S9.
F4. A computer that chooses well crushes a child who taps at random (pick-2, taking turns to lead: child
    wins 18.5%, loses 70%). In the F2 design the computer chooses nothing. single (simulation).
F5. Fold-or-fight at a war is a trap, not a choice: always folding wins 9%, coin-flip folding 29%, a card
    counter 32% against a computer that always fights. single (simulation).
F6. "Keep this card or replace it" has one obvious answer (replace low): 61-68% against a player who never
    replaces, 50/50 when both do, about 130 prompts a game. single (simulation).
F7. One joker per game is worth 2.5 points of win rate (52.5%). Choosing to return won cards high first is
    worth 12 (62.5%) but is invisible on screen. single (simulation).
F8. Choice variants of War are common as house rules (hand, sorted pile, play or fold, steal pile, prisoner),
    but not one source opened says how many people play any of them. pattern (that they exist). S1-S5, S13;
    old notes: voice-forums.md F5, leavers-wishers.md F6.
F9. Those who say they like them: a parent of boys aged 10 and 7 (Battlecards), a reviewer (Twin Rabbit
    Battle). The complaint about Battlecards is from its own author: it needs a faster ending. single. S4, S7.
F10. Publisher or reference ages for games with a choice sit at 6+ to 8+ (War Fighters 6+, Uno 7+, Sleeping
    Queens 8+, Goofspiel 8+); War is listed as any age. some. S9, S10, S14, S17.
F11. A choice does not end "the computer cheats": a Trash app, with a real choice each turn, has 9 of 85
    reviews saying so. War apps: 124 of 999 (old notes: r2-review-tally.md, different method). single. S18.
F12. Liking War because it asks nothing is real: of 500 War Free reviews, 7 praise it for that and 5 complain
    of no strategy (keyword pass, hand-sorted); two grandparents describe children of 4 happy with it. some.
    S19-S21; old notes: voice-forums.md F11.

## Candidates

- "Pick one of two" menu entry (computer's card first, one pass, most cards wins): the only design tested
  where the choice is real, short and harmless to a random tapper. missing. needs Nick's decision (F2, F4).
- Leave War alone: my default recommendation, see "Judgement" (F9, F10, F12).
- Do not build a hidden hand of 2 or 3 in the collect-all game (F1).
- Do not build fold-or-fight, a joker button, or keep-or-replace (F5-F7).
- Do not add a computer that picks its cards cleverly in any child-facing mode (F4).
- Do not offer a bidding game (Goofspiel) as a War rule: a different game, rated 8+ (F3, F10).

## Detail

### Judgement (one page)

Can one small choice fix "nothing to decide"? Yes, but only one of the shapes tried, and it is a second game
mode more than a rule.

**Best candidate: Pick one of two.** Exact rules:
1. 52 cards, 26 each. You see two of your own cards face up.
2. The computer turns its top card face up first. It makes no decisions.
3. You tap one of your two. Higher card takes both into a score pile. Your hand refills from your deck.
4. A tie leaves both cards on the table; the next winner takes them too. No face-down war.
5. Won cards are not played again. After 26 turns (the last with one card), more cards wins.

What the simulation says (52 cards; 32 cards, 7 to ace, in brackets):

| Player | Wins | Loses | Draws | Turns |
|---|---|---|---|---|
| War once through, no choice | 41% (42) | 45% (42) | 14% (16) | 26 (16) |
| Taps at random | 42% (42) | 44% (41) | 14% (16) | 26 (16) |
| "Beats it? play the higher one" | 72% (61) | 16% (21) | 13% (18) | 26 (16) |
| "Smallest card that beats it, else smallest" | 89% (78) | 6% (11) | 5% (12) | 26 (16) |

- For it: a child who only compares numbers gets rewarded for thinking; a child who does not is no worse off
  than now; no computer "brain" to be accused of cheating; a game ends in 26 taps instead of a median 207
  rounds. It speaks to both "nothing to
  decide" and "takes too long".
- Against it: an adult solves it in a few games (the last row is the whole strategy), and then wins about nine
  in ten. War with its face-down pile, the part people name as War, is gone. 14% draws unless a tie-break is
  added. Nobody was found asking for this exact rule; it comes from the simulation, not from players.
- Cost: more than any menu entry so far, which were each a `RULES` field. It needs two tappable cards
  (keyboard, focus, screen-reader text), a computer-first reveal, a score pile and count, a second turn flow,
  a decision on Auto Play (hide it or let it pick), rules text, a model in `tests/simulate.js`, tests to the
  current 100% coverage and mutation bar, a BALANCE row and a new CSP hash. One session if kept to these five
  rules; try 32 cards only if 26 turns feels long.

**Second candidate: none.** The variant that keeps the whole of War (hidden hand, collect all) fails on F1.
Alternating who leads makes half the turns blind, which F1 and F2 show are empty.

**The case for leaving War alone.** War is a game a 4-year-old can play on equal terms with a grown-up: no
strategy, any age (S1, S9), and two grandparents describe 4-year-olds playing it (S20, S21). Some reviewers who
call it mindless mean it as praise (F12; old notes: r2-review-tally.md counts time-killer praise at 87 of 999 against 127
boring). Another angle of this run advises no extra steps around Flip (old notes: makers-kids.md C5). Every
publisher age found for a game with a choice is above the young end of this product's audience (F10). The
menu already offers variety without asking for input. If "boring" is mostly about length, shorter rules
already in the menu (Quick, Low first) answer part of it at no cost. My advice: leave it, unless Nick wants a
second game for ages 6 and up; then build the five rules above and nothing else.

### Variants with a choice: rules, publisher, reception

| Variant | The choice | Who published it | Play counts / reaction |
|---|---|---|---|
| Strategy / Armed War | whole hand in hand, pick any | SE answer (score 6); CardzMania option | none; CardzMania sells it as an "educated decision" |
| Sorted pile | arrange your 26 in secret, re-sort captures | pagat reader (I. Ricksecker) | none; "suitable for adults (or older children)" |
| Battlecards | hand of 5, leader and follower | parent blog 2012 | parent of 10 and 7: "My 10 and 7 year old boys and I love this game!" |
| Trunks | 3 dealt, pick one each | pagat reader | none |
| Psychic War | look and choose each turn; ace beats king only | pagat reader | none |
| 21st Century War | draw 4, play a combination that sums | pagat reader | none; "adds a bit of strategy" |
| Mom's Bluff (3-5 players) | peek, then play or fold (fold costs 2) | pagat reader | none |
| Steal War | order of won cards; steal or play | pagat | none |
| Fire | 3 face up, take turns capturing a lower one | pagat reader | none |
| Prisoners of War | take a captured card as prisoner | Wikipedia | none |
| Casino War | surrender or go to war | casinos; pagat | gambling; never (old notes: craft-variants.md F15) |
| Warfare | hand of 3, trumps, draft after battle | itch.io | no comments or play count shown |
| Twin Rabbit Battle | 3 cards to choose from, ability cards, vs CPU | DinoMerguez; review 2015 | "surprisingly thoughtful"; not found in a US App Store search |
| Goofspiel / GOPS / Raj | secret bid on a face-up prize | pagat; in print since 1957 | 8+; playable online against a computer; no counts seen |

- Who calls the war, or slapping: a speed contest, not a decision; against a computer it needs a timer.
  Nothing found that a child said about it.
- When to use a joker: no published War variant found where holding a joker back is the choice.
- "Too hard for a child" and "still boring": no source said either about a named variant. That is a gap, not a
  sign that they are easy.
- Computer opponents: none of the digital versions describes how its computer chooses. In Goofspiel a
  predictable computer is beaten by bidding one higher (S9), so a fixed rule would be learned fast.

### Simple children's games that do have a choice

| Game | What you decide | Age found |
|---|---|---|
| War | nothing | any (S9) |
| Go Fish | which rank to ask for; uses memory | none on the pages opened; "often thought of as children's games" (S15) |
| Crazy Eights | which card to shed, when to spend an 8 | none on the pages opened (S16) |
| Trash / Garbage | take from deck or discard, where a wild goes | store content rating 4+, not a play age (S18) |
| Golf | take the discard or draw, which card to replace | none on the page opened (S22) |
| Uno | which card to play | 7+ (S17) |
| Sleeping Queens | which action card to play | 8+; invented by a six-year-old (S10, S11) |

### User voice and counts

- Trash app "Garbage/ Trash The Card Game": 85 US reviews reachable (2018-06 to 2026-12), stars 1-5:
  10/3/11/16/45. 9 say the computer cheats or always wins (all read). 1 calls it boring (says they are a tween).
  A second Trash app: 26 reviews, 6 matched the cheat keywords (not hand-checked).
- War Free (app 317204423): the 500 most recent US reviews (2011-10 to 2026-09). 16 matched "mindless / no
  thinking / no skill / no strategy"; sorted by hand: 7 praise, 5 complaint, 4 about something else. Nearly all
  are 2011-2013. Praise: "No thinking game just relaxing". One 5-star says it suits a 5-year-old.
- Grandparent, 2015: grandson asked "Wanna play war, Gramma?" and the 4-year-old sibling joined (S20).
  Grandparent, 2011: first game with children of 7 and 4; the pleasure is the company (S21).
- Go Fish app: only 9 reviews reachable; none about choice. HN Algolia: four queries, nothing on a War choice.

### Simulation method

Scratch scripts, not in the repo: F:/temp/claude/s/080138446951/scratchpad/small-choice/sim.js and gops.js.
Seeded PRNG, seeds 1000 upward; 3,000 to 10,000 games a row (sampling error about 1-2 points).
- Collect-all: the as-built rules (tie: up to 3 down keeping one; no card to flip loses; pot shuffled under;
  from round 500 more cards wins). Hand of k refills from your own deck.
- Pickers: random; highest; lowest; highest only if J+ else lowest; middle; follower "smallest that beats".
- Against computer-shows-first in collect-all, the careful player won 99.6-100%: far too strong, so only the
  one-pass form is a candidate. Alternating leads there: careful v random 67-73%, median 262-266 rounds.
- Collect-all, hand of 3 at once, you high v computer random: 47.6%. "Play your biggest" is no better than
  chance, because the low cards pile up in your hand.
- Keep-or-replace halves the game when both sides use it (median 207 to 98 rounds) but never poses a trade-off.
- Goofspiel, 13 cards: careful v random 93%; "big prize, big card; small prize, small" 86%. With 8 cards:
  85% and 75%.
- Not modelled: how long a child takes over a pick, or whether two face-up cards confuse a 4-year-old.

This goes further than old notes: r2-simulate-variants.md F8 (random picks only). It contradicts the
expectation in old notes: craft-variants.md F9 and voice-forums.md C2 that a hand of 3 adds a decision: in
collect-all War with a simultaneous reveal it adds taps, not a decision.

## Not reached

- https://www.activityvillage.co.uk/war (403): age advice for War.
- https://www.pbs.org/parents/crafts-and-experiments/practice-math-through-card-game-war : snippet only.
- Gamewright's Sleeping Queens rules PDF: not fetched; age taken from the product page and Wikipedia.
- Reddit, BoardGameGeek: not tried (refused or closed to this run). Google Play: not searched.

## Sources

S1 https://www.pagat.com/war/war.html - War and variations - updated 2024-10-13 - 2026-12-23
S2 https://pagat.com/invented/war_vars.html - reader variants - updated 2015-01-15 - 2026-12-23
S3 https://cardzmania.com/War - options incl. choosing your card - undated - 2026-12-23
S4 https://theroblog.blogspot.com/2012/07/battlecards.html - parent's variant - 2012-07-02 - 2026-12-23
S5 https://boardgames.stackexchange.com/questions/29287 - War variants Q&A - 2016 - 2026-12-23
S6 https://violinlloyd.itch.io/warfare - digital hand-of-3 war - undated - 2026-12-23
S7 https://www.gamezebo.com/play/twin-rabbit-battle-is-a-quirky-take-on-card-game-war/ - review - 2015-01-27 - 2026-12-23
S8 https://www.pagat.com/misc/gops.html - GOPS rules - updated 2022-07-27 - 2026-12-23
S9 https://en.wikipedia.org/wiki/Goofspiel and /wiki/War_(card_game) - reference - live - 2026-12-23
S10 https://www.gamewright.com/product/Sleeping-Queens - publisher page, 8+ - undated - 2026-12-23
S11 https://en.wikipedia.org/wiki/Sleeping_Queens - reference - live - 2026-12-23
S12 https://boardgames.stackexchange.com/questions/61303 - pick-a-card game Q&A - 2024 - 2026-12-23
S13 https://en.wikipedia.org/wiki/War_(card_game) - Prisoners of War, return order - live - 2026-12-23
S14 https://en.wikipedia.org/wiki/Uno_(card_game) - ages 7+ citing Mattel - live - 2026-12-23
S15 https://www.pagat.com/quartet/gofish.html - rules - updated 2026-11-18 - 2026-12-23
S16 https://www.pagat.com/eights/crazy8s.html - rules - updated 2026-11-26 - 2026-12-23
S17 https://boardgamematcher.com/game/war-fighters - War Fighters, ages 6+ - product write-up - 2014 - 2026-12-23
S18 https://itunes.apple.com/us/rss/customerreviews/page=1/id=1338315808/sortby=mostrecent/json - reviews - live - 2026-12-23
    (second Trash app id=1606633103, Go Fish app id=1608821491, same form)
S19 https://itunes.apple.com/us/rss/customerreviews/page=1/id=317204423/sortby=mostrecent/json - reviews - live - 2026-12-23
S20 https://lisa-carpenter.squarespace.com/blog/this-is-war-card-fun-with-grandkids.html - grandparent - 2015-08-05 - 2026-12-23
S21 https://tuatara-keyboard-yzjc.squarespace.com/columns/2018/12/4/why-we-play-patience-is-the-most-important-rule-in-cards-as-well-as-grandparenting - grandparent column - 2011-07-20 - 2026-12-23
S22 https://www.pagat.com/draw/golf.html - rules - updated 2026-12-04 - 2026-12-23

# Check: words on the table, buttons, taps, focus and window height

2026-12-23. Checked by one worker: rows R24, R25, R12, R26, R27, R31, R32, the evidence under R1, and seven
do-not-build claims. I read the page's code, built each change on scratch copies, ran the 148 tests on them, measured
in headless Edge, counted the saved reviews again with my own patterns, and opened the cited pages again.

Counts use the saved files: 824 War reviews (801 different texts, 67% from one app, War Free, 2009 to 2026), 2,302
solitaire-family and 1,137 children's card app reviews, 4,263 in all. Tests on the untouched page: 132 pass, 16 skipped.

## Verdicts

| id | claim in a few words | verdict | value | size | why, with the count |
|---|---|---|---|---|---|
| R24 | Start line says the goal; "Rules in use" gives the card order | weakened: measured, not asked for | 1 | S | True that the 52-card sets never give the order. But 0 of 824 reviews ask about J, Q, K or the ace, 2 of 824 ask for the goal (2011, 2020), and of the "2 of 15 children stuck" one was stuck and one was enjoying learning that queen beats jack |
| R25 | Round line names both cards | weakened: build the "9 beats 4" half, not the war half | 2 | S | 3 of 824 thought their card was higher (2011, 2012, 2015, all one app, all around wars, none since). Best support: a 4-year-old given the rule as "9 is bigger than 7", and a classroom page that has pairs say it aloud. Nobody asks for the line. It fits and is heard once |
| R12 | New Game cannot end a running game by accident | weakened: move the button, nothing else | 1 | S | 3 of 2,302 solitaire reviews (one FreeCell app, 2018, 2018, 2024, all five stars), one GNOME bug of 2005, 0 of 824 War, 0 of 1,137 children's. In all three reviews the harm is a spoiled win record, which this page does not keep |
| R26 | Tap your own deck; ignore a quick second flip | weakened: build the tap, drop the ignore time | 1 | S | About 13 of 824 describe tapping the deck or cards (notes said 7), but nearly all complain that tapping is all there is; none asks for it. 0 of 1,961 War and children's reviews report a skipped result. The ignore time halves fast tapping |
| R27 | "Computer" for "CPU", plus new end lines | weakened: build the name and "no cards left", drop the rest | 1 | S | Confirmed count: "computer" 128, "CPU" 6 of 4,263 reviews; 35 against 4 of 946 app descriptions. But 0 reviews complain about the word "CPU" |
| R31 | Focus on Flip at load | dropped | - | - | 0 of 4,263 ask. Flip is already the first Tab stop. With focus at load the first Tab lands on New Game, and a screen reader starts below the title, scores and cards |
| R32 | Whole table fits 1366x650 | weakened: measured, not asked for | 1 | S | It scrolls 29 px there, but every button, the rules line and the fair note are already in view; only the frame's edge and the footer are not. The cause named in the notes is wrong (see below) |
| R1 | Fair-shuffle line (built): what evidence is left | stands, on thinner proof | built | - | The demand holds: about 100 of 824 reviews say rigged. The effect does not: the fall from 40% to 29% has no stated cause |

If only one of these is built, take R25. R27 and R25 touch the same line in `battle`, so do them in one session.

## Scope to build

**R25. "9 beats 4. You take 2 cards".** In `battle`, replace the `const score` line and the `setMessage` after it:
```js
const face = (us, s) => math ? s : RANK_NAME[us[0].rank] || us[0].rank;
const [hi, lo] = youWin ? [face(u1, s1), face(u2, s2)] : [face(u2, s2), face(u1, s1)];
setMessage(played + `<span aria-hidden="true">${hi} beats ${lo}. </span><strong>${youWin ? 'You take' : 'Computer takes'}</strong> ${pot.length} cards`);
```
Math War reads "13 beats 11. You take 4 cards", which is right for sums. Picture cards are written out ("King beats
Queen."), which also teaches the order better than a line in a closed menu. The first half is `aria-hidden`, because
the hidden text already says "You: 9 of spades. Computer: 4 of hearts."; I read the accessibility tree and the cards
come once. During Auto Play the line changes every 240 ms at speed 5 and the live region is off, exactly as today, so
nothing is gained or lost there. Leave "WAR!" to R19. Tests that change: `ui.test.js` 51 and 53, `mathwar.test.js` 151
and the other round-line pins there, `paths.test.js` 47. New CSP hash.
Evidence: three old reviews, one 4-year-old, one classroom page; measured to fit at 1366, 375, 360 and 320 px.

**R24. One line in the rules, one start line.** In `showRules`, after the deal line, add a list item built from the
deck: `const order = [...new Map(makeDeck().map(c => [c.rank, c.val])).keys()];` and
`` `Cards, low to high: ${order.join(' ')}.` `` It gives "2 3 ... 10 J Q K A", "7 8 9 10 J Q K A" for Quick and
"A 2 3 ... 10" for Math War, and stays right for any new set. Start line in `newGame` and in the markup:
`Press <em>Flip</em>. Win the most cards!` Do not write "all the cards": a game that stops at the round limit goes to
the bigger pile, and R22 would make that the usual end of Quick. Tests that change: the two B12 rules-text tests in
`ui.test.js`, the rules-text test in `mathwar.test.js`, `paths.test.js` 217 and 226. New CSP hash.
Evidence: read in the code, not asked for.

**R27. The name and one sentence.** "Computer" for "CPU" in the score row (`COMPUTER`, beside `YOU`), the player label,
the fair note ("the computer makes no choices", in the markup and in `changeRules`), the hidden text and lines in
`battle`, and the title in `endGame` (`COMPUTER WINS`). In `battle`, for a war you cannot fight: "You have no cards
left for war." and "The computer has no cards left for war." Below 560 px the score row wraps to two lines, so wrap the
word " cards" in both scores in `<span class="score-unit">` and hide it by sight only (the `.sr-only` rules) in the
phone block; then it is one line again at 375, 360 and 320 px. The title fits at 375 px and takes two lines at 320.
Tests: 31 of 132 fail on a scratch copy, nearly all from two strings: `simulate.js` line 198 compares the title with
`CPU WINS!`, the others pin copy in `game`, `paths`, `ui`, `mathwar` and `simulate.test.js`. README.md line 11. New CSP
hash. docs/BALANCE.md has no "CPU" in it. Leave out the luck line and "Long game" (see Contradictions).
Evidence: 128 against 6 in reviews, 35 against 4 in app descriptions; no complaint.

**R12. Move New Game, markup only.** `.controls` becomes Flip Cards, Auto Play. `.auto-row` becomes Sound, the speed
group, then New Game last. No script edit, no new hash, all 132 tests pass. The gap from Flip goes from 12 px to about
70 px at 1366, 375 and 360 px and 108 px at 320. Do not put New Game first in that row: on a phone it then sits right
under Flip, 16 px away. No dialog, no second press, no key-repeat rule: the first press of a held Enter has already
ended the game. The button alone is enough, because a lost game here costs a few taps and nothing is recorded.
Cost: the table is 6 px taller at 1366 and 16 px at 360 to 375, and a slip now lands on Auto Play, which a second press stops.
Evidence: three reviews and one bug report, none about War.

**R26. The deck as an extra target.** Beside the other listeners:
`document.getElementById('p1-stack').addEventListener('click', () => { if (!auto) flip(); });` and in the CSS
`#p1-stack { cursor: pointer; touch-action: manipulation; }`. No `role`, no `tabindex`, no new hint text: Flip stays
the one control for keyboard and screen reader, and a second Tab stop doing the same thing would only be in the way.
`flip` already refuses while `busy`, so the wait R19 adds at ties covers the deck too. All 132 tests pass, the security
test allows a click listener; add one test that a deck click plays a round and does nothing in Auto Play. New CSP hash.
Evidence: two War sites do it (TableTurn, MathBrainBreak); nobody asks.

**R32. A shorter table in short, wide windows, CSS only.** At the end of `<style>`:
`@media (min-width: 561px) and (min-height: 521px) and (max-height: 700px) { body { padding: 6px 0; } .table { padding: 26px 50px; gap: 15px; min-height: 0; } }`
Result: 0 px of scroll at 1366x650 and 1 px at 1366x600 (7 px with R12), start, war and dialog alike. All 132 tests
pass. The one real gain: with nothing focused, Space scrolls the page 29 px today, and then it cannot.
Evidence: my measurements only.

I built all six on one page together: nothing scrolls at 1366x650, 1280x720 and 1024x768; at 375x667 only a "King beats
Queen" line scrolls, by 3 px; 360x640 scrolls 43 to 48 px against 27 today, footer only.

## Do not build

| claim | does the no survive | why |
|---|---|---|
| Idle hint or pulsing button | Yes | 0 of 824 ask. In the children's apps 3 or 4 complain about prompts that come by themselves, 1 likes one. Best case is a child who stops; the gold Flip button is already the loudest thing on the page |
| Tutorial (D4) | Yes | 0 of 824 ask, and only 2 ask what the goal is. R24 answers those in one line |
| R8, "a coin toss, losing streaks are normal" | Yes, for now | Best case: AI Factory believes its explanations help, and 32 of 96 rigging complaints describe streaks or luck in play. But no effect was ever measured, at least 3 War reviewers write that they know it is luck and complain all the same, and the fair note already says "You win about half the games" |
| Rest of R7 (aces dealt, losing streak, biggest deficit, wars won) | Yes | Few reach for it (losing streak 4 of 96). An aces line would accuse a fair deal: the computer gets three or four aces in 30.5% of deals. The built half (wars, longest war, biggest pot) is enough |
| A tilted deal | Yes | It would make the fair note a lie, on the one complaint that leads the list |
| Letting the child win | Yes | 1 of 824 asks (2023), 1 comes near (2012), 1 of 15 children. Parents split on it at a real table; none asks an app to do it. Shorter games (R22) do more for a child who hates losing |
| A face, a name or chatter for the opponent | Yes, all three | Best case: 5 of 9 children's apps have one, and MathBrainBreak names a robot. But in the reviews about 8 complain about the opponent's manner (one child cried, 2018), and the 4 positives are mostly about choosing one's own picture. 1 of 824 War reviews wants an avatar, for themselves |

## Contradictions settled

- **A character (r3-uncovered C3) or none (r3-losing-and-opponent C6)?** None. C3 rests on what apps ship, C6 on what
  players say, and on this point players are more against than for. "Computer" gives C3 what it is right about, a plain word.
- **A round line "Two 7s: WAR!" or "WAR! Press Flip" (R19)?** R19's. 0 of 15 children were confused at a tie, both cards
  lie on the table, and with the big swords the longer line pushes Flip down 6 px at 375 px.
- **An ignore time after every flip (r3-two-people C8) or only at a tie (R19)?** Only at a tie. There it protects
  something worth seeing; after a plain round it only slows people down, and about 10 of 824 want the game faster or
  shorter while none wants it slower.
- **"It was all luck. Good game!" or not?** Not. Its own note calls it weak, losing-and-luck says the same, and the
  psychologist's "just luck" and "good game" are things a parent says to a child, not a screen to a player.
- **"Long game" or "Round limit"?** Keep "Round limit: most cards wins." It gives the reason the game stopped, and "Long
  game" would be false in Quick once R22 stops it at round 31.
- **Did the AI Factory page give a reason (check.md 2026-12-04, C1) or none (this run's list of mistakes)?** Both are half
  right. It credits outside certification, published figures and explanations for its share of cheating claims (about
  40%) being lower than rivals' (about 90%, its own figure, no method). For the later fall to 29% it gives no reason.

## What I re-opened and measured

What did not match the notes:
- **`min-height: 580px` is not why the table overflows.** The content is 623 px tall, so removing the rule changes
  nothing: 29 px over at 1366x650 and 79 at 1366x600, either way.
- **Quick double tap.** True on the page: a synthetic double click plays two rounds 18 ms apart. But a 250 ms ignore time
  turns ten taps at 150 to 200 ms into five rounds. Speed 10 is a timer and is not touched. Written as `>= 250` the
  rule also broke 53 tests, since the fake events carry no time.
- **Edudomowa's 3-year-old** is learning the picture cards with pleasure, not stuck. That halves R24's child evidence.
- **R1 in docs/research.md** (table and notes) still says "measured before-and-after (40% to 29%)". Reword it to "the
  maker's own figures; no cause given".
- **note.com**: the childcare worker writes that "it's okay to lose" can sound dismissive to a crying child. Nothing about luck.

Window heights, untouched page (scroll in px; menu closed): 1366x650 29, 1366x600 79, 1280x720 0, 1024x768 0, 375x667 0,
360x640 27, 320x568 170. A war or the open dialog does not change these. The dialog and Play Again are whole at every
size I tried (at 1366x600 from 204 to 451 px).

Focus at load: today body has it, one Tab reaches Flip. With `focus()` at load the focus ring shows, Space plays a round,
the first Tab goes to New Game, and Flip is seven Tabs away. MDN warns that a screen reader is taken to the control
without what comes before it. The WCAG 3.2.1 and 2.4.3 pages do not forbid it, so it is a poor trade, not a failure.
Deck click: a mouse click on the deck takes focus off Flip, but the next Tab goes back to Flip.

Pages that say what the notes claim: GNOME 316865 (closed unfixed; the maintainer was against a dialog and suggested
moving or hiding the toolbar), NN/g (confirm only what is serious), TableTurn (tap the deck or Space; "Computer"; ties
named by rank), MathBrainBreak (tap the deck; a robot opponent), playwar.org (pairs say the comparison aloud), Tuatara,
drfriendtastic, Pagat. CardGames.io gives its War opponents names and stock phrases.

## Not reached

- No real screen reader was run. I read the accessibility tree. NVDA may add the word "clickable" at the deck.
- No real phone or Chromebook. No source gives 650 px as the free height on a 1366x768 Chromebook; it is an estimate.
- Not opened again: codenamesgreen issue 9, the itch.io comments, Baymard, Motti. R12 does not lean on them.
- The opponent labels in "My First Card Game: War" are in pictures; the page text does not show them.
- Nobody has tested the round line, the start line or the word "Computer" with a child. R25's value is a judgement.

## Sources

- S1 F:/temp/claude/s/080138446951/scratchpad/r3-rigged-triggers/all.json - 4,263 saved reviews
- S2 F:/dev/warcardgame/warcardgame.html, tests/ and docs/DOC-MAP.md - code read; copies and logs in
  F:/temp/claude/s/080138446951/scratchpad/check-2026-12-23-words-and-input/
- S3 https://www.aifactory.co.uk/bg.htm - maker's page on cheating claims, updated 2026-07-30
- S4 https://bugzilla.gnome.org/show_bug.cgi?id=316865 - 2005 | S5 https://www.nngroup.com/articles/confirmation-dialog/
- S6 https://tableturngames.com/war | S7 https://mathbrainbreak.com/games/war-card-game/
- S8 https://www.playwar.org/classroom | S9 https://pagat.com/war/war.html
- S10 https://tuatara-keyboard-yzjc.squarespace.com/columns/2018/12/4/why-we-play-patience-is-the-most-important-rule-in-cards-as-well-as-grandparenting
- S11 http://edudomowa.blogspot.com/2016/12/kto-gra-w-karty-ma-eb-obdarty-czyli.html
- S12 https://drfriendtastic.substack.com/p/ep75-alex-age-10-upset-when-he-loses-a-game
- S13 https://note.com/merry_roses6121/n/n9aa3c07a0c82?hl=en | S14 https://cardgames.io/war/
- S15 https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Global_attributes/autofocus
- S16 W3C, "Understanding" pages for WCAG 3.2.1 On Focus and 2.4.3 Focus Order

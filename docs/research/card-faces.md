# The look of the cards and how you play them

Sonnet 5.6, 2026-12-23. 27 web pages opened, 15 web searches, 1,949 App Store reviews pulled (US feed, newest first).
Serves Q2, Q5 and R14. Strength: pattern (3+ independent), some (2), single (1). Source ids at the foot.

## Findings

- F1 Adults teaching small children start War without J Q K (often without A, or with a lower top number) and add them
  back later. Pattern. S1 S2 S3.
- F2 Where court cards stay in, teachers give them numbers (J=11, Q=12, K=13, or all 10); one maker replaces them with
  11, 12, 13. Pattern. S4 S5 S6.
- F3 Found nothing first-hand saying a child cannot tell which of J, Q, K is higher. The advice to remove or number them
  implies the difficulty; one guide of doubtful authorship says it and suggests a J<Q<K<A reference card. Single. S7.
- F4 Counting the shapes is how adults help a child settle which card is higher. Pattern. S1 S8 S3.
- F5 Numeral plus countable marks helped 76 low-income preschoolers (four 15-minute sessions): War with numbers
  improved number comparison and numeral naming, held 8 weeks. Children counted dots when unsure. No numeral-only
  control, so it does not show pips beat a bare numeral. Single study. S9.
- F6 Low-vision designs use a big index with ONE large suit sign or none of the pips, and letters on court cards, which
  is close to this page. Some. S10 S11 S12. Pips would take that away from low-vision players unless the index grows.
- F7 Large cards are praised in older players' solitaire apps: 28 of 734 reviews (3 apps, 2020-2026); a search of all
  1,949 for too-small cards found none. War apps: 3 of 491. Pattern within one store. S20.
- F8 No review complains of the tap target: 0 of 491 War reviews, which also never mention swipe or drag (one Crazy
  Eights review of the 1,949 says dragging cards lags). Some War reviewers describe tapping the card itself as how
  you play; others call tapping boring. This is silence, not proof that a button is found. S20.
- F9 0 of 1,949 reviews mention four colours or colour blindness, or pips. Nothing contradicts old notes: check.md C13
  (four-colour: value 1, size S). New: one low-vision adult recommends a four-colour deck (S10) and a free deck
  generator offers one (S16). Single each.
- F10 The free full SVG decks opened are far bigger than the page (43.8 KB): 962 KB to about 16 MB. Court art is the
  weight: in one public-domain set the 36 number cards are 412 KB and the court files 7.6 MB. Pattern. S13-S17.
- F11 The policy does not stand in the way of drawn cards: inline SVG and CSS shapes need no img-src, style-src
  already allows inline styles, and img-src data: is already on, so a data: image is allowed. External files are
  blocked. Read from the page's meta tag.
- F12 Unicode card characters (U+1F0A0 block) are one glyph per card, drawn by whatever font the device has: the index
  cannot be sized or coloured apart from the picture, and the block includes a fourth court (Knight). Suit signs can
  also render as emoji without U+FE0E. Single (S18); font rendering on real devices not tested.

## Candidates

- C1 Countable pips on 2 to 10 in CSS from the suit character, corners kept, ace as one big sign. Missing. F4 F5.
  Weigh against F6. Do with C2. Size S. Sketch below.
- C2 Larger corner index, above all on phones (11.2px now). Partly (old notes: child-ux.md M5). F6 F7.
- C3 Say what J Q K are worth: a small 11 / 12 / 13 beside the letter, in the middle of the card in place of the suit
  sign, or one line "J < Q < K < A" near the table. Missing. F1 F2 F3. Weak demand, very small. Math War has no courts.
- C4 A rule set or switch with no court cards: exists (Math War is ace to 10; Quick is 7 to ace and keeps courts). A
  plain-War "numbers only" set is missing; F1 F2 support it. Needs a simulator row first.
- C5 Tap your own deck to flip, with the button kept. Missing. Already proposed (old notes: child-ux.md C3); this
  angle found no evidence for or against. F8.
- C6 Four-colour suits, in memory. Partly (red and black only). Keep low. F9.
- C7 Do not build: embedding a public-domain SVG deck. F10.
- C8 Do not build: Unicode playing-card characters as the card face. F12.
- C9 Do not build: swipe or drag to play. No request and no complaint found (F8); it adds a way to fail for a small
  child (old notes: child-ux.md F6, tap is the safest gesture).

## Detail

### Who says what about children and court cards
- PBS Parents (for parents): young children play 2-10; if stuck, help count the suit signs on the card. S1.
- Busy Toddler (parent and former teacher's site): remove jokers and face cards first; War asks for quick number
  names, which is hard for little ones. S2.
- Early Math Counts (teacher educator): remove face cards and numbers above 6, add back slowly; many children play
  full War by kindergarten. So the courts are a stage, not a wall. S3.
- Love To Teach (teacher): removes tens and courts for place value, or counts courts 10 or 11-13. S4.
- OISE lesson plan: courts count 11, 12, 13. S5.
- Dr Paul Swan, School Friendly Cards (teacher and card seller, so has an interest): 11, 12, 13 replace courts, adds
  zero, shapes and colours instead of suits, to lower the load on young children. S6.
- DREME family maths sheet: the corner number matches the count of big shapes; ace counts 1. S8.
- Searched for a child mixing up J and Q or K (Hacker News comments, War app reviews, two web searches): nothing.

### Low vision and older players
- An adult with low vision uses large print with 72 pt indices and one big suit sign per card, suggests four colours
  and outlines, warns that print can grow too big for a narrow field of view, and reports a friend who prefers the
  suit written as a word. S10.
- Vision Forward's Max Contrast deck: solid red and solid black suit backgrounds, J Q K printed as letters "for easier
  identification" (seller's claim). S11. A second large-print deck listing: very large numbers and suits. S12.
- Hadley workshop: large print, high contrast, a dark cloth under white cards. The green felt does that already. S19.

### App Store reviews (S20), keyword search, matches read, mostly adults
| Group | Reviews | Dates | Large / easy-to-read cards | Wrong tap target |
|---|---|---|---|---|
| Solitaire for seniors (3 apps) | 734 | 2020-2026 | 28 | 0 |
| War (4 apps) | 491 | 2012-2026 | 3 | 0 |
| Go Fish, Crazy Eights (3 apps) | 724 | 2011-2026 | 0 | not counted |

- One older player, 4 stars, 2025-07-31: "Easy to read the large cards despite cataracts."
- One War review (2024-12) says landscape makes the cards bigger than portrait; one (2015) was confused about who won
  a round, which is about saying the winner, not about the card face.

### Digital design, developer side
- A Playdate solitaire developer enlarged numbers and suit glyphs for reading and tried shading red suits. S21.
- Brainium's solitaire offers a larger-suit setting on tablets and a landscape layout. S22.
- Snippet only, weak: a few project notes say phone builds drop pips and court art because pips get too small.

### Free decks
| Deck | Licence | Size | Fits one file here? |
|---|---|---|---|
| notpeter Vector-Playing-Cards (Byron Knoll art), S13 | public domain / WTFPL | 8.0 MB; numbers 412 KB | policy yes, size no |
| htdebeer SVG-cards, S14 | LGPL-2.1 | 962 KB, one SVG | licence duties, size no |
| Vector Playing Cards (totalnonsense), S15 | LGPL 3.0 | not checked | licence duties |
| RevK SVG playing cards, S16 | CC0 | repo lists 95 MB; generator output smaller | plain letter courts only, not measured |
| saulspatz SVGCards (jumbo index), S17 | public domain | about 16 MB per deck | no |

Sizes come from the repository listings; nothing was downloaded. S23 (Knoll's OpenGameArt post, CC0) has a comment
doubting where the court art came from.

### Smallest change for pips (read from warcardgame.html; not built or tried in a browser)
`cardHTML` (line 832) draws two corners and one `.suit-center`. Change only the middle: digits get a pip box, letters
keep the single sign.

```js
const middle = /^\d+$/.test(card.rank)
  ? `<div class="pips ${color}" aria-hidden="true">${`<span>${card.suit}</span>`.repeat(Number(card.rank))}</div>`
  : `<div class="suit-center ${color}" aria-hidden="true">${card.suit}</div>`;
```

```css
.card .pips { position: absolute; inset: 6px 18px; display: flex; flex-wrap: wrap; align-content: space-evenly;
  justify-content: center; }
.card .pips span { width: 50%; text-align: center; line-height: 1; }
```

- Two columns, an odd pip centred below, no per-rank CSS. It is not the printed-deck pattern, but 10 reads as two
  fives, which is easy to count.
- Room: the card is 80x112 on desktop and 58x82 on phones. Ten pips are five rows, so about 16px signs on desktop and
  11-12px on phones; a media query has to set the pip size and narrow the inset. Check by eye at 375px.
- Math War is the worst case: it is all pip cards, pairs are 50x70 on phones, and the second card covers 45% of the
  first (`.pair .card + .card`), hiding one pip column. Either stop the overlap or keep the single sign for pairs.
- The accessible name stays on the card (`aria-label`), pips are hidden from screen readers.
- After the edit: tests\Update-CspHash.ps1, one test counting spans per rank in ui.test.js, coverage and mutation run.
- About 3 lines of script and 6-10 of CSS.

## Not reached

- wopc.co.uk/blog/tesseract-mobile: HTTP 520. Wanted: a solitaire maker's card design reasoning.
- shop.visionaustralia.org large-print cards: HTTP 410. catalog.nfb.org/product/348: HTTP 403. Wanted: card specs.
- Retail large-print and jumbo-index listings and reviews: search snippets only, not opened, not used.
- Reddit: not attempted (brief.md).

## Sources

All opened 2026-12-23. Publish dates not noted unless given.

- S1 https://www.pbs.org/parents/crafts-and-experiments/practice-math-through-card-game-war - War for parents
- S2 https://busytoddler.com/war-math-card-game/ - War with a young child
- S3 https://earlymathcounts.org/a-deck-of-cards/ - early maths with a deck
- S4 https://lovetoteach.org/math/war-card-game-variations/ - classroom War variants
- S5 https://www.oise.utoronto.ca/robertson/lesson-plans/war - lesson plan
- S6 https://drpaulswan.com.au/projects/school-friendly-cards/ - children's number cards
- S7 https://rarepike.com/war/for-kids/ - War for kids (likely machine-written)
- S8 https://familymath.stanford.edu/app/uploads/2022/03/Playing-Card-Information.pdf - family maths sheet, 2021
- S9 https://pmc.ncbi.nlm.nih.gov/articles/PMC7577566/ - preschool card game study
- S10 https://veroniiiica.com/playing-cards-and-low-vision/ - low-vision adult on decks
- S11 https://vision-forward.org/product/max-contrast-large-print-playing-cards/ - deck listing
- S12 https://www.thegamecrafter.com/games/big-cards - large-print deck listing
- S13 https://github.com/notpeter/Vector-Playing-Cards - deck
- S14 https://github.com/htdebeer/SVG-cards - deck
- S15 https://totalnonsense.com/open-source-vector-playing-cards/ - deck
- S16 https://www.me.uk/cards/ and https://www.revk.uk/2018/06/svg-vector-playing-cards.html - deck, 2018;
  https://codeberg.org/RevK/SVG-playing-cards - size listing
- S17 https://github.com/saulspatz/SVGCards - jumbo-index decks
- S18 https://en.wikipedia.org/wiki/Playing_cards_in_Unicode - Unicode block
- S19 https://hadleyhelps.org/sites/default/files/2020-09/Card%20Games%20TRANSCRIPT.docx - low-vision workshop, 2020
- S20 Apple customer-review RSS, US store, newest first, app ids: War 997498692, 6471267698, 1615531717, 317204423;
  seniors' solitaire 6478738305, 1664162753, 1230169843; children's cards 1398987473, 1344683753, 439275253
  (https://itunes.apple.com/us/rss/customerreviews/id=<id>/sortby=mostrecent/json)
- S21 https://devforum.play.date/t/smolitaire-a-smol-collection-of-solitaire-games-beta-2-now-posted/4684 - developer thread
- S22 https://brainium.helpshift.com/hc/en/3-solitaire/faq/17-ios-the-game-is-too-small-or-big-on-my-ipad-can-i-change-it/
- S23 https://opengameart.org/content/playing-cards-vector-png - CC0 deck post, 2013

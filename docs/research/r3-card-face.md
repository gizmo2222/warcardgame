# One card face for a counting child and a weak-sighted reader (round 3)

Claude Sonnet 5.6, 2026-12-23. 28 pages opened (21 cited below), 14 web searches.
Mock-ups drawn and measured in headless Edge on Windows (M1). No child or low-vision reader has seen them.

## Findings

- F1 Recommend: rank top-left, Arial bold 22px (80px card: 32); suit under it 13 (18); pips 11 (16),
  two columns filled in pairs; J Q K A a letter plus one 28 (40) suit. Gives up a jumbo rank and Math War overlap. single (mock-up) M1
- F2 Our rank is far smaller than its font size: Georgia has old-style digits only. Measured ink on phones,
  "10" and "2" are 6px tall (desktop 8px). F1 gives 16px (23px). single S17, measured M1
- F3 At 40 cm that phone "10" is about 1.0 mm, 0.14 degrees. Normally sighted readers in one study chose
  about 0.21 degrees. Assumes 0.16 mm per CSS px (computed, no device). single S18 M1
- F4 Ten pips do fit a 58px card beside a 20-24px rank: two columns of five, 11-12px. Rows of five under
  the rank allow only 9px and read as texture. No source gives a minimum countable pip size. single M1
- F5 Round one's "9 of 10 children's apps" with something countable overstates pips: 3 of 10 show pips,
  6 show pictures. MobilityWare Crazy Eights (23,887 ratings) shows rank plus one big suit. notes: kids-card-apps.md F4
- F6 Nobody asks for pips: 0 of 5,448 saved app reviews say "pip". One adult's 2012 Card Shark review,
  outside that sample, says numbers are harder to see without them. pattern (absence), single S20
- F7 Decks made for counting keep shapes: Tiny Polka Dot (0-10, ten-frames, dots), Dr Paul Swan
  (subitising patterns; J Q K become 11 12 13), Beast Academy home deck (0-10, dot patterns). pattern S1-S3
- F8 Low-vision decks print numerals at 36-43% of card height (1.25-1.5in, taking cards as 3.5in). Bicycle Large Print
  says it keeps bigger pips. F1 reaches about 20%; today is 7%. No buyer reviews found. pattern S10-S13
- F9 Four- and five-year-olds recognised at most 3 dots at a glance; arrangement (line, dice, random)
  strongly changed how far they got. So 4-10 are counted or read as patterns. single S19
- F10 Phone games favour big corner indexes: one resizes the index when a card is uncovered; one developer's
  mother could not read small corners (2026-12-08); one solitaire changed to large rank plus one suit. pattern S16 S21 S22
- F11 Two conventions. Addition lessons: J 11, Q 12, K 13, ace 1. War: ace high, as in 36 of 38 census rule
  texts that say. No source found treating courts as 10. pattern S6 S7 S8 S9; notes: house-rules census
- F12 The page never states the order. "Rules in use" says "the higher card takes both", nothing about
  J, Q, K or ace high. A newcomer learns it only from results. single (code read, showRules)
- F13 Math War overlaps a pair by 45%. In the mock-up the covered card keeps its rank but shows slivers of
  pips, which a child could miscount. single M1
- F14 notes: card-faces.md F6 warned pips cost low-vision players unless the index grows. Both can grow,
  but an index-only face (30px, 22px ink) would still be a third taller than F1's. measured M1

## Candidates

- C1 New card face as in F1, pips as inline SVG, hidden from screen readers (aria-label already names the
  card). F1 F4 F7 F9. partly (faces exist; no pips, small index)
- C2 Smallest first step, safe on its own: lining sans-serif rank at 22px (32px), top-left, drop the upside-down
  bottom index, one big suit. F2 F3. partly
- C3 One line in "Rules in use": "Low to high: 2 3 4 5 6 7 8 9 10 J Q K A" (cut to the deck in play; Math War
  already says ace counts 1). F11 F12. missing
- C4 With C1, draw Math War pairs without pips (index and one suit), since the sum is printed under them.
  F13. missing
- C5 Do not build: pips in rows of five under a huge rank. 9px on phones. F4
- C6 Do not build: 11, 12, 13, 14 printed on J Q K A. 14 matches no source and 11-13 belongs to addition games. F11
- C7 Do not build yet: a second "large print" face with a switch. No review asks for pips either way; ship one
  face and watch. F6 F14

## Detail

### The layouts (padding box of a 1px-border card; rank is Arial bold unless said)

| Layout | 58x82: rank / suit / pip | 80x112: rank / suit / pip | Result |
|---|---|---|---|
| Today (Georgia) | 11.2 / centre 20.8 glyph (13px ink) / none | 13.6 / 28.8 (18px ink) / none | "10" 6px tall on phones |
| A index only | 30 / 15 under rank + 32 big / none | 42 / 20 + 46 / none | Easiest to read; nothing to count |
| B index + pips | 20 / 12 / 12, two columns | 28 / 16 / 17 | Fits; pip patterns as a real deck |
| C rank over rows of five | 30 / 15 / 9 | 42 / 20 / 13 | 10 is a texture at 58px; not recommended |
| **B tuned (F1)** | **22 / 13 / 11**, courts 28 | **32 / 18 / 16**, courts 40 | Recommended |

F1 geometry, enough to rebuild it (the mock-up is in the session scratch folder and may be cleared):

- Rank: left 3, top 2, line-height 1, letter-spacing -0.06em. Suit: left 4, top = rank size + 3.
- Pip number n (0 up to value - 1): column = n mod 2, row = floor(n / 2). Left edges 29 and 43 on the small
  card, 41 and 60 on the large. Top = 4 + row x 15 (small) or row x 21 (large).
- J Q K A: big suit 3 from the right, 4 from the bottom. Same rank size as number cards.
- Why pairs filled from the top: it is a ten-frame stood on end, so the taller block is the bigger card and two
  cards compare by height without counting. That reasoning is mine; no study of it was found.
- Traditional pip patterns (B) also fit. In the mock-up the middle pips of a 3-2-3 eight were harder to read
  than four even rows.

What F1 gives up:

- A rank a third taller (layout A), and low-vision decks' 36-43% (F8). 20% is 2.6 to 2.9 times today's, not a
  low-vision deck. Making the card itself larger is the next lever; not tested here.
- The upside-down bottom index (nobody holds these cards) and the Georgia look on ranks.
- Pips in Math War pairs, or else the overlap (two 50px cards side by side; width at 375px not tested).
- Ace shows one suit sign, not a count of 14. In Math War ace = 1 and one sign happens to match.

Code notes: `cardHTML` and the `.card` CSS change; `tests\paths.test.js` asserts `corner red`, `suit-center red`
and `class="card `; run `tests\Update-CspHash.ps1` after the edit.

### Measured ink height of digits, bold, CSS px (Edge, Windows, canvas measureText)

| Font size | 11.2 | 13.6 | 20 | 28 | 42 |
|---|---|---|---|---|---|
| Georgia "2", "0", "10" | 6 | 8 | 11 | 15 | 22 |
| Georgia "8" | 9 | 10 | 14 | 20 | 29 |
| Arial, any digit | 8 | 10 | 15 | 20 | 30 |

- "10" width in Arial: 22.2px at 20, 33.4px at 30. That sets how far the pip columns can move left.
- Phone angles at 40 cm, same 0.16 mm assumption: F1 rank 16px = 0.37 degrees; 11px pip (about 10px ink) =
  0.23 degrees; today's "10" 0.14 degrees.
- Android has other fonts; neither Georgia nor Arial heights were checked there.

### Decks: what goes where

| Deck | For | What is on the card | Buyers |
|---|---|---|---|
| Tiny Polka Dot (S2) | children | 66 cards, 6 "suits" 0-10: dots, ten-frames, domino rows, characters | none counted |
| Dr Paul Swan School Friendly (S1) | children | numbers and shapes in subitising layouts; no picture cards or suits | none shown |
| Beast Academy home deck (S3) | children | square cards, dot patterns and ten-frames, 0-10 | not sold |
| DREME on a standard deck (S4) | parents | corner number equals the count of large shapes; J Q K "picture cards" | n/a |
| Marinoff (S10) | low vision | 1.25in numerals with black outline | page shows none |
| E-Z See (S12) | low vision | 1.375in letters and numerals, four suit colours | zero reviews |
| Independent Living (S11) | low vision | 1.5in numerals, four suit colours, 2.5x3.5in | zero reviews |
| Bicycle Large Print (S13) | both (seller says) | larger fonts and pips, original court art | none shown |
| Vision Forward Max Contrast (S14) | low vision | "easy-to-read numbers", suit marks; sizes not given | none shown |

The buyer half of the question got almost nothing: no counted deck reviews could be read.

### How J, Q, K and A are shown to children

- Keep letters and court art, ace = 1: DREME's card guide (S4).
- Remove them: DREME "Count Jack is Highest" keeps only jacks, which beat any number (S5); 11 of 18 classroom
  sources cut the range (notes: classroom-topit.md F2).
- Give them numbers: 11/12/13 with ace 1 (S6, S7; Swan prints them, S1).
- War played by rank: ace high, K, Q, J (S8, S9).
- Apps: CardGames.io keeps letters and pips; 6 of 10 children's apps use picture decks instead
  (notes: kids-card-apps.md).

### Review count

Deduped by app, date and text: card-faces 1,948; solitaire 1,134; children's apps 913; seniors 749; War reviews
473; War (older-players set) 231. The two War sets may overlap. Search `\bpips?\b`: 0 hits. "dots": 2 hits,
both about something else. A big or small card/number search of the 913 children's reviews: 4 hits (1 cannot
read the numbers even with reading glasses, 3 praise big cards). None shows a child not knowing what J, Q or K
is worth.

## Not reached

- https://pmc.ncbi.nlm.nih.gov/articles/PMC3428264 - reCAPTCHA; wanted crowding and print size.
- https://jov.arvojournals.org/article.aspx?articleid=2191906 - 403; wanted critical print size.
- https://boardgamegeek.com/boardgame/193308/tiny-polka-dot - 403; wanted buyer ratings.
- https://catalog.nfb.org/product/348 - 403; wanted E-Z See sizes and reviews.
- https://naeyc.org/node/528 - 403.
- https://pure.hud.ac.uk/en/publications/foveal-crowding-differs-in-children-and-adults/ - 403. Snippet only:
  children need wider spacing than adults.
- APH print-size handout and large-print guideline PDF - 404 or wrapper page only.
- Walmart Marinoff and Neasyth pages - no usable text. Snippet only: Neasyth jumbo index 4.6 from 18 ratings.
- Still undone: the face inside the real page at 375px; a test with a child or a low-vision reader; Android fonts.

## Sources

All opened 2026-12-23. "n.d." = no date seen.

- M1 Own mock-up and measurements, scratch `r3-card-face/layouts.html`, `final.html`, `final.png` - 2026-12-23
- S1 https://drpaulswan.com.au/projects/school-friendly-cards/ - maker page - n.d.
- S2 https://www.rainbowresource.com/074316.html - Tiny Polka Dot listing - n.d.
- S3 https://beastacademy.com/playground/number-deck - home-made deck guide - n.d.
- S4 https://familymath.stanford.edu/app/uploads/2022/03/Playing-Card-Information.pdf - DREME card guide - 2022
- S5 https://familymath.stanford.edu/activity/count-jack-is-the-highest/ - DREME game - n.d.
- S6 https://www.gamesforyoungminds.com/blog/war-card-game - War variants for maths - 2018
- S7 https://www.oise.utoronto.ca/robertson/lesson-plans/war - lesson plan - n.d.
- S8 https://gameonfamily.com/blogs/tutorials/war-card-game - rules for families - 2023, updated 2025
- S9 https://www.pbs.org/parents/crafts-and-experiments/practice-math-through-card-game-war - parent guide - 2019
- S10 https://carroll.org/product/marinoff-low-vision-playing-cards/ - shop page - n.d.
- S11 https://independentliving.com/low-vision-playing-cards/ - shop page - n.d.
- S12 https://www.maxiaids.com/product/ez-see-low-vision-by-us-playing-cards - shop page - n.d.
- S13 https://shop.52kards.com/products/bicycle-super-jumbo-bridge-red-by-uspcc - shop page - n.d.
- S14 https://vision-forward.org/product/max-contrast-large-print-playing-cards/ - shop page - n.d.
- S16 https://www.wopc.co.uk/playing-cards/tesseract-mobile - card history site on a phone solitaire deck - n.d.
- S17 https://alistapart.com/article/web-typography-numerals/ - typography article - n.d.
- S18 https://legge.dl8.umn.edu/sites/legge.psych.umn.edu/files/2020-08/Granquist%20et%20al%202018%20How_People_with_Low_Vision_Achieve_Magnification.5%20%281%29.pdf - study - 2018
- S19 https://dare.uva.nl/id/b6f11c84-f4d8-46e9-804f-59beb41c9f29 - Jansen study, abstract - 2014
- S20 https://apps.apple.com/us/app/card-shark-solitaire/id293405659?see-all=reviews&platform=iphone - review 2012-01-16
- S21 https://github.com/caheinz2/solitaire-library-ts/issues/57 - developer relaying a parent's complaint - 2026-12-08
- S22 https://github.com/atifrather001/solitaire/pull/7 - card face change in a small solitaire - 2026-12-16

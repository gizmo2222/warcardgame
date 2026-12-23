# Round 3: children aged 3 to 8 playing War

Sonnet 5.6, 2026-12-23. About 50 pages opened, 37 web searches, about 54 API queries (HN, Stack Exchange).
Stopped by the worker budget guard: 15 children with an age, not the 40 asked for.

## Findings

- F1. Answer: show the tie as a moment the child can take part in (5/15 delighted); help compare numbers and pictures (2/15 stuck). Nothing needed to explain ties or the ending (0/15 confused). Judgement from physical-card accounts. some (S1-S5)
- F2. Sample is small: 15 children, 13 accounts. Age 3: 2; 4: 7; 5: 2; first grade: 1; 7: 2; 8: 1. No account watched a child use a screen version. single (this search)
- F3. The tie is the delight: chant, shout or rhymes, 5 of 15 children in three households. No child in the sample is reported puzzled by it. pattern (S3, S4, S5)
- F4. Under-fives need help comparing: one puzzled by numbers and picture cards, one still learning queen/jack order, one had a grandparent doing all the comparing. pattern (S3, S6, S2)
- F5. 0 of 15 accounts report a child not grasping what a tie does or when the game ends. Short accounts, so absence is weak. It gives no case for a tutorial. pattern (all)
- F6. Arithmetic versions overshoot: a 3-year-old could not do Addition War (sibling solved sums, still delighted); a first grader got very angry at Subtraction War. some (S7, S8)
- F7. Upset in 3 of 15: taking cards felt like "bad sharing" (4, quit), overwhelmed (4, frowned, was let win), subtraction rule (first grade). Only the first is about losing. some (S1, S3, S8)
- F8. Played again: 6 yes, 1 no, 8 not said. Repeat spans run from next week to all summer. pattern (S2, S4, S5, S6, S9)
- F9. Session length is given for 1 of 15 (about five minutes, S7). This sample cannot say how long a young child lasts, or that long games end it. single (S7)
- F10. Adult changes among the 15: let win 1, compared for child 1, sibling did sums 1, three-handed with card sharing 1 household. Removing face cards appears only in two accounts without exact ages. some (S2, S3, S5, S10, S6)
- F11. Children add to the game: one invented winner and loser treats (5); two brothers made tie rhymes and swapped in picture decks (7 and 4). some (S4, S5)
- F12. Store reviews do not answer this: 801 War app reviews, 40 mention children or family, 0 give an observed age; 913 kids' app reviews, 0 mention War (regex). single (saved JSON)

## Candidates

- C1. On a tie in manual play, wait for Flip before the war cards turn, so a child can shout "War!". Today it moves on after 240 ms. Auto Play unchanged. partly. F1, F3
- C2. Pips on number cards, so a child can count which is more. missing. Agrees with notes: parent-forums, learning-evidence. F4
- C3. Round line says why: "8 beats 5", "King beats Queen". partly (says who won only). Same as notes: parent-forums C2. F4
- C4. Do not build: tie or ending tutorial. 0 of 15 children needed one. F5
- C5. Do not build: subtraction or harder sum modes for this age; Math War already exists, Standard stays default. F6
- C6. Do not build: a let-the-child-win setting. One case (S3), and it would break the fair-play line. F7
- C7. Do not build: a no-taking or sharing mode. One 4-year-old objected to losing cards; that is the game. F7

## Detail

### Children with an age (physical cards in every case)

| # | Age | With | Did not get | Delighted | Adult or child changed | Length | How it ended | Again | Src |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 4 | parent | that cards are taken | taking five in a row | adult gave card back | not said | tears, adult walked off | no | S1 |
| 2 | 4 | grandparent | not said; adult did comparing | not said | renamed "High Card" | about 2 s a round | not said | yes, months | S2 |
| 3 | 4 | grandparent, sibling | numbers, picture cards | chanting the war count | let win | not said | finished, then candy | not said | S3 |
| 4 | 7 | grandparent, sibling | nothing | triple war | helped the sibling | not said | not said | not said | S3 |
| 5 | 4 | parent, sibling | not said | tie rhymes | shared cards when out, 3 players | not said | "No one cared" (result) | all summer | S5 |
| 6 | 7 | parent, sibling | not said | tie rhymes | picture decks | not said | same | all summer | S5 |
| 7 | 5 | parent | not said | shouting "War!" | child added treats | not said | not said | yes | S4 |
| 8 | 3.5 | parent | queen over jack, still learning | dealing, sorting piles | full deck, jokers | not said | no fight | yes | S6 |
| 9 | 3 | older sibling | the sums | winning hand after hand | sibling solved sums | about 5 min | all laughing | not said | S7 |
| 10 | first grade | parent | subtracting larger from smaller | not said | not said | not said | very angry | not said | S8 |
| 11 | 4 | grandparent | nothing ("right away") | not said | not said | not said | not said | yes, next week | S9 |
| 12 | 4 | parent | not said (reports progress) | not said | not said | not said | not said | not said | S11 |
| 13 | 5 | parent | not said; "competitively" | likes it | not said | not said | not said | not said | S12 |
| 14 | 8 | parent | not said | not said | not said | not said | not said | not said | S12 |
| 15 | 4 | grandparent | learned winner by counting spots | not said | not said | not said | not said | not said | S10 |

Row 15 is from notes: parent-forums (not re-opened).

### Tallies (of 15)

- Tie as delight: rows 3, 4, 5, 6, 7 (three households).
- Trouble with rank or number: rows 3, 8. Arithmetic variants: rows 9, 10. Adult compared: row 2.
- Upset: rows 1, 3, 10. Again: yes 2, 5, 6, 7, 8, 11; no 1; not said 3, 4, 9, 10, 12-15.
- Not understanding a tie or the end: none.

### Accounts without a usable age (not counted)

- Older daughters of S6's writer hated losing; deck without pictures, adult cheated so wins alternated.
- https://planningwithkids.com/?p=15863 - children "4+", a favourite; 10 to king removed.
- https://www.goodreads.com/author_blog_posts/4067013-desperate-josefina-turns-to-cards-and-drinking - young child
  with a picture deck wanted the cat cards, needed king over queen explained, asked to play again.
- https://www.gamesforyoungminds.com/blog/war-card-game - a son played only War for weeks; 20 to 30 minute games.
- https://mathymoments.com/2017/01/24/war/ - general remark that 4- and 7-year-olds like it.

### What was tried for other names

Searches in English, French, German, Russian, Japanese, Dutch, Polish, Italian and Spanish. Outside English they
returned mostly rule pages and guides; the one counted non-English child is Polish (S6). Portuguese not searched.

## Not reached

- habr.com article 280312 (search snippet only: a parent and 5-year-old play it, both upset at losses),
  babyblog.ru, tatachka.ru, otvet.mail.ru - connection timed out.
- 403: boingboing.net, todaysparent.com, consobaby.com (3 pages), activityvillage.co.uk, 148apps.com,
  cubbyathome.com, medium.com, forum.trojmiasto.pl. thecr.com 429. blogs.transparent.com 504.
- Reddit and BoardGameGeek refuse automated readers (not tried).
- Leads left: constancekamii.org card game PDF, French and Japanese teacher reports, Portuguese searches.

## Sources

All opened 2026-12-23 except S10.

- S1 https://jdwills.substack.com/p/teaching-the-boy-about-war - parent's post, 2026-09-25.
- S2 https://www.coteach.org/post/making-questions-count - parent and teacher, n.d.
- S3 https://tuatara-keyboard-yzjc.squarespace.com/columns/2018/12/4/why-we-play-patience-is-the-most-important-rule-in-cards-as-well-as-grandparenting - grandparent column, 2011-07-20.
- S4 https://www.momadvice.com/post/old-school-momma-declares-war - parent blog, n.d.
- S5 https://www.csmonitor.com/The-Home-Forum/2019/1211/Cards-were-a-level-playing-field - parent's essay, 2019-12-11.
- S6 http://edudomowa.blogspot.com/2016/12/kto-gra-w-karty-ma-eb-obdarty-czyli.html - home-educating parent, Polish, 2016-12.
- S7 https://rightstartmath.com/war-game/ - parent on a maths publisher's blog, 2021.
- S8 https://matheducators.stackexchange.com/a/15259 - parent's answer (API), date not noted.
- S9 https://lisa-carpenter.squarespace.com/blog/this-is-war-card-fun-with-grandkids.html - grandparent blog, 2015-08-05.
- S10 notes: parent-forums.md, its salemplace source - grandparent, 2010-05.
- S11 https://news.ycombinator.com/item?id=17022071 - parent comment, 2018-05-08.
- S12 https://boards.straightdope.com/t/card-games/338969.md - two parents in one thread, 2006 per notes.

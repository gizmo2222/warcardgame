# r2-math-war
Sonnet 5.5, 2026-12-04. Pages opened: 17 via WebFetch (small-model summaries, not raw pages), plus 6 WebSearch result lists, 3 iTunes search/lookup calls, 2 iTunes review pulls. Searches run: 9. PullPush returned HTTP 429 on every call (about 25 attempts, two scripts, with backoff), so no Reddit threads were read.

## Findings
F1. Math War is a real, widely documented classroom and home game, but the evidence is teacher handouts and retail, not user voice. Teacher pages: Scholastic (ages 5-13), OISE Toronto (3-12), PBS, Lincoln Learning (2020), Meaningful Mama, Right Start Math, Education World (403, snippet only). pattern (S1, S2, S3, S4, S5, S7).
F2. The core rule is the same everywhere: deal the deck, each player flips TWO cards, compare sum (Addition), difference (Subtraction) or product (Multiplication); higher result takes all cards. pattern (S1, S2, S3, S5, S8).
F3. Face cards have no standard. Options seen: remove J/Q/K (and A=1) for young players (S1, S3, S4, S6); J=11 Q=12 K=13 (S2); J=11 K=Q=12, A=1 (S5); J=10 Q=11 K=12 A=13 (S9, fraction version); face = +-10 or 11-13 "for advanced" (integer search snippet). pattern (S1-S6, S9).
F4. Ties are handled as in ordinary War: "war" with 2-3 face-down cards then flip again (OISE, PBS, Right Start, Lincoln). Right Start uses two face-down then two face-up (so a war is a two-card sum too). Scholastic's math page says nothing about ties. pattern (S2, S3, S4, S8).
F5. Variations teachers name, all rule-menu-sized: lower result wins; closest to a target number; flip 3 cards instead of 2 (suggested for grade 1+); multiply the product by 10/100/1000 (grade 3+); choose add or multiply (problem-solving variant). pattern (S1, S3, S4, S12).
F6. Integer War: red cards negative, black positive, compare sum, difference or product; grades 6-8 (5-8 on TPT). Snippets cite "-2 is greater than -7" and "two negatives make a positive" as the teaching points. some (S10 listing, S15 search snippets; the rules pages were not opened).
F7. Fraction War: flip two cards, first = numerator, second = denominator, larger fraction wins; grade 3+ (Scholastic), 3-5 or 6-8 (mathequalslove). Needs a decision on improper fractions (S1, S11). Done on dedicated fraction cards by some teachers, so a playing-card version needs 1-10 only. some (S1, S11, S14).
F8. Grade spread: K-2 (compare one card), 1-3 (sum of two), 3-6 (product, fractions), 6-8 (integers). The commercial decks are priced low and sold by grade: Lakeshore Multiplication grades 3-5, $3.49, only 2 reviews, 5.0; Rainbow Resource lists K-6 for addition. some (S6, S16).
F9. Demand for the game as a paper activity is large; for a DIGITAL Math War it is thin. The best-selling TPT item that lists Addition/Subtraction/Fraction War sits in a bundle ($10, 4.9 stars, 1,121 ratings, PDF, needs a physical deck): the bundle's volume is evidence for the game, not for a digital version. single (S13).
F10. Digital attempts found are tiny: Fraction War iOS app (3.2 stars, 5 ratings, $1.99, one review says the Medium level shows wrong answers; a 2021 Right Start parent says like the other apps "poor execution"); Fractions War (UW-Madison research iOS app, no user data reported); TPT "Integer Wars!" PowerPoint ($2.50, 0 ratings); a TPT "Multiplication War" digital item by Learn Like Thor (no ratings seen). The search for a playable browser Math War vs the computer found none. some (S17, S18, S19, S13).
F11. Digital substitutes teachers use: OISE points teachers at Playingcards.io plus video call for remote War (2 players) (S2); WeAreTeachers (Aug 2025) gives a free Google Slides deck of card-game instructions behind an email form (S20); Teach Starter sells an editable Google Slides Addition War (S21, search snippet). Remote learning (2020) is where digital War shows up. some (S2, S20, S21).
F12. Existing "war"-named math browser sites (futuristicmath, math4children) are dice-board games with math questions, not card War. They show teachers search "online math war" and land on something else. some (S22, S23).
F13. Reddit: none read. PullPush 429 on every call; WebSearch with site:reddit.com returned no Reddit URLs in four attempts. No claim about r/Teachers or r/matheducation can be made.

## Candidates
C1. Math War as a rules-menu mode, NEW (not in brief or backlog; B5 has only cap-500-overtime, high-first-1-down, pot-low-first). Cheapest spec the evidence supports: "Two cards each; sum wins" (F2), with a 2-3 option list (sum, product, difference-absolute; closest-to-target skipped). F2, F5.
C2. If built, face cards: default to the 1-10 deck (remove J/Q/K, ace = 1) because every elementary source does that or counts them 11-13 (F3). Offer a "J=11 Q=12 K=13" toggle. Do not invent a new rule. F3.
C3. If built, ties follow the existing war (3 face-down, one kept) but the war compare is the same two-card sum (Right Start does this); simplest and matches `battle()` shape. F4. Partly (war exists; the two-card flip UI does not).
C4. Integer War (red negative, black positive) is the only variant that actually adds a visible tell on a standard deck and fits grades 6-8; ranks as a second step after sum/product. F6. New.
C5. Fraction War needs a different card face (numerator over denominator) so it is a bigger UI change; do not build with the first Math War pass. F7. New, defer.
C6. Do not market the page as a classroom tool or add teacher accounts, score export, class codes: no teacher source asks for a digital Math War at all, and the audience that likes paper decks has the one-more-step cost of a device. F9, F10, F13. Not to build.
C7. A "no install, no accounts, no network" line on the page helps teachers clear it with IT (already in market.md C-list). Exists as a candidate in market.md; unchanged by this angle. F11.
C8. Add a "show the math" display for a math mode: name the sum or product on screen ("7 + 9 = 16") so a child can check. All teacher sources require saying the equation aloud (Right Start, Education.com). New, only if C1 is built. F2.
C9. Answer to Nick: a rules-menu Math War mode on a free no-install page is plausible for home and homeschool use (Right Start parents, Meaningful Mama, Game Gal) and small-group teachers who want an auto-checked version, but no evidence of unmet demand for the digital form; build it as a low-cost variant, not a headline feature. F1, F9, F10.

## Detail
Teacher pages (what each says, as returned by WebFetch):
- Scholastic Math War (print version): ages 5-13. Addition: 2 cards, sum; variants lower wins, closest to target (e.g. 12), 3 cards (grade 1+). Subtraction: larger first for K-5; grade 6+ for positive and negative numbers. Multiplication: product, multiply by 10/100/1000 for grade 3+, work mat. Division uses flashcards. Fraction War: grade 3+, two cards form a proper fraction, improper variant, benchmarks 0, 1/2, 1, target 1/2, compare with decimals. Uses digits 1-9; does not mention face cards or ties.
- OISE Robertson program War (S2): Early years 3-6 (A-10), primary 6-9 (A-13), junior 9-12. 2-4 players. Ties: 2 face down, third face up. Extensions: smaller wins; addition, subtraction, multiplication on two cards; faces count 11/12/13. "An online version uses Playingcards.io and video conferencing." Date unseen. OISE Dec 2020 blog lists War among "Classic Games Used in Online Playful Math" (number magnitude).
- PBS Kids parents: remove J Q K A for young kids; advanced = two cards, add/subtract/multiply; ties = "duel" with 3 face down, one up; no digital mention.
- Lincoln Learning Solutions blog, 30 Jan 2020: remove face cards, ace 1; red negative black positive; flip two and combine; choose add or multiply; end by "peace" and compare deck sizes. No digital.
- Meaningful Mama (photo dated 2015-12): practise one number (4 x card) or flashcards; A=1 J=11 Q=K=12; parent deliberately gives a wrong answer for a catch-the-error variant; 2 comments, author says it is a go-to game.
- Right Start Math (A44): 40 cards from the basic deck, zeros optional, say the equation aloud, tie = shout WAR then two face down and two face up. 2-4 players. No digital version mentioned on that post.
- mathequalslove Fraction War (published 2022-03-16, updated 2025-10-15): 24 fraction cards 1/12 to 1, each gets 12, no ties because fractions reduced, timed 5-minute alternative to "play until one has all".
- Teachers Pay Teachers: Math Playing Card Games bundle ($10, 4.9, 1,121 ratings, 65-page PDF, grades 2-6, Addition War, Subtraction War, Fraction War, Target Number etc.); Integer War FREEBIE (free, 5.0, 3 ratings, grades 5-8, needs a deck of playing cards); Integer Wars! (PowerPoint, $2.50, 0 ratings, grades 6-12, 11-round work mat with integer and operation cards). Teach Starter shows 639 results for "Addition War" and 574 for "Fraction War" (search results, not all war games; the top fraction hit is "Comparing Unit Fractions - War Game", grade 3, PDF and Slide, Plus plan).
- Lakeshore Math War Multiplication: grades 3-5, $3.49, 2 reviews 5.0; review themes "enjoy practicing"; older sibling plays with younger one.
- WeAreTeachers math card games (2025-08-19): only Fraction War listed (numerator and denominator; decide on improper fractions); "free Google Slides" of instructions after an email form.
- Education World lesson (403) and Manitoba worksheet (page returned unrelated content): not usable.

Digital tools and reviews:
- iTunes search on "math war card", "addition war", "integer war", "multiplication war" returned no Math War app. Closest titles: Fraction War ($1.99, 5 ratings, 3.2); War Free (4.2, 124 ratings, plain War); Math Duel: 2 Player Kids Games (4.48, 1,329 ratings, a quiz duel not cards); My Math Flash Cards (3.7, 3,277). A "Maths War 4+" listing found by WebSearch (id 910068302) is not in the US store lookup; WebSearch describes it as a free iPad app of true/false equations, not cards (single, snippet only).
- Fraction War app reviews (5 total): 2017-06 two 5-star ("my kids love this game", "4 levels of play"); 2020-01 1-star ("makes no sense you play fake player"); 2021-02 2-star Right Start user: liked the physical card games, app disappointing; 2025-08 3-star: Medium level has too many mistakes. Takeaway: answer correctness and a computer opponent that behaves like the real game are what reviewers react to.
- UW-Madison LUCID blog: Fractions War, iOS app built with CS students; no classroom use or numbers reported.
- Tug of Math (Product Hunt/AlternativeTo), MathTug, ToyTheater, 99math, Boddle, Prodigy: free, no-install math games exist in volume, but none is card War. They are the real competition for classroom screen time (F12). Not opened (search snippets only).

Disagreements: Ace value (1 vs high vs 13); J/Q/K 10 vs 11-13 vs removed; Fraction War grade (3 vs 6-8). I believe the 1-10 deck with A=1 is the safest default because three independent elementary sources use it and it makes mental sums possible without a rule table.

What the evidence cannot say: how many classrooms use digital Math War, Chromebook policy, teacher opinion on screens during math games, Reddit teacher threads.

## Not reached
- reddit.com threads and PullPush archive: 429 on every call; wanted r/Teachers, r/matheducation, r/homeschool "math war" posts.
- https://www.educationworld.com/a_lesson/04/lp339-02.shtml: 403; wanted grade level and standards.
- https://www.teachervision.com/mathematics/math-fluency-game-war: 403; wanted the fluency variant rules.
- https://www.edu.gov.mb.ca/k12/cur/math/games/multiplication_challenge_gr3.pdf: fetched page was unrelated.
- https://apps.apple.com/us/app/maths-war/id910068302: 404.
- Integer War rules pages (resourcebank.ca, lessonplanet, ycs.gssd.ca, teachers.net): in search snippets only, not opened.
- TPT "Multiplication War" (Learn Like Thor), Teach Starter Addition War Google Slides: search snippets only.
- Google Play listings: do not render in WebFetch.
- Playingcards.io War room: not opened.

## Sources
S1 https://www.scholastic.com/parents/school-success/learning-toolkit-blog/math-war.print.html - Scholastic Math War - undated - 2026-12-04
S2 https://www.oise.utoronto.ca/robertson/lesson-plans/war - OISE War lesson plan, early/primary/junior, Playingcards.io - undated - 2026-12-04
S3 https://www.pbs.org/parents/crafts-and-experiments/practice-math-through-card-game-war - PBS Kids parents War - undated - 2026-12-04
S4 https://blog.lincolnlearningsolutions.org/a-numerical-battle-for-math-practice - Lincoln Learning, integer and operations War - 2020-01-30 - 2026-12-04
S5 https://meaningfulmama.com/?p=19113 - Meaningful Mama Math War - c. 2015-12 - 2026-12-04
S6 https://www.lakeshorelearning.com/products/math/basic-operations/math-war-multiplication-game-cards/p/SZZ5032/ - Lakeshore multiplication deck - n/d - 2026-12-04
S7 https://sites.google.com/view/mathresourcewebsite/classroom-gamesactivities/math-games-for-any-content/war - navigation only; shows Integer War, Fraction War, Place Value War pages exist - n/d - 2026-12-04
S8 https://rightstartmath.com/war-game/ - Right Start Addition War A44 - n/d - 2026-12-04
S9 https://mathequalslove.net/?p=39558 - Fraction War card game - 2022-03-16, upd. 2025-10-15 - 2026-12-04
S10 https://www.teacherspayteachers.com/Product/Integer-War-FREEBIE-5209241 - TPT Integer War freebie - n/d - 2026-12-04
S11 https://www.weareteachers.com/math-card-games/ - WeAreTeachers math card games, Fraction War, Google Slides - 2025-08-19 - 2026-12-04
S12 https://www.oise.utoronto.ca/robertson/blog/math-deck-cards-2020-12-12 - OISE blog, War in online playful math - 2020-12-12 - 2026-12-04
S13 https://www.teacherspayteachers.com/Product/Math-Card-Games-328094 - TPT math card games bundle, 1,121 ratings - n/d - 2026-12-04
S14 https://lucid.wisc.edu/fractions-war-reflections-from-a-non-traditional-academic-project/ - Fractions War iOS app reflection - n/d - 2026-12-04
S15 WebSearch result lists on integer War (docs.google.com, gssd.ca, resourcebank.ca, lessonplanet) - snippets only - 2026-12-04
S16 https://www.teacherspayteachers.com/Product/Integer-Wars-13662733 - TPT Integer Wars! PowerPoint, 0 ratings - n/d - 2026-12-04
S17 https://itunes.apple.com/search and /lookup for id 1247091437 Fraction War, 1060040925 Math Duel - App Store data - 2026-12-04
S18 https://itunes.apple.com/us/rss/customerreviews/page=1/id=1247091437/sortby=mostrecent/json - 5 reviews 2017-2025 - 2026-12-04
S19 https://www.teachstarter.com/search/fraction%20war/ and /us/search/addition%20war/ - Teach Starter result counts - 2026-12-04
S20 WeAreTeachers (see S11) free Google Slides offer - 2026-12-04
S21 WebSearch snippet, Teach Starter Addition War Card Game, editable Google Slides - snippet only - 2026-12-04
S22 https://www.futuristicmath.com/math-online-war-games.html - dice-board "war" math games - n/d - 2026-12-04
S23 https://www.math4children.com/online-math-war-games.html - same - n/d - 2026-12-04

# War in other countries

Claude Sonnet 5.6, 2026-12-23. About 35 pages opened; 15 web searches, plus App Store search-API and Wikipedia-API queries.
Serves Q1 and Q4. Old notes (craft-variants.md, craft-math.md) are cited, not repeated.

## Findings

- F1. The core is the same in French, Polish, Dutch, Danish, Norwegian, Swedish, Bulgarian, Hebrew, Lithuanian, Japanese
  and Russian rules: flip, higher takes, tie starts a war, mostly play until one has all. pattern (S1-S12)
- F2. The tie rule is what differs most. Face-down cards: 0 (Russia, Sweden, Japan, Tod und Leben), 1 (France, Poland,
  Netherlands, Lithuania, pagat), 2 (Denmark, Bulgaria, Israel), 3 (Norway, a German and a Turkish-language page).
  `down` covers all four. pattern (S1-S12, S14, S16, S22)
- F3. A low card that beats the top card exists in several places: 6 beats ace (Russia, 36 cards), 2 beats the highest
  (Netherlands, Russian 52-card form), a Japanese low-beats-ace variant. pattern (S1, S4, S11, S15)
- F4. That rule is optional, not the base game, in Russian Wikipedia, which also warns the game may then never end.
  pagat states it as part of P'yanitsa. This qualifies craft-variants.md's table ("36 cards, 6 beats Ace"). some (S1, S15)
- F5. Single pass (won cards are set aside, most cards wins) exists beyond Tod und Leben: a Russian "tactical" form and
  a Japanese alternative ending. Germany: already in craft-variants.md F6. pattern (S1, S13, S16)
- F6. A smaller deck for a shorter or livelier game: Bulgaria's "small war" uses 32 cards (7-A); French play uses 32 or
  52. Quick game exists. some (S2, S7)
- F7. A time or length escape is written into the rules abroad: Dutch and German pages give it to whoever holds most
  cards. The 500-round limit exists. some (S4, S14)
- F8. Jokers as top cards: Dutch, Danish, French, Hebrew, Japanese and pagat. pattern (S2, S4, S5, S8, S11, S15)
- F9. Length and boredom complaints travel: French Wikipedia puts the median near 360 tricks, about an hour; Polish
  Wikipedia says people usually give up. some (S2, S3)
- F10. Written app reviews abroad (19 read): 6 dispute which card won or call it rigged, 5 say there is nothing to do but
  tap, 4 want online play, 2 say too long or tedious. Small sample picked by the stores. some (S17-S20)
- F11. It is a children's game everywhere an age is given: Polish (youngest), Japanese and Chinese (children's), Russian
  (summer camps), Brazil (preschool lesson plan). pattern (S3, S12, S13, S15, S21)
- F12. Where rules give the player any choice, it is the order in which won cards go back (Polish, Russian, French
  pages). The only other forms are pick-your-card (French "bataille ouverte") and arrange-your-deck. pattern (S1-S3)
- F13. Local War apps are few and barely rated. Largest counts seen: 543 (Russian, Google Play, 3.19), 228 (French
  listing, App Store, 4.3), 170 (French, Google Play, 3.47). single per count (S17, S18, S20)
- F14. Found no local rule page or local name for Italy, Spain, Portugal, Czechia, Slovakia, Hungary, India, the
  Philippines or Spanish-speaking Latin America. Not evidence that War is absent there. No count anywhere of which
  variant people actually play.

## Candidates

Three rule sets that are really different and fit one menu line:

1. "Drunkard (36 cards, 6 beats ace)", Russia and neighbours. missing. Needs `deck: 36` (6 to ace, 18 each), a new field
   such as `lowBeatsAce: true`, `down: 1` or `0`, simulator support, a rules-text line and a result line that says why the
   6 won. Keep the 500-round limit. F3 F4 F10
2. "One time through (most cards wins)", Tod und Leben. missing (craft-variants.md already proposes it). Needs
   `recycle: false` plus `deck: 32`, `down: 0`: a won pile per side, counts that show "left" and "won", game over when the
   decks empty, draw at 16-16. At most 16 battles. The simulator should report the draw rate first. F5
3. "Quick war (no face-down cards)", Russia, Sweden, Japan. partly: `down: 0` is a field with no menu entry. No new field.
   Simulate before offering: the French page says aces then change hands only in ace-against-ace wars, and craft-math.md
   F7 suggests fewer face-down cards can mean longer games. Least sure of the three. F2

Other:

- If a special beat ships, say it on screen at the moment it happens. F10 F4
- Jokers high: missing; widespread but a small change, not a different game (already in craft-variants.md). F8
- Do not build "arrange your deck" against the computer: if the computer's order is random and unseen, no arrangement
  changes the odds, so the choice is fake (my reasoning, not sourced). F12
- Do not build "choose the order of won cards" for now: about one extra tap for every round won, and it gives up the
  shuffled return that keeps games finite (craft-math.md F7). F12
- Do not build rank-counts-face-down war (Romanian Război per one pagat correspondent): one source, huge wars. The
  simulator already models `down: 'rank'` if anyone wants numbers. S15
- Q4: found nothing abroad that argues for adding a sibling game (not searched for directly).

## Detail

### By country

| Where | Name | Deck | Tie | Special | End | Source |
|---|---|---|---|---|---|---|
| France | Bataille | 32 or 52 | 1 down, 1 up | jokers; no-down, pay-per-trick and pick-your-card forms | take all; running out mid-war can be a draw | S2 |
| Poland | Wojna | any | 1 down, 1 up | "peace" by agreement instead of war | take all, usually abandoned | S3 |
| Netherlands | Oorlogje | 52 (+3 jokers) | 1 down, 1 up | optional: 2 beats the highest | take all, or most cards if too long | S4 |
| Denmark | Krig | 52 (+ jokers) | 3 cards, third decides | jokers high | take all | S5 |
| Norway | Krig | 52 | 3 down, 1 up | none | take all; too few cards for a war loses | S6 |
| Sweden | Batalj, "krig" | 52 | keep flipping | none | take all | S9 |
| Bulgaria | Война | 52, or 32 | 3 cards, third decides | may look at the last 3 | take all | S7 |
| Israel | מלחמה | 52 (+ jokers) | 2 down, 1 up, shouted | last-card tie settled by a slap | won pile reshuffled, take all | S8 |
| Lithuania | Karas | any | 1 down, 1 up | none | won pile reshuffled | S10 |
| Japan | 戦争 | 52 | tied players play another card | jokers; spade ace wins an ace tie; low beats ace | one runs out, most cards wins | S11, S13 |
| China | children's card game | - | - | - | one-paragraph stub only | S12 |
| Russia, ex-USSR | Пьяница | 36, 52, 54 | 1 up (variant: 1 down, 1 up) | optional 6 beats ace; "lose to win" reverse | take all | S1 |
| Germany (Mecklenburg) | Tod und Leben | 32 | next card up | none | single pass, most cards | S16 |
| Germany (page for blind players) | Krieg / Stechen | 52 or numbers 1-13 | 3 down, 1 up | time limit allowed | take all | S14 |
| Romania | Război | 52 | face-down count = rank | none | - | S15 (second hand) |
| Syria | Syrian War | 52 | face-down count = rank | cards go on one shared pile, ace low | - | S15 |
| Turkey | Savaş | 52 | 3 down, 1 up | variants: 1 down, "peace" | take all | S22 (international site, not local evidence); S23 lists no War |

### Who plays it

- Braille games page: played by children worldwide, no decisions, practises comparing numbers (S14).
- Russian: pagat's informant says mostly children in summer camps on rainy days (S15). Russian Wikipedia: 2 to 8 players.
- Brazil: a preschool lesson plan "Batalha" (2018) asks families to play it, numbers 1-9; its tie has no face-down
  cards, the next round's winner takes the held cards (S21).
- Japan: filed under children's games (S13); a parent-facing list calls it fine for small children (S24).

### App reviews (19 written reviews visible on public store pages, 2017-2026)

| Listing | Rating | Written read | Complaints |
|---|---|---|---|
| Two-player War app, French listing (S17) | 4.3, 228 | 8 | nothing to do 2, rigged 1, too long 1, online 1 |
| Same app, Swedish listing (S17) | 3.2, 6 | 2 | only tapping 2 |
| La Bataille, Google Play, French (S18) | 3.47, 170, 50k+ installs | 3 | rigged shuffle 1, only a spectator 1 |
| Пьяница, App Store, Russia (S19) | 1.6, 13 | 3 | low card took a higher one 3, no online 2 |
| Пьяница, Google Play, Russia (S20) | 3.19, 543 | 3 | app's 6/ace handling wrong 1, endless tedium 1, online 1 |

- Russian App Store: two of the three name a 7 winning over an ace or a 6 over a 7, which "6 beats ace" does not explain,
  so rule confusion and app bugs cannot be told apart.
- The same two-player app is localised: German 4.4 (9), Polish 3.9 (12), Czech 4.8 (5), Romanian 4.8 (9), Spanish 3.0 (1).
- App Store searches with local terms in IT, ES, BR, NL, JP, TR, HU and VN returned no rated local War app.

### Overlap with what the page has

- exists: war with 3 or 1 down, low-first ("peace"), 32-card quick game, round limit with most cards.
- partly: `down: 0`.
- missing: low-beats-ace, 36-card deck, single pass, jokers.

## Not reached

- itunes.apple.com/{cc}/rss/customerreviews - 403; wanted more than the reviews shown on store pages.
- toyacademy.de/kartenspiel-batanimo-krieg-1120-dj05177 - 403 / challenge page; German product reviews.
- sportmail.ru/article/others-others/62054121/, lifehacker.ru/kak-igrat-v-pyanicu/, rustore.ru/catalog/app/com.leaflock.drunkard,
  news.rambler.ru (games/57364734), fb.ru/article/328149, babyblog.ru/user/id2528125/132849 (snippet only: a 10-card
  version for ages 2-6), add-hobby.ru/pianija.html - timed out; Russian rules and parents.
- nastol.io/war_2 - no response.
- Wikipedia search for Turkish, Finnish, Croatian, Serbian, Ukrainian, Indonesian, Vietnamese, Korean, Greek, Slovene -
  429, not checked. German, Italian, Spanish, Portuguese, Czech, Slovak, Hungarian, Romanian: no War article found.

## Sources

All opened 2026-12-23. "live" = undated wiki or store page.

- S1 https://ru.wikipedia.org/wiki/Пьяница_(карточная_игра) - Russian Wikipedia - live
- S2 https://fr.wikipedia.org/wiki/Bataille_(jeu) - French Wikipedia (reached through War's language links) - live
- S3 https://pl.wikipedia.org/wiki/Wojna_(gra_karciana) - Polish Wikipedia - live
- S4 https://nl.wikipedia.org/wiki/Oorlogje_(kaartspel) - Dutch Wikipedia - live
- S5 https://da.wikipedia.org/wiki/Krig_(kortspil) - Danish Wikipedia - live
- S6 https://nb.wikipedia.org/wiki/Krig_(kortspill) - Norwegian Wikipedia - live
- S7 https://bg.wikipedia.org/wiki/Война_(игра) - Bulgarian Wikipedia - live
- S8 https://he.wikipedia.org/wiki/מלחמה_(משחק_קלפים) - Hebrew Wikipedia - live
- S9 https://sv.wikipedia.org/wiki/Batalj_(kortspel) - Swedish Wikipedia - live
- S10 https://lt.wikipedia.org/wiki/Karas_(kortų_žaidimas) - Lithuanian Wikipedia - live
- S11 https://ja.wikipedia.org/wiki/戦争_(トランプゲーム) - Japanese Wikipedia - live
- S12 https://zh.wikipedia.org/wiki/戰爭_(卡牌遊戲) - Chinese Wikipedia stub - live
- S13 https://ja.wikibooks.org/wiki/戦争 - Japanese Wikibooks - live
- S14 https://www.braillespiel.de/index.php?title=Stechen - German games page for blind players - live
- S15 https://www.pagat.com/war/war.html - pagat War page (also pagat.com/national/russia.html) - updated 2024-10-13
- S16 https://gamerules.com/rules/life-and-death/ - Tod und Leben (with pagat's account in S15) - 2021-02-14
- S17 https://apps.apple.com/fr/app/id997498692 (and /se/, /de/, /pl/, /es/) - two-player War app - reviews 2017-2023
- S18 https://play.google.com/store/apps/details?id=net.playtouch.labataille&hl=fr - French app - reviews 2020-2023
- S19 https://apps.apple.com/ru/app/id1470941800 - Russian iOS app - reviews 2021-2026
- S20 https://play.google.com/store/apps/details?id=com.leaflock.drunkard&hl=ru - Russian Android app - reviews 2019-2024
- S21 https://novaescola.org.br/planos-de-aula/educacao-infantil/pre-escola/batalha-um-jogo-de-baralho/3383 - Brazilian lesson plan - 2018-11-30
- S22 https://boardgames.zone/tr/war - Turkish-language version of an international rules/play site - live
- S23 https://www.pagat.com/national/turkey.html - pagat's Turkish games list - live
- S24 https://recreation.ragnet.co.jp/kids-trump-games/2 - Japanese list of card games for children - live

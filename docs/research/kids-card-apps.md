# Children's card games on screen

Sonnet 5.6, 2026-12-23. About 48 pages opened (9 App Store product pages, 15 Play listings of which 4 were
off-topic, the rest web and Play search pages), plus App Store search/lookup API calls
and screenshot contact sheets of 10 apps. 8 web searches. Nothing played: "first two minutes" comes from
listings, screenshots, help pages and on-page reviews. Serves brief Q2 and Q4.

## Findings

- F1 pattern. Opponent is a face, name or animal, not "CPU", in 5 of 9 screenshotted apps with an opponent
  (CardGames.io, Old Maid x2, Go Fish, Crazy Eights). PlaySnap says "CPU". S1-S6,S14
- F2 pattern. You act on the cards themselves (tap a card, pile or tile) in 7 of 10 screenshotted or described
  apps; Snap: Animal Card Match uses a big button. This page flips only by button. S1-S7,S9,S11,S13
- F3 pattern. One short line says what to do next, changing each turn: 5 of 10 (CardGames.io, Old Maid x3,
  Go Fish). Lines run about 5 to 16 words. S1-S5
- F4 pattern. 9 of 10 give a young child something to look at or count: pictures (6) or standard pips (3).
  Only Crazy Eights (MobilityWare) uses one big suit sign, as this page does. S1-S9,S13
- F5 single, but 68 marked it helpful. A parent: children could not play Go Fish because the opponent's asks
  were text only; asked for speech or a picture of the card. S10
- F6 pattern of absence. No opened listing claims spoken words. Sounds only (Old Maid Lite: animal sounds).
  CardGames.io puts the ask in a picture bubble (fish; face + "K?") instead. S1,S4,S10
- F7 pattern. Opponent bots are accused of cheating or knowing cards: 5 of 49 reviews, 3 products. S2,S10,S15,S6
- F8 pattern. Players object when the app plays for them (auto-matching, forced play, the computer
  seeming to do it all): 3 of 49 reviews, 3 products; adults or unknown, not children. S3,S15,S6
- F9 pattern. Ads are complained of in 7 of 49 reviews, 4 products, more than any other single fault.
  S3,S6,S9,S11,S16
- F10 pattern. Single-title children's card apps draw modest audiences: App Store counts of 6, 14, 53, 84, 90,
  176, 211 (GB), 300; on Play two reach 100K+ downloads (Go Fish, Old Maid). The big counts are a studio's
  Crazy Eights (23,887), a 35-game collection (52,293) and picture Memory (25,684). S10,S11,S17
- F11 some. No Beggar-my-neighbour product turned up in US or GB App Store search or Play search. Old notes
  (adjacent-watching.md) saw only itch.io comments by search; nothing here contradicts them. S18
- F12 single. Only one product states a game length: Go Fish about 9 minutes (4 players). S12
- F13. No-choice and near-no-choice games. Own product: War, Snap (6+), Slapjack (2), Old Maid (5+, a blind
  pick). Collection: War and Old Maid (CardGames.io). Beggar-my-neighbour: neither found. S1,S17,S18
- Found nothing: any product that comforts a loser. Losing is "YOU LOSE" on red (Animal Snap) or
  "<name> wins the game!" (CardGames.io). S9,S1

## Candidates

- C1 Named opponent with a drawn face instead of "CPU" (also in "CPU WINS!"). F1. missing
- C2 Tap your own deck to flip, keeping the Flip button and keys as they are. F2. missing
- C3 Number cards show that many suit signs; J Q K get a simple drawn figure, letter kept. F4. missing
- C4 Short next-step line each turn, readable by a new reader. F3. partly (opening "Press Flip to deal!",
  then result sentences)
- C5 Opt-in spoken round result ("You win"). F5, F6. missing. Evidence is one parent on another game. Some
  browser voices are online ones, so it would have to use local voices only; check before building.
- C6 Show the winner without words. F5. exists (winner glow, loser dim)
- C7 A tap per round stays the default and Auto Play stays optional. F8. exists
- C8 State that the opponent cannot cheat. F7. exists (fair-play line)
- C9 No ads, no sign-up. F9. exists
- C10 Do not build a sibling game on this evidence (Q4: stay War only). Snap needs a reaction opponent tuned
  by age and its standalone apps are tiny; Old Maid needs hands and picking, a new UI; Beggar-my-neighbour
  showed no product to follow. F10, F11, F13. do not build
- C11 Picture decks (animals) for War. F4. do not build: rank order is the whole game and animals have none.
- C12 Speech-bubble chat, unlockable characters, themed paid decks, career mode. F9, F10. do not build
  (network, storage or money)

## Detail

### Table

Counts are US App Store (ratings) unless marked. n/s = not shown in anything opened. All ages 4+ / Everyone.

| Product | Kind; price, ads | Updated | Rating (n) | Opponent | Cards | You tap | Words; loss; length |
|---|---|---|---|---|---|---|---|
| CardGames.io (app, web) | 35-game collection; free, web ads | 2026-02-10 | 4.67 (52,293) | Mike, Bill, Lisa faces | pips, letters | card, pile | ~8-word line; "X wins"; n/s |
| World of Card Games Go Fish | collection site; free | site Dec 2026 | 4.3 (27, site) | bots or people | n/s | n/s | n/s; n/s; ~9 min |
| Go Fish \| Card Game | one; free, $0.99 decks | 2024-08-12 | 4.49 (176) | "AI" | animals, gnomes + name | deck | menu + names; n/s; n/s |
| Go Fish - The Card Game | one; ads, IAP (Play) | iOS 2023-12, Play 2025-08 | 3.10 (90); Play 3.7 (747), 100K+ | cartoon Gordon, Squizzle | pips | opponent's card, button | up to ~16-word line; n/s; n/s |
| Go Fish! Fun Card Game (Play) | one; ads, IAP | 2025-10-13 | 3.4 (15), 5K+ | bots | n/s | n/s | n/s |
| Old Maid Game | one; free, ads | 2025-09-21 | 4.58 (300) | Ann, Joe, Sam faces | animals | card | ~5-word line; n/s; n/s |
| Old Maid - Lite | one; free | 2021-04-11 | 3.86 (14) | Ann, Joe, Sam children | animals, with sounds | card | ~5-word line; n/s; n/s |
| Old Maid (WildCard) | one; free | 2014-01-14 | 4.08 (84) | "Player 1-4" | jobs + word | card | ~13-word tip; lost count in stats; n/s |
| Old Maid - Fun Card Game (Play) | one; ads | 2025-07-23 | 4.3 (666), 100K+ | n/s | n/s | card | n/s |
| Crazy Eights (MobilityWare) | one; ads, $3.99/month | 2026-09-21 | 4.77 (23,887); Play 4.6 (20.8K), 1M+ | animal avatars | rank + one big suit | card | optional preset chat; n/s; n/s |
| Snap: Animal Card Match | one; free | 2025-06-27 | 5.00 (3); GB 4.11 (211) | second person or AI | animals | "Next Card" | ~4 words; red "YOU LOSE"; n/s |
| Snap! Card Game: 2 Player (Play) | one; free, no ads | 2026-12-01 | none shown, 10K+ | person or device | n/s | own deck; pile = Snap | n/s |
| Basic Slap Jack | one; free | 2020-07-21 | 4.09 (53) | hands "Player1-4" | pips | slap | ~10-word menu; n/s; n/s |
| Memory Games with Animals | one, many picture sets; free, no ads, IAP | 2026-12-21 | 4.23 (25,684) | none | pictures | tile | no reading needed; no loser; 3 sizes |
| PlaySnap (web) | one; free, no login | n/s | none | "CPU", 10 levels | n/s | Flip and SNAP! buttons | labels and stats; n/s; n/s |

Also seen: Snap - Classic Card Game 2.67 (6), GB 3.88 (65); SNAP! Fun Card Game, 0 ratings, 2024-03-17;
BusyThings BeepBeep Snap (school and family subscription; match outfits, touch or space bar);
Memozor toddler matching (web, ads, solo/friend/computer, very slow speed, hide timer and mistakes).
School site toytheater.com: a virtual deck, a match game and solitaire under "card"; no Go Fish or Snap seen.

### Habits most share that this page lacks

1. A character to play against (F1). 2. Touching the cards to play (F2). 3. Countable or picture card faces
(F4). 4. A short "do this now" line (F3, only partly lacking). Not a shared habit: speech (F6). Sound is
common as a toggle and the page already has one.

### The child's first two minutes on this page, against the above

Four words to read before the first tap ("Press Flip to deal!"), one button to find, then a sentence each
round. Winner glow and loser dim show the result without reading. J Q K A need to be learned; number cards
show the digit but nothing to count. Standard game median 202 rounds (brief); Quick 53, Math War 38: the
only product length found (9 minutes, Go Fish) is no guide for War.

### Review sample

49 user reviews shown on product pages (29 App Store, 20 Play), developer replies and two non-card listings
excluded; 2014 to December 2026; some App Store dates lack a year. Store-chosen, not random, about 2 to 6 per
app. Read by eye; App Store bodies cut at 260 characters.

- Speakers: 6 adults clearly playing with or for a child or grandchild; 3 sound like children (all Slap
  Jack); the rest adults alone or unknown.
- Ads 7; bot fairness 5; app plays for you 3; cards too small to see 1 (asks for bigger, bolder cards, Go
  Fish, year not shown). One Slap Jack player: hard level slaps in under half a second (2016).
- F5 quote, parent, Play, 2020-05-29: children cannot play "because they can't read yet." (S10). The maker
  replied that the character chatter can be turned off, leaving simple English.
- Old Maid Game's listing says no full-screen or pop-up ads; two of its reviews (2023-06-12, 2025-03-21)
  mention ads between or after games.

### Old notes

direct-web.md, adjacent-watching.md and r2-uncovered-comparables.md are about War. F13 agrees with
direct-web.md that War exists as its own product; its Math War classroom point is not revisited.

## Not reached

- App Store review feeds (itunes.apple.com/{us,gb}/rss/customerreviews): 403 for every app tried.
- dinogame.gg Go Fish: 403 challenge page.
- pbskids.org/games and abcya.com/games/go_fish: JavaScript shells, no readable game content. PBS printables
  seen as snippets only. PBS parents "Let's Play Games": nothing on card games in the served text.
- CBeebies / CBC online Snap or Go Fish: searched, found nothing.
- No app or video was run; loss screens, game lengths and sound defaults are mostly unseen.
- Teachers: no teacher voice found.

## Sources

All opened 2026-12-23. Publication dates are the "updated" column where one exists, otherwise not shown.

- S1 https://cardgames.io/gofish/ , /old-maid/ , /crazyeights/ and App Store id1496007149 (lookup API,
  screenshots) - collection
- S2 https://apps.apple.com/us/app/id1098074217 - Go Fish - The Card Game
- S3 https://apps.apple.com/us/app/id1317143488 - Old Maid Game
- S4 https://apps.apple.com/us/app/id627214010 - Old Maid Lite
- S5 https://apps.apple.com/us/app/id304971152 - Old Maid (WildCard)
- S6 https://apps.apple.com/us/app/id6464439483 - Crazy Eights
- S7 https://apps.apple.com/us/app/id1608821491 - Go Fish | Card Game
- S8 https://apps.apple.com/us/app/id519854094 - Basic Slap Jack
- S9 https://apps.apple.com/us/app/id1307540021 and /id1305324486 - Snap apps
- S10 https://play.google.com/store/apps/details?id=com.dsi.gofish - Go Fish: The Card Game for All
- S11 https://play.google.com/store/apps/details?id=jp.co.projapan.oldmaid - Old Maid
- S12 https://worldofcardgames.com/go-fish and /go-fish/tutorial - site stats and tutorial
- S13 App Store id631738108 (lookup API, screenshots) - Memory Games with Animals
- S14 https://snap-game.pages.dev/ and /about.html - PlaySnap
- S15 https://play.google.com/store/apps/details?id=com.gariagames.gofish - Go Fish! Fun Card Game
- S16 https://play.google.com/store/apps/details?id=com.mobilityware.CrazyEights - Crazy Eights
- S17 App Store search and lookup API (itunes.apple.com/search, /lookup) - counts, dates, ages
- S18 App Store search (US, GB) and Play search for "beggar my neighbour/neighbor" - no card game of that
  name (the Play hit com.globevik.beggar is the President/Scum game)
- Also: https://play.google.com/store/apps/details?id=uk.co.nerdboy.snap ;
  https://busythings.co.uk/activity-catalogue/browse-activities/activities/beepbeep_snap ;
  https://www.memozor.com/memory-games/for-toddlers-babies/snoopy ;
  https://toytheater.com/playing-cards/ and /?s=card

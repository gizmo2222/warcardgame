# Reviews of War apps since 2019, in more countries
Model Sonnet 5.6 (claude-sonnet-5-6), 2026-12-23. About 220 pages and feed requests opened; 6 web searches, plus the
App Store search feed over 17 storefronts.

## Findings
Base: 211 reviews dated 2019 or later, hand-coded (120 from 2019-23, 91 from 2024-26; 92 are 1-2 star). "Old" is
old notes: r2-review-tally.md (999 reviews, regex-coded, so percentages compare roughly). "Pattern" here means 3+
separate apps or stores.
- F1 Rigged is still the top complaint: 37 of 211 (18%), 33 of 92 low-star (36%; old 35%). 25/120 (21%) in 2019-23,
  12/91 (13%) in 2024-26. Six name the deal: the CPU "has all the aces" or high cards. pattern. S1-S3
- F2 Nothing to decide or boring: 25 (12%), but 6 of them accept or like it. Complaints: 19 (9%), 15/120 then 4/91.
  In French and Spanish too ("you only tap", "you are a spectator"). pattern. S1, S3
- F3 One comparable answers F2 and length with a paid "preview-two" mode; one buyer says it shortens games. The
  mechanic was not seen. single. S1, S6
- F4 Length is unchanged: 8 complaints of 211 (4%; old 4.1%). 3 are from one French app (hours-long, never ends).
  3 others touch short games (ended too early, liked short, lost in 2 minutes). pattern, small. S1, S3
- F5 Ads: 12 complaints (6%, old 3.1%), 6 in each era; none in the 34 non-English. Praise for no ads jumped: 17,
  16 of them from the one app named "No Ads". pattern (complaint); single app (praise). S1-S3
- F6 Rule wishes are rare and scattered: 7 of 211 (3%; old 1.8%). Play until one player has every card, no limit
  (2). One each: 3 cards down; no shuffling disliked; double war; a short-handed war should cost both the same;
  "two face down felt long, now I like it". single each. S1, S3
- F7 A human opponent: 14 mentions (7%; old 2.6%): online 4, a real person 4, same device or "1 player only" 3,
  other 3. Three of the makers checked sell two players on one device. some (same device). S1, S3, S6
- F8 Who is playing is rarely said: about 12 of 211. Adult 5-6, child 3, grandparent 2, adults writing about
  children 2, parent saying they play with their child 0. Many short 2024-26 reviews read like children (guess,
  not counted). pattern that reviews do not show the parent-as-finder. S1-S3
- F9 Why: nostalgia 11, kill time 10 (waiting room, airport, toilet, sick), calm 4, learn War itself 1, teach
  numbers 1 (French), no one to play with or no deck at hand about 4. pattern (time, nostalgia). S1-S3
- F10 2024-26 asked for nothing new in numbers. Single asks: something for winning, an avatar, deck designs, a
  themed deck, save the game, a win leaderboard. Stats or rewards: 4 of 211. Contradicts nothing in old notes:
  voice-app-reviews.md. New in tone only: calm/"something for my hands" (3 of the 4 calm). single each. S1, S3
- F11 Card looks: 9 (4%): 5 complaints (too small, plain graphics, wants other colours or designs), 4 praise (big
  cards in landscape, clear). Sound: 1 (lost after buying). Speed: 2. some (size). S1, S3
- F12 Crashes: 19, of which 14 are one app in 2019-20; 2 in 2024-26. Says nothing about what to build. S1
- F13 Outside the US and France there is almost no recent text: ca 6, gb 2, be 1, de 1, pl 4, es 4, it 0, nl 0;
  au, ie, nz, in, sg, ph, za 0 from these apps. Steam: nothing usable (2 reviews on the one War title). S1-S4

## Candidates
- "Pick one of two" rules menu entry (see two cards, choose one; CPU by a fixed rule). missing. F2, F3. Needs a
  simulator row to stay fair, and the exact comparable mechanic checked first.
- Show how the high cards were dealt ("Aces: you 2, CPU 2") on New Game or the end dialog. missing. F1. Judgement:
  an uneven deal may read as proof of rigging; "fair-play line" already exists.
- Two players on one device. missing. F7. Evidence is modest; R16 gains a little, not a lot.
- Larger cards, above all on a phone held sideways. partly (phone layout exists; landscape size not checked). F11.
- "Finish game" / shorter game (R18). partly (Quick 32 and round limit exist). F4. No new support.
- Four-colour suits (R14), confirm before New Game (R12): 0 mentions in 211. Nothing here supports either.
- Rule entries for F6: do not build; one voice each. "No limit" exists (Classic).
- Do not build: let the player win first or weaken the CPU (rigging; D1); rewards, avatars, leaderboard, online
  play (storage, network, D list).

## Detail

### Sample
- App Store RSS, newest first, up to 50 a feed, 64 app-storefront pairs for 16 app ids: 314 reviews of all dates.
- apps.apple.com product pages, "most helpful", up to 10 a storefront: 54 pages, 129 reviews.
- Google Play pages, 8 apps x 11 locales: 88 pages, 105 unique reviews. Play shows only a handful per language and
  filters by language, not country.
- Merged and de-duplicated: 446 unique, 211 dated 2019 or later. Casino War apps removed.
- Skew: US 121, Play en-US 48, French 25. One app (6471267698, "No Ads") is 45 of the 91 from 2024-26, so changes
  between eras are partly changes of app. Rigged without that app in 2024-26 is the same share (6 of 46).
- Coding: one reader, by hand, non-English read directly. A review can carry several themes.

### Counts (of 211; 2019-23 n=120 / 2024-26 n=91)
| Theme | All | 2019-23 | 2024-26 | Old, of 999 |
|---|---|---|---|---|
| rigged | 37 | 25 | 12 | 124 (12.4%) |
| nothing to decide, complaint | 19 | 15 | 4 | 127 (12.7%), boring |
| crashes and bugs | 19 | 17 | 2 | 32 (3.2%) |
| no ads, praise | 17 | 1 | 16 | 13 |
| two players / human opponent | 14 | 9 | 5 | 26 |
| ads, complaint | 12 | 6 | 6 | 31 (3.1%) |
| too long, complaint | 8 | 4 | 4 | 41 (4.1%) |
| rules differ or rule wish | 7 | 4 | 3 | 18 (1.8%) |
| card looks (good or bad) | 9 | 4 | 5 | not counted |
| stats or rewards wish | 4 | 1 | 3 | 3 |
| speed | 2 | 2 | 0 | 7 |
| sound | 1 | 1 | 0 | 13 |

About 77 of 211 carry none of these themes (praise such as "great game", or off topic).
Cross-check with rebuilt regex rules on English reviews only (90 / 87): rigged 14 / 7, boring 10 / 4, ads 6 / 10,
too long 2 / 2, rules 1 / 3. Same direction. The rules were rebuilt from the old note, not the original script.

### By language
English 177: rigged 32, nothing to decide 17, long 7. Non-English 34: rigged 5, nothing to decide 8, long 5.
The non-English set is mostly one French app (net.playtouch.labataille), so read it as that app.

### What the makers offer (store descriptions, not reviews)
- 997498692: vs computer or two on one device; 32 or 52 cards; choice of face-down count; end screen with duration,
  rounds, wars and wins per player; ads with paid removal. S6
- 317204423: one or two players, saves on exit. 1615531717 names "first to 3 wars" as another way to win. S6
- 6756462430 (released 2025-12): calm retro look, pass-and-play, optional music and sound, no ads; 0 ratings. S6

### One quote
A 2026 five-star review calls War "soothing in a way" while saying the player has no say:
https://apps.apple.com/us/app/id6471267698?see-all=reviews&platform=iphone (seen in the S1 feed).

## Not reached
- The first fast feed pass (3 at a time) got HTTP 403 from itunes.apple.com. It was stopped and its data dropped.
  Meanwhile the public product pages were read slowly. Over 20 minutes later one probe returned 200 and a slow pass
  (2.5 s apart, same client) ran to the end with no refusal.
- No parent, forum or teacher reviews of War apps in French, German or Polish that could be opened (searches gave
  store pages only).
- Google Play reviews beyond the few shown on each page. Play pages for two ids returned Not Found.
- War Card Game Online's "game ends too early" and the preview-two mechanic were not checked in the apps.

## Sources
All opened 2026-12-23. Dates published are review dates.
- S1 https://itunes.apple.com/{cc}/rss/customerreviews/page=1/id={id}/sortby=mostrecent/json - App Store review
  feeds; ids 317204423, 997498692, 6471267698, 1615531717, 946926238, 1384083711, 433602658, 6484402446,
  1253967748, 6478232396, 1470941800, 1435696648, 6797351129, 1299471109, 6444686915, 6756462430 - to 2026-12
- S2 https://apps.apple.com/{cc}/app/id{id}?see-all=reviews&platform=iphone - App Store pages - 2009 to 2026
- S3 https://play.google.com/store/apps/details?id={pkg}&hl={lang}&gl={cc} - com.war.game, com.myGame.war,
  net.playtouch.labataille, com.ProMM.WarCardWar, com.appzitter.war.card.game, com.radefffactory.cardsbattle,
  com.dunjegame.bataillegratuit, game.cards.war - 2019 to 2026
- S4 https://store.steampowered.com/ajaxappreviews/2225300?json=1&filter=all&language=all - WAR Card Game_uvr (also
  891950 and 1906570, which are other games) - 2023
- S5 https://itunes.apple.com/search?term={term}&country={cc}&entity=software&limit=50 - app search, 382 apps -
  no date
- S6 https://itunes.apple.com/lookup?id=6471267698,997498692,317204423,1615531717,6756462430,1384083711&country=us -
  store descriptions - current versions to 2026-12

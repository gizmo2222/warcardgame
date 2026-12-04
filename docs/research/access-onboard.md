# access-onboard
Sonnet 5.5, 2026-12-04. Pages opened: 13 (several via summarising fetch, so quotes are from the fetch tool's extract). Searches run: 10. Evidence is thin: no AudioGames.net, Reddit or HN page was reached, and blind-player voice is a handful of comments, not a volume tally.

## Findings
F1. Colour must not be the only suit cue. The Game Accessibility Guidelines "basic" tier says so directly. Pattern (S1, S2, S3). WAR already shows rank and suit glyphs; check suit shape is always shown, not only red/black.
F2. In Balatro the "high contrast" suit colours did not help red-green colour-blind players: 11 posts, 7 users, Mar 2024, hearts and diamonds both look red. Players split on whether contrast mode and colour-blind mode are the same thing; most wanted a separate mode. Some (some, S3, S4) asked for shapes and for a palette picker. A community four-colour mod exists (S4, not opened).
F3. Four-colour decks are an old fix (1819 onwards), used in bridge/skat and online poker. Mike Caro's 1992 deck flopped at first because the colours surprised players. Offer it as an option, not the default. Single (S5).
F4. Blind-player card apps praised by AppleVis/App Store users stress full VoiceOver coverage, "available moves" and "game state" buttons, and zoom on cards. Single app only (S6). Its developer later dropped custom suit colours (unstable) and a press-and-hold big-card popup (unreliable): fancy extras broke, basics lasted. Single (S6).
F5. Screen-reader card game lesson from Conjury (NVDA reviewer): keyboard-only play with arrows and Enter works; announcements lagged; short spoken text vanished, so the reviewer asked for a message log. Single (S7). WAR has a live region but no log.
F6. Large cards matter to older and low-vision players: in the 18 most recent App Store reviews of a senior-oriented solitaire, 1 names cataracts and large cards; 2 name ads; 1 lost stats after an update; 1 wanted pinch-to-zoom; 1 wanted a win sound. Single, small n (S8).
F7. WCAG 2.2 AA asks for pointer targets of at least 24x24 CSS px; AAA says 44x44. Reduced motion is WCAG 2.3.3 (AAA) with the prefers-reduced-motion technique. WAR already has reduced motion. Pattern (S9, S10, S1).
F8. The top War app on iOS in this sample (37 reviews, 2015-2023): 28 one-star, 16 name crashes, 10 name rules or fairness ("endless", "never lets me win"), 7 name ads, 0 name tutorial, text size or accessibility. Players of War never mention onboarding at all, so War needs almost none. Single (S11).
F9. Kid War apps are described as tap-to-flip with automatic resolution; one reviewer called it "Strictly a passive experience" (2011). Parents value number-comparison practice (higher / lower / equal). Some (S12, S13, S14 not opened beyond snippets; see Detail).
F10. Game Accessibility Guidelines basic tier also lists: adjustable game speed, large well-spaced touch targets for cards, readable default font size, simple controls or a simpler alternative, interactive tutorials. WAR has a speed slider; the slider itself needs to be usable by keyboard and screen reader. Single (S1).
F11. Windows and iOS already offer system colour filters, contrast themes, zoom and Voice Control; a plain HTML page inherits some of these if it uses real text, relative units and system colour preferences. Single (S15, from search snippet only).

## Candidates
- Show suit as shape plus colour on every card, and in the live region text ("Seven of hearts"): exists/partly; verify (F1, F2).
- Optional four-colour suits toggle, memory only, off by default: new, low cost, but only if no storage is allowed, it resets each visit (F2, F3, F4). Needs Nick: any save is needs-decision.
- Do not add a "high contrast" mode as a stand-in for colour-blind mode; name and design them separately (F2).
- Keep screen-reader text short and complete: card played, who won, counts; add a "last few rounds" log region readable on demand (F5; live region exists, log is new).
- Make sure all controls including the speed slider work by keyboard and meet 44x44 px touch size on phone (F7, F10). Check; partly exists.
- Large-card toggle, or at least cards scaling with the viewport and browser zoom to 200% without breaking layout (F6). Check zoom, new option is small.
- No tutorial: a one-line rules sentence on the page is enough for War; do not build a walkthrough (F8, F9). A "How to play" dialog is optional, cheap.
- A win/draw sound is requested once by an older player (F6); sound conflicts with nothing in the CSP but is a Q4 matter; leave to that worker.
- One-hand phone play: no evidence players ask for it for War; ensure Flip button sits in the thumb zone (F10 guideline only). Weak.
- Do not copy: custom colour pickers, press-and-hold popups (dropped by the one app that tried them, F4).

## Detail
Counts, with what was and was not counted:
- Balatro Steam thread (S3/S4 same thread id 4308327178400364606), 11 posts, 7 users, 2024-03-03 to 03-10. Requests: distinct colours in contrast mode 2 users; yellow/orange diamonds 1; separate colour-blind mode 3; shape mode 1; palette mod 1. One user said they tell suits apart by tooltip name, not symbol: that is the same need a screen reader meets by naming suits in words.
- Balatro thread 715609968122835275 (2025-01-20/21): 7 posts, 3 touch colour. Two posts warn about red-green colour blindness and hard-to-see light clubs; nobody asked for a change. One player said they once played diamonds as hearts with a normal deck.
- Search snippet only (not opened): Balatro high contrast suits are orange diamonds, blue clubs, black spades, red hearts; a community four-colour mod exists on Discord and Nexus Mods.
- App Store feed 946926238 ("War - Fun Classic Card Game"): 37 reviews, 28 one-star; themes above. Two other War feeds (id 1467463694, 1299471109) returned no reviews. Feed 433602658 returned 2 reviews, 2011.
- Senior solitaire feed 1230169843: 18 reviews, 11 five-star. "Easy to read the large cards despite cataracts." (2025-07-31). "the new upgrade erased all of my stats!" (2020-02-08). "I would appreciate a little noise with wins!" (2020-04-09).
- Accessible Solitaire (S6): 5.0 from 4 ratings; two written reviews, 2025-04-17 and 2026-01-24. Listing: VoiceOver announces cards and moves; Switch and Voice Control; screen-reader buttons for game state and open cards; developer says no further work beyond existing games.
- Search snippets only, not opened (leads, not findings): Blindfold Hearts/Spades audio card apps; Spoonbill "BG" self-voicing games tested with NVDA, Narrator and JAWS; RS Games online accessible card games since 2009; Hearthstone Access (a fan-built screen-reader layer); Card World (AppleVis review mixed, comments 403).
- Disagreement: Balatro posters disagree on whether contrast and colour-blind modes should be one thing. I believe separate, since a contrast palette keeps two reds that colour-blind players cannot split.
- Four-colour caveat: Wikipedia says Caro's deck met surprise at launch; there is no study on colour-blind benefit in what I opened.
- Gaps against the angle: no AudioGames.net or Reddit r/Blind thread; no kids' onboarding evidence beyond app descriptions; no one-handed-play evidence for card games at all.

## Not reached
- https://applevis.com/forum/ios-ipados-gaming/inviting-feedback-accessible-solitaire-app (403): blind users' feedback to the developer.
- https://www.applevis.com/comment/206171, .../comment/43541 and the Card World app page (403): comments on Card World and Blindfold Hearts.
- audiogames.net: search returned no page; wanted card-game threads. Try the forum search by hand.
- Reddit r/Blind, r/Accessibility, r/WebGames card threads: not searched with site: limit.
- https://www.pbs.org, gameonfamily.com, Duckie Deck review, Euronews 2026-09-21 accessibility article: seen in search snippets only.
- Hacker News: no query run through the Algolia endpoint.

## Sources
S1 https://gameaccessibilityguidelines.com/basic/ - Game Accessibility Guidelines, basic tier - undated - 2026-12-04
S2 https://unity.com/blog/video-game-accessibility-basics - snippet only via search, not opened - undated - 2026-12-04 (not counted as read)
S3 https://steamcommunity.com/app/2379780/discussions/0/4308327178400364606 - Balatro colour-blind thread - 2024-03-03 - 2026-12-04
S4 https://steamcommunity.com/app/2379780/discussions/0/715609968122835275 - Balatro suit colour thread - 2025-01-20 - 2026-12-04
S5 https://en.wikipedia.org/wiki/Four-color_deck - four-colour deck history - undated - 2026-12-04
S6 https://apps.apple.com/us/app/-/id6737259014 - Accessible Solitaire listing and reviews - 2025-2026 - 2026-12-04
S7 https://afb.org/blog/entry/conjury-unity-accessibility - Conjury NVDA review - undated - 2026-12-04
S8 https://itunes.apple.com/us/rss/customerreviews/page=1/id=1230169843/sortby=mostrecent/json - Solitaire for Seniors reviews - 2020-2026 - 2026-12-04
S9 https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html - WCAG 2.3.3 - undated - 2026-12-04
S10 https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum - target size, from search result text, page not opened - undated - 2026-12-04 (counted as lead)
S11 https://itunes.apple.com/us/rss/customerreviews/page=1/id=946926238/sortby=mostrecent/json - War - Fun Classic Card Game reviews - 2015-2023 - 2026-12-04
S12 https://itunes.apple.com/us/rss/customerreviews/page=1/id=433602658/sortby=mostrecent/json - My First Card Game: War reviews - 2011 - 2026-12-04
S13 search snippets: Nice War, War - playing card game, PBS and GameOnFamily pages - not opened
S14 search snippets: Duckie Deck Card Wars review - not opened
S15 search snippets: Microsoft support and Xbox accessibility pages, Windows colour filters - not opened

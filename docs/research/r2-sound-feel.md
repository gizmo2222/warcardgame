# r2-sound-feel
Sonnet 5.5, 2026-12-04. About 17 pages read (2 failed or empty, 3 thin), 1,903 App Store reviews pulled and counted (MS Solitaire 913, MobilityWare Solitaire 990; two other app ids returned nothing), 15 searches, about 45 tool calls. Angle: sound and game feel for a zero-decision card game (brief Q4, round two). Read first: adjacent-watching.md and classic-ux.md Findings (not repeated here).

## Findings
F1. Sound is a minor topic in casual-card reviews: 49 of 913 MS Solitaire and 71 of 990 MobilityWare reviews use a sound word (about 5% and 7%). Of those, 43 of 49 and 60 of 71 also mention ads. So the complaint is mostly ad audio, not the game's own effects. Pattern (S1, S2; regex count, rough).
F2. What annoys is sound that ignores the player: ignores a mute (about 18 and 20 reviews match mute/sound-off wording), is "too loud / too long", or cuts the player's podcast or audiobook. Wanting card sounds to stop is rare; being unable to is the complaint. Pattern (S1, S2, S3 search snippets from Royal Solitaire, Solitaire Favorites, Card Games).
F3. Game sounds themselves get little praise: 1 positive hit each in the two feeds ("card action and sounds are great", "Love the sounds of this game"). One 2017 reviewer praises a solitaire app for having no special sounds. Some (S1, S2). Fits round one: 9 of 176 high-star War reviews praised sound or graphics.
F4. Browser rules decide the start: Chrome (since v71) leaves an AudioContext suspended until a user gesture; create or resume it in a click handler. A War page has a natural gesture (first Flip or Auto Play click). Pattern (S4 official, S5, S6).
F5. On iOS Safari, Web Audio defaults to "ambient": it is silent when the phone's silent switch is on, and it mixes with other apps instead of stopping their audio. WebKit's own comment says iOS 17+ lets a page opt out via `navigator.audioSession.type`; the default is the quiet one. For this page that is the right default (respects silent mode, no podcast interruption). Some (S7 WebKit bug, S8 search). Not tested on a device.
F6. WCAG 1.4.2 (audio control) only applies to audio that plays automatically for over 3 s, so short effects fall outside it; W3C still advises that sound start from a user action. Xbox and Steam accessibility guidance ask for independent mute and volume for effects and music. For a one-effect page, one mute switch is the minimum. Some (S9, S10).
F7. Classroom tools treat sound-off as a core need: Kahoot teachers ask to silence it, Boom Learning, Legends of Learning, EdApp and Class Charts all ship an off switch. War is a classroom game (brief). Pattern (S11, search results; each help page seen as a snippet only, not opened).
F8. No source gives a default for web games. Forum and itch.io views split: on-then-remember-the-choice, vs off-because of surprise noise. Samsung dev guidance: do not autoplay, give a visible toggle. The "remember" half is not available here (no storage). Some (S12 search snippets; opinion).
F9. Animation timing: NN/g says 100 ms for simple feedback, 200-300 ms for larger changes, 100-400 ms overall, avoid 500 ms and up ("a real drag"), and "far more common for animations to be too long than too short". Single (S13), but widely echoed; the one hard number source found.
F10. Players complain both ways: too slow (Slay the Spire 2017 thread asks for a fast mode, which the thread says shipped in Feb 2018; Hearthstone threads 2022; Balatro default "glacial") and too fast to follow (Legends of Runeterra, Board Game Arena bug title "cards move so quickly it is very hard to follow"). A speed setting, not one fixed speed, is the fix. Pattern (S14, S15, S16, S17 snippets; BGA page itself did not load).
F11. Balatro, the best-known juice example, ships a Game Speed setting up to 4x, and its players find it late ("how did i not notice that for 50 hours?"), keep asking for finer steps (1.5x) and a true skip; mods fill the gap (hold-to-speed-up, Talisman). The most praised feel game still needs a fast path. Pattern (S16, search results for Steam and Nexus pages).
F12. Juice theory: "Juice it or lose it" (Jonasson and Purho, 2012) is the standard reference; I did not find a transcript, so timings from it are secondhand. The Gamasutra-style "6 mistakes" piece gives no ms values or sound advice; its useful points are fast response to input, easing, and clarity first. Single (S18, S19).
F13. The one large experiment found (Kao et al., CHI 2024, 1,699 players, pre-registered) says: feedback that depends on success enhanced motives; amplification alone "unexpectedly reduced them"; curiosity (uncertain success) was the strongest predictor of enjoyment and playtime. Reading for War: the reveal is the curiosity moment; louder or bigger effects on every round do not help. Single, but rigorous (S20, abstract only).
F14. Critics of juice agree on restraint: effects on every event become noise, reserve intense feedback for key moments, offer a way to reduce them (blog consensus, no data). Some (S21, S22; informal blogs).
F15. Windows Solitaire's win cascade is the best-loved piece of feel in a card game (Microsoft itself says most players have fond memories) and it is a payoff at the end of a game, not on every move. The original ran 1-2 minutes (one source). No source found on skipping it. Some (S23, S24 search snippets, not opened).
F16. LocalThunk (Balatro) says almost nothing public about sound or juice: two interviews opened have only "do it by feel" and a card-art line. The "Balatro juice" claims online are third-party analysis. Do not cite him for feel principles. Single (S25, S26).
F17. The page today (read from warcardgame.html): the two cards appear at once with a 0.25 s deal animation; no flip, no sound; the gap between rounds and before a war reveal is `1200 / speed` ms (1x 1200 ms, 5x 240 ms, 10x 120 ms). At 6x and above the gap is shorter than the 0.25 s animation. Direct code fact (S27).

## Candidates
C1. Add quiet sound as an opt-in, OFF by default: one visible switch (aria-pressed, labelled "Sound"), created and resumed inside the click handler, never starts by itself, not saved (resets on reload, say so in the label or not at all). Reason: reviews punish unmuteable or surprising audio (F1, F2), classrooms want it off (F7), browsers need a gesture anyway (F4), no storage means "remember my choice" is impossible (F8), and sound has little praise to win (F3). Status: new. Needs Nick's call on default.
C2. If built, only two or three sounds, each under 0.3 s, synthesized in the page (oscillator and filtered-noise burst, about 30-80 ms for the flip tick; a low two-note cue for a war; a short rising or falling cue at game end). No audio files, no media-src needed; the CSP `default-src 'none'` should still allow Web Audio, but test it in a browser before trusting this. Silence at the 8x-10x speeds (no tick per round). Status: new. (F2, F12, F14.)
C3. Mute, speed 6x+ and Auto Play: while Auto Play runs at high speed play no per-round sound; keep only the war cue and the end cue. Prevents the repeated-loop noise round one flagged. Status: new. (F14, adjacent-watching F12.)
C4. Scale the 0.25 s deal animation with the speed slider (about 250 ms at 1x-3x, down to 80-100 ms or none at 8x-10x) so cards never animate longer than the gap. Status: new, small, pairs with B3. (F9, F10, F17.)
C5. Flip: leave the instant reveal at normal speed or add a short flip (100-200 ms, under NN/g's 300 ms), a "beat" before the face-up card, not a long one. Value is low evidence-wise (no study on card flips found); optional and skippable by reduced-motion. Status: new, low priority. (F9, F13.)
C6. War reveal beat: make the WAR banner hold one extra beat at low and mid speeds (e.g. 1.5x the normal gap, capped under 1 s at 1x), collapsing to the normal gap at top speeds. Status: partly (WAR! text and pile exist; the pause is the same as any round). Source is design reasoning on F13 and round-one F10, not a measured number; mark as judgment. (F11, F13, F17.)
C7. Add a finer speed control and a real "skip to end" (round one C4) rather than more effects: Balatro, Slay the Spire and Hearthstone threads all end at "give me a fast path". Status: partly (slider 1-10x exists, B3 planned; skip-to-end new). (F10, F11.)
C8. Keep the end-of-game payoff the one place for a bigger moment (a short cue, a brief dialog entrance), as Solitaire does with its win cascade, and keep it under about 2 s, skippable by the Play Again button. Status: partly (dialog exists, no animation or sound). (F15, F13.)
C9. Do not: sound on by default or autoplay, any sound that ignores the switch, loops or music, screen shake, particles, confetti on every win, rolling number counters, slow-motion, a per-round "win" jingle, or different sounds for each card value. (F2, F12-F14.)
C10. Do not rely on a Balatro or "Juice it or lose it" quote as justification in docs; the primary sources were not read. Use the Kao 2024 abstract and NN/g numbers instead. (F12, F16.)
C11. iOS: leave Web Audio on the default (respects silent switch). Do not add the silent-audio-element hack or set audioSession to playback; the hack puts media controls on the lock screen. Status: new, tiny. (F5.)
C12. Sound decision test plan: unit tests can assert no `new Audio`, no media-src and the switch default; a browser check is needed for the iOS silent switch and the CSP. security.test.js currently counts only click and keydown listeners; a toggle must stay within that. Status: new. (F4, F5.)

## Detail
Review counts (iTunes RSS, us store, mosthelpful and mostrecent, up to 10 pages each, deduped):
- MS Solitaire Collection (id 1103438575): 913 reviews, 49 with sound/music/mute/audio/volume/noise/silent; 19 of those one-two star; 43 mention ads.
- Solitaire by MobilityWare (id 359917414): 990 reviews, 71 with sound words; 32 low-star; 60 mention ads.
- Positive game-sound hits by regex: 1 each; many more complaints than praise, nearly all about ads or no mute.
- Quotes (each under 15 words): "does not respect the 0 sound setting" (MS, 2026-03); "No sound even tho its on" (MobilityWare, 2026-11); "Love the sounds of this game" (MobilityWare, 2026-09); "My only issue is that the sounds are too loud" (MS, 2021-07); "no special sounds that can be annoying" (MobilityWare, 2017-08).
- Reviews were counted by keyword; a few hits are about screen-reader or unrelated words; the totals are approximate.
Timing numbers (all secondhand except NN/g): NN/g 100 / 200-300 / 400 ms bands; one tutorial uses 0.75 s for a CSS card flip (a style example, not a standard; seen only as a search snippet). Flash 50-100 ms and shake 0.1-0.3 s come from a blog summary of the juice talk (search snippet). Round one F14 gives hit-pause as 50-100 ms.
Page timings: flip button to result is instant; `speedDelay()` = round(1200 / slider); deal animation 0.25 s; winner-glow transition 0.3 s; pulse 0.5 s; reduced motion removes animations (lines 202-208, 305-308, 489-491 of warcardgame.html).
Disagreement: "default on, then remember" (forum opinion) vs "off by default for browser games" (forum opinion). I side with off because remembering is not allowed here, browsers need a click anyway, and the cost of an unwanted noise in a classroom or on a train is higher than a missed tick. Slay the Spire thread has one reply saying the animations were already fast enough; both views exist.
Gaps: no study on card-flip duration; no War-specific sound evidence; no kid-specific audio research found; no real War-app review mentions of a sound toggle beyond round one's.

## Not reached
- Board Game Arena bug 85179 (card animation speed): page loaded only a stylesheet error; I know the title from search results only.
- m3.material.io duration tokens: fetch returned a title only; ms values not read.
- gamejuice.pages.dev article: "coming soon" page.
- GamesRadar Balatro "most productive night" article: only the headline came through.
- mintlify UI-wiki Web Audio page: HTTP 410.
- gameaccessibilityguidelines.com page: 404 (content from a search summary).
- Juice It or Lose It talk video or slides (docs.google.com slides link seen in results): not opened. Wanted its concrete timings.
- Kao et al. CHI 2024 full paper: only the abstract summary read; effect sizes wanted.
- Solitaire win-animation articles (Register, Vice, Sony support, Xbox blog): search snippets only.
- Kahoot, Boom Learning, Legends of Learning help pages: search snippets only.
- Google Play War apps: do not render in WebFetch.

## Sources
S1. https://itunes.apple.com/us/rss/customerreviews/page=N/id=1103438575/sortby=mosthelpful|mostrecent/json - Microsoft Solitaire Collection reviews, 2017-2026 - opened 2026-12-04.
S2. same endpoint, id=359917414 - Solitaire by MobilityWare reviews, 2017-2026 - opened 2026-12-04.
S3. search results on App Store listings (Royal Solitaire id1522648840, Solitaire Favorites id388837069, Card Games id626565093) - snippet only - 2026-12-04.
S4. https://developer.chrome.com/blog/autoplay - Chrome autoplay policy, Web Audio section - opened.
S5. https://developer.chrome.com/blog/web-audio-autoplay - search result, not opened.
S6. MDN Audio for Web games, MDN Web Audio best practices - search snippets only.
S7. https://bugs.webkit.org/show_bug.cgi?id=237322 - Web Audio muted when iOS ringer muted; resolved - comment Sep 2024 - opened.
S8. search on iOS Web Audio silent switch (WebKit bugs, unmute-ios-audio) - snippets.
S9. https://www.w3.org/WAI/WCAG22/Understanding/audio-control.html - WCAG 1.4.2 - opened.
S10. Xbox Accessibility Guideline 105, Steamworks accessibility doc, gameaccessibilityguidelines.com - search summary only.
S11. help pages for Kahoot, Boom Learning, Legends of Learning, EdApp, Class Charts - search snippet only.
S12. jvm-gaming.org "Sound Effects / Music Default ON or OFF?", itch.io posts, Samsung Internet dev blog - search snippets.
S13. https://www.nngroup.com/articles/animation-duration/ - UI animation duration - opened.
S14. https://steamcommunity.com/app/646570/discussions/0/2549465882935485677 - Slay the Spire faster animations, 2017-12 to 2018-02 - opened.
S15. https://www.hearthstonetopdecks.com/should-we-finally-be-allowed-to-turn-off-animations-in-hearthstone/ - 2022-02-05 - opened.
S16. https://steamcommunity.com/app/2379780/discussions/0/6426156954538745672 - Balatro game speed thread - opened; plus search results (Nexus mods 48 and 152, Steam threads, itch.io) as snippets.
S17. Legends of Runeterra fan forum, BGA bug 85179 - search snippets.
S18. https://gamedeveloper.com/design/6-mistakes-that-ll-drain-the-juice-out-of-your-game - opened.
S19. https://en.wikipedia.org/wiki/Game_feel - opened.
S20. https://spiral.imperial.ac.uk/entities/publication/253c32f5-d124-4a23-88b5-9aaaf114608d - Kao et al., CHI 2024 - opened (abstract).
S21. https://www.wayline.io/blog/juice-overload-sensory-feedback-hurts-gameplay - opened (informal blog).
S22. search on over-juicing (Wayline, Patreon ProblemMachine) - snippets; also https://arxiv.org/abs/2011.09201 (Pichlmair and Johansen 2020 survey, opened: no measured outcomes).
S23. search on Windows Solitaire win animation (The Register 2020-05-22, Vice, Xbox blog 2016-08-31, Sony support) - snippets.
S24. https://en.wikipedia.org/wiki/Microsoft_Solitaire_Collection - search snippet.
S25. https://rogueliker.com/balatro-interview/ - opened; nothing on feel.
S26. https://playday.one/2024/03/09/there-is-a-lot-more-design-to-explore-within-balatro-an-interview-with-localthunk/ - opened; nothing on feel.
S27. F:\dev\warcardgame\warcardgame.html lines 202-208, 305-308, 489-491, 595-760 - the project's own page.

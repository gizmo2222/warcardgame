# classic-ux
Sonnet 5.5, 2026-12-04. Pages opened: 7 web pages/fetches (Wikipedia, solitaired.com article, online-solitaire.com features, 3 failed/empty) plus 5,413 App Store reviews pulled from the public iTunes RSS endpoint (5 apps + 1 small, up to 10 pages x 2 sorts each). Searches run: 5 (web), 4 iTunes lookups. About 30 tool calls.

## Findings
F1. Ads dominate casual-card complaints. Reviews naming ads: MS Solitaire 507/912 (56%; 244 of 317 one-two star), MobilityWare Solitaire 526/941, Solitaire.com 448/938, FreeCell (MobilityWare) 410/960, Hearts 357/826, Hearts+ 118/200. Strength: pattern. S1-S6.
F2. Where ads exist, the wording is "used to love this, now ads": 91 of 912 MS reviews and 138 of 941 MobilityWare reviews match used to/classic/removed/bring back. Long-time players leave over ads and bloat, not over the core game. Strength: pattern. S1, S2, S7.
F3. Sound toggle must be honoured everywhere: ~30-40 reviews per big app describe sound/mute/silent next to ads ("sound off, ad blasts anyway"). Sound off being respected is a baseline expectation. Rough regex count, approximate. Strength: pattern. S1, S2, S4.
F4. Settings that do not persist are a loud complaint when they break: 13 of 912 MS reviews (themes, card back, custom backgrounds, options reset on app close, "Undo All" warning turning itself off), clustered Feb-Jun 2025 and Sep 2026. Players with accessibility needs (custom background for an eye condition) are hit hardest. Strength: some. S1.
F5. Streaks and stats are loved by a loyal minority and mourned when lost: FreeCell 17 of 960 reviews report lost stats/streak/progress (new phone, iCloud, update), 10 praise streaks/stats; one reviewer cites a 3000+ game streak and another a 650-day streak wiped by a new iPad. Another reviewer calls daily streak and points "a complete waste". Strength: some (single voices, but repeated across apps: 44 loss reports of 5,413). S4, S8.
F6. Stats are a minor topic overall: "stats/streak" appears in 13/912 MS, 31/941 MobilityWare, 39/960 FreeCell, 5/826 Hearts reviews. Daily challenges are far larger (148-180 per 900 for Solitaire/FreeCell; mostly in 4-5 star reviews, 121 of 458 positive MS reviews). Strength: pattern. S1, S2, S4.
F7. Accidental destructive taps cost trust: 9 of 912 MS and 13 of 941 MobilityWare reviews describe unwanted undo-all/reset/draw taps and ask for a confirm. Applies to any New Game or Auto Play button next to a frequent control. Strength: pattern. S1, S2.
F8. Players want control over automation: FreeCell 32 of 960 mention auto-move/auto-complete/fill, split between "let me turn it off" and "bring it back" (Sep 2025 update). Lesson: automation needs an off switch and a visible control, not a surprise. Strength: some. S4.
F9. Online/sign-in friction is resented: 48 of 912 MS reviews name offline/wifi/connection; 57 name sign-in/account; paying users report "premium forgotten", ads shown despite subscription (Apr-Dec 2025, Jul 2026). "Why store paid status elsewhere, I can't play offline." A page with no account and no network avoids this entire class. Strength: pattern. S1, S9.
F10. Subscription for a card game is itself a complaint ("not going to pay a subscription for a card game"); a few ask to pay once. Premium Windows price is $1.49/month or $9.99/year. Strength: some. S4, S9, S10.
F11. Hearts reviewers accuse the CPU of cheating/rigging: 61 of 826 (38 of 337 negative); a few say they believe it is fair. Any app with a CPU opponent draws "rigged" claims; shown fairness (visible deck, stats on win rate) would pre-empt it. Strength: some. S5.
F12. What web solitaire "best of" lists reward: no login, few ads, stats/streaks/leaderboards, card backs and themes, undo/hints, daily challenges, keyboard shortcuts, offline play, fast load, clean UI (Aug 2025 article from a competitor site, so partly self-promotional). Strength: single (listicle). S11.
F13. Classic expectations as seen in MS Solitaire Collection: per-mode statistics page, themes and card backs, in-game music, a random win animation, hint and undo, cloud sync, daily challenges (Wikipedia). Strength: single (reference). S12.
F14. Reviewers praise a plain, ad-light, no-cheat card app: "doesn't allow you to cheat. It's like playing a real card game" (Hearts, Nov 2025); "fast and easy to understand" (Hearts). Strength: some. S5.

## Candidates
C1. Keep no ads, no accounts, no network: it removes the top complaint class (F1, F2, F9, F10). Exists (brief).
C2. Do NOT relax the no-storage rule for stats/streaks yet. Evidence for stats is a minority (F6); the loud storage-related complaints are about breakage and loss (F4, F5). If Nick wants it later: needs-decision, session-only counters (wins, losses, longest war, rounds) held in memory cost nothing and respect the CSP. Partly exists (round counter). F5, F6.
C3. Session-only "this visit" tally on the game-over dialog (games, wins, losses, draws, longest game), reset on reload and labelled as such. Needs-decision only if it saves anything; in memory it is within rules. F5, F6.
C4. Rules-menu choices and speed setting stay in memory (B5); do not promise persistence. If persistence is ever wanted, one tiny setting store is the whole ask, with a visible Reset. F4.
C5. Put a confirm (or undo window) on New Game while a game is in progress, and keep it away from Flip/Auto Play. F7. New Game currently has no confirm per brief list (check page).
C6. Auto Play must be an obvious toggle with a Stop that is the same control; never start automation silently. Exists (Auto Play button). F8.
C7. No sound by default; if sound is ever added, one mute toggle that really mutes everything. Not built. F3.
C8. Show fairness visibly (shuffle note, 52-card deck, how pots are ordered) to pre-empt "rigged" claims; the balance report already says ~50%. F11. Partly exists (docs only).
C9. Daily challenge / daily seed: popular in Solitaire apps (F6) but irrelevant to a zero-decision game and implies storage or a server. Not recommended; at most a "share seed" idea, low value. F6.
C10. Card back/theme choices: moderate demand in solitaire (about 5-7% of reviews mention theme/card back), higher for accessibility (custom background). A four-colour or high-contrast option in memory fits better than themes. F4, F12.
C11. Do not build: leaderboards, login, premium tier, ad slot, pop-up cross-promotion (Solitaire.com review: game pushes Mahjong sign-up after each game). F1, F9, F10.

## Detail
Method: iTunes RSS customerreviews, US store, sortby mostrecent + mosthelpful pages 1-10, deduplicated by review id. The feed returns about 50 reviews per page but each sort caps at 500, so the samples are mixed recent and most-helpful, roughly 2017-2026 with most from 2025-2026. Counts are keyword regex hits over title+text (a review can match several themes), so they are rough and over-count: "ads" includes the word "video", and the sound/ads pattern accepts words up to 80 characters apart. Tallies: samples are iOS only, skew to people who bother to review, and one-star reviews are a third of the sample.

Samples and ratings (1/2/3/4/5 stars):
- Microsoft Solitaire Collection (id 1103438575, 258k ratings total, 4.7 avg): 912 unique; 220/97/137/115/343.
- MobilityWare Solitaire (359917414, 2.08M ratings): 941; 232/117/147/112/333.
- Solitaire.com (1191435163, 903k): 938; 254/140/111/90/343.
- MobilityWare FreeCell (301987699, 530k): 960; 150/75/97/131/507.
- Hearts - Card Game Classic (1357131935, 245k): 826; 236/101/101/62/326.
- Hearts+ (398890666, 96k): 200 (recent only); 105/26/18/5/46.

Theme counts, all reviews / of which 1-2 star (MS, MobilityWare Solitaire, Solitaire.com, FreeCell, Hearts):
- ads: 507/244, 526/243, 448/268, 410/143, 357/208.
- subscription/pay: 283, 162, 67, 112, 64.
- crash/bug: 151, 169, 70, 141, 66.
- daily/challenge: 180, 148, 51, 158, 16.
- stats/streak: 13, 31, 9, 39, 5.
- undo/hint: 22, 28, 17, 23, 2.
- sound: 43, 65, 25, 40, 22.
- card back/theme/background: 50, 63, 29, 21, 7.
- sign-in/account: 57, 9, 3, 11, 0.
- unwinnable/rigged/cheat: 26, 40, 28, 22, 61.
- classic/removed/used to: 91, 138, 81, 94, 42.

Praise skews: in four- and five-star MS reviews, daily/challenge appears in 121 of 458, card back/theme in 26, undo/hint in 17, stats in 7. Ads still appear in 163 of those 458 (reviewers praising the app while complaining about ads or praising Premium for removing them).

Dated examples (verbatim, short):
- Ads length: MS review, Sep 2026, reports watching 30-second ads twice before play. 2- and 3-minute AI-made ads in Oct 2026 reviews (several reviewers).
- Settings: MS review Feb 2025, "have to set the card back and background you want every time"; Jun 2025 custom background lost, user has an eye condition; Sep 2026 "Frequently resets options re-enabling the distracting animations".
- Safety: MS Jun 2025, "Undo All" clears the game with no confirm; Mar 2025 the warning option turns itself off.
- Persistence of paid state: MS Apr, May, Jul 2026 reviews of premium forgotten or ads despite subscription; Microsoft support suggests signing out and in (S9).
- FreeCell: Jul 2026 reviewer streak 3024 wins; Jul 2026 650-day streak vanished on new iPad; Jan 2026 reports no iCloud save; Sep 2025 auto-complete removed in update, several reviews ask for its return.
- Hearts: Nov 2025 praise for no take-backs; Jan and Jul 2025 and Oct 2026 "AI cheats" complaints.
- Solitaire.com: Nov 2026 reviewer objects to privacy policy and arbitration clause on a card game; Oct 2026 "ads twice after each game"; wants to pay about $10 to remove ads.
- History (Wikipedia): Windows 8 dropped the classic games; Microsoft released the free ad-supported Collection Oct 2012; Windows 10 version Jul 2015 with Premium; iOS/Android Nov 2016; Premium added to Game Pass Aug 2021. Reception: PC Gamer criticised full-screen ads that cannot be aborted.
- Web lists (Aug 2025, solitaired.com): praises World of Solitaire and AARP Games for no login. online-solitaire.com lists adjustable sound, auto-move, deck design, animation speed and unlimited undo, but the page does not say if settings persist, and shows no general stats.

Disagreements: stats/streaks are praised by loyal FreeCell players but one calls daily streaks and points useless; I treat stats as a niche want, not a baseline. Listicles say stats and themes matter; review counts show daily challenges and ads matter far more than either. I believe the reviews (primary) over the listicle (a competitor's marketing).

What users built: reviews and support threads show users hunting for fixes (restore purchases, sign out and back in, disabling a background app that triggers a card-back popup). No mods found.

Applicability caveat: these are solitaire/FreeCell/Hearts audiences with long sessions and a daily habit. War is short, luck-only and played once or in classrooms, so stats/streak/daily demand likely transfers weakly. Brief question 4 (juice, sound for War) is only touched here through sound and animation complaints in other card apps; MobilityWare Solitaire shows 13 of 941 reviews on animation/speed (faster wanted), Hearts 5 of 826.

## Not reached
- Reddit threads (r/solitaire, r/windows): web search with site:reddit.com returned no reddit pages; direct reddit is blocked per sources.md.
- windowscentral.com article: page text returned empty body; dated facts from it are not used. Also pcgamer.com, cinemablend, windowsreport titles seen in search results only (not opened).
- Hacker News: one Algolia query returned an unrelated hit; no useful solitaire threads found.
- Google Play reviews, Trustpilot for Solitaire.com/Solitaired, World of Solitaire and AARP Games (what do they persist, how do they use cookies): wanted for the web-site baseline; not opened.
- learn.microsoft.com answers threads (saved data, premium ads): seen in search snippets only.
- Windows XP/7-era Solitaire, Hearts and FreeCell (classic baseline): no primary pages opened.

## Sources
S1. https://itunes.apple.com/us/rss/customerreviews/page=1/id=1103438575/sortby=mostrecent/json (and pages 1-10, mosthelpful) - Microsoft Solitaire Collection iOS reviews - 2017-2026 - opened 2026-12-04.
S2. same endpoint, id=359917414 - Solitaire by MobilityWare - opened 2026-12-04.
S3. same endpoint, id=1191435163 - Solitaire.com - opened 2026-12-04.
S4. same endpoint, id=301987699 - FreeCell by MobilityWare - opened 2026-12-04.
S5. same endpoint, id=1357131935 and id=398890666 - Hearts and Hearts+ - opened 2026-12-04.
S6. https://itunes.apple.com/search?term=...&entity=software&country=us - app lookup and rating totals - 2026-12-04.
S7. (analysis) keyword tallies over S1-S5 by this worker; regex counts, approximate.
S8. see S4 (FreeCell streak and lost-stats reviews, 2026).
S9. https://learn.microsoft.com/en-us/answers/questions/5958305/have-active-paid-subscription-for-ms-solitaire-col - support thread on paid status and ads - seen in search results only, summarised from the search snippet.
S10. https://www.pcgamer.com/windows-10-solitaire-requires-a-subscription-to-remove-ads/ - news on Windows 10 ad model - seen via Wikipedia summary only.
S11. https://solitaired.com/best-solitaire-websites - listicle on solitaire sites - 2025-08-21 - opened 2026-12-04.
S12. https://en.wikipedia.org/wiki/Microsoft_Solitaire_Collection - features, history, reception - opened 2026-12-04.
S13. https://online-solitaire.com/features - feature list of one solitaire site - opened 2026-12-04.

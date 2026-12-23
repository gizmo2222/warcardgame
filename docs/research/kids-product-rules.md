# Rules and labels around a free browser game children use, and the word "war"

Claude Sonnet 5.6, 2026-12-23. About 60 pages opened, 26 web searches, 4 iTunes Search API queries.
Questions Q6, Q3. Product research, not legal advice. "Inference" marks my reading of a rule, not a regulator's.

## Findings

- F1 (single, regulator text) COPPA amendments took effect 2025-06-23; comply-by 2026-04-22 has passed. An
  "operator" is a commercial site that collects personal information, itself or on its behalf; IP counts. S1 S2
- F2 (single, inference) A free, no-ads page that receives nothing looks outside COPPA; the one open point is the
  host's IP log. If covered, security-only logging is "internal operations" but needs a notice line. S1 S2
- F3 (some) GitHub Pages logs every visitor's IP for security, so flat "collects nothing" is not true. True:
  the page sets no cookies, stores and sends nothing; its host logs IP addresses. S3 S4 S5
- F4 (some) UK: the Children's Code covers services that process personal data; the Online Safety Act covers
  user-to-user and search. This page is outside the Act; storing nothing means no cookie consent. S6 S7 S8 S9
- F5 (single, regulator) EU DSA minors guidelines (2025-07-14) are voluntary, for online platforms, not micro or
  small firms. A static game page is not a platform. S10
- F6 (some) US app store age laws (TX, UT, LA, AL, CA) bind app stores, store apps' developers and (CA) OS
  makers. A web page is none of these; wrapping it as a store app would change that. S11 S12
- F7 (pattern) Apple: "Simulated Gambling" is betting without real money; infrequent is 13+, frequent 18+. Plain
  War has no bet: 10 of 12 plain-War iOS listings are 4+ (one 12+, one 17+ for simulated gambling). S13 S14
- F8 (some) PEGI now: prominent gambling themes 12, casino-style simulation 18; ESRB Teen 13+ may hold simulated
  gambling. Chips or bets would move a card game up: keep none (agrees with research.md D8). S15 S16 S17
- F9 (some) No label seen fits a hobby page: Common Sense picks what it reviews, its Privacy Seal is applied for
  (200+ questions, companies), kidSAFE is a member seal. State plain facts; claim no seal. S18 S19 S20
- F10 (none) Found no parent or teacher saying which sentence they want on a game page. Old notes: check.md
  found no review raising privacy. School privacy programmes found are about vendors schools sign up. S21 S22
- F11 (some) School filters work by category, "Games" among them; one district table blocks general games for
  ages 5-14 and allows "Educational Games" (snippet only). Adds to old notes: market.md F12. S23 S24
- F12 (single) github.io is on the Public Suffix List (each user site is separate to tools using it). One school
  blocklist dropped its whole-domain block but still lists game mirrors. No blanket district block seen. S25 S26
- F13 (pattern) Consumer, parent and teacher pages keep the name: 15 of 16 head with "War"; 1 heads "Hi-Lo". S27-S42
- F14 (pattern) 4 curriculum publishers of 4 avoid "War": Top-It (two), Compare, Capture; none says why. One also
  calls the tie "a top it". Extends classroom-topit.md F10 (adds Eureka Math). S43-S46
- F15 (some, weak) Objections to the word are rare: 1 parent blog (2017), 1 spouse (old notes: r2-reddit-voice.md),
  1 parody "non-violent" rule set (1997). No school or publisher complaint found in 7 searches. S38 S47

## Candidates

- One honest privacy sentence in the footer, plain text, no link: "Free, no ads, no sign-up, no cookies. This page
  saves and sends nothing. GitHub, which hosts it, logs visitors' IP addresses." F3 F10 - partly (first half built).
- A meta description (and maybe a small subtitle) saying War is also called Battle, and is a game of comparing
  numbers, for searchers and teachers. F11 F13 F14 - missing. Effect on filters is my guess, not evidenced.
- Keep the name "War"; do not rename or add a rename switch. F13 F15 - exists.
- Do not build: "collects nothing", "COPPA compliant", "kid safe" or any seal wording. F2 F3 F9 - exists (absent).
- Do not build: cookie banner or age gate. Nothing to consent to, and an age gate would itself collect age from
  children. F2 F4 - exists (absent).
- Do not build: chips, bets, coins, wagers. F7 F8 - exists (absent; D8).
- Do not build (for now): an app store wrapper; it brings ratings and state age-law duties. F6 - exists (absent).

## Detail

### What is true of this page today
- Footer: "Free, no ads, no sign-up." (warcardgame.html:688). Title "War - Card Game"; no meta description.
- A search of warcardgame.html found no localStorage, sessionStorage, indexedDB, document.cookie, fetch,
  XMLHttpRequest or sendBeacon. CSP is default-src 'none' (line 7).
- Response headers of one public github.io demo page had no Set-Cookie (S5, one request, 2026-12-23).
- GitHub, verbatim: "the visitor's IP address is logged and stored for security purposes" (S3). Its privacy
  statement also lists device information and date and time of requests (S4).
- tests\security.test.js bans outside URLs, so a link to GitHub's statement would need a test change; plain text
  does not.

### COPPA (S1, S2)
- S2 is the 2025 annual CFR edition, which predates the amendments' effective date; S1 is the amending rule.
- "Personal information" includes a persistent identifier, "including... an Internet Protocol (IP) address".
- Operator: "operated for commercial purposes". The page owner gets no logs (GitHub keeps them). Whether GitHub's
  logging is "on behalf of" the owner is the unsettled point; nothing opened answers it.
- Amended 312.4(d)(3): an operator using the internal-operations exception states it in its online notice.
- New "mixed audience" definition: a child-directed service may screen ages before collecting. Only relevant to
  something that collects.
- FTC FAQ refused automated readers. A 2026-02-25 FTC statement on age-check data: snippet only, not used.

### UK and EU
- DPA 2018 s.123 (S6): the code is for services "likely to be accessed by children" that involve processing
  personal data. ICO's own scope pages refused (403). Inference: the page processes none; the host does.
- OSA ss.3-4 (S7, S8): user-to-user means users can meet other users' content. None here.
- PECR reg 6(1) (S9): bites on storing or reading information on the visitor's device. The page does neither.
- EU (S10): guidelines recommend turning off autoplay and streaks by default, for platforms. Auto Play here starts
  only on a click. The Official Journal text could not be read.

### US state app store laws (S11 law-firm summary, November 2026; S12 Texas text)
| State | Date | Note |
|---|---|---|
| Texas SB 2420 | enforceable since 2026-06-04 | appeal pending |
| Alabama HB 161 | 2027-01-01 | challenged 2026-10-28 |
| California AB 1043 / AB 1856 | 2027-01-01; older devices and apps 2027-07-01 | also OS providers |
| Utah | 2027-05-06 | obligations date |
| Louisiana | 2027-07-01 | |

Texas defines an app store as a service distributing apps to "the user of a mobile device" (S12).

### Store ratings
- Apple (S13): 4+, 9+, 13+, 16+, 18+. Simulated gambling: "Betting or wagering without using real money" (start of
  the definition). Infrequent: 13+ (Australia R 18+). Frequent: 18+.
- iTunes Search API, US store, 2026-12-23, terms "war card game", "card war", "snap card game", "go fish card
  game", 50 results each (S14). Plain War listings picked by title: 12.
  - 4+ (10): ids 317204423 (124 ratings), 997498692 (942), 6471267698 (170), 946926238 (30), 6478232396 (3),
    6484402446 (4), 1384083711 (16), 1435696648 (3), 6451052474 (2), 1299471109 (0).
  - 12+ (1): 6443624002 (0 ratings), "Medical/Treatment Information".
  - 17+ (1): 1615531717 (108), "Frequent/Intense Simulated Gambling". Old notes (research.md D8) say 18+ for
    Ironjaw; the API still returns 17+.
  - Snap and Go Fish listings were mostly 4+; the higher ones carried loot boxes or real gambling.
- Google Play help (S15) still prints simulated gambling under PEGI 12; pegi.info (S16) puts simulated casino
  games at PEGI 18. The two differ; neither concerns a game with no bet.

### Labels (S18-S22)
- Common Sense editorial ratings: "high-profile media that's intended for or appeals to kids". No submit route seen.
- Privacy Seal principles: no data sales, no third-party marketing, no targeted ads, no cross-site or cross-app
  tracking, no profiling. "Less than 10% of companies evaluated qualify".
- kidSAFE home lists COPPA, EDU and other seals and a member list. Fee and criteria pages not found.
- US Education Department guidance (S22) is about online services a school uses as part of school activity, and
  says it does not cover students' personal use outside school.

### Filters (S23-S26)
- One district help page (S23): its filter (Lightspeed) sorts sites into categories including Games and applies
  rules "at the category level", not site by site.
- Boulder Valley table (S24, snippet only, page refused): general Games blocked K-5 and 6-8, Educational Games
  allowed at all levels, uncategorized sites blocked (that last from a search summary).
- Blocklist README (S26): "github.io has been removed from this list because GitHub is used for legitimate school
  work." One maintainer's list, not a vendor or district.
- Not tested: how any vendor categorises this page's address. A teacher can ask IT to unblock; no page change does it.

### The word "war": tally (pages opened 2026-12-23; search sample, not a survey)
- Head with "War" (15): Busy Toddler "War, Compare, Battle" S27; OISE S28; PBS S29; Education.com "I Declare War!"
  S30; LeapFrog "Play war!" S31; Scholastic "Math War" S32; The Game Gal "Math war" S33; Fantastic Fun and Learning
  "War Math Game" S34; ABCmouse S35; RarePike S36; playwar.org S37; Mathy Moments S38; pagat S39; Bicycle S40;
  Wikipedia (says it is "Battle" in the UK) S41.
- Heads another name (1): University of Chicago family math, "Hi-Lo Card Game", then "Hi-Lo" or "War" S42.
- Curricula (4): Everyday Mathematics "Addition Top-It" S43; Eureka Math "Top It" S44; TERC Investigations
  "Compare" S45; US Institute of Education Sciences "Capture" S46.
- Speakers: a parent (S38) "didn't understand why that card game had to be called War", and dislikes it as all luck.
- Snippet only: a teacher blog (S48) suggests "Top-It" because "war" sits badly for pupils who lived through armed
  conflict. The saved file would not open locally, so this is not counted.
- UK schools: three school booklets opened had no War game (one had Snap). No UK school naming evidence beyond
  Wikipedia's "Battle".
- No complaint about weapons imagery in card games found; the searches turned up none.

## Not reached

- https://ico.org.uk (Children's Code "services covered") - 403.
- https://www.ofcom.org.uk (regulation checker) - 403.
- https://www.ftc.gov (COPPA FAQ) - 403.
- https://leginfo.legislature.ca.gov (AB 1043 text) - 403.
- https://eur-lex.europa.eu (DSA guidelines, C/2025/5519) - 202, empty wait page.
- https://www.ecfr.gov and https://www.federalregister.gov - block page; used govinfo.gov instead.
- https://www.bvsd.org filtering categories - 403 (cited as snippet only).
- https://help.springscs.org and https://www.cusd80.com filtering pages - 403.
- https://thirdspacelearning.com/blog/maths-games-ks1/ - 403. https://www.topmarks.co.uk - 403.
- https://ttsd.freshservice.com filter rules - only a title came back.
- https://pbbmath.weebly.com/blog/this-means-war - fetched, but the saved file could not be opened (likely a local
  scanner); left alone.
- kidSAFE fee and certification-rules pages, a Common Sense submission page - 404 or not found.

## Sources

All opened 2026-12-23 unless marked. Date = published, where the page showed one.

S1 https://www.govinfo.gov/content/pkg/FR-2025-04-22/html/2025-05904.htm - COPPA amended rule - 2025-04-22
S2 https://www.govinfo.gov/content/pkg/CFR-2025-title16-vol1/xml/CFR-2025-title16-vol1-sec312-2.xml - 16 CFR 312.2 - 2025
S3 https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages - Pages docs - live
S4 https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement - GitHub privacy - live
S5 https://pages-themes.github.io/minimal/ - demo page, headers only - live
S6 https://www.legislation.gov.uk/ukpga/2018/12/section/123 - DPA 2018 s.123 - live
S7 https://www.legislation.gov.uk/ukpga/2023/50/section/3 (and /section/4) - Online Safety Act - 2023
S8 https://www.gov.uk/government/publications/online-safety-act-explainer/online-safety-act-explainer - gov.uk - live
S9 https://www.legislation.gov.uk/uksi/2003/2426/regulation/6 - PECR reg 6 - live
S10 https://digital-strategy.ec.europa.eu/en/library/commission-publishes-guidelines-protection-minors - 2025-07-14
S11 https://www.privacyworld.blog/2026/11/app-store-age-verification-laws-your-questions-answered-updated/ - 2026-11
S12 https://capitol.texas.gov/tlodocs/89R/billtext/html/SB02420F.htm - Texas SB 2420 text - 2025
S13 https://developer.apple.com/help/app-store-connect/reference/age-ratings/ - Apple ratings - live
S14 https://itunes.apple.com/search?term=war+card+game&entity=software&limit=50&country=us - store API - live
S15 https://support.google.com/googleplay/answer/6209544?hl=en - Google Play ratings help - live
S16 https://pegi.info/what-do-the-labels-mean - PEGI - live
S17 https://www.esrb.org/ratings-guide/ - ESRB - live
S18 https://www.commonsensemedia.org/about-us/our-mission/about-our-ratings - rating method - live
S19 https://privacy.commonsense.org/resource/privacy-seal - Privacy Seal - live
S20 https://www.kidsafeseal.com/ - kidSAFE Seal Program - live
S21 https://privacy.a4l.org/ - Student Data Privacy Consortium - live
S22 https://studentprivacy.ed.gov/resources/protecting-student-privacy-while-using-online-educational-services-requirements-and-best - US ED - undated
S23 https://www.bps101.net/?p=339 - school district, how filtering works - undated
S24 https://www.bvsd.org/departments/information-technology/information-security/internet-safety-web-filtering-at-bvsd/filtering-categories - snippet only
S25 https://publicsuffix.org/list/public_suffix_list.dat - Public Suffix List - live
S26 https://github.com/CasCas2/school-gaming-dns-blocklist - blocklist README - undated
S27 https://busytoddler.com/war-math-card-game/
S28 https://www.oise.utoronto.ca/robertson/lesson-plans/war
S29 https://www.pbs.org/parents/crafts-and-experiments/practice-math-through-card-game-war
S30 https://www.education.com/lesson-plan/i-declare-war/
S31 https://www.leapfrog.com/en-us/learning-path/activities/activity-play-war
S32 https://www.scholastic.com/parents/school-success/learning-toolkit-blog/math-war.print.html
S33 https://www.thegamegal.com/2020/04/29/math-war/ - 2020-04-29
S34 https://www.fantasticfunandlearning.com/?p=9240
S35 https://www.abcmouse.com/learn/?p=60729
S36 https://rarepike.com/war/for-kids/
S37 https://www.playwar.org/
S38 https://mathymoments.com/2017/01/24/war/ - parent blog - 2017-01-24
S39 https://www.pagat.com/war/war.html
S40 https://bicyclecards.com/how-to-play/war
S41 https://en.wikipedia.org/wiki/War_(card_game)
S42 https://becomingamathfamily.uchicago.edu/activities/31
S43 https://everydaymath.uchicago.edu/about/understanding-em/games/addition-top-it.html
S44 https://greatminds.org/math/games - Eureka Math card games
S45 https://investigations.terc.edu/wp-content/uploads/2020/05/Compare.pdf - TERC
S46 https://ies.ed.gov/ncee/rel/math-young-children/pdf/TMYC_Mod3_Game_Instructions.pdf - IES
S47 http://guntheranderson.com/cards/aug97/pcwar.htm - parody "Non-Violent, Politically Correct War" - 1997
S48 https://pbbmath.weebly.com/blog/this-means-war - snippet only

# A screen game a child of 4 to 8 can use alone
Sonnet 5.6, 2026-12-23. About 22 pages and papers opened, about 16 web searches.

## Findings
- F1. Give the goal and the how in sound and picture, not in text alone; the youngest cannot read. pattern. S1 S2 S4 S5
- F2. Children need big targets and miss small ones far more than adults. pattern. S1 S7 S8
- F3. NN/g's figure for young children: at least 2 x 2 cm, against 1 x 1 cm for adults. single. S1
- F4. Ages 7-10 missed 26% of targets 3.2 to 12.7 mm on a phone; adults 16%. One lab, two papers. single. S7 S8
- F5. Ages 7-10 also tap where the previous target was: 3.93% of touches, adults 0.56%. single. S7
- F6. Tap is the safe gesture. Double tap and long press do worst at 2-3; drag and slider are hard. pattern. S1 S4 S9
- F7. Children tap characters and pictures and expect an answer. some. S3 S4
- F8. Under-6s miss subtle feedback; make right, wrong and outcome loud in both sound and picture. some. S2 S4 S5
- F9. A spoken or shown hint after 6-8 s of no input in a game (3-5 s in a story). single. S4
- F10. Avoid text-only buttons for non-readers (S5); a picture must be concrete, as symbols fail at 2-5 (S11). single each.
- F11. Young children need larger type: NN/g says 14 pt (about 18.7 CSS px), 12 pt for older. single. S3
- F12. Counting 10 objects is a 4-5 year milestone, so pips are something a pre-reader can use. single. S12
- F13. Confirm actions with large consequences; put active controls away from where wrists rest. single. S4
- F14. Speech with no network needs a voice marked `localService`. Chrome's Google voices are online. some. S13 S14 S18
- F15. CSP has no directive for speech, so `default-src 'none'` should not block it. Inference, untested. single. S15
- F16. Chrome refuses `speak()` before the page has had a user action. single. S16
- F17. Voice quality and presence differ by device and update; no platform can be assumed. pattern. S13 S17 S19 S20

## Candidates
Marked against brief.md. None has been tried with a child.
- C1. Spoken card names and round result, under the existing Sound switch; `localService` voices only, silent if none. **missing** (F1 F14-F17)
- C2. Pips on number cards, and original drawn figures on J Q K, keeping the corner rank. **missing** (F12 F1)
- C3. Tap your own deck or card slot to flip, as well as the button. **missing** (F6 F7)
- C4. A much bigger Flip button with a picture on it (aim 76 px or more tall; see the note on pixels). **partly** (F2 F3 F10)
- C5. Move New Game away from Flip and confirm it mid-game (R12). **missing** (F5 F13; old notes: classic-ux.md F7)
- C6. Pulse the Flip button or deck after 6-8 s idle, still under reduced motion. **missing** (F9)
- C7. Bigger rank, count and message text, at least on desktop and tablet. **partly** (F11)
- C8. Make the winner of a round unmissable (arrow or large mark toward the winner, not words). **partly**: gold glow and dim exist (F8)
- C9. Hold the war on screen longer at the default speed. **partly**: the speed slider exists, but see M7 (judgement, no source)
- C10. A friendly icon or "Computer" instead of "CPU". **missing** (judgement, no source)
- Do not build: drag or double-tap play (F6). A tutorial pop-up (D4 stands; S4 does suggest a startup how-to, so this is a choice against that source; one spoken line at deal would meet F1 without a pop-up). Sound on at load (D7; S4 and S5 lean toward sound for non-readers, and S5 says young children may not find the switch). Recorded voice files (size, one-file rule, and the security test's ban on media).

## Detail

### How to read the pixel numbers
A CSS px is 1/96 inch on paper, but physically smaller on phones: about 0.156-0.16 mm (assumed from about 160 CSS px per inch). So 2 cm is about 76 CSS px on a desktop monitor and about 126 on a phone. These are estimates from the CSS, not measurements on a device. No browser was run.

### Where the page misses, worst first
- M1. **A non-reader gets no instruction and no card names.** Goal, result, "WAR!" and game end are text. Sound is off at load and its switch is the text "Sound: off" (F1, F10). J Q K A are letters and there are no pips (F12). The role="img" labels help only screen-reader users.
- M2. **Targets are below 2 cm.** Flip is about 37 px tall on desktop (about 10 mm; no min-height set) and 44 px on phones (about 7 mm), against 20 mm (F3). It passes the adult floors in old notes: access-onboard.md F7 (24 and 44 CSS px), which does not make it child-sized.
- M3. **New Game sits 12 px from Flip, is the same height and starts a new deal with no question.** A child aged 7-10 misses a quarter of small targets and repeats the last tap position (F4, F5, F13).
- M4. **The deck and cards look tappable and do nothing** (F7). They are large enough to matter: 80 x 112 px desktop, 58 x 82 px phone (about 9 x 13 mm).
- M5. **Text is small.** On phones: player label 11.2 px, card corner 11.2 px, scores 12.8 px, messages 13.6 px. On desktop: corner 13.6 px, stack count 12 px, messages 16 px. The target is about 18.7 px (F11). The centre suit is larger but says nothing about rank. The font is Georgia; S4 asks preschool fonts to have no serifs.
- M6. **The speed slider is 80 x 28 px and the rules menu has small text** (summary padding 6 x 4 px, hints 12 px) (F2, F6). Both are adult controls, so this matters less; a child who drags the slider can change the pace by accident.
- M7. **War resolves itself after `1200 / speed` ms: 240 ms at the default 5**, after a 120 ms deal. The war message and pile are gone quickly. No source gives a minimum, so this is judgement. A child can slow it only with the slider (1.2 s at 1).
- M8. **No idle hint** (F9). The empty slot says "flip" in 11.2 px at 45% white, and the instruction is one line of text.
- M9. **Win and loss are told by glow, dim and a sentence** such as "CPU wins this round and takes 2 cards" (F8, F10). "CPU" is a word a young child is unlikely to know (judgement).

### Already matches
- Play is one tap or click; no drag, double tap or pinch (F6). Desktop needs only a click or one key, which S1 says suits under-9s.
- No ads, links out, sign-up or purchases in play (the footer is plain text).
- War resolves without extra input, as kid War apps do (old notes: access-onboard.md F9).
- A winner glow and dimmed loser exist, and a sound switch serves adults who want quiet (S4).
- Not checked: whether everything fits on a small phone without scrolling (S3, S4 ask for that).

### Adults beside the child
- S4 says adults want to turn sound off (exists) and tend to skip how-to text hidden in Help. S5 suggests designing for a parent and child playing together. Old notes: r2-reddit-voice.md F2 (a parent reports a 5-year-old playing War for two hours).
- old notes: market.md F12 (PBS suggests removing face cards and aces for young children). This qualifies C2: a no-face deck is another answer. Math War's 40-card deck has no J Q K but asks for addition.

### Spoken card names: does speech synthesis work here
- **Network.** The API allows local and server voices; `localService` says which (S14, S18). Filtering on it gives offline speech where a local voice exists. With none, stay silent.
- **CSP.** A search of CSP Level 3 for speech, synthesis and audio output found nothing (S15). Still test in the served page before relying on it.
- **iOS / iPadOS.** All browsers use Safari's engine. Preloaded voices match macOS; voices the person downloads are not listed (S13). Some are low quality, and all report `default=true`, so picking a voice needs a name or language rule. One bug report says iOS 18 listed only low-quality voices for Japanese (S17). Snippet only: calls from timers or page load are dropped, and the silent switch mutes speech.
- **Android Chrome.** Returns a list of languages rather than voices; a missing voice pack falls back to English (S13). Offline quality depends on the installed engine. Edge on Android returned no voices.
- **Chromebooks.** ChromeOS voices for the system language; offline "Natural" voices need installing; updates often remove packs; first utterance can take up to a minute; the eSpeak fallback is very poor (S13).
- **Desktop Chrome, for reference.** Built-in Google voices need the network and stop utterances over 14 s; operating-system voices are local (S13).
- **How good.** Short phrases such as "Seven. Queen. You win" suit it, but quality runs from natural to very poor (F17). I heard none of these voices.
- **Build notes for this page.** Speak first from a click (F16); Auto Play and war timers come after one, but iOS is the risk. A `voiceschanged` listener would break the listener list in `tests\security.test.js`; reading `getVoices()` at each use avoids it, though the first call may be empty in Chrome. Screen-reader users would hear cards twice if both are on, which the existing opt-in switch limits.

### Gaps
- Found no study of how long a child waits, or how fast a child follows a card reveal; only S4's hint timing.
- Found no primary source on the age at which children play War or read numerals. Snippet only: numerals 1-9 are recognised at 48-54 months (S21).
- Target-size studies are on phones with ages 7 and up (S7, S8) or ages 2-6 with other tasks (S9, S10); none tests a web card game.

## Not reached
- BBC guidance: the search tool refused bbc.co.uk as not accessible to it. No BBC number is used here.
- PBS Kids design guidelines: no published target size or wait time was opened.
- Apple Human Interface Guidelines: page needs JavaScript. An Apple developer forum thread returned a security check.
- headstart.gov: 403. An eprints.soton.ac.uk chapter: 401. Two University of Florida papers (2016, 2019): HTTP 500 twice. One lisa-anthony.com PDF (ITS 2012): 404.
- earlylearningprogressions.fpg.unc.edu: page did not load (snippet only).
- Smashing Magazine's article on design for children: snippet only (suggests 75 px targets and 18-19 px text).
- No device or browser test of speech, layout or target size.

## Sources
All opened 2026-12-23 except S21.
- S1 https://www.nngroup.com/articles/children-ux-physical-development/ - NN/g testing, ages 3-12, US and China - 2018-07-08
- S2 https://www.nngroup.com/articles/kids-cognition/ - NN/g on children's cognition - 2018-12-16
- S3 https://www.nngroup.com/articles/childrens-websites-usability-issues/ - NN/g, 125 children in three studies - 2019-01-13
- S4 https://joanganzcooneycenter.org/wp-content/uploads/2020/02/SesameWorkshop-2012.pdf - Sesame Workshop touch guidelines for preschoolers - 2012
- S5 https://developers.google.com/building-for-kids/designing-engaging-apps - Google's advice for children's apps - undated
- S6 https://developer.apple.com/app-store/review/guidelines/ - Kids Category rules (1.3, 2.3.8, 5.1.4); store apps only, so they do not bind a web page - undated
- S7 https://lisa-anthony.com/wp-content/uploads/2013/04/anthony-et-al-jpuc2013.pdf - 74 people, over 10,000 touches, phones - 2013
- S8 https://lisa-anthony.com/wp-content/uploads/2013/04/brown-et-al-chi2013mobacc.pdf - miss rates by age - 2013
- S9 https://riunet.upv.es/bitstream/handle/10251/64752/IJHCS-Nacher.pdf - 32 children aged 24-38 months, gestures - 2015
- S10 https://raduvatavu.usv.ro/projects/ChildrenTouchInput - project page: 89 children aged 3-6, accuracy rises with age; paper not opened - undated
- S11 https://faculty.washington.edu/alexisr/HiddenSymbols.pdf - 34 children aged 2-5 and symbols in apps - 2016
- S12 https://www.healthychildren.org/english/ages-stages/preschool/pages/developmental-milestones-4-to-5-year-olds.aspx - American Academy of Pediatrics milestones - undated
- S13 https://readium.org/speech/docs/WebSpeech.html - developer survey of voices by platform - undated
- S14 https://webaudio.github.io/web-speech-api/ - Web Speech API spec - current draft
- S15 https://www.w3.org/TR/CSP3/ - CSP Level 3 - current
- S16 https://developer.chrome.com/blog/chrome-71-deps-rems - `speak()` needs user activation - 2018
- S17 https://bugs.webkit.org/show_bug.cgi?id=250665 - iOS voice list bug report - 2023, comment 2025-01
- S18 https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesisVoice/localService - MDN - undated
- S19 https://weboutloud.io/bulletin/speech_synthesis_in_safari/ - Safari 15 speech problems; old, low weight - undated
- S20 https://talkrapp.com/speechSynthesis.html - speech differences by platform; old, low weight - undated
- S21 https://earlylearningprogressions.fpg.unc.edu/view/4/23/40/76.html - numeral recognition ages - snippet only, not opened

# A voice that says the cards: who asked, and can a one-file page do it

Model claude-sonnet-5-6, 2026-12-23. 43 pages opened, 17 searches (3 extended), plus the saved reviews.
Nothing was run in a browser or on a device.

## Findings

- F1 **Verdict: do not build.** No reviewer asked, and on Android the page cannot promise the text stays on the device. If Nick wants it anyway: C2. (my judgement; F2, F8, F9, F13, F14)
- F2 In 4,687 unique saved reviews (about 64 app keys, 2009-09-14 to 2026-12-21), none praises, requests or switches off a voice saying cards or numbers. Most sampled apps have none. (pattern of absence; D1)
- F3 Nearby asks: one blind player wants VoiceOver support; one adult wants opponents' "AI" voices off (perhaps text); Go Fish opponent talk drew one praise, one complaint. None concerns a card-reading voice. (single each; D1)
- F4 For non-readers: a parent said children could not play text-only Go Fish (notes: kids-card-apps F5); another built a game with an opt-in voice for their five-year-old. One commenter there wanted it easier to find. (some; S1)
- F5 Speech is offered elsewhere: Twindle memory game (3 ratings) says each pair aloud; a Common Sense review praises another for naming matches. This contradicts notes: kids-card-apps F6. Neither is customer demand. (some; S2, S3)
- F6 I found no parent tired of a card-reading voice, in reviews or searches. So "parents would hate it" is unproven too. (none found; D1)
- F7 Voices marked local: all Apple voices, and Windows system voices. Remote: desktop Chrome's Google voices, which send the text to google.com, and Edge's online natural voices. (pattern; S4-S7, S9)
- F8 Android Chrome reports every voice as local and does not require an offline engine. The page cannot verify it, contradicting notes: child-ux F14/C1's filter. (single: source reading; S8)
- F9 Likely silent with a local-only rule: Chrome on Linux (flag off by default), Firefox Linux without speech-dispatcher, Android WebView (no API), Edge Android (empty voice list). (some; S10-S12, S6)
- F10 Faults: iOS silent switch mutes speech and downloaded voices are unlisted; speak() queues; voices load late; ChromeOS can take a minute to start; cancel() can swallow the next line on Linux. (some; S6, S13-S15)
- F11 Tap needed: Chrome refuses speak() before any tap; iOS Safari ignores it until one speak() runs inside a tap, then timer calls work. This contradicts the snippet in notes: child-ux. (pattern; S16, S17)
- F12 default-src 'none' should not block speech: CSP3 never mentions it, and I found no CSP check in WebKit, Blink or Gecko synthesis code. Not run in a browser. (some; S16, S18)
- F13 With a screen reader, our polite live region plus a voice says each result twice; a page cannot detect one (my knowledge). Guidelines accept screen-reader support instead of self-voicing; a forum warns self-voicing has pitfalls. (some; S19, S20)
- F14 A tie lasts 240 ms at default speed, 120 at fastest; "Eight ties eight. War!" needs about 1.5 s (my estimate). Auto Play gaps of 1.2 s or less cannot fit a sentence. (single: code and estimate; D3)

## Candidates

- C1 Do not build spoken cards now (stays missing): no asks, and Android offline use is unprovable against the no-network limit. F1, F2, F8.
- C2 Only on Nick's say: a "Voice: off" switch; manual play; settled result only; `localService` English voice; silent otherwise. missing. F7-F11, F14.
- C3 Do not speak during a tie, in Auto Play, or name each card as it lands: the voice would lag or be cut off. missing. F14.
- C4 Do not ship recorded voice clips: they bulk the one file, break the "sound is synthesized" test, and have no asks either. missing. F2.
- C5 Do not use a remote voice or talk without the switch: text would leave the device. missing. F7, F11.
- C6 Keep the live region as the blind player's voice. exists. F13.
- C7 Help non-readers without sound first: mark the winner clearly (notes: child-ux C8). partly: winner glow and loser dim exist. F4, F9.

## Detail

### D1 Customer count

Sample: every saved review JSON from this run (older-and-disabled-players, card-faces, kids-app-reviews,
war-reviews-recent), 5,448 rows, 4,687 after removing repeats by date and text. These are other workers'
samples (Apple and Play review pages for card, solitaire and children's apps), not a sample chosen for talking apps.

| Match | Count | What they were |
|---|---|---|
| voice, speech, talk, say, read aloud, narrate, announce, audio | 34 | read all; mostly ads taking over audio |
| praise, ask for or switch off a card or number voice | 0 | |
| asks for VoiceOver support (blind) | 1 | Old Maid - Lite, app 627214010, 2019-09-02, 1 star |
| wants opponents' "AI" voices off | 1 | MobilityWare solitaire, 2026-11-24, 1 star; may be text bubbles |
| opponent trash talk (likely text) | 2 | Go Fish, app 1098074217: praise 2018-08-30, complaint 2016-09-21 |
| sound, noise, music, volume, mute | 108 | effects and music; none about a card voice |
| "can't read" | 1 | unrelated |

Store descriptions: of 946 children's apps (descriptions cut at 300 characters) one card or matching game
advertised spoken words, Twindle (S2: released 2026-06-25, English, Spanish and Russian built-in voices,
no internet). A talking War for iOS listed in notes: older-and-disabled-players (id969482997) is not in the
US store today.

By speaker: non-reading child, via a parent (2); blind player (1, wants screen-reader support, not a game
voice); adult sick of voices (1, opponents, not cards); parent sick of a card voice (0).

### D2 Speech by platform

| Platform | Local voice? | Can the page tell? | Faults and notes |
|---|---|---|---|
| iOS, iPadOS (all browsers are WebKit) | yes, all marked local and default | yes | silent switch mutes; downloaded voices unlisted; first speak() in a tap |
| macOS Safari | yes (same WebKit code) | yes | downloaded voices unlisted (WebKit 290497, still open) |
| Windows, any browser | system voices yes; Edge natural and Chrome "Google" voices no | yes, `localService` | offline natural voices not listed properly in Chrome or Firefox |
| Android Chrome | depends on the phone's speech engine | **no**: always reports local | returns languages, not voices; falls back to English |
| Android in-app browser (WebView) | no API | feature test | |
| Firefox Android | has the API (62+) | not checked | |
| ChromeOS | yes | yes | first line can take up to a minute |
| Linux Chrome, Chromium | none by default; Google remote voices only in Chrome | yes | needs `--enable-speech-dispatcher` |
| Linux Firefox | only with speech-dispatcher | empty list | since Firefox 116 an error is shown to the user |

Readium (S6) says `localService` seems to work for offline use. Its Android tests were on Pixel voices.
My Android claim (F8) is from reading Chromium: `tts_android.cc` sets `native` and never sets `remote`,
`speech_synthesis_impl.cc` reports `is_local_service = !remote`, and `TtsPlatformImpl.java` calls the
phone's engine with a language only. Many engines do work offline; the page cannot know which.

One more report (S21): on iOS 27.0, in a home-screen app that also used speech recognition, an utterance
never ended and later ones stayed pending until cancel(). One person, different use.

### D3 What it would say, if built (C2)

| Moment | Voice |
|---|---|
| Switch turned on (the tap) | "Voice on." This also unlocks iOS. |
| Card flip | nothing |
| Manual round settled | "Eight beats five. You win." |
| Tie | nothing (the war sound and banner carry it); the pause is too short |
| War settled | "War. King beats five. You win." |
| War ends because a player has no card to flip | the round or game result only |
| Game end | "You win!", "CPU wins!" or "It's a draw", once |
| Auto Play | nothing, except the game end |
| Next tap, New Game, switch off | cancel() at once |

The line lasts about 2 s (estimate), so a quick tapper cuts it off; that is correct behaviour.

Build notes, from the code:
- `tests\security.test.js` allows only click, keydown, input and change listeners, so do not listen for
  `voiceschanged`; call `getVoices()` at each use. The first call can return an empty list.
- Set `utterance.voice` to a voice with `localService === true` and `lang` starting "en". If none, stay
  silent and say so on the button. Never leave the default voice to the browser: it may be remote.
- Separate from Sound: someone who wants card slaps did not ask for speech. Off at every load, never saved.
- Leave the live region alone; screen-reader users leave the voice off (the label should say what it does).
- The test harness needs a fake `speechSynthesis`; the CSP hash needs updating after the edit.
- Even then, on Android the text goes to whatever engine the phone uses (F8). Nick has to accept that
  against "no network".

### Why not "ask the maker"

The counts and the platform facts point one way. The one thing only Nick knows is whether a non-reader he
plays with would want it; if so, C2 is the version, tried first on that device.

## Not reached

- applevis.com (403, two pages): blind players' view of self-voiced card games.
- support.khanacademy.org (403): a request about repeated spoken instructions.
- lichess.org (403), caniuse.com (406), techcommunity.microsoft.com Edge 150 getVoices thread (403).
- quentinc.net and playroom.net (no connection).
- apps.apple.com/us/app/id969482997 (404).
- Not tested: speech under this page's CSP, any voice on any device, any screen reader.

## Sources

All opened 2026-12-23.

- S1 https://news.ycombinator.com/item?id=48989813 (read through hn.algolia.com/api/v1/items/48989813) - parent's game for a five-year-old who cannot read - 2026-07-21
- S2 https://apps.apple.com/us/app/id6783180217 - Twindle listing - released 2026-06-25, updated 2026-12-15
- S3 https://www.commonsensemedia.org/app-reviews/preschool-memory-match - editorial review - 2010
- S4 https://developer.mozilla.org/en-US/docs/Web/API/SpeechSynthesisVoice/localService - 2025-05-27; with https://webaudio.github.io/web-speech-api/ - draft, 2026-10-27
- S5 https://raw.githubusercontent.com/WebKit/WebKit/main/Source/WebCore/platform/cocoa/PlatformSpeechSynthesizerCocoa.mm - source, main
- S6 https://readium.org/speech/docs/WebSpeech.html - voices by browser and OS - undated (mentions April 2024)
- S7 https://raw.githubusercontent.com/chromium/chromium/main/chrome/browser/resources/network_speech_synthesis/tts_extension.js and .../mv3/manifest.json - Google remote voices, sends text - source, main
- S8 https://chromium.googlesource.com/chromium/src/+/main/content/browser/speech/ - tts_android.cc, tts_controller_impl.cc, speech_synthesis_impl.cc; and .../content/public/android/java/src/org/chromium/content/browser/TtsPlatformImpl.java - source, main
- S9 https://raw.githubusercontent.com/mdn/browser-compat-data/main/api/SpeechSynthesisVoice.json and .../SpeechSynthesis.json - support table (WebView: no) - current
- S10 https://chromium.googlesource.com/chromium/src/+/main/content/browser/speech/tts_linux.cc and .../content/public/common/content_switches.cc - source, main
- S11 https://bugzilla.mozilla.org/show_bug.cgi?id=1432719 (read through the REST address) - Firefox Linux silent failure - 2018-01-24, fixed in 116
- S12 S9 (WebView) and S6 (Edge Android)
- S13 https://codersblock.com/blog/javascript-text-to-speech-and-its-many-quirks/ - 2020-11-23
- S14 https://bugs.webkit.org/show_bug.cgi?id=290497 (2025-03-26) and ?id=250665 (2023) - missing iOS and macOS voices
- S15 https://github.com/sohampilot/My-Store-map/pull/3 - one developer: speech dropped after cancel() on Linux Chromium - 2026-10-21
- S16 https://raw.githubusercontent.com/WebKit/WebKit/main/Source/WebCore/Modules/speech/SpeechSynthesis.cpp ; https://raw.githubusercontent.com/chromium/chromium/main/third_party/blink/renderer/modules/speech/speech_synthesis.cc ; https://raw.githubusercontent.com/mozilla-firefox/firefox/main/dom/media/webspeech/synth/SpeechSynthesis.cpp - source, main
- S17 https://github.com/leaonline/easy-speech/issues/366 - iOS needs a tap - 2025-04-28
- S18 https://www.w3.org/TR/CSP3/ - Working Draft, 2026-12-08
- S19 https://gameaccessibilityguidelines.com/ensure-screenreader-support-including-menus-installers/ - undated
- S20 https://intfiction.org/t/question-to-the-screen-reader-community/81499 - forum thread - 2026-08-14
- S21 https://bugs.webkit.org/show_bug.cgi?id=321436 - speech recognition bug with a stuck-speech report - 2026-08-10, comment 2026-09-27

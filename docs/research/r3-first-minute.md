# The first minute: what people press, miss, and press by mistake

Claude Sonnet 5.6, 2026-12-23. 12 web pages read (13 fetched), 13 web searches, 4,267 saved store reviews searched
by keyword with every cited hit hand-read.

## Findings

- F1. Real customers: R12 (3 reviews), goal line (2). Only design advice: ace/J-Q-K, focus on Flip, deck tap,
  bigger Flip, idle hint. Build order: R12, goal/ace line, focus, deck tap, bigger Flip; idle hint last or never.
  (S1-S4)
- F2. 3 of 1,134 solitaire/Hearts reviews (all one FreeCell app, adults, 2018-2024) say a stray tap started a new
  game, costing games or long streaks. All three ask for a warning first. (pattern, one app; S4)
- F3. Accidental New Game elsewhere: War 0 of 824, seniors' apps 0 of 1,172, children's 0 of 1,137. One Slap Jack
  review (2014) keeps pressing a menu button placed on the cards and deleted the app. (single; S1-S3)
- F4. Outside stores, players report the same: a Klondike player hitting New Game instead of drawing (GNOME,
  2005; maintainers refused a dialog), a word board game (2020), an unrelated game (2025). (pattern; S5-S7)
- F5. Design advice: confirm only hard-to-undo actions, with specific wording and no default yes; undo is better,
  since confirmations tax everyone. Adults over 65 make more mistakes than younger users. (some; S9-S11)
- F6. Goal: 2 of 824 War reviews did not know how to play (2020) or how one wins (2011). None asks what to press.
  Children's-app "don't know how" hits I read were choice games such as Crazy Eights. (some; S1 S2)
- F7. Ace and J-Q-K worth: 0 of 824 War reviews ask. Search autocomplete shows people do ask whether ace is high
  (no volumes). Standard War is ace high, but this page's Math War counts ace as 1. (some; S1 S12 S13)
- F8. Focus on Flip and a bigger Flip: 0 of 4,267 reviews ask for a bigger main button or mention focus.
  Small-button complaints read were about ad-close and mute buttons. (pattern of absence; S1-S4)
- F9. Tapping: about 7 War reviews describe flipping other apps by tapping the card or pile. None asks for it or
  reports it missing. Support is convention only (notes: kids-card-apps F2, access-onboard F9). (some; S1)
- F10. Idle hint: no review asks for one; about 6 complain of unasked move hints, some unstoppable (choice games).
  A dementia study's idle prompt was rarely used (notes: older-and-disabled-players S6). (pattern; S2 S4)
- F11. No study found of under-8s or over-65s logging first presses or accidental New Game in a tapping card game.
  Nearest: a puzzle game, older adults and nine-year-olds, where soft buttons caused unwanted exits. (single; S8)
- F12. War moving on by itself: 0 of 824 War reviews complain a tie went by too fast to see. No customer case here
  for slowing it, though silence is weak proof. (single; S1)
- F13. Not on the list, but customers are behind it: small or hard-to-read cards, 6 reviews (War 1, children's 1,
  seniors 1, solitaire 3). This page's phone corner rank is 11.2 px. (pattern; S1-S4)
- F14. War's "all you do is press/tap" complaints concern having no choice, not the control. A bigger button or a
  tappable deck would not answer them (notes: voice-app-reviews F6). (pattern; S1)

## Candidates

- C1. R12: move New Game away from Flip; mid-game only, ask once in specific words or require a second press.
  Ignore key repeat; never ask before or after a game. **missing** (F2-F5)
- C2. One start line saying the goal ("win all the cards"), adding "Ace is high" only in rule sets where true.
  **partly** ("Press Flip to deal!" and the Rules in use list exist) (F6 F7)
- C3. Put keyboard focus on Flip at load; one line. **missing** (focus returns there after the end dialog) (F8)
- C4. Tapping your own deck flips, as a second way beside the button. **missing** (F9)
- C5. Bigger Flip button, mainly on phones. **partly** (the button exists). Design advice only. (F8)
- C6. Idle pulse on Flip: **do not build** for now. No customer asks, and unasked hints annoy. child-ux C6
  suggests it; older-and-disabled-players advises against. **missing** (F10)
- C7. Larger corner rank on phones. **partly** (older-and-disabled-players C1) (F13)

## Detail

### Sample

Recent-review feeds per app from the App Store and Play, mostly US/GB and English, saved by other workers. Not a
random sample. Duplicates removed by date and text.

| Group | Reviews | App listings | Dates | Who speaks |
|---|---|---|---|---|
| War | 824 | 20 | 2009-09-14 to 2026-12-21 | mostly adults |
| Children's/family cards and matching | 1,137 | 20 | 2010-09-02 to 2026-12-11 | mostly adults |
| "For Seniors" apps | 1,172 | 10 | 2020-02-06 to 2026-12-21 | adults |
| Solitaire, FreeCell, Hearts | 1,134 | 6 | 2017-05-06 to 2026-12-20 | adults |

- The children's group is mostly Crazy Eights and Speed (945 of 1,137); Slap Jack 37, Old Maid 33, Go Fish 31,
  matching 91. I found no review that is a child's own account of the controls.
- Excluded: the 400 reviews under the key `gofish` in `card-faces/rv.json` are a fishing arcade game, not the card
  game Go Fish. Any count in card-faces.md that used them needs a look.
- Search: English regular expressions for nothing happens, how do I, instructions, small, button, accident,
  mistake, new game, started over, tap/swipe, ace/jack/queen/king, hint, and variants. A French, German, Spanish,
  Portuguese and Russian pass found 4 hits. Complaints worded otherwise would be missed.

### Verdict per candidate

| Candidate | Verdict | War | Children's | Seniors | Solitaire |
|---|---|---|---|---|---|
| R12 confirm or move New Game | real customers behind it (3) | 0 | 0 (menu button: 1) | 0 | 3 |
| Start line says the goal | real customers behind it (2) | 2 | not counted (other games) | - | - |
| Ace is high, J Q K | only design advice behind it | 0 | - | - | - |
| Focus on Flip at load | only design advice behind it | 0 | 0 | 0 | 0 |
| Tap own deck | only design advice behind it | 0 asks (about 7 describe tapping) | - | - | - |
| Bigger Flip button | only design advice behind it | 0 | 0 | 0 | 0 |
| Idle hint | only design advice behind it | 0 | 0 | 0 | 0 |

"-" means no count made for that group.

### New Game

- The three FreeCell reviews: 2018-02 (says 5 games "lost" this way, wants "A dialogue box asking if I really
  wanted to do that"), 2018-06 (a 983-game streak ended by brushing a numbered deal after closing an ad), 2024-09
  (a streak over 11,000 ended by the random deal button).
- Why War may differ (my inference): no streak or saved score is lost. This visit's tally survives New Game; only
  the game in progress goes, and a median game is about 200 rounds (brief.md).
- Old record: research.md R12 is marked weakened and older-and-disabled-players C5 says no user asks. That holds
  for War. Across card games it is wrong: users do ask.
- Other mis-taps in the solitaire reviews, not New Game: closing a bar (2018), Undo All (2026), reset score
  (2018), a card played on one tap (2020). classic-ux F7 has more of this kind.
- Baymard's evidence is shop testing on phones, not games.
- A 2024 itch.io comment reports hitting Menu instead of Help and losing progress (S7); weak, not counted above.

### Controls, hints, goal

- "How do I" and "nothing happens" hits are otherwise ads, freezes and loading.
- War tapping reviews (2009-2015) call tapping boring because there is nothing to decide.
- Unwanted hints: Go Fish 2016, Crazy Eights 2023, 2024 and 2026, two solitaire apps (2025, 2026). Some
  solitaire reviews praise hints given on request or after a delay.
- Autocomplete also offers "in war is ace higher than king" and "is jack higher than queen in war". These are about
  the card game in general, not apps, and carry no counts.

## Not reached

- Xbox accessibility guideline page: the text is built by script; not read, not cited.
- Stack Exchange API for board games: no items returned for War title queries.
- Hiniker et al. 2015 on children's touchscreen prompts: only a lab summary page opened, with no results.
- No forum thread found asking how to play War on a phone or page.
- Snippet only: some War apps say to tap the screen or deck to flip.

## Sources

- S1. F:/temp/claude/s/080138446951/scratchpad/war-reviews-recent/*.json, older-and-disabled-players/rev_war.json,
  War keys of card-faces/rv.json - store reviews - 2009-2026 - read 2026-12-23
- S2. Same folder: kids-app-reviews/data/r_*.json and children's keys of card-faces/rv.json - 2010-2026
- S3. Same folder: older-and-disabled-players/rev_sen.json and seniors keys of card-faces/rv.json - 2020-2026
- S4. Same folder: older-and-disabled-players/rev_big.json and solitaire keys of card-faces/rv.json - 2017-2026
- S5. https://bugzilla.gnome.org/show_bug.cgi?id=316865 - bug report and replies - 2005-09-21 - 2026-12-23
- S6. https://github.com/jbowens/codenamesgreen/issues/9 - user request - 2020-12-04 - 2026-12-23
- S7. https://itch.io/post/11738752 (2025-01-04) and https://itch.io/post/9877610 (2024-05-09) - player comments -
  2026-12-23
- S8. https://link.springer.com/content/pdf/10.1007/978-3-319-07446-7_7.pdf - Motti et al., 17 adults aged 58-87
  and 5 aged 9, puzzle game - 2014 - 2026-12-23
- S9. https://www.nngroup.com/articles/confirmation-dialog/ - guidance - 2018-02-18, reviewed 2026-08-07 -
  2026-12-23
- S10. https://baymard.com/blog/handling-accidental-taps-on-touch-devices - shop usability testing - 2017-03-28 -
  2026-12-23
- S11. https://www.nngroup.com/articles/usability-for-senior-citizens/ - 123 participants 65+ - 2019-09-08 -
  2026-12-23
- S12. https://suggestqueries.google.com/complete/search?client=firefox - autocomplete for War rank and goal
  queries - undated - 2026-12-23
- S13. https://pagat.com/war/war.html - rules, ace high - undated - 2026-12-23
- Also opened, not used for a finding: https://depts.washington.edu/chilllab/?p=186 ,
  https://koshab.myblog.arts.ac.uk/?p=222 , https://www.scitepress.org/Papers/2019/73480/73480.pdf
- Notes read: child-ux, kids-card-apps, older-and-disabled-players, access-onboard, classic-ux, voice-app-reviews.

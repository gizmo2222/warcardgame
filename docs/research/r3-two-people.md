# r3: Two people at one screen

Claude Sonnet 5.6, 2026-12-23, 17 pages opened, 6 searches run.

## Findings

F1. Verdict: build a smaller version, low priority. A "Two players" switch; each side of the table is that player's tap target; a round plays when both tapped; labels change. No rotation, typed names or war button. (F2, F6, F9, F12) some (S1 S3 S5)

F2. Nobody asks for same-device play by name: of 816 War reviews (all dates), 39 mention another person or two players; 26 describe playing with someone, 4 ask online, 1 online-with-friend, 3 a real person, 3 missing multiplayer, 2 call it pointless. pattern (S1)

F3. The old 14 sort as: online strangers or unspecified 4, real person (place unsaid) 3, multiplayer missing or broken 3, not asking for anything 4. None asks for same device. Refines notes: war-reviews-recent F7. single (S1, one coder)

F4. Askers rarely say who they are; no parent, grandparent or couple asks for a mode. Among 26 who play together: unsaid 13, grandparent 3, parent 2, child 2 (plus one likely), adults or couple 4, aunt/uncle 1. some (S1)

F5. A mode gets modest use: in War Free (sold as 1 or 2 player), 19 of 549 reviews describe playing with a person. One says two players is pointless, since both only flip cards. single (S1 S6)

F6. All three web pages give player 2 a control or turn. Two wait for both taps (mathbrain, 2player.gg); mympgames alternates one Flip. mathbrain rotates player 2 and runs war automatically; 2player.gg has each tap for war. pattern (S3 S4 S5); contradicts notes: r2-pass-and-play F11

F7. Six War store pages offer two players; the descriptions barely explain the layout. One 2016 update says players asked many times, so it added a collect button for 2-player turns: pacing mattered. single (S6-S11)

F8. Children's card and matching apps: 913 reviews, none reports fights over a tablet, reach, or same-device double taps; one asks pass-and-play (2014), one couple wants to play each other (2025). Weak absence: mostly solo or online apps. some (S2)

F9. Two players acting at once is a real fault: at least 6 of 286 Speed reviews (online) report near-simultaneous plays both accepted or misordered; one asks that "both players have to mark ready before flipping". single app (S2)

F10. Shared-tablet studies: school pupils claim turns by blocking each other's hands. Among 15 parent-child pairs (4-6), one-sided apps shut parents out; a symmetric tap-by-turns game, tablet flat between them, worked. some (S12 S13)

F11. One-device two-player play is a big genre elsewhere: "2 Player Games" shows 447,928 ratings. Its few displayed reviews mention friends and a brother, not fights (top reviews, so weak). single (S15)

F12. Code check: a non-war round finishes at once, so two taps "together" (or one double tap) play two rounds and hide the first result. "Either deck flips" would fail for two people; waiting for both fixes it. single (S18)

F13. The table is already side by side (You left, CPU right, cards likewise), so a child and adult need no rotation. Facing each other, only the text reads upside down; rotate-per-player is what mathbrain and tabletop guidance do. some (S3 S14 S18)

## Candidates

C1. Tap your own side to flip: the whole left column (label, deck, count) is a real button. Helps one child today and is half of two-player. missing (same idea as notes: child-ux C3)

C2. "Two players" switch beside Sound, off at load: both columns become buttons; first tap shows "Ready", a repeat tap does nothing, the second plays the round. War still advances itself. missing (F6, F9, F12)

C3. Two-player wording: "Left"/"Right" (or "Player 1/2") everywhere You/CPU appear: scores, result line, screen-reader text, game-over title, visit tally; drop the fair note's CPU sentence. missing

C4. In two-player mode, hide Flip and Auto Play so neither person can run the game for both; return focus to the left side after Play Again. missing (F10, F12)

C5. Do not build: turning one half to face the other player. The layout is left-right; no source asks for it; it adds CSS for a case nobody reported. (F2, F13)

C6. Do not build: online play, play-with-a-friend codes or typed names. Network is ruled out, a name box is new outside input, and war needs no names to work. (F2)

C7. Do not build: a second war button, countdown, or hide-then-pass screen. War has no hidden choice, and the page already moves ties along. (F6)

C8. In one-player mode, ignore a second flip arriving within a fraction of a second, so a child's double tap does not burn a round. missing (F12; notes: child-ux F6)

## Detail

### (a) Who wants another person

Sample: saved App Store and Google Play War reviews, all files merged, duplicates removed by app, text and date, casino apps removed: 816 unique, 211 of them from 2019 on. A multilingual pattern for opponent, family and friend words, then hand coding by one reader. A review that uses none of those words was missed.

| Code | All dates | 2019 on |
|---|---|---|
| Plays or played with a person, or praises the mode | 26 | 5 |
| Wants online (strangers or unspecified) | 4 | 4 |
| Wants online with a friend | 1 (2016) | 0 |
| Wants a real person, place unsaid | 3 | 3 |
| Says one player only, or multiplayer missing or broken | 3 | 3 |
| Says two players is pointless; real cards are better | 2 (2011, 2012) | 0 |

The other 14 of the earlier count, taken one by one, include four that ask for nothing: one praises the computer for when no sibling or friend is around, one would rather play in real life, one plays with a partner until an ad threw them out (2026), one plays with a bot or a friend.

Per app (unique reviews / describe playing together): War Free 549/19, War for Two Players 59/2, five others 1 each.

Voices:
- One reviewer says the fun is taunting an opponent, so play with two people or skip it (2010, S6).
- A child plays it constantly with a younger brother (2012, S6).
- Adults play it with nieces and nephews (2016, S6) and with a grandson (2022, S7).
- A French parent praised playing with a 5-year-old and then leaving the child to play the computer alone (2011, S10).

Reading: playing together is something people enjoy when an app happens to allow it. It is not something they come looking for in War reviews. The 2P War apps may select for people who wanted it, and those people had no reason to ask.

### (b) How others do it

| Product | Layout | Who flips | War | Extra |
|---|---|---|---|---|
| mathbrain (S3) | player 2 on top, rotated 180 degrees | own deck or own button; keys for both | automatic | repeat tap ignored while ready; own card shows on own tap; optional names |
| 2player.gg local (S4) | two panes side by side; no rotation seen in the code | own deck or button, then a Ready mark | each taps a war button | cards open when both committed |
| mympgames (S5) | one screen | one Flip button, taken in turns | none: a tie scores nothing | first to 7 points; not real War |
| War apps (S6-S11) | not determined | store text names HotSeat, pass-and-play or same device, and double tap or swipe | not determined | one added a collect button |

The saved reviews hold no complaint about upside-down text, reach or who taps in any War app.

### (c) Other one-device games for small children

- Children's reviews (S2): 18 apps with reviews, 913 reviews, 59 matched a two-player pattern. Nearly all are about online rooms, bots cheating or wanting multiplayer. One 2014 review asks for pass-and-play (S17).
- Speed (S16) is the one app with real two-at-once trouble, and it is across the network, where lag adds to it. War has no race, so the trouble that carries over is only "did my tap do something, or theirs".
- Studies: blocking hands (S12) were school pupils making a story animation, not playing a game. The parent-child study (S13) also saw a parent carve out a role by enforcing turns, and one pair play together through multi-touch games. S14 (tabletop games, mostly older players) advises a private control area near each player and either symmetric art or text in two orientations.

### (d) What a second player needs

War has no decisions, so the second control changes nothing in the outcome. It changes who takes part. With only a name in place of "CPU", one person presses Flip and the other watches, which is the bystander role S13 describes and what a child at the button does to the adult (or the reverse). Each side tapping is also what real War is: both turn a card.

Least build, from reading the page (estimate, not prototyped):
- Markup: the two `.player-zone` blocks become buttons, or gain one each; one switch button.
- Script: one mode flag, two ready flags cleared by `newGame`, one function for the two player names used by the eight or so strings, the fair note in `changeRules` as well as in the markup.
- No timers, so the single-timer rule and the fake-timer tests stay as they are.
- Then `Update-CspHash.ps1` and tests: both-tap, repeat tap, switch mid-war, New Game, dialog focus.
- Rough size 40-70 lines of page code; notes: r2-pass-and-play C1 guessed 60-120 with more in it.

Tap size (estimate, not measured in a browser): a phone deck is 58 x 82 px, roughly 1 x 1.4 cm, under the 2 cm notes: child-ux cites for young children. Make the whole column the target, not the deck.

Timing: at the default speed a tie resolves in 240 ms, so the two players get no shared "War!" moment. Making war wait for both taps would be a second change to the battle code; it is left out of C2.

Where it ranks: below anything that serves the single child. No review asks for it, and two people can already share the page by taking turns on Flip. The case for it is the classroom and adult-with-child use in other notes, not War app reviews. If only one thing is built, build C1.

## Not reached

- UCL-hosted paper on pairs sharing single-player tablet games: HTTP 403.
- A 2011 tabletop study of children's territory and conflict (northwestern.edu): HTTP 403.
- An Open University poster on 4-6 year olds sharing an iPad: the address returned an archive page. Its result about one child dominating is snippet only and is not used in Findings.
- Snap! Deluxe US store page: HTTP 404.
- War app screenshots were not viewed (images not fetched), so whether the apps turn halves is unknown.
- No app or web page was run; web behaviour comes from reading source. No parent forum on shared-screen fights was found.

## Sources

S1. F:/temp/claude/s/080138446951/scratchpad/ war-reviews-recent/{rss,apple,play}.json, older-and-disabled-players/rev_war.json, card-faces/rv.json - saved War reviews - various, to 2026 - 2026-12-23
S2. F:/temp/claude/s/080138446951/scratchpad/ kids-app-reviews/data/r_*.json - saved children's app reviews - various - 2026-12-23
S3. https://mathbrainbreak.com/play/war-card-game - web War with 2 players - n.d. - 2026-12-23
S4. https://2player.gg/war-online/ and https://2player.gg/play/war/?mode=local - guide and game code - n.d. - 2026-12-23
S5. https://mympgames.com/play/war-cards - web card game, two on one device - n.d. - 2026-12-23
S6. https://apps.apple.com/us/app/id317204423 - War Free store page and saved reviews - page (c) 2017 - 2026-12-23
S7. https://apps.apple.com/us/app/id997498692 - War Card Game for Two Players - n.d. - 2026-12-23
S8. https://apps.apple.com/us/app/id1435696648 - Cards Battle, HotSeat - n.d. - 2026-12-23
S9. https://apps.apple.com/us/app/id6443624002 - The War, 2 or 4 players - n.d. - 2026-12-23
S10. https://apps.apple.com/us/app/id433602658 - My First Card Game War; review from saved files - version note 2016-12 - 2026-12-23
S11. https://apps.apple.com/mx/app/id6756462430 - Simply War, pass-and-play - n.d. - 2026-12-23
S12. https://tidsskrift.dk/socialinteraction/article/download/120250/version/113873/167861/250578/Jakonen-Niemi.pdf - study, hand blocking on a shared iPad - 2020 - 2026-12-23
S13. https://www.microsoft.com/en-us/research/uploads/prod/2018/08/TabletsAndToys-CHI2018.pdf - "Let's Play!" preschoolers and parents, CHI - 2018 - 2026-12-23
S14. https://www.evl.uic.edu/documents/guidelinesvideogames_acmdlpdf.pdf - multi-touch multiplayer design guidelines - 2014-03 - 2026-12-23
S15. https://apps.apple.com/us/app/id1465731199 - 2 Player Games, ratings and shown reviews - reviews 2021-2026 - 2026-12-23
S16. kids-app-reviews/data/r_914247866.json (under S2) - Speed reviews; store page not opened - 2016-2025 - 2026-12-23
S17. kids-app-reviews/data/r_439275253.json (under S2) - Crazy Eights pass-and-play request; store page not opened - 2014-04-21 - 2026-12-23
S18. F:/dev/warcardgame/warcardgame.html - this page: `flip`, `battle`, `finishRound`, `.play-area` - n.d. - 2026-12-23

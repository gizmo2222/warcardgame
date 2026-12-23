# What a small child reads when they lose, and who beat them (round 3; brief Q2, Q3)

Model: claude-sonnet-5-6. Date: 2026-12-23. Pages opened: 17, plus 6 store screenshots; 2 refused.
Searches run: 12 web searches, plus search-suggestion queries. Also re-read 5,001 saved reviews and 946 saved
store entries from earlier workers. No child was observed and no source tested a child on any wording.

## Findings

F1. Use "YOU WIN!", "COMPUTER WINS", "IT'S A DRAW"; below win and loss "It was all luck. Good game!"; round "Computer wins this round and takes 2 cards"; limit "Long game: most cards wins." For children, non-gamers. Weak, mostly taste. (S1,S6,S7,S9)

F2. Writers say "computer", not "CPU": "computer" in 119 of 5,001 saved reviews, "CPU" in 6; store descriptions 35 against 4 of 946. This is adult writing habit; no review asked what CPU meant. Some. (S1,S2)

F3. In games "CPU" means any software-controlled player, and also slang for the computer case. Search suggestions include "what does cpu mean in games" and "in mario kart". Some people ask; who they are is unknown. Single. (S3,S4)

F4. Guides for children and plain reading say short, common words and no jargon. None names "CPU" or tests it. A children's War app labels its two sides "COMPUTER" and "PLAYER 1". Some for plain words, single for the app. (S5,S14,S15)

F5. CardGames.io War, from its script: winner's big face with "[name] WINS THE WAR!" or "YOU WIN THE WAR!"; every other player's face turns sad, the child's included. No text for an ordinary round. Single, not seen on screen. (S8)

F6. The children's War app's screenshots show rounds with no words: card counts beside icons, sides labelled "COMPUTER" and "PLAYER 1". None of the six shows a result screen. Single. (S14)

F7. One Go Fish maker answered chatty opponents with an off switch (Sept 2016) and rewrote lines (2017, 2019); chatter stayed. Later 1-star reviews: a 5-year-old cried (2018); another reviewer asked to keep the trash talk. Single maker. (S10,S11)

F8. LEGO Party: children cried in playtests when golden bricks were taken without choice; developers made stealing optional ("mercy"). The change was to the rule, not the words. Reception of that change not reported. Single. (S12)

F9. Found no maker who reworded a loss message after complaints (3 searches, saved version histories). Of 23 saved reviews with "you lose", "loser", "game over" and the like, those read complain of rigging or ads, not wording. (S1,S10)

F10. A child psychologist, on luck games: the result "says absolutely nothing about you. It's just luck." Suggests parents say "Nice try!" or "Good game!", and puts steady good losing at about age 9. Single. (S6)

F11. Right after a loss, adults are told to say little and name the feeling; one says avoid "it's just a game". A childcare worker's line: "That's frustrating, isn't it." A luck line may sound dismissive to a crying child. Some. (S9,S16,S17)

F12. The same childcare worker says "next time" does not comfort some 4-to-6-year-olds, against the "maybe next time" parents model (notes: parent-forums). So do not promise a next win on the dialog. Single. (S9)

F13. "Good game!" is the sporting line two adult sources give; a third appeared only as a search snippet. It fits win and loss alike, so the loss screen is not singled out. Some. (S6,S7)

F14. The page has a second losing line, "You can't fight the war!", and "CPU" in the score bar, player label, screen-reader text, fair-play note and rules text. A word change must cover all of them. Checked in code. (S18)

## Candidates

C1. Say "Computer" wherever the page says "CPU", screen-reader text included. Missing. For children and non-gamers. Some for reviewer habit, none for confusion. Check that the round line wraps cleanly on phones. F2-F4, F14.

C2. Add "It was all luck. Good game!" under the heading for win and loss. Partly: fair-play text is on the page, not in the dialog. For parent and child. Weak; F11 cuts against it. F10, F13.

C3. Loss heading "COMPUTER WINS" with no exclamation mark; keep "YOU WIN!". Missing. For the child who lost. Only taste. F1.

C4. Short-war lines: "Computer has no cards left for war" and "You have no cards left for war", replacing "can't fight". Missing. For young readers. Only taste. F14.

C5. Limit reason "Long game: most cards wins." instead of "Round limit: most cards wins." Partly: the line exists. For children. Only taste. F1.

C6. Keep the result free of faces, names, chatter, sad pictures, "You lose" and "next time". Exists: the page has none. For small children. Weak to some. F5, F7, F12.

## Detail

### What a child reads elsewhere (new here; four web War pages' strings are in notes: losing-and-luck)

| Game | Child loses | Opponent takes cards | Opponent shown as |
|---|---|---|---|
| CardGames.io War (script) | "[NAME] WINS THE WAR!", own face sad | ordinary round: no text; war: "[name] wins the war!" | named face |
| My First Card Game: War (screenshots) | not shown | no words, counts change | "COMPUTER" |
| Animal Snap (notes: kids-card-apps screenshots) | red "YOU LOSE" | not seen | the other half of the screen |
| Go Fish app (same screenshots) | not seen | speech bubble | named characters; child is "HUMAN" |
| This page | "CPU WINS!" | "CPU wins this round and takes 2 cards" | "CPU" |

rarepike's War-for-kids guide (not a game string) tells adults to remind the child it is luck and to say
"You still have lots of cards!" (S13).

### "CPU" counts

- Saved reviews, deduplicated: `\bCPU\b` or `\bdealer\b` matched 7: six "CPU" (3 War, 2 children's apps, 1 War in
  the card-face set) and one "dealer" (a Hearts rule). "computer" matched 119 (33 War, 31 older/disabled set,
  27 card-face set, 25 children's, 3 senior). Sample is store reviews saved by earlier workers, not a random one.
- "Dealer" means a role in the rules, so it is a poor stand-in for War, which has none (judgement).
- A name or animal is the other choice: 5 of 9 children's apps (notes: kids-card-apps). It brings a character
  that must then behave (F7). Not recommended.
- "CPU" is familiar to children who play Mario Kart or Smash Bros (S3), so it is not unknown to every child.

### Makers and mean opponents

- Go Fish (iOS id1098074217) version notes: 1.2.3 (2016-09-01) added settings to turn off "funny dialogue from
  opponent"; 1.3 (2016-09-16) put "Speech Off/On" on the main menu; 1.5 (2017-01-17) "Updated all computer
  dialogue"; 1.6 gave more time to read it; 1.16 (2019-10-21) "Updated some of the dialogue".
- Reviews of the same app: 2016-09-21 1-star, characters "SOOO rude"; 2018-07-30 1-star, a 5-year-old cousin
  cried; 2018-08-30 1-star, "Trash talk do not delete"; 2022-01-15 3-star, "smug little faces". 30 saved reviews.
- The same maker's Android reply (2020-08-03) says character dialogue can be turned off; it answered a parent
  whose children could not read it (S11). Not a rudeness complaint.

### Words for adults after a luck game

Say little first ("That's frustrating, isn't it"), then, when calm, "It's just luck. Good game!". The page's
dialog can only carry the second half. Under about 7 the luck idea may not land (notes: losing-and-luck F1),
so the line is mainly for whoever reads it aloud (judgement).

## Not reached

- synergies.oregonstate.edu/?p=28945 - 403. Wanted the teacher-side advice on losing card games (snippet only).
- health.clevelandclinic.org sore-loser article - 403. Wanted a clinician's script.
- Result screen of My First Card Game: War, VIP Games War, CardzMania War, Nintendo's card collections - not in
  any page or screenshot read.
- Any test of whether children understand "CPU", or any study of loss-screen wording for children - none found.
- A school teacher's script for a pure-luck loss - searched, none found.

## Sources

S1. Saved review JSON from round 1 and 2 workers (session scratchpad) - App Store and Play reviews - to 2026-12 - 2026-12-23.
S2. Saved store search results (kids-app-reviews apps.json), 946 apps - n/a - 2026-12-23.
S3. https://en.wiktionary.org/wiki/CPU - meanings of CPU - undated - 2026-12-23.
S4. https://suggestqueries.google.com/complete/search?client=firefox - search suggestions - n/a - 2026-12-23.
S5. https://developers.google.com/building-for-kids/developing-thoughtful-content - wording for children - undated - 2026-12-23.
S6. https://drfriendtastic.substack.com/p/ep75-alex-age-10-upset-when-he-loses-a-game - psychologist on luck games - 2022-03-18 - 2026-12-23.
S7. https://pathways.org/talking-child-winning-losing - advice on winning and losing - updated 2025-07-18 - 2026-12-23.
S8. https://cardgames.io/war/ and https://cardgames.io/war/1.108.1/war.min.js - result strings - undated - 2026-12-23.
S9. https://note.com/merry_roses6121/n/n9aa3c07a0c82?hl=en - childcare worker, machine-translated - 2026-09-25 - 2026-12-23.
S10. https://apps.apple.com/us/app/-/id1098074217 - Go Fish version history (saved page) - 2016-2023 - 2026-12-23.
S11. https://play.google.com/store/apps/details?id=com.dsi.gofish - maker reply (saved page) - 2020-08-03 - 2026-12-23.
S12. https://en.wikipedia.org/wiki/Lego_Party - playtest crying and the change - undated - 2026-12-23.
S13. https://rarepike.com/war/for-kids/ - adult guide to War with children - undated - 2026-12-23.
S14. https://apps.apple.com/us/app/my-first-card-game-war/id433602658 - description and screenshots - 2011 reviews, later screenshots - 2026-12-23.
S15. https://gameaccessibilityguidelines.com/use-simple-clear-language/ and https://github.com/oppia/oppia/wiki/Writing-style-guide - plain words - undated - 2026-12-23.
S16. https://habito.work/blog/kids-losing-at-games - advice after a loss - date not read - 2026-12-23.
S17. https://playworks.org/new-england/2022/01/20/how-to-talk-to-kids-about-losing/ - 2022-01-20 - 2026-12-23.
S18. F:/dev/warcardgame/warcardgame.html - current strings - n/a - 2026-12-23.

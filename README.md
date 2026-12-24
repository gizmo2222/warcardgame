# War Card Game

A browser-based implementation of the classic card game War, built as a single HTML file with no dependencies.

## How to Play

Open `warcardgame.html` in any web browser.

### Rules

- A standard 52-card deck is shuffled and split evenly (26 cards each) between you and the computer.
- Each round, both players flip their top card. The higher card wins both cards.
- **War:** If both cards are equal, each player places 3 cards face-down and flips a 4th. The higher face-up card wins all cards in the pot. Wars can chain if the flipped cards tie again.
- A player with fewer than 4 cards places as many face-down as they can, keeping their last card to flip. A player with no card left to flip loses the war and the pot.
- The game ends when a player runs out of cards; the other player wins. If both run out in the same war, it is a draw.
- Round limit: from round 500 on, the game ends after the first round that leaves the counts unequal, and the player with more cards wins.

### Rule sets

The **Rules** menu under the controls picks one of six sets:

- **Standard**: the rules above. Won cards are shuffled under the winner's deck. You win 50.6% of games, median 202 rounds.
- **Classic (play to the last card)**: the standard rules with no round limit; the game goes on until a deck runs out. You win 50.3%, median 202 rounds, but one game in ten passes 564 rounds and the longest seen ran 1978.
- **Quick game (up to 31 rounds)**: a 32-card deck (7 to ace), 16 cards each, and a round limit of 31 instead of 500, so most games stop at round 31 and more cards wins. You win 49.5%.
- **Wars: 1 card face down**: 1 card face down in a war instead of 3, and won cards go under the deck highest first. You win 49.4%, median 194 rounds.
- **Won cards go back lowest first**: 3 down as usual, and won cards go under the deck lowest first. You win 49.4%, median 168 rounds.
- **Math War (add two cards)**: a 40-card deck (ace to 10, the ace counts 1), 20 cards each. Both turn up two cards and the higher sum takes them all; the table shows each sum, such as 7 + 3 = 10, and equal sums start a war. You win 48.4%, median 38 rounds, one game in ten passes 99.

Changing the set deals a new game. The choice lasts until the page is closed; it is not saved. The "Rules in use" list in the menu states the exact rules. Shares and lengths come from the simulator ([docs/BALANCE.md](docs/BALANCE.md)); regenerate them with:

```powershell
& .\tests\Invoke-Simulation.ps1 -OutFile .\docs\BALANCE.md
```

### Card Values

Cards rank from lowest to highest: 2 3 4 5 6 7 8 9 10 J Q K A

## Controls

| Control | Action |
|---|---|
| **Flip Cards** | Play one round. At a tie it says WAR! and waits: press Flip again to play the war |
| **Auto Play** | Play rounds automatically |
| **Speed slider** | Adjust auto-play speed (1–10x), including how long Auto Play shows a tie (2 s at 1x down to 0.5 s); the deal animation keeps pace |
| **New Game** | Shuffle and restart |
| **Rules menu** | Pick a rule set (deals a new game) |

## Features

- Green felt card-table aesthetic
- Animated win/loss highlights
- War pile display during tie rounds
- Round counter and live card counts
- Auto-play mode with variable speed
- Phone-friendly layout

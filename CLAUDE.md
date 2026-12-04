# warcardgame

The card game War in one dependency-free HTML file. `warcardgame.html` holds everything (CSS, markup and an
inline script); `index.html` only redirects to it. War is public domain, so rule variants are ours to choose.
There is no build step, no package.json and no server code.

## Run

Open the file directly:

```powershell
Start-Process F:\dev\warcardgame\warcardgame.html
```

Or serve it (needed for Playwright, which blocks `file://` in some setups):

```powershell
python -m http.server 8791 --bind 127.0.0.1
```

Then open `http://127.0.0.1:8791/warcardgame.html`.

## Test

There is no automated test suite yet (see "Environment" in `docs/overhaul-state.md`). Until one exists,
checks are done in a browser with the Playwright MCP, against the served page. The game state (`p1`, `p2`,
`round`, `busy`, `over`, `auto`) lives in script-level `let`s, so tests can read and force it with
`browser_evaluate`. `docs/SWEEP-2026-11.md` lists the edge cases covered last time.

## Areas

Line ranges for every symbol are in [docs/DOC-MAP.md](docs/DOC-MAP.md); check them with
`& $HOME\.claude\tools\Test-DocMap.ps1 -Quiet`.

| Area | Where | What |
|---|---|---|
| css | `<style>` | Felt table, cards, war pile, dialog, phone breakpoint, reduced motion |
| markup | `<body>` | Scores, player zones, card slots, controls, game-over dialog |
| deck | `RANKS`, `makeDeck`, `shuffle` | The 52 cards and the shuffle |
| state | `p1` block, `schedule`, `newGame` | Module state and the single timer |
| rules | `flip`, `battle`, `finishRound`, `endGame`, `toggleAuto` | Rounds, wars, game end, auto play |
| ui | `updateButtons`, `cardHTML`, `updateCounts`, `setMessage`, `showWarPile`, `showGameOver` | Rendering and the dialog |

## Rules as built

- 26 cards each. Higher card takes both; the pot is shuffled into the bottom of the winner's deck.
- Tie: each lays up to 3 face-down, always keeping one to flip, then flips again. Wars chain.
- A player with no card to flip loses the war; the pot goes to the other player unshuffled.
- Both out at once: the game ends as a draw.

## Conventions

- Keep it one file with no dependencies. No frameworks, no CDN links.
- Flip uses `aria-disabled`, not `disabled`, so keyboard focus survives a war.
- Only one timeout is ever pending (`schedule` replaces it); `newGame` and `endGame` cancel it.
- Docs and commands use PowerShell 5.1 syntax.

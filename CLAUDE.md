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

The rules and state are tested with Node's built-in runner, no npm packages:

```powershell
& F:\dev\warcardgame\tests\Run-Tests.ps1 -Quiet
```

Add `-Coverage` for line coverage of `warcardgame.html`. `tests\harness.js` pulls the inline script out of
the page and runs it in `vm` with a fake DOM and fake timers; `loadGame({ seed })` returns helpers to set
decks (`setDecks`), click, press keys and run the pending timeout (`tick`). Layout, CSS and real focus
behaviour still need a browser: serve the page and use the Playwright MCP, forcing state with
`browser_evaluate` (the state lives in script-level `let`s). `docs/SWEEP-2026-11.md` lists earlier manual checks.

Line and branch coverage of the script are both 100%. To check that the tests also fail when the code is
wrong, run the mutation test. It takes about a minute and writes only to a scratch folder outside the repo:

```powershell
& F:\dev\warcardgame\tests\Invoke-Mutation.ps1 -Quiet -FailUnder 100
```

A survivor is a gap in the tests, so add a test for it. Only when the change cannot alter behaviour, add its
key (from `-WhatIf -ListKeys`) to `tests\mutants-equivalent.txt` with a comment saying why.

Balance (game length, wars, draws, stalls and rule variants) comes from `tests\simulate.js`, a rule model
checked seed by seed against the real page. It writes [docs/BALANCE.md](docs/BALANCE.md) in about a minute:

```powershell
& F:\dev\warcardgame\tests\Invoke-Simulation.ps1 -OutFile F:\dev\warcardgame\docs\BALANCE.md
```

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

- Keep it one file with no dependencies. No frameworks, no CDN links. A meta Content-Security-Policy
  (`default-src 'none'`) enforces this in the browser; `tests\security.test.js` checks it and that the
  script reads no outside input (URL, storage, messages, network).
- Flip uses `aria-disabled`, not `disabled`, so keyboard focus survives a war.
- Only one timeout is ever pending (`schedule` replaces it); `newGame` and `endGame` cancel it.
- Docs and commands use PowerShell 5.1 syntax.

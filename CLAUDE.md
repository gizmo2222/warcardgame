# warcardgame

The card game War in one dependency-free HTML file. `warcardgame.html` holds everything (CSS, markup and an
inline script); `index.html` only redirects to it. `warcardgame-share.png` is the picture a shared link shows (B32,
drawn by `tools\make-share-picture.py`); the pages never load it. War is public domain, so rule variants are ours to choose.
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

Add `-Coverage` for line and branch coverage of `warcardgame.html`. `tests\harness.js` pulls the inline
script out of the page and runs it in `vm` with a fake DOM and fake timers; `loadGame({ seed })` returns
helpers to set decks (`setDecks`), click, press keys, run the pending timeout (`tick`) or play to the end
(`runAll`). Setting `WAR_HTML` loads another copy of the page instead (the mutation test uses this).

| Test file | Covers |
|---|---|
| `game.test.js` | Deck, deal, rounds, wars, game end; a tie that waits for Flip and Auto Play's hold (B24); a click on your own deck plays like Flip (B30) |
| `paths.test.js` | Every branch: short-handed wars, draws, auto play, keys, dialog |
| `regressions.test.js` | One test per fixed bug (P2-1: held Enter on Flip) |
| `ui.test.js` | Live region off during Auto Play, round copy (both cards named, B23), speed slider, war counter and game-over stats, rules menu and its "Rules in use" text (B12) with the card order of the deck in play and the start line that says the goal (B26), this visit's win/loss tally (B18), the card face styles: rank sized from `--ch`, no `rem` corner (B21), Quick's name and its round-31 line (B22), "computer" and never "CPU", with "cards" hidden by sight in the phone score row (B25), New Game last in the row under Flip and Auto Play (B28), the short, wide window query that leaves phones alone (B29), the line for a grown-up in the rules menu (B31) |
| `security.test.js` | CSP present with the script's current hash, no outside URLs, no outside input, only click and keydown listeners plus the speed slider's input and the rules select's change; sound is synthesized only (no audio files, media elements or microphone) and one place makes the AudioContext (B19); the only nodes are a buffer, buffer sources, filters and gains (B20); both pages carry the same description, link preview text (`og:type`, `og:title`, `og:description`) and a 48x48 PNG data icon (B27); the only https addresses are the page's own and its picture's, once each in `og:url`, `og:image` and the canonical link of both pages (B32) |
| `share-picture.test.js` | The link preview picture (B32): a 1200x630 PNG under 600 KB, the file both pages name with its size and alt text; `tools\make-share-picture.py` on a scratch folder (skipped without Python and Pillow) |
| `sound.test.js` | Opt-in sound (B19, B20): off by default with no AudioContext at load or in a whole game, the switch makes and resumes it, the seeded noise buffer leaves the deal alone, each sound's exact noise bursts, all within 0.3 s, tick silent at 7x and up, the press that plays a war makes the flip sound (B24), the switch survives New Game and rule changes, no Web Audio and webkit-only paths |
| `csp-hash.test.js` | The CSP hash tool (`csp-hash.js`) on scratch pages |
| `mutate.test.js` | The mutation tool itself (on a stub suite: the time limit, the second run of timed-out mutants and their separate count, `--only`), and stale keys in `mutants-equivalent.txt` |
| `mathwar.test.js` | Math War (B15a, B15b): deck 40 and two up on the page and in the model, sums, wars with few cards, the menu set, the equations, result line, screen-reader and rules text |
| `simulate.test.js` | The balance model plays every seed like the page, as built and in each variant `RULES` can express; as-built fairness; each menu set (`MENU_SETS`) against the page and its BALANCE row (B5c); Quick never passes round 31 (B22); the judge and CLI |

Layout, CSS and real focus behaviour need a browser. Serve the page and use the Playwright MCP or the
desktop app's built-in browser (the MCP has timed out in some sessions). Page globals such as `p1`, `p2`,
`round`, `flip`, `newGame` and `makeDeck` are reachable from the console to force a state; set
`tieDelay = () => 1e7` to freeze a tie on screen in Auto Play (in manual play it waits for Flip anyway, B24). `docs/SWEEP-2026-11.md` lists earlier manual checks.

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

- 26 cards each (Standard). Higher card takes both; the pot is shuffled into the bottom of the winner's deck.
- Tie: each lays up to 3 face-down, always keeping one to flip, then flips again. Wars chain.
- A tie waits for Flip (B24): `WAR! Press Flip` (plain `WAR!` in Auto Play and Math War), Flip locked for 500 ms
  (`busy`, `tieDelay`), then the next press plays the war in the same round; a chained tie waits again. `tie` holds
  the waiting pot and `newGame` clears it. Auto Play holds a tie `max(500, 2200 - 200 * speed)` ms, then plays it.
- Your own deck flips too (B30): a click on `#p1-stack` calls `flip` as Flip does, so it does nothing in Auto Play or
  during a tie's hold and plays a waiting war. No role and no Tab stop: Flip stays the one control for keyboard and
  screen reader.
- A player with no card to flip loses the war; the pot goes to the other player unshuffled.
- The game ends as soon as either deck is empty after a round. Both out at once: a draw.
- Every rule choice is one object, `RULES = { down: 3, potOrder: 'shuffle', maxRounds: 500, overtime: true,
  deck: 52, up: 1 }` (B5a), which `tests\simulate.js` reads as its as-built rules; `loadGame({ seed, rules })`
  overrides fields. `deck` is 52, 32 (7 to ace, B14) or 40 (ace to 10, ace = 1, B15a); `up` is the cards each
  player turns up per battle, compared by their sum (2 in Math War, B15).
- Round limit (`RULES.maxRounds`, B1): from round 500 on, the first round that ends with unequal counts
  ends the game and more cards wins; level counts play on (overtime). The cap never makes a draw. The
  dialog then shows "Round limit: most cards wins." (`#go-reason`, cleared by `newGame`).
- Rules menu (B5b): `<details id="rules-menu">` with `#rules-select`, one option per `RULE_SETS` key (standard,
  classic, quick, one-down, low-first, math). Quick is 32 cards and stops at round 31 (B22); the keys stay when names
  change. `changeRules()` copies the set into `RULES`, sets `#rules-name` and the fair note, then deals
  a new game; init calls it in place of `newGame()`. `newGame` never touches `RULES`, so the set survives New Game
  and Play Again. Memory only: no storage, no URL. docs/BALANCE.md has a row per set (B5c): all six are fair.
- Sound (B19): off at every load, never saved. `#btn-sound` (`aria-pressed`, "Sound: on/off") calls `toggleSound`, whose first switch-on makes the AudioContext and one second each of hiss and paper-like grit noise (`makeNoise`, its own seeded generator, never `Math.random`); `play` reads `SOUNDS` (flip at 6x and slower, war cue, win/loss/draw at game end), each sound layered bursts of filtered noise shaped by gain envelopes (`slap`, `tap`, `burst`; B20), each under 0.3 s. The fake AudioContext in `tests\harness.js` records every buffer source, filter and gain (`audio.bursts()`); `loadGame({ audio: false })` has none, `audio: 'webkit'` only the old name.
- Rules text (B12): `showRules()`, called by `newGame`, fills `#rules-text` inside the menu from `RULES`, so it
  always states the rules in play (the card order low to high, read from the deck in play (B26), war cards face down,
  pot order, round limit or none). The start line says the goal, `Press Flip. Win the most cards!` (B26), not "all the
  cards": at the round limit the bigger pile wins.
- Balance as built: fair (player wins about 50%), always ends, median about 200 rounds, never past
  round 501; see docs/BALANCE.md.

## Docs

| File | What |
|---|---|
| [docs/DOC-MAP.md](docs/DOC-MAP.md) | Line range of every symbol, checked by `Test-DocMap.ps1` |
| [docs/BALANCE.md](docs/BALANCE.md) | Simulator report, regenerated by `Invoke-Simulation.ps1` |
| [docs/overhaul-summary.md](docs/overhaul-summary.md) | What the 2026-12 overhaul changed, what is left, what to do next |
| [docs/overhaul-findings.md](docs/overhaul-findings.md) | Every overhaul finding with its status |
| [docs/overhaul-state.md](docs/overhaul-state.md) | Overhaul ledger: phases, choices made, deploy steps |
| [docs/SWEEP-2026-11.md](docs/SWEEP-2026-11.md) | Earlier manual browser sweep and design suggestions |
| [docs/research.md](docs/research.md) | Product research: comparables, user voice, ranked features (R ids), do not build; evidence and run log under docs/research/ |
| [tools/README.md](tools/README.md) | Script index |

## Conventions

- Keep the game one file with no dependencies (the share picture is the one other file, and no page loads it). No frameworks, no CDN links. A meta Content-Security-Policy
  (`default-src 'none'`) enforces this in the browser; `tests\security.test.js` checks it and that the
  script reads no outside input (URL, storage, messages, network).
- The CSP allows the inline script by its sha256 hash, not `'unsafe-inline'`. After any script edit run
  `& F:\dev\warcardgame\tests\Update-CspHash.ps1`, or the browser refuses the script and
  `tests\security.test.js` fails.
- Flip uses `aria-disabled`, not `disabled`, so keyboard focus survives a war.
- Only one timeout is ever pending (`schedule` replaces it); `newGame` and `endGame` cancel it.
- Docs and commands use PowerShell 5.1 syntax.

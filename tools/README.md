# Scripts

One line per script: name, purpose, example.

- `tests\Run-Tests.ps1` - runs the `node --test` suite in `tests\` (no npm dependencies); `-Quiet` prints only failures and totals, `-Coverage` adds line coverage. `& F:\dev\warcardgame\tests\Run-Tests.ps1 -Quiet`
- `tests\Invoke-Mutation.ps1` - mutation test: runs the suite against one-token changes to the page script in a scratch folder outside the repo and lists the changes no test caught; `-Only 26,28` runs chosen mutants again, `-TimeoutSec` sets the time limit by hand, `-WhatIf` only lists the mutants, `-WhatIf -ListKeys` prints keys for `tests\mutants-equivalent.txt`. `& F:\dev\warcardgame\tests\Invoke-Mutation.ps1 -Quiet -FailUnder 100`
- `tests\Invoke-Simulation.ps1` - balance simulator: plays thousands of seeded games of the as-built rules and 16 variants, checks the model against the real page, judges each variant and writes the report; `-WhatIf` writes nothing. `& F:\dev\warcardgame\tests\Invoke-Simulation.ps1 -OutFile F:\dev\warcardgame\docs\BALANCE.md`
- `tools\make-share-picture.py` - draws `warcardgame-share.png`, the 1200x630 link preview picture (B32), in the game's look with Pillow; fails over 600 KB, `--dry-run` writes nothing. `python F:\dev\warcardgame\tools\make-share-picture.py --out F:\dev\warcardgame\warcardgame-share.png`
- `tests\Update-CspHash.ps1` - recomputes the sha256 hash of the page's inline script and writes it into the CSP `script-src` (run after any script edit); `-Check` exits 1 when stale, `-WhatIf` writes nothing. `& F:\dev\warcardgame\tests\Update-CspHash.ps1`

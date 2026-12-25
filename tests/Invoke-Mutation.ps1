<#
.SYNOPSIS
Mutation test of warcardgame.html: checks that the test suite fails when the game's code is changed.

.DESCRIPTION
Runs tests\mutate.js. It makes one small change at a time (flips a comparison, an operator or a boolean,
nudges a number, removes a call) to a copy of the page's inline script in a scratch folder outside the
repo, runs the tests against that copy (through the WAR_HTML variable the harness reads) and reports each
change no test noticed. The quick test files run first, one at a time up to the first failure; only a change
that passes them all meets simulate.test.js. Each of those two stages may take five times as long as on the
unchanged page, and at least 60 s. A change that runs out of time runs again after the others, two at a time,
with twice the limit. What still times out counts as caught (an endless loop cannot pass), but the totals give
that number apart from the kills and each one is listed with its key. The page in the repo is only read. Survivors listed in
tests\mutants-equivalent.txt cannot change behaviour; they are reported as equivalent and not scored.
Exits 1 when the score is under -FailUnder, 2 on an error (including a suite that fails unmutated).

.PARAMETER OutDir
Scratch folder for the mutant copies. Must be outside the repo. Default: $env:TEMP\warcardgame-mutants.

.PARAMETER Limit
Run only the first N mutants (0 = all).

.PARAMETER Only
Run only these mutants, by the number each is listed with, such as 26,28. Numbers move when the page's
script changes.

.PARAMETER TimeoutSec
Time limit in seconds for each stage, instead of the one measured on this machine (0 = measured). The second
try of a timed-out mutant gets twice this. Refused when the unchanged page itself needs longer.

.PARAMETER Jobs
How many mutants are tested at once. Default: 8, or fewer on a smaller machine.

.PARAMETER FailUnder
Exit 1 when the mutation score (killed and timed out, out of those and survived, in percent) is below this.

.PARAMETER Report
Optional path for a JSON report of every mutant and its status. Must be outside the repo.

.PARAMETER ListKeys
With -WhatIf, print each mutant's key (the line format of tests\mutants-equivalent.txt).

.PARAMETER Quiet
Print only the survivors and the totals.

.PARAMETER WhatIf
List the mutants without writing or running anything.

.EXAMPLE
& F:\dev\warcardgame\tests\Invoke-Mutation.ps1 -Quiet -FailUnder 100

.EXAMPLE
& F:\dev\warcardgame\tests\Invoke-Mutation.ps1 -Only 26,28 -TimeoutSec 120
Runs mutants 26 and 28 again, with a 120 s limit.
#>
[CmdletBinding()]
param(
    [string]$OutDir = (Join-Path $env:TEMP 'warcardgame-mutants'),
    [int]$Limit = 0,
    [int]$Jobs = 0,
    [double]$FailUnder = 0,
    [string[]]$Only = @(),
    [int]$TimeoutSec = 0,
    [string]$Report = '',
    [switch]$ListKeys,
    [switch]$Quiet,
    [switch]$WhatIf
)

$ErrorActionPreference = 'Stop'
$nodeArgs = @((Join-Path $PSScriptRoot 'mutate.js'))
if ($Only) { $nodeArgs += @('--only', ($Only -join ',')) }
if ($WhatIf) {
    $nodeArgs += '--dry-run'
    if ($ListKeys) { $nodeArgs += '--keys' }
} else {
    $nodeArgs += @('--out', $OutDir, '--fail-under', "$FailUnder")
    if ($Limit -gt 0) { $nodeArgs += @('--limit', "$Limit") }
    if ($Jobs -gt 0) { $nodeArgs += @('--jobs', "$Jobs") }
    if ($TimeoutSec -ne 0) { $nodeArgs += @('--timeout', "$TimeoutSec") }
    if ($Report) { $nodeArgs += @('--report', $Report) }
    if ($Quiet) { $nodeArgs += '--quiet' }
}
& node @nodeArgs
exit $LASTEXITCODE

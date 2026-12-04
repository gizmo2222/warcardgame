<#
.SYNOPSIS
Mutation test of warcardgame.html: checks that the test suite fails when the game's code is changed.

.DESCRIPTION
Runs tests\mutate.js. It makes one small change at a time (flips a comparison, an operator or a boolean,
nudges a number, removes a call) to a copy of the page's inline script in a scratch folder outside the
repo, runs every tests\*.test.js against that copy (through the WAR_HTML variable the harness reads) and
reports each change no test noticed. The page in the repo is only read. Survivors listed in
tests\mutants-equivalent.txt cannot change behaviour; they are reported as equivalent and not scored.
Exits 1 when the score is under -FailUnder, 2 on an error (including a suite that fails unmutated).

.PARAMETER OutDir
Scratch folder for the mutant copies. Must be outside the repo. Default: $env:TEMP\warcardgame-mutants.

.PARAMETER Limit
Run only the first N mutants (0 = all).

.PARAMETER Jobs
How many suites run at once. Default: 8, or fewer on a smaller machine.

.PARAMETER FailUnder
Exit 1 when the mutation score (killed out of killed + survived, in percent) is below this.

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
#>
[CmdletBinding()]
param(
    [string]$OutDir = (Join-Path $env:TEMP 'warcardgame-mutants'),
    [int]$Limit = 0,
    [int]$Jobs = 0,
    [double]$FailUnder = 0,
    [string]$Report = '',
    [switch]$ListKeys,
    [switch]$Quiet,
    [switch]$WhatIf
)

$ErrorActionPreference = 'Stop'
$nodeArgs = @((Join-Path $PSScriptRoot 'mutate.js'))
if ($WhatIf) {
    $nodeArgs += '--dry-run'
    if ($ListKeys) { $nodeArgs += '--keys' }
} else {
    $nodeArgs += @('--out', $OutDir, '--fail-under', "$FailUnder")
    if ($Limit -gt 0) { $nodeArgs += @('--limit', "$Limit") }
    if ($Jobs -gt 0) { $nodeArgs += @('--jobs', "$Jobs") }
    if ($Report) { $nodeArgs += @('--report', $Report) }
    if ($Quiet) { $nodeArgs += '--quiet' }
}
& node @nodeArgs
exit $LASTEXITCODE

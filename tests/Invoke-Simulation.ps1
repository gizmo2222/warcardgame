<#
.SYNOPSIS
Balance report for warcardgame: plays thousands of games by script and judges rule variants.

.DESCRIPTION
Runs tests\simulate.js. It plays -PageSeeds games on the real page script (Auto Play, fake timers) and
checks that its fast rule model gives the same winner, round count and final counts on every one of them.
Then it plays -Games model games for the rules as built and for each candidate variant, and a scripted
judge keeps or rejects each variant (gates: no stalls, at most 1% draws, fair to within 3 points; then a
20% gain on length, tail, wars or lead changes with no 20% loss). Prints markdown, or writes it to -OutFile.
Exits 1 when the model and the page disagree.

.PARAMETER Games
Model games per variant. Default 5000 (about 30 seconds for all variants).

.PARAMETER PageSeeds
Seeds played on the real page and compared with the model. Default 300 (about 30 seconds).

.PARAMETER OutFile
Write the report to this .md or .json file instead of printing it (for example docs\BALANCE.md).

.PARAMETER Json
Report the raw numbers as JSON instead of markdown.

.PARAMETER WhatIf
Say what would be written and stop, without playing or writing anything.

.EXAMPLE
& F:\dev\warcardgame\tests\Invoke-Simulation.ps1 -OutFile F:\dev\warcardgame\docs\BALANCE.md
#>
[CmdletBinding()]
param(
    [int]$Games = 5000,
    [int]$PageSeeds = 300,
    [string]$OutFile = '',
    [switch]$Json,
    [switch]$WhatIf
)

$ErrorActionPreference = 'Stop'
$nodeArgs = @((Join-Path $PSScriptRoot 'simulate.js'), '--games', "$Games", '--page', "$PageSeeds")
if ($Json) { $nodeArgs += '--json' }
if ($OutFile) {
    if ($OutFile -notmatch '\.(md|json)$') { [Console]::Error.WriteLine('-OutFile must name a .md or .json file.'); exit 2 }
    if ($WhatIf) { "Would play $PageSeeds page seeds and $Games games per variant, then write $OutFile"; exit 0 }
    $nodeArgs += @('--out', $OutFile)
} elseif ($WhatIf) {
    "Would play $PageSeeds page seeds and $Games games per variant and print the report (nothing is written)"
    exit 0
}
& node @nodeArgs
exit $LASTEXITCODE

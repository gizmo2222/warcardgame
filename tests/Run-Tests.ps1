<#
.SYNOPSIS
Runs the warcardgame test suite (node --test, no npm dependencies).

.DESCRIPTION
Runs every tests\*.test.js file with Node's built-in test runner. The tests load the inline script of
warcardgame.html into a vm context with a fake DOM and fake timers (see tests\harness.js).
Exits non-zero when any test fails.

.PARAMETER Quiet
Print only failures and the pass/fail totals instead of the full report.

.PARAMETER Coverage
Add Node's built-in line coverage report (--experimental-test-coverage).

.EXAMPLE
& F:\dev\warcardgame\tests\Run-Tests.ps1 -Quiet
#>
[CmdletBinding()]
param(
    [switch]$Quiet,
    [switch]$Coverage
)

$ErrorActionPreference = 'Stop'
$files = @(Get-ChildItem -Path $PSScriptRoot -Filter '*.test.js' | ForEach-Object { $_.FullName })
if ($files.Count -eq 0) { Write-Error 'No tests\*.test.js files found.'; exit 1 }

$nodeArgs = @('--test')
if ($Coverage) { $nodeArgs += '--experimental-test-coverage' }
$nodeArgs += $files

if ($Quiet) {
    $out = & node @nodeArgs 2>&1 | ForEach-Object { "$_" }
    $code = $LASTEXITCODE
    if ($code -ne 0) {
        $start = [Array]::IndexOf($out, ($out | Where-Object { $_ -match 'failing tests:' } | Select-Object -First 1))
        if ($start -ge 0) { $out[$start..($out.Count - 1)] } else { $out }
    }
    $out | Where-Object { $_ -match '^\S+ (tests|pass|fail) \d+' }
    if ($Coverage) { $out | Where-Object { $_ -match 'warcardgame\.html|all files' } }
    exit $code
}

& node @nodeArgs
exit $LASTEXITCODE

<#
.SYNOPSIS
Recomputes the sha256 hash of warcardgame.html's inline script and writes it into the page's CSP.

.DESCRIPTION
The page's Content-Security-Policy allows its one inline script by hash instead of 'unsafe-inline'
(backlog B2). Every edit to the script changes that hash, and the browser then refuses to run the script.
Run this after any script edit; tests\security.test.js fails until the hash matches. Wraps
tests\csp-hash.js. Exits 1 with -Check when the hash is stale, 2 on an error.

.PARAMETER Path
The page to update. Default: warcardgame.html next to this folder.

.PARAMETER Check
Only report whether the hash in the page is current; change nothing.

.PARAMETER WhatIf
Say what would change and stop, without writing anything.

.EXAMPLE
& F:\dev\warcardgame\tests\Update-CspHash.ps1
#>
[CmdletBinding()]
param(
    [string]$Path = (Join-Path (Split-Path $PSScriptRoot -Parent) 'warcardgame.html'),
    [switch]$Check,
    [switch]$WhatIf
)

$ErrorActionPreference = 'Stop'
$nodeArgs = @((Join-Path $PSScriptRoot 'csp-hash.js'), '--html', $Path)
if ($Check) { $nodeArgs += '--check' } elseif ($WhatIf) { $nodeArgs += '--dry-run' }
& node @nodeArgs
exit $LASTEXITCODE

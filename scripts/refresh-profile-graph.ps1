# Triggers the "Football contribution graph" workflow on mrayyan6/mrayyan6 so the profile image refreshes.
# Run by a Windows scheduled task ("ProfileGraphRefresh") at logon. Safe to run by hand too.
$Log = Join-Path $env:LOCALAPPDATA "profile-graph-refresh.log"
function Log($m) { Add-Content -Path $Log -Value ("{0}  {1}" -f (Get-Date -Format "yyyy-MM-dd HH:mm:ss"), $m) }

# Wait for the network after logon (up to about 2 minutes).
$ok = $false
for ($i = 0; $i -lt 24 -and -not $ok; $i++) {
    try { Invoke-WebRequest -Uri "https://api.github.com" -UseBasicParsing -TimeoutSec 5 | Out-Null; $ok = $true }
    catch { Start-Sleep -Seconds 5 }
}
if (-not $ok) { Log "no network, skipped"; exit 0 }

$failed = $false
foreach ($wf in @("Football contribution graph", "Season stats cards")) {
    gh workflow run $wf -R mrayyan6/mrayyan6 2>&1 | Out-Null
    if ($LASTEXITCODE -eq 0) { Log "triggered: $wf" } else { Log "ERROR: gh exit $LASTEXITCODE for $wf"; $failed = $true }
}
if ($failed) { exit 1 }

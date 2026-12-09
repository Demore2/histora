# Draait de toon-machine voor elke map met werk/video.json waarvan de master nog niet bestaat. Zonder vragen; log + exitcode.
$ErrorActionPreference = 'Continue'
$remotion = Split-Path -Parent $PSScriptRoot
$videos = Join-Path (Split-Path -Parent $remotion) '1.videos'
$log = Join-Path $videos 'machine-nacht.log'
$hoogste = 0
Add-Content $log ("{0}  === nachtrun start" -f (Get-Date -Format 'yyyy-MM-dd HH:mm:ss'))
Set-Location $remotion
foreach ($map in Get-ChildItem (Join-Path $videos '1.te-posten') -Directory -Filter '*-toon-*') {
  $json = Join-Path $map.FullName 'werk\video.json'
  if (-not (Test-Path $json)) { continue }
  $naam = (Get-Content $json -Raw | ConvertFrom-Json).naam
  if (Test-Path (Join-Path $map.FullName "$naam.mp4")) { continue }
  Add-Content $log ("{0}  {1}: start" -f (Get-Date -Format 'HH:mm:ss'), $map.Name)
  node scripts/toon.mjs $map.FullName | Out-Null
  $code = $LASTEXITCODE
  Add-Content $log ("{0}  {1}: exitcode {2}" -f (Get-Date -Format 'HH:mm:ss'), $map.Name, $code)
  if ($code -gt $hoogste) { $hoogste = $code }
}
Add-Content $log ("{0}  === nachtrun klaar, hoogste exitcode {1}" -f (Get-Date -Format 'yyyy-MM-dd HH:mm:ss'), $hoogste)
exit $hoogste

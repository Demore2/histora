$ErrorActionPreference='Stop'
$deadline=[datetime]'2026-12-17T15:40:00'
$items=@(
 @('ig','final.mp4','Tsjernobyl-IG-V5.mp4'),
 @('yt','final-yt-tiktok.mp4','Tsjernobyl-YT-TikTok-V5.mp4')
)
foreach($row in $items){
 $key,$name,$export=$row
 $report=Get-Content "Tests/V5/delivery/$key-check.json" -Raw |ConvertFrom-Json
 if($report.black.Count -or $report.sub_errors.Count -or $report.max_shift_samples_12k){throw 'QA'}
 if((Get-FileHash $name).Hash -ne (Get-FileHash "Exports/V4.2-backup-$name").Hash){throw 'V4.2 changed'}
 if((Get-FileHash "Exports/$export").Hash -ne (Get-FileHash "Tests/V5/delivery/$key.tmp.mp4").Hash){throw 'V5 hash'}
 Copy-Item "Exports/$export" "$name.v5stage"
}
if((Get-Date) -ge $deadline.AddSeconds(-20)){throw 'deadline'}
try{
 foreach($row in $items){
  $key,$name,$export=$row
  Move-Item -Force -LiteralPath "$name.v5stage" -Destination $name
  if((Get-FileHash $name).Hash -ne (Get-FileHash "Exports/$export").Hash){throw 'delivery'}
 }
 if((Get-Date) -ge $deadline){throw 'late'}
}catch{
 foreach($row in $items){$name=$row[1];Copy-Item "Exports/V4.2-backup-$name" $name -Force}
 throw
}
Get-Date -Format o

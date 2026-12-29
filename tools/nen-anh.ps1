# Thu nho anh "Be nhan biet" (canh dai toi da 400px, JPEG 74). Chay sau khi tai them anh.
Add-Type -AssemblyName System.Drawing
$thuMuc = Join-Path $PSScriptRoot '..\assets\nhan-biet'
$jpg = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object MimeType -eq 'image/jpeg'
$ts = New-Object System.Drawing.Imaging.EncoderParameters 1
$ts.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter ([System.Drawing.Imaging.Encoder]::Quality), 74L
foreach ($tep in Get-ChildItem $thuMuc -Filter *.jpg) {
  $goc = [System.Drawing.Image]::FromStream((New-Object IO.MemoryStream (,[IO.File]::ReadAllBytes($tep.FullName))))
  $tiLe = 400 / [Math]::Max($goc.Width, $goc.Height)
  if ($tiLe -lt 1) {
    $moi = New-Object System.Drawing.Bitmap ([int]($goc.Width * $tiLe)), ([int]($goc.Height * $tiLe))
    $ve = [System.Drawing.Graphics]::FromImage($moi)
    $ve.InterpolationMode = 'HighQualityBicubic'
    $ve.DrawImage($goc, 0, 0, $moi.Width, $moi.Height)
    $moi.Save($tep.FullName, $jpg, $ts)
    $ve.Dispose(); $moi.Dispose()
  }
  $goc.Dispose()
}
$t = (Get-ChildItem $thuMuc -Filter *.jpg | Measure-Object Length -Sum)
"{0} anh, {1:N1} MB" -f $t.Count, ($t.Sum / 1MB)

# Generates raster icons of the PlaceNivo logo (P with a teal arrow) (Google Search needs PNG/ICO favicons).
# The drawing below matches public/logo.svg (32x32 viewBox), scaled to each size.
# Usage: powershell -ExecutionPolicy Bypass -File scripts/make-icons.ps1
# Output: src/app/favicon.ico (16/32/48), src/app/icon.png (192), src/app/apple-icon.png (180), public/logo.png (512)
Add-Type -AssemblyName System.Drawing
$root = Split-Path -Parent $PSScriptRoot

function New-Logo([int]$size) {
  $s = $size / 32.0
  $bmp = New-Object System.Drawing.Bitmap $size, $size, ([System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::AntiAlias
  $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
  $g.Clear([System.Drawing.Color]::Transparent)
  $C = { param($h) [System.Drawing.ColorTranslator]::FromHtml($h) }
  $P = { param($x, $y) New-Object System.Drawing.PointF ([float]($x * $s)), ([float]($y * $s)) }

  # Rounded square, rx = 8, indigo gradient
  $r = 8 * $s; $d = 2 * $r
  $bg = New-Object System.Drawing.Drawing2D.GraphicsPath
  $bg.AddArc(0, 0, $d, $d, 180, 90); $bg.AddArc($size - $d, 0, $d, $d, 270, 90)
  $bg.AddArc($size - $d, $size - $d, $d, $d, 0, 90); $bg.AddArc(0, $size - $d, $d, $d, 90, 90); $bg.CloseFigure()
  $grad = New-Object System.Drawing.Drawing2D.LinearGradientBrush (& $P 0 0), (& $P 32 32), (& $C "#6d6af6"), (& $C "#5850ec")
  $g.FillPath($grad, $bg)

  $round = {
    param($pen)
    $pen.StartCap = [System.Drawing.Drawing2D.LineCap]::Round
    $pen.EndCap = [System.Drawing.Drawing2D.LineCap]::Round
    $pen.LineJoin = [System.Drawing.Drawing2D.LineJoin]::Round
    $pen
  }

  # White "P": M10.5 24 V8.5 h6.5 a5.75 5.75 0 0 1 0 11.5 h-3
  $letter = New-Object System.Drawing.Drawing2D.GraphicsPath
  $letter.AddLine((& $P 10.5 24), (& $P 10.5 8.5))
  $letter.AddLine((& $P 10.5 8.5), (& $P 17 8.5))
  $letter.AddArc([float](11.25 * $s), [float](8.5 * $s), [float](11.5 * $s), [float](11.5 * $s), 270, 180)
  $letter.AddLine((& $P 17 20), (& $P 14 20))
  $white = & $round (New-Object System.Drawing.Pen ([System.Drawing.Color]::White), ([float](3.4 * $s)))
  $g.DrawPath($white, $letter)

  # Gap behind the arrow (background colour), then the teal arrow
  $gap = & $round (New-Object System.Drawing.Pen (& $C "#6260f2"), ([float](5.4 * $s)))
  $g.DrawLine($gap, (& $P 16.2 16.8), (& $P 23.6 9.4))
  $tealBrush = New-Object System.Drawing.Drawing2D.LinearGradientBrush (& $P 16 18), (& $P 25 8), (& $C "#14b8a6"), (& $C "#2dd4bf")
  $teal = & $round (New-Object System.Drawing.Pen $tealBrush, ([float](2.7 * $s)))
  $g.DrawLine($teal, (& $P 16.2 16.8), (& $P 23.6 9.4))
  $g.DrawLines($teal, [System.Drawing.PointF[]]@((& $P 18.8 8.9), (& $P 24.1 8.9), (& $P 24.1 14.2)))

  $g.Dispose(); $grad.Dispose(); $white.Dispose(); $gap.Dispose(); $teal.Dispose(); $tealBrush.Dispose(); $bg.Dispose(); $letter.Dispose()
  return $bmp
}
function Save-Png([string]$out, [int]$size) {
  $bmp = New-Logo $size
  $bmp.Save($out, [System.Drawing.Imaging.ImageFormat]::Png)
  $bmp.Dispose()
}

function Get-PngBytes([int]$size) {
  $bmp = New-Logo $size
  $ms = New-Object IO.MemoryStream
  $bmp.Save($ms, [System.Drawing.Imaging.ImageFormat]::Png)
  $bmp.Dispose()
  return ,$ms.ToArray()
}

Save-Png "$root\public\logo.png" 512
Save-Png "$root\src\app\icon.png" 192
Save-Png "$root\src\app\apple-icon.png" 180

# favicon.ico containing PNG-encoded 16, 32 and 48 px images
$sizes = 16, 32, 48
$pngs = foreach ($sz in $sizes) { ,(Get-PngBytes $sz) }
$ms = New-Object IO.MemoryStream
$w = New-Object IO.BinaryWriter $ms
$w.Write([UInt16]0); $w.Write([UInt16]1); $w.Write([UInt16]$sizes.Count)
$offset = 6 + 16 * $sizes.Count
for ($i = 0; $i -lt $sizes.Count; $i++) {
  $w.Write([byte]$sizes[$i]); $w.Write([byte]$sizes[$i]); $w.Write([byte]0); $w.Write([byte]0)
  $w.Write([UInt16]1); $w.Write([UInt16]32); $w.Write([UInt32]$pngs[$i].Length); $w.Write([UInt32]$offset)
  $offset += $pngs[$i].Length
}
foreach ($b in $pngs) { $w.Write($b) }
[IO.File]::WriteAllBytes("$root\src\app\favicon.ico", $ms.ToArray())
Write-Output "Created favicon.ico, icon.png, apple-icon.png and public/logo.png"

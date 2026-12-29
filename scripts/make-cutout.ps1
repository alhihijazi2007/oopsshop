param(
  [Parameter(Mandatory=$true)][string]$InputPath,
  [Parameter(Mandatory=$true)][string]$OutputPath,
  [int]$Threshold = 236
)

Add-Type -AssemblyName System.Drawing

$srcBytes = [System.IO.File]::ReadAllBytes($InputPath)
$ms = New-Object System.IO.MemoryStream(,$srcBytes)
$src = New-Object System.Drawing.Bitmap($ms)
$w = $src.Width
$h = $src.Height

$out = New-Object System.Drawing.Bitmap($w, $h, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
$g = [System.Drawing.Graphics]::FromImage($out)
$g.DrawImage($src, 0, 0, $w, $h)
$g.Dispose()
$src.Dispose()
$ms.Dispose()

# LockBits for blazing fast BFS flood-fill from all 4 outer edges
$rect = New-Object System.Drawing.Rectangle(0, 0, $w, $h)
$bmpData = $out.LockBits($rect, [System.Drawing.Imaging.ImageLockMode]::ReadWrite, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
$stride = $bmpData.Stride
$totalBytes = $stride * $h
$pixels = New-Object 'byte[]' $totalBytes
[System.Runtime.InteropServices.Marshal]::Copy($bmpData.Scan0, $pixels, 0, $totalBytes)

$visited = New-Object 'bool[]' ($w * $h)
$bgMask = New-Object 'bool[]' ($w * $h)
$queue = New-Object 'System.Collections.Generic.Queue[int]'

for ($x = 0; $x -lt $w; $x++) {
  $queue.Enqueue($x)
  $queue.Enqueue(($h - 1) * $w + $x)
}
for ($y = 0; $y -lt $h; $y++) {
  $queue.Enqueue($y * $w)
  $queue.Enqueue($y * $w + ($w - 1))
}

while ($queue.Count -gt 0) {
  $idx = $queue.Dequeue()
  if ($visited[$idx]) { continue }
  $visited[$idx] = $true

  $y = [int][Math]::Floor($idx / $w)
  $x = $idx - ($y * $w)
  $off = $y * $stride + $x * 4
  $b = $pixels[$off]
  $gVal = $pixels[$off + 1]
  $r = $pixels[$off + 2]

  # Near-white and low saturation check so bright studio background disappears cleanly
  $minC = [Math]::Min($r, [Math]::Min($gVal, $b))
  $maxC = [Math]::Max($r, [Math]::Max($gVal, $b))
  $sat = $maxC - $minC

  if ($minC -ge $Threshold -and $sat -le 22) {
    $bgMask[$idx] = $true
    $pixels[$off + 3] = 0
    if ($x -gt 0) { $n = $idx - 1; if (-not $visited[$n]) { $queue.Enqueue($n) } }
    if ($x -lt ($w - 1)) { $n = $idx + 1; if (-not $visited[$n]) { $queue.Enqueue($n) } }
    if ($y -gt 0) { $n = $idx - $w; if (-not $visited[$n]) { $queue.Enqueue($n) } }
    if ($y -lt ($h - 1)) { $n = $idx + $w; if (-not $visited[$n]) { $queue.Enqueue($n) } }
  }
}

# Soft 1px anti-alias feather on pixels directly touching transparent background
for ($y = 1; $y -lt ($h - 1); $y++) {
  for ($x = 1; $x -lt ($w - 1); $x++) {
    $idx = $y * $w + $x
    if (-not $bgMask[$idx]) {
      $touchesBg = $bgMask[$idx - 1] -or $bgMask[$idx + 1] -or $bgMask[$idx - $w] -or $bgMask[$idx + $w]
      if ($touchesBg) {
        $off = $y * $stride + $x * 4
        $b = $pixels[$off]
        $gVal = $pixels[$off + 1]
        $r = $pixels[$off + 2]
        $lum = ($r + $gVal + $b) / 3.0
        if ($lum -gt 215) {
          $pixels[$off + 3] = [byte][Math]::Max(0, [Math]::Min(255, [int]((255 - $lum) * 6)))
        }
      }
    }
  }
}

# Compute tight bounding box of non-transparent pixels
$minX = $w; $minY = $h; $maxX = 0; $maxY = 0
for ($y = 0; $y -lt $h; $y++) {
  for ($x = 0; $x -lt $w; $x++) {
    $off = $y * $stride + $x * 4
    if ($pixels[$off + 3] -gt 18) {
      if ($x -lt $minX) { $minX = $x }
      if ($x -gt $maxX) { $maxX = $x }
      if ($y -lt $minY) { $minY = $y }
      if ($y -gt $maxY) { $maxY = $y }
    }
  }
}

[System.Runtime.InteropServices.Marshal]::Copy($pixels, 0, $bmpData.Scan0, $totalBytes)
$out.UnlockBits($bmpData)

$pad = 12
$tx = [Math]::Max(0, $minX - $pad)
$ty = [Math]::Max(0, $minY - $pad)
$tw = [Math]::Min($w - $tx, ($maxX - $minX) + 1 + 2 * $pad)
$th = [Math]::Min($h - $ty, ($maxY - $minY) + 1 + 2 * $pad)

$trimRect = New-Object System.Drawing.Rectangle($tx, $ty, $tw, $th)
$trimmed = $out.Clone($trimRect, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
$out.Dispose()

$trimmed.Save($OutputPath, [System.Drawing.Imaging.ImageFormat]::Png)
$trimmed.Dispose()
Write-Output "Cutout saved: $OutputPath (${tw}x${th})"

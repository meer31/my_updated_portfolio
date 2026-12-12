Add-Type -AssemblyName System.Drawing
$bmp = New-Object System.Drawing.Bitmap("public/assets/images/hero_slate.jpg")
Write-Host "Width: $($bmp.Width) Height: $($bmp.Height)"
Write-Host "Top-Left: $($bmp.GetPixel(0,0))"
Write-Host "Top-Right: $($bmp.GetPixel($bmp.Width-1, 0))"
Write-Host "Bottom-Left: $($bmp.GetPixel(0, $bmp.Height-1))"
Write-Host "Bottom-Right: $($bmp.GetPixel($bmp.Width-1, $bmp.Height-1))"
Write-Host "Left-Mid: $($bmp.GetPixel(0, [int]($bmp.Height/2)))"
$bmp.Dispose()

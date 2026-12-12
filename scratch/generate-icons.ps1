Add-Type -AssemblyName System.Drawing

$srcPath = "public\assets\images\about_user.jpg"
$srcImg = [System.Drawing.Image]::FromFile((Resolve-Path $srcPath))

# Tight portrait crop centered on head & upper shoulders (about_user.jpg is square 1024x1024 or similar)
$w = $srcImg.Width
$h = $srcImg.Height
$cropSize = [int]([Math]::Min($w, $h) * 0.72)
$cropX = [int](($w - $cropSize) / 2)
$cropY = [int]($h * 0.03)
if ($cropY + $cropSize -gt $h) { $cropY = $h - $cropSize }

function Save-CircularIcon {
    param([int]$size, [string]$outPath)
    $bmp = New-Object System.Drawing.Bitmap($size, $size, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
    $g.Clear([System.Drawing.Color]::Transparent)

    $path = New-Object System.Drawing.Drawing2D.GraphicsPath
    $path.AddEllipse(0, 0, $size, $size)
    $g.SetClip($path)

    $destRect = New-Object System.Drawing.Rectangle(0, 0, $size, $size)
    $srcRect = New-Object System.Drawing.Rectangle($cropX, $cropY, $cropSize, $cropSize)
    $g.DrawImage($srcImg, $destRect, $srcRect, [System.Drawing.GraphicsUnit]::Pixel)

    # Subtle slate rim for crisp separation on both light and dark Chrome tabs
    $g.ResetClip()
    $penWidth = [Math]::Max(1.0, $size / 28.0)
    $penColor = [System.Drawing.Color]::FromArgb(220, 155, 168, 171)
    $pen = New-Object System.Drawing.Pen($penColor, $penWidth)
    $inset = $penWidth / 2.0
    $g.DrawEllipse($pen, $inset, $inset, $size - $penWidth, $size - $penWidth)

    $bmp.Save($outPath, [System.Drawing.Imaging.ImageFormat]::Png)
    $pen.Dispose()
    $path.Dispose()
    $g.Dispose()
    $bmp.Dispose()
}

function Save-SquareIcon {
    param([int]$size, [string]$outPath)
    $bmp = New-Object System.Drawing.Bitmap($size, $size, [System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality

    $destRect = New-Object System.Drawing.Rectangle(0, 0, $size, $size)
    $srcRect = New-Object System.Drawing.Rectangle($cropX, $cropY, $cropSize, $cropSize)
    $g.DrawImage($srcImg, $destRect, $srcRect, [System.Drawing.GraphicsUnit]::Pixel)

    $bmp.Save($outPath, [System.Drawing.Imaging.ImageFormat]::Png)
    $g.Dispose()
    $bmp.Dispose()
}

$publicDir = (Resolve-Path "public").Path
Save-CircularIcon -size 16 -outPath "$publicDir\favicon-16x16.png"
Save-CircularIcon -size 32 -outPath "$publicDir\favicon-32x32.png"
Save-CircularIcon -size 48 -outPath "$publicDir\icon-48x48.png"
Save-CircularIcon -size 96 -outPath "$publicDir\icon-96x96.png"
Save-CircularIcon -size 144 -outPath "$publicDir\icon-144x144.png"
Save-CircularIcon -size 192 -outPath "$publicDir\icon-192x192.png"
Save-SquareIcon -size 180 -outPath "$publicDir\apple-touch-icon.png"
Save-SquareIcon -size 512 -outPath "$publicDir\icon-512x512.png"

$srcImg.Dispose()
Write-Host "PNG icons generated successfully from $w x $h (crop $cropSize at $cropX,$cropY)."

# Copia imágenes desde la carpeta padre del proyecto al sitio web
$source = "C:\Users\Cash\Desktop\ferretodo_proyecto"
$dest = Join-Path $PSScriptRoot "public\images"

$extensions = @(".jpg", ".jpeg", ".png", ".webp", ".JPG", ".JPEG", ".PNG", ".WEBP")

if (-not (Test-Path $source)) {
    Write-Host "No se encontró: $source"
    exit 1
}

New-Item -ItemType Directory -Force -Path $dest, "$dest\blog", "$dest\gallery" | Out-Null

$files = Get-ChildItem $source -File -Include $extensions -ErrorAction SilentlyContinue
$i = 0
foreach ($f in $files) {
    $i++
    if ($i -eq 1) { Copy-Item $f.FullName (Join-Path $dest "hero.jpg") -Force; continue }
    if ($i -le 5) {
        Copy-Item $f.FullName (Join-Path $dest "blog\img-$i$($f.Extension)") -Force
    } else {
        Copy-Item $f.FullName (Join-Path $dest "gallery\img-$i$($f.Extension)") -Force
    }
}

Write-Host "Listo. Se copiaron $i imágenes. Revisa public\images y renómbralas según README.md"

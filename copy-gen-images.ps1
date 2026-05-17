$brain = "C:\Users\Cash\.gemini\antigravity\brain\e1bd7903-2a39-48b1-bd95-605709b0be20"
$pub   = "C:\Users\Cash\Desktop\ferretodo_proyecto\web\public\images"

New-Item -ItemType Directory -Force -Path "$pub\blog","$pub\gallery" | Out-Null

# Hero
$hero = Join-Path $brain "ferretodo_hero_bg_1779030083064.png"
if (Test-Path $hero) { Copy-Item $hero "$pub\hero.jpg" -Force; Write-Host "hero OK" }

# Blog imgs
$map = @{
  "blog_taladro_1779030107993.png"    = "blog\img-2.png"
  "blog_herramientas_1779031147886.png" = "blog\img-3.png"
  "blog_pintura_1779030877528.png"    = "blog\img-4.png"
  "blog_nivel_1779030985407.png"      = "blog\img-5.png"
}
foreach ($src in $map.Keys) {
  $srcPath = Join-Path $brain $src
  $dstPath = Join-Path $pub $map[$src]
  if (Test-Path $srcPath) {
    Copy-Item $srcPath $dstPath -Force
    Write-Host "Copied: $src -> $($map[$src])"
  } else {
    Write-Host "NOT FOUND: $src"
  }
}
Write-Host "Done."

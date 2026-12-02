param([string]$Output = (Split-Path -Parent (Split-Path -Parent $PSScriptRoot)))
$ErrorActionPreference = 'Stop'
$source = Split-Path -Parent $PSScriptRoot
$files = @('x-vibe-scroll.user.js', 'download-mode.js', 'download-controls.js', 'download-background.js', 'icons', 'LICENSE')
$version = (Select-String -LiteralPath (Join-Path $source 'x-vibe-scroll.user.js') -Pattern '^// @version\s+([\d.]+)$').Matches[0].Groups[1].Value

foreach ($browser in @('firefox', 'chromium')) {
    $manifest = if ($browser -eq 'firefox') { 'manifest.json' } else { 'chromium/manifest.json' }
    $manifestPath = Join-Path $source $manifest
    $config = Get-Content -Raw -LiteralPath $manifestPath | ConvertFrom-Json
    if ($config.version -ne $version) { throw "Manifest version differs from the viewer for $browser" }
    $name = "x-vibe-scroll-$version-$browser"
    $package = Join-Path $Output $name
    New-Item -ItemType Directory -Path $package -Force | Out-Null
    foreach ($file in $files) {
        Copy-Item -LiteralPath (Join-Path $source $file) -Destination $package -Recurse -Force
    }
    Copy-Item -LiteralPath $manifestPath -Destination (Join-Path $package 'manifest.json') -Force
    Compress-Archive -Path (Join-Path $package '*') -DestinationPath (Join-Path $Output "$name.zip") -Force
    Write-Output (Join-Path $Output "$name.zip")
}

# Bundle the standalone Web build, extract it into a new test folder and
# exercise that copy offline. None of these files go into a Douyin package.
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.IO.Compression.FileSystem
$root = (Resolve-Path -LiteralPath (Join-Path $PSScriptRoot '..')).Path
$source = Join-Path $root 'web'
$output = Join-Path $root '随机商店-Web.zip'
$stage = Join-Path $root ('.work/web-' + [guid]::NewGuid().ToString('N'))
$arch = Join-Path $stage 'web.zip'
$copy = Join-Path $stage 'checked'
$previous = $env:WEB_ROOT
[System.IO.Directory]::CreateDirectory($stage) | Out-Null
[System.IO.Compression.ZipFile]::CreateFromDirectory($source,$arch,[System.IO.Compression.CompressionLevel]::Optimal,$false)
[System.IO.Compression.ZipFile]::ExtractToDirectory($arch,$copy)
if (-not (Test-Path -LiteralPath (Join-Path $copy 'index.html'))) {throw 'Missing Web entry'}
foreach ($asset in (Get-ChildItem -LiteralPath $source -File -Recurse)) {
    $relative = [System.IO.Path]::GetRelativePath($source,$asset.FullName)
    $dest = Join-Path $copy $relative
    if ((Get-FileHash -LiteralPath $dest).Hash -ne (Get-FileHash -LiteralPath $asset.FullName).Hash) {
        throw "Archive mismatch $relative"
    }
}
try {
    $env:WEB_ROOT = $copy
    node (Join-Path $root 'qa/web.mjs')
    if ($LASTEXITCODE -ne 0) {throw 'Web regression failed'}
    Copy-Item -LiteralPath $arch -Destination $output -Force
    Get-FileHash -LiteralPath $output | Format-List
} finally {
    $env:WEB_ROOT = $previous
}

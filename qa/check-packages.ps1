$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.IO.Compression.FileSystem
$root = (Resolve-Path -LiteralPath (Join-Path $PSScriptRoot '..')).Path
$builtManifest = Join-Path $root 'qa/output/package/files.json'
if (Test-Path -LiteralPath $builtManifest) {
    $manifest = Get-Content -LiteralPath $builtManifest -Raw | ConvertFrom-Json
} else {
    # A fresh clone includes the release checksums but no local CLI logs.
    $summary = Get-Content -LiteralPath (Join-Path $root 'docs/verification.json') -Raw | ConvertFrom-Json
    $manifest = $summary.packages
}
if (@($manifest).Count -ne 2) {throw 'Expected mobile and PC package records'}
foreach ($record in $manifest) {
    $path = Join-Path (Join-Path $root '发布') $record.filename
    if ((Get-FileHash -LiteralPath $path).Hash -ne $record.sha256) {throw "ZIP hash mismatch $path"}
    $pc = $record.filename.Contains('电脑端')
    $folder = if ($pc) {'pc'} else {'mobile'}
    $count = if ($pc) {56} else {895}
    $zip = [IO.Compression.ZipFile]::OpenRead($path)
    try {
        $names = $zip.Entries.FullName
        foreach ($file in @('game.js','game.json','project.config.json','assets/flip.mp3','fonts/Shop.ttf','assets/night.jpg','assets/title.png')) {
            if ($file -notin $names) {throw "Missing $file"}
        }
        if (($names | Sort-Object -Unique).Count -ne $names.Count) {throw 'Duplicate filenames'}
        foreach ($name in $names) {
            if ($name -match '(^/|^\w:|(^|/)\.\./|^\.work|^qa/|^node_modules/|\.jpg\.zip$)') {throw "Unexpected path $name"}
        }
        for ($i = 0; $i -lt $count; $i++) {
            $key = if ($pc) {"fashion/sheets/$i.png"} else {"assets/items/$i.png"}
            $entry = $zip.GetEntry($key)
            if ($null -eq $entry) {throw "No texture at $key"}
            $source = Join-Path (Join-Path $root $folder) $key
            $stream = $entry.Open()
            try {
                if ((Get-FileHash -InputStream $stream).Hash -ne (Get-FileHash -LiteralPath $source).Hash) {
                    throw "Unexpected texture data at $key"
                }
            } finally { $stream.Dispose() }
        }
        Write-Output "$($record.filename) $($names.Count) files, $count textures checked, SHA256 $($record.sha256)"
    } finally { $zip.Dispose() }
}

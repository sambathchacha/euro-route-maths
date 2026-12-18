# Windows 11 + PowerShell 7. Par défaut, métadonnées seules.
[CmdletBinding()]
param(
  [string]$Destination = 'D:\EuroRoute-V7\V7.4_Urbain',
  [string[]]$Id,
  [switch]$Download, [switch]$Offline, [string]$AtlasSource,
  [long]$MaxMiB = 1024
)
$ErrorActionPreference = 'Stop'
$agent = 'EuroRouteMaths-V7/1.0 (private asset inventory)'
$root = [IO.Path]::GetFullPath($Destination)
$repo = Split-Path $PSScriptRoot
if ($root -eq $repo -or $root.StartsWith($repo + [IO.Path]::DirectorySeparatorChar, [StringComparison]::OrdinalIgnoreCase)) {
  throw 'Choisir une destination hors du dépôt.'
}
if ($PSVersionTable.PSVersion.Major -lt 7 -or $MaxMiB -lt 1) { throw 'PowerShell 7 et plafond positif requis.' }
$catalog = Get-Content (Join-Path $PSScriptRoot 'collecte-v74.json') -Raw | ConvertFrom-Json
foreach ($key in $Id) { if ($key -notin $catalog.id) { throw "ID exclu ou inconnu : $key" } }
$selected = @($catalog | Where-Object { !$Id -or $_.id -in $Id })
$jobs = [Collections.Generic.List[object]]::new()
function Add-AssetFile($asset, [string]$name, [uri]$url, [long]$bytes, [string]$md5, [string]$sha) {
  if (!$url -or $url.Scheme -ne 'https' -or $url.Host -notin @('dl.polyhaven.org','dl.polyhaven.com','ambientcg.com','download.ambientcg.com','acg-download.struffelproductions.com') -or $bytes -le 0) {
    throw "Origine ou taille non vérifiable : $url"
  }
  $name = [uri]::UnescapeDataString($name) -replace '^\./',''
  if ($name -notmatch '^[a-zA-Z0-9_. /-]+$' -or ($name.Split('/') | Where-Object { $_ -match '^\.|[. ]$|^$' })) {
    throw "Chemin refusé : $name"
  }
  if (($md5 -and $md5 -notmatch '^[a-f0-9]{32}$') -or ($sha -and $sha -notmatch '^[a-f0-9]{64}$')) { throw 'Empreinte invalide' }
  if ($asset.kind -ne 'zip' -and !$md5 -and !$sha) { throw "Empreinte source absente : $name" }
  $relative = "PBR/$($asset.id)/$name"
  if ($relative -in $jobs.path) { throw "Doublon : $relative" }
  $jobs.Add([pscustomobject]@{path=$relative; source=$asset.source; url=$url.AbsoluteUri; bytes=$bytes; md5=$md5; sha256=$sha})
}
function Add-PolyFile($asset, $record, $name) {
  if (!$record.url) { throw "Variante 1K manquante pour $($asset.id)" }
  if (!$name) { $name = ([uri]$record.url).Segments[-1] }
  Add-AssetFile $asset $name $record.url $record.size $record.md5 $record.sha256
}
function Resolve-Asset($asset) {
  $key = $asset.id
  if ($key -notmatch '^[a-z0-9_]+$') { throw 'ID invalide' }
  if ($asset.kind -eq 'zip') {
    $api = "https://ambientcg.com/api/v2/full_json?id=$key&include=downloadData"
    $data = Invoke-RestMethod -Uri $api -UserAgent $agent -TimeoutSec 45
    $a = $data.foundAssets | Where-Object assetId -CEQ $key
    $file = $key + '_1K-JPG.zip'
    $z = @($a.downloadFolders.default.downloadFiletypeCategories.zip.downloads | Where-Object fileName -CEQ $file)
    if ($z.Count -ne 1) { throw "ZIP 1K absent : $key" }
    $z = $z[0]
    $asset | Add-Member NoteProperty evidence $api
    $size = $z.fileSize
    if (!$size) { $size = $z.size }
    $url = $z.downloadLink
    if (!$url -or $url -notlike 'https://*') { $url = $z.fullDownloadPath }
    if (!$url -or $url -notlike 'https://*') { throw "Lien officiel absent : $key" }
    if (!$z.md5 -and !$z.sha256) { Write-Warning "$file : SHA-256 local seulement, vérifier la provenance." }
    Add-AssetFile $asset $file $url $size $z.md5 $z.sha256
    return
  }
  $api = "https://api.polyhaven.com/files/$key"
  $asset | Add-Member NoteProperty evidence $api
  $data = Invoke-RestMethod -Uri $api -UserAgent $agent -TimeoutSec 45

  foreach ($map in 'Diffuse','nor_gl','Rough','Metal') {
    if ($map -eq 'Metal' -and (!$asset.metal -or !$data.Metal)) { continue }
    $v = $data.$map.'1k'
    if ($v.jpg) { Add-PolyFile $asset $v.jpg } else { Add-PolyFile $asset $v.png }
  }
}
function Test-Image($path) {
  Add-Type -AssemblyName System.Drawing
  $img=[Drawing.Bitmap]::new($path)
  try {
    if ([Math]::Max($img.Width,$img.Height) -ne 1024) { throw "Dimensions hors 1K : $path" }
    [void]$img.GetPixel(($img.Width-1),($img.Height-1))
  } finally { $img.Dispose() }
}
function Check-File($item, $path) {
  if ((Get-Item -LiteralPath $path).Length -ne $item.bytes) { throw "Taille incorrecte : $path" }
  if ($item.md5 -and (Get-FileHash -LiteralPath $path -Algorithm MD5).Hash -ne $item.md5) { throw "MD5 incorrect : $path" }
  if ($IsWindows -and $item.path -match '\.(jpg|png)$') { Test-Image $path }
  $hash = (Get-FileHash -LiteralPath $path -Algorithm SHA256).Hash
  if ($item.sha256 -and $hash -ne $item.sha256) { throw "SHA-256 incorrect : $path" }
  if ($item.path.EndsWith('.zip')) {
    $zip = [IO.Compression.ZipFile]::OpenRead($path)
    try {
      if (!($zip.Entries | Where-Object FullName -Match '\.jpg$')) { throw "ZIP sans JPG : $path" }
      foreach ($entry in $zip.Entries) {
        $stream = $entry.Open()
        try { $stream.CopyTo([IO.Stream]::Null) } finally { $stream.Dispose() }
      }
    } finally { $zip.Dispose() }
  }
  return $hash
}
function Save-Asset($item) {
  $path = Join-Path $root $item.path
  $temp = "$path.part"
  $receipt = "$path.sha256"
  [void][IO.Directory]::CreateDirectory((Split-Path $path))
  if (Test-Path -LiteralPath $receipt) {
    $prior = (Get-Content -LiteralPath $receipt -Raw).Trim()
    if ($prior -notmatch '^[a-f0-9]{64}$' -or ($item.sha256 -and $prior -ne $item.sha256)) { throw "Empreinte locale incompatible : $path" }
    $item.sha256 = $prior
  }
  if (!(Test-Path -LiteralPath $path)) {
    if (!(Test-Path -LiteralPath $temp) -or (Get-Item -LiteralPath $temp).Length -lt $item.bytes) {
      & curl.exe --max-filesize $item.bytes --fail --location --proto '=https' --proto-redir '=https' --retry 3 --connect-timeout 30 --speed-limit 100 --speed-time 90 --user-agent $agent --continue-at - --output $temp $item.url
      if ($LASTEXITCODE -ne 0) { throw "Transfert incomplet, relancer pour reprendre : $temp" }
    }
    $item.sha256 = Check-File $item $temp
    [IO.File]::Move($temp,$path)
  } else { $item.sha256 = Check-File $item $path }
  [IO.File]::WriteAllText($receipt,$item.sha256)
}
# Aucune requête au point de téléchargement Sketchfab, même avec -Download.
function Inspect-Model($asset) {
  $api = "https://api.sketchfab.com/v3/models/$($asset.uid)"
  $m = Invoke-RestMethod $api -UserAgent $agent -TimeoutSec 30
  if ($m.uid -cne $asset.uid) { throw 'UID différent' }
  $asset.author = $m.user.displayName ?? $m.user.username
  $asset.license = $m.license
  $asset.triangles = $m.archives.gltf.triangleCount ?? $m.faceCount
  $asset.downloadable = $m.isDownloadable
  $asset.formats = $m.archives
  $asset.bytes = $m.archives.source.size
  $asset.textures = $m.textureCount ?? $m.archives.gltf.textureCount
  $asset | Add-Member NoteProperty title $m.name
  $asset | Add-Member NoteProperty evidence $api
  $asset | Add-Member NoteProperty credit "$($m.name) — $($asset.author) — $($asset.source) — $($m.license.url)"
  if ($null -eq $m.isDownloadable) { return 'unknown' }
  if (!$m.isDownloadable) { return 'unavailable' }
  if (!$m.license.url -or !$asset.author) { return 'unknown' }
  if ($m.license.url -notmatch '^https?://creativecommons\.org/(publicdomain/zero/1\.0|licenses/by/(1\.0|2\.0|2\.5|3\.0|4\.0))/?$') { return 'excluded' }
  return 'manual-rights-check'
}
function Inspect-Atlas($asset) {
  $dir = Join-Path $root Atlas
  $files = @(foreach ($folder in @($dir,$AtlasSource) | Where-Object { $_ } | Select-Object -Unique) {
    Get-ChildItem -LiteralPath $folder -File | Where-Object {
      $_.BaseName -match ('^'+$asset.id+'($|[_. -])') -and $_.Extension -match '^\.(jpg|jpeg|png|webp)$'
    }
  })
  if (!$files.Count) { return 'missing' }
  $hashes = @($files | Get-FileHash | Select-Object -ExpandProperty Hash -Unique)
  if ($hashes.Count -ne 1) { throw 'Plusieurs variantes, sélectionner un original' }
  $file = $files[0]
  $hash = $hashes[0]
  if ($asset.sha256 -and $hash -ne $asset.sha256) { throw 'Original différent du relevé Drive' }
  if (!$asset.sha256 -or $IsWindows) {
    if (!$IsWindows) { throw 'Contrôle des nouveaux atlas sous Windows' }
    Add-Type -AssemblyName System.Drawing
    $im = [Drawing.Bitmap]::new($file.FullName)
    try {
      $alpha = [Drawing.Image]::IsAlphaPixelFormat($im.PixelFormat)
      $transparent = $false
      $visible = $false
      if ($asset.id -eq 'atlas_balcony_railing') {
        if (!$alpha) { throw 'Canal alpha absent' }
        :scan for ($y=0; $y -lt $im.Height; $y++) {
          for ($x=0; $x -lt $im.Width; $x++) {
            $a = $im.GetPixel($x,$y).A
            if ($a -lt 255) { $transparent=$true }
            if ($a -gt 0) { $visible=$true }
            if ($transparent -and $visible) { break scan }
          }
        }
        if (!$transparent -or !$visible) { throw 'Alpha inutilisable' }
      }
      $asset | Add-Member -Force -NotePropertyMembers @{
        width=$im.Width; height=$im.Height; alpha=$alpha; format=$im.RawFormat.ToString()
      }
    } finally { $im.Dispose() }
  }
  $asset | Add-Member -Force -NotePropertyMembers @{sha256=$hash; bytes=$file.Length; file=$file.Name}
  $dest = Join-Path $dir $file.Name
  if (!(Test-Path -LiteralPath $dest)) {
    if (!$Download) { return 'planned' }
    [IO.File]::Copy($file.FullName,$dest,$false)
    if ((Get-FileHash -LiteralPath $dest).Hash -ne $hash) { throw 'Copie invalide' }
  }
  return 'verified'
}
function Select-Maps($item,$asset) {
  $zip = [IO.Compression.ZipFile]::OpenRead((Join-Path $root $item.path))
  try {
    foreach ($map in 'Color','NormalGL','Roughness','Metalness') {
      if ($map -eq 'Metalness' -and !$asset.metal) { continue }
      $entries = @($zip.Entries | Where-Object Name -Match "_$map\.jpg$")
      if (!$entries.Count -and $map -eq 'Metalness') { continue }
      if ($entries.Count -ne 1 -or $entries[0].Length -gt 16MB) { throw "Carte absente ou ambiguë : $map" }
      $dst = Join-Path $root "PBR/$($asset.id)/$map.jpg"
      $stream = $entries[0].Open()
      try { $expected=(Get-FileHash -InputStream $stream).Hash } finally { $stream.Dispose() }
      if (!(Test-Path -LiteralPath $dst)) {
        [IO.Compression.ZipFileExtensions]::ExtractToFile($entries[0],"$dst.part",$true)
        if ($IsWindows) { Test-Image "$dst.part" }
        [IO.File]::Move("$dst.part",$dst)
      }
      if ((Get-FileHash -LiteralPath $dst).Hash -ne $expected) { throw "Carte altérée : $map" }
    }
  } finally { $zip.Dispose() }
}
if ($Offline -and $Download) { throw 'Mode hors ligne sans téléchargement uniquement' }
foreach ($d in 'Reports','Models','PBR','Atlas') { [void][IO.Directory]::CreateDirectory((Join-Path $root $d)) }
$left = $MaxMiB * 1MB
foreach ($asset in $selected) {
  $before=$jobs.Count
  try {
    if ($asset.kind -eq 'atlas') { $asset.status=Inspect-Atlas $asset; continue }
    if ($asset.status -eq 'reuse' -or $Offline) { continue }
    if ($asset.kind -eq 'model') { $asset.status=Inspect-Model $asset; continue }
    if ($asset.kind -notin 'zip','pbr' -or $asset.license -ne 'CC0-1.0') { throw 'Source non admise' }
    Resolve-Asset $asset
    $batch=@($jobs | Select-Object -Skip $before)
    $asset.status='planned'
    if (!$Download) { continue }
    $need=0L
    foreach ($j in $batch) {
      if (!(Test-Path -LiteralPath (Join-Path $root $j.path))) { $need+=$j.bytes }
    }
    if ($need -gt $left) { $asset.status='limit'; continue }
    $left-=$need
    foreach ($j in $batch) {
      Save-Asset $j
      if ($asset.kind -eq 'zip') { Select-Maps $j $asset }
    }
    $asset.status='verified'
  } catch {
    $asset.status='check'
    $asset | Add-Member NoteProperty issue $_.Exception.Message
    Write-Warning "$($asset.id) : $($_.Exception.Message)"
  }
}
$manual=@($selected | Where-Object { $_.kind -in 'atlas','model' -or $_.status -notin 'verified','reuse','planned' } | ForEach-Object id)
$duplicates=@(@($selected)+@($jobs) | Where-Object sha256 | Group-Object sha256 | Where-Object Count -GT 1 | ForEach-Object Name)
$result=[ordered]@{utc=[DateTime]::UtcNow; download=[bool]$Download; assets=$selected; files=$jobs.ToArray(); manual=$manual; duplicates=$duplicates}
$report=Join-Path $root ("Reports/inventory-"+(Get-Date -Format 'yyyyMMdd-HHmmss-fff')+'.json')
$result | ConvertTo-Json -Depth 15 | Set-Content -LiteralPath $report -Encoding utf8
$selected | Format-Table id,status
Write-Host $report
if ($duplicates.Count -or 'check' -in $selected.status) { throw 'Contrôles incomplets, voir le rapport.' }

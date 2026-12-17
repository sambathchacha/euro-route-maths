# Windows 11 + PowerShell 7. Par défaut, métadonnées seules.
[CmdletBinding()]
param(
  [string]$Destination = (Join-Path $HOME 'EuroRoute-V7'),
  [string[]]$Id,
  [switch]$Download,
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
$catalog = Get-Content (Join-Path $PSScriptRoot 'collecte-v7.json') -Raw | ConvertFrom-Json
foreach ($key in $Id) { if ($key -notin $catalog.id) { throw "ID exclu ou inconnu : $key" } }
$selected = @($catalog | Where-Object { !$Id -or $_.id -in $Id })
Write-Host 'Sources : Poly Haven (https://polyhaven.com) et ambientCG (https://ambientcg.com) — CC0.'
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
  $relative = "$($asset.group)/$($asset.id)/$name"
  if ($relative -in $jobs.path) { throw "Doublon : $relative" }
  $jobs.Add([pscustomobject]@{path=$relative; source=$asset.source; url=$url.AbsoluteUri; bytes=$bytes; md5=$md5; sha256=$sha})
}
function Add-PolyFile($asset, $record, $name) {
  if (!$record.url) { throw "Variante 2K manquante pour $($asset.id)" }
  if (!$name) { $name = ([uri]$record.url).Segments[-1] }
  Add-AssetFile $asset $name $record.url $record.size $record.md5 $record.sha256
  foreach ($dep in $record.include.psobject.Properties) {
    Add-PolyFile $asset $dep.Value $dep.Name
  }
}
function Resolve-Asset($asset) {
  $key = $asset.id
  if ($key -notmatch '^[a-z0-9_]+$' -or $asset.group -notin @('Commun','Scandinavie')) { throw 'Manifeste invalide' }
  if ($asset.kind -eq 'zip') {
    $api = "https://ambientcg.com/api/v2/full_json?id=$key&include=downloadData"
    $data = Invoke-RestMethod -Uri $api -UserAgent $agent -TimeoutSec 45
    $a = $data.foundAssets | Where-Object assetId -CEQ $key
    $file = $key + '_2K-JPG.zip'
    $z = @($a.downloadFolders.default.downloadFiletypeCategories.zip.downloads | Where-Object fileName -CEQ $file)
    if ($z.Count -ne 1) { throw "ZIP 2K absent : $key" }
    $z = $z[0]
    $size = $z.fileSize
    if (!$size) { $size = $z.size }
    $url = $z.downloadLink
    if (!$url -or $url -notlike 'https://*') { $url = $z.fullDownloadPath }
    if (!$url -or $url -notlike 'https://*') { throw "Lien officiel absent : $key" }
    if (!$z.md5 -and !$z.sha256) { Write-Warning "$file : SHA-256 local seulement, vérifier la provenance." }
    Add-AssetFile $asset $file $url $size $z.md5 $z.sha256
    return
  }
  $data = Invoke-RestMethod -Uri "https://api.polyhaven.com/files/$key" -UserAgent $agent -TimeoutSec 45
  switch ($asset.kind) {
    'hdri' { Add-PolyFile $asset $data.hdri.'2k'.hdr }
    'pbr' {
      foreach ($map in 'Diffuse','nor_gl','Rough') {
        $v = $data.$map.'2k'
        if ($v.png) { Add-PolyFile $asset $v.png } else { Add-PolyFile $asset $v.jpg }
      }
    }
    'gltf' {
      $v = $data.gltf.'2k'.gltf
      if (!$v.include) { throw "Dépendances glTF non listées : $key" }
      Add-PolyFile $asset $v
    }
    default { throw 'Type non autorisé' }
  }
}
function Check-File($item, $path) {
  if ((Get-Item -LiteralPath $path).Length -ne $item.bytes) { throw "Taille incorrecte : $path" }
  if ($item.md5 -and (Get-FileHash -LiteralPath $path -Algorithm MD5).Hash -ne $item.md5) { throw "MD5 incorrect : $path" }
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
      & curl.exe --fail --location --proto '=https' --proto-redir '=https' --retry 3 --connect-timeout 30 --speed-limit 100 --speed-time 90 --user-agent $agent --continue-at - --output $temp $item.url
      if ($LASTEXITCODE -ne 0) { throw "Transfert incomplet, relancer pour reprendre : $temp" }
    }
    $item.sha256 = Check-File $item $temp
    [IO.File]::Move($temp,$path)
  } else { $item.sha256 = Check-File $item $path }
  [IO.File]::WriteAllText($receipt,$item.sha256)
}
foreach ($asset in $selected) {
  Write-Host "Métadonnées $($asset.source)"
  Resolve-Asset $asset
}
$sum = ($jobs | Measure-Object bytes -Sum).Sum
$jobs | Format-Table path,bytes
Write-Host "$sum octets pour $($jobs.Count) fichiers. Plafond : $MaxMiB Mio."
if (!$Download) { return }
if ($sum -gt $MaxMiB * 1MB) { throw 'Plafond dépassé. Réduire la sélection avec -Id.' }
foreach ($job in $jobs) { Save-Asset $job }
foreach ($job in $jobs | Where-Object path -Like '*.gltf') {
  $model = Get-Content -LiteralPath (Join-Path $root $job.path) -Raw | ConvertFrom-Json
  if (!$model.meshes -or !$model.textures) { throw "Modèle sans maillage ou textures : $($job.path)" }
  foreach ($ref in @($model.buffers) + @($model.images)) {
    if (!$ref.uri -or $ref.uri -like 'data:*') { continue }
    $rel = [uri]::UnescapeDataString($ref.uri) -replace '^\./',''
    $dir = $job.path.Substring(0,$job.path.LastIndexOf('/'))
    if ("$dir/$rel" -cnotin $jobs.path) { throw "Dépendance non validée : $rel" }
  }
}
$report = Join-Path $root ("controles-" + (Get-Date -Format 'yyyyMMdd-HHmmss-fff') + '.json')
ConvertTo-Json -InputObject $jobs.ToArray() | Set-Content -LiteralPath $report -Encoding utf8
Write-Host "Contrôles terminés : $report"

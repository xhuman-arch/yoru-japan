$ErrorActionPreference = 'Stop'

$root = Split-Path -Parent $PSScriptRoot
$imageDir = Join-Path $root 'public\images\remote'
New-Item -ItemType Directory -Force -Path $imageDir | Out-Null

$sourceFiles = @(
  (Join-Path $root 'src\data\index.ts'),
  (Join-Path $root 'src\data\highlights.ts'),
  (Join-Path $root 'src\components\home\index.tsx'),
  (Join-Path $root 'src\app\about\page.tsx'),
  (Join-Path $root 'src\app\destinations\page.tsx'),
  (Join-Path $root 'src\app\auth\login\page.tsx'),
  (Join-Path $root 'src\app\auth\register\page.tsx'),
  (Join-Path $root 'src\app\sustainability\page.tsx')
)

$content = ($sourceFiles | ForEach-Object { Get-Content -Raw -LiteralPath $_ }) -join "`n"
$ids = [regex]::Matches($content, 'photo-[a-zA-Z0-9-]+') | ForEach-Object Value | Sort-Object -Unique

foreach ($id in $ids) {
  $destination = Join-Path $imageDir "$id.jpg"
  if (-not (Test-Path -LiteralPath $destination)) {
    $url = "https://images.unsplash.com/${id}?auto=format&fit=max&w=2800&q=90"
    try {
      & curl.exe -sS -f -L -A 'Mozilla/5.0' $url -o $destination
      if ($LASTEXITCODE -ne 0) { throw "curl failed with code $LASTEXITCODE" }
    } catch {
      Write-Warning "Skipped unavailable image: $id"
      if (Test-Path -LiteralPath $destination) { Remove-Item -LiteralPath $destination }
    }
  }
}

$avatarIds = [regex]::Matches($content, 'pravatar\.cc/(?:150|200)\?img=(\d+)') |
  ForEach-Object { $_.Groups[1].Value } | Sort-Object -Unique

foreach ($avatarId in $avatarIds) {
  $destination = Join-Path $imageDir "avatar-$avatarId.jpg"
  if (-not (Test-Path -LiteralPath $destination)) {
    Invoke-WebRequest -Uri "https://i.pravatar.cc/400?img=$avatarId" -OutFile $destination
  }
}

Write-Output "Downloaded $($ids.Count) travel images and $($avatarIds.Count) avatars."

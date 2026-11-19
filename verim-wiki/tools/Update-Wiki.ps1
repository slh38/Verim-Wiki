<#
.SYNOPSIS
  Wiki'yi uçtan uca günceller: şema çıkarımı -> kolon profili -> sayfa üretimi -> (isteğe bağlı) site derleme.
  Tüm veritabanı işlemleri SALT OKUNURDUR.

.EXAMPLE
  $env:VERIM_TEST_SQL_PASSWORD = '...'
  .\tools\Update-Wiki.ps1                       # her şey
  .\tools\Update-Wiki.ps1 -Keys test-verim3     # tek kaynak yeniden çekilir, sayfalar hepsi için üretilir
  .\tools\Update-Wiki.ps1 -SkipExtract          # sadece notlar değişti: sayfaları yeniden üret
  .\tools\Update-Wiki.ps1 -Serve                # sonunda siteyi http://127.0.0.1:8000 adresinde aç
#>
[CmdletBinding()]
param(
    [string[]]$Keys,
    [switch]$SkipExtract,
    [switch]$SkipProfile,
    [switch]$Serve
)
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$py = Join-Path $root '.venv\Scripts\python.exe'
Push-Location $root
try {
    if (-not $SkipExtract) {
        Write-Host '== 1/3 Şema çıkarımı' -ForegroundColor Cyan
        if ($Keys) { & (Join-Path $PSScriptRoot 'Export-VerimSchema.ps1') -Keys $Keys } else { & (Join-Path $PSScriptRoot 'Export-VerimSchema.ps1') }
    }
    if (-not $SkipExtract -and -not $SkipProfile) {
        Write-Host '== 2/3 Kolon profili' -ForegroundColor Cyan
        & $py -I tools\profile_columns.py @Keys
        if ($LASTEXITCODE) { throw 'profile_columns.py hata verdi' }
    }
    Write-Host '== 3/3 Sayfa üretimi' -ForegroundColor Cyan
    & $py -I tools\build_wiki.py
    if ($LASTEXITCODE) { throw 'build_wiki.py hata verdi' }
    if ($Serve) { & (Join-Path $root '.venv\Scripts\mkdocs.exe') serve }
} finally { Pop-Location }

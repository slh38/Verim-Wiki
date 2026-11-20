<#
.SYNOPSIS
  (Geliştirici) Müşteriye götürülecek kurulum paketini üretir: api\dagitim\VerimRapor-<tarih>.zip
  İçerik: uygulama\ (tek klasör, sunucuda .NET kurulumu gerektirmez), Kur.ps1, Kaldir.ps1, salt-okur-kullanici.sql, KURULUM.md
#>
$ErrorActionPreference = 'Stop'
$api = Split-Path $PSScriptRoot -Parent
$surum = Get-Date -Format 'yyyyMMdd-HHmm'
$hedef = Join-Path $api "dagitim\VerimRapor-$surum"

Write-Host '== Web arayüzü derleniyor'
Push-Location (Join-Path $api 'web')
try { npm run build; if ($LASTEXITCODE) { throw 'npm run build başarısız' } } finally { Pop-Location }

Write-Host '== API yayımlanıyor (win-x64, kendi içinde)'
dotnet publish (Join-Path $api 'src\VerimApi\VerimApi.csproj') -c Release -r win-x64 --self-contained true -p:DebugType=none -o (Join-Path $hedef 'uygulama')
if ($LASTEXITCODE) { throw 'dotnet publish başarısız' }
# Geliştirme ayarı pakete girmez (parolasız giriş vb.).
Remove-Item (Join-Path $hedef 'uygulama\appsettings.Development.json') -ErrorAction SilentlyContinue

Copy-Item (Join-Path $PSScriptRoot 'Kur.ps1'), (Join-Path $PSScriptRoot 'Kaldir.ps1'), (Join-Path $PSScriptRoot 'salt-okur-kullanici.sql'), (Join-Path $PSScriptRoot 'KURULUM.md') $hedef
Compress-Archive -Path "$hedef\*" -DestinationPath "$hedef.zip" -Force
Write-Host "Paket: $hedef.zip"

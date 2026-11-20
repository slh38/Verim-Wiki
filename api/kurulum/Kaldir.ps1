<#
.SYNOPSIS
  Verim Rapor hizmetini kaldırır. Ayarlar, loglar, SQL kullanıcısı ve sertifika bilerek bırakılır;
  ayarları, logları ve sertifikayı da silmek için -Tamamen verin.
  SQL kullanıcısı her durumda elle silinir: DROP LOGIN [verim_rapor]
#>
[CmdletBinding()]
param([string]$Klasor = "$env:ProgramFiles\VerimRapor", [switch]$Tamamen)
$ErrorActionPreference = 'Stop'
$Hizmet = 'VerimRapor'
$h = Get-Service $Hizmet -ErrorAction SilentlyContinue
if ($h) {
    if ($h.Status -ne 'Stopped') { Stop-Service $Hizmet -Force }
    sc.exe delete $Hizmet | Out-Null
    Write-Host 'Hizmet kaldırıldı.'
}
Get-NetFirewallRule -DisplayName 'Verim Rapor' -ErrorAction SilentlyContinue | Remove-NetFirewallRule
if (Test-Path $Klasor) { Remove-Item $Klasor -Recurse -Force; Write-Host "Silindi: $Klasor" }
if ($Tamamen) {
    Remove-Item (Join-Path $env:ProgramData 'VerimRapor') -Recurse -Force -ErrorAction SilentlyContinue
    Get-ChildItem Cert:\LocalMachine\My | Where-Object FriendlyName -eq 'VerimRapor' | Remove-Item
    Write-Host 'Ayarlar, loglar ve sertifika silindi. SQL kullanıcısını SSMS''te DROP LOGIN ile silin.'
}

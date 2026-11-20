<#
.SYNOPSIS
  Verim Rapor'u müşteri sunucusuna Windows hizmeti olarak kurar ya da günceller.

.DESCRIPTION
  Yönetici PowerShell'de, paket klasörünün içinden çalıştırın:
    powershell -ExecutionPolicy Bypass -File .\Kur.ps1 -SqlSunucu ".\SQLEXPRESS"

  Yaptıkları (her adım tekrar çalıştırılabilir; ikinci çalıştırma = güncelleme):
   1. Hizmet varsa durdurur, dosyaları kurulum klasörüne kopyalar.
   2. SQL'de salt okunur kullanıcıyı açar (yalnız okuma izni; bkz. salt-okur-kullanici.sql).
   3. HTTPS sertifikası yoksa bu sunucu adına 5 yıllık sertifika üretir.
   4. Ayarları C:\ProgramData\VerimRapor\ayarlar.json'a yazar (yalnız yöneticiler ve hizmet okur).
      Güncellemede mevcut ayarlar ve oturum anahtarı korunur.
   5. Hizmeti "NT SERVICE\VerimRapor" hesabıyla, otomatik başlayan ve çökerse yeniden başlayan biçimde kurar.
   6. Güvenlik duvarında portu yerel ağa açar, hizmeti başlatıp /saglik ile denetler.

.PARAMETER SqlSunucu
  Verim'in SQL Server örneği (ör. ".\SQLEXPRESS", "SUNUCU\JOKER", "192.168.1.10,1433").
.PARAMETER SqlKullanici
  Açılacak salt okunur SQL kullanıcısı. Varsayılan verim_rapor.
.PARAMETER SqlParola
  O kullanıcının parolası. Verilmezse güçlü bir parola üretilir (yalnız ayarlar.json'a yazılır).
.PARAMETER SqlYonetici
  Kullanıcıyı açmak için SQL yöneticisi (ör. sa). Verilmezse bu Windows oturumuyla bağlanılır.
.PARAMETER KullaniciAcma
  SQL kullanıcısı zaten açıksa bu adımı atlar (SqlParola o zaman zorunlu).
.PARAMETER Port
  HTTPS portu. Varsayılan 8443 (443 başka bir uygulamada olabilir).
.PARAMETER Klasor
  Kurulum klasörü. Varsayılan C:\Program Files\VerimRapor.
.PARAMETER VeritabaniKalibi
  Firma veritabanı adı; {0} = Firma_ID. Varsayılan Verim_{0}.
#>
[CmdletBinding()]
param(
    [Parameter(Mandatory = $true)][string]$SqlSunucu,
    [string]$SqlKullanici = 'verim_rapor',
    [string]$SqlParola,
    [string]$SqlYonetici,
    [switch]$KullaniciAcma,
    [int]$Port = 8443,
    [string]$Klasor = "$env:ProgramFiles\VerimRapor",
    [string]$VeritabaniKalibi = 'Verim_{0}'
)

$ErrorActionPreference = 'Stop'
$Hizmet = 'VerimRapor'
$HizmetHesabi = "NT SERVICE\$Hizmet"
$AyarKlasoru = Join-Path $env:ProgramData 'VerimRapor'
$AyarDosyasi = Join-Path $AyarKlasoru 'ayarlar.json'
$Kaynak = $PSScriptRoot

function Adim($m) { Write-Host "`n== $m" -ForegroundColor Cyan }
function Tamam($m) { Write-Host "   $m" -ForegroundColor Green }

function RastgeleMetin([int]$uzunluk) {
    $harfler = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!#%*+-_'.ToCharArray()
    $rng = [System.Security.Cryptography.RandomNumberGenerator]::Create()
    $b = New-Object byte[] $uzunluk; $rng.GetBytes($b)
    -join ($b | ForEach-Object { $harfler[$_ % $harfler.Length] })
}

function SqlBaglanti([string]$veritabani, [string]$kullanici, [string]$parola) {
    $sb = New-Object System.Data.SqlClient.SqlConnectionStringBuilder
    $sb['Data Source'] = $SqlSunucu; $sb['Initial Catalog'] = $veritabani; $sb['Application Name'] = 'VerimRapor'
    if ($kullanici) { $sb['User ID'] = $kullanici; $sb['Password'] = $parola } else { $sb['Integrated Security'] = $true }
    $sb.ConnectionString
}

function SqlCalistir([string]$baglanti, [string]$sql, [hashtable]$p = @{}) {
    $c = New-Object System.Data.SqlClient.SqlConnection $baglanti
    $c.Open()
    try {
        $k = $c.CreateCommand(); $k.CommandText = $sql
        foreach ($ad in $p.Keys) { [void]$k.Parameters.AddWithValue($ad, $p[$ad]) }
        $k.ExecuteScalar()
    } finally { $c.Dispose() }
}

# ---------------------------------------------------------------- 0. Ön kontrol
$yonetici = ([Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)
if (-not $yonetici) { throw 'Bu betik yönetici olarak çalıştırılmalı (PowerShell > Yönetici olarak çalıştır).' }
if (-not (Test-Path (Join-Path $Kaynak 'uygulama\VerimApi.exe'))) { throw "Paket eksik: $Kaynak\uygulama\VerimApi.exe bulunamadı." }
if ($KullaniciAcma -and -not $SqlParola) { throw '-KullaniciAcma ile -SqlParola da verilmeli.' }
$SqlYoneticiParola = $null
if ($SqlYonetici) {
    $gp = Read-Host "SQL yöneticisi '$SqlYonetici' parolası" -AsSecureString
    $SqlYoneticiParola = [Runtime.InteropServices.Marshal]::PtrToStringBSTR([Runtime.InteropServices.Marshal]::SecureStringToBSTR($gp))
}

$eski = $null
if (Test-Path $AyarDosyasi) { $eski = Get-Content $AyarDosyasi -Raw -Encoding UTF8 | ConvertFrom-Json }

# ---------------------------------------------------------------- 1. Dosyalar
Adim 'Dosyalar kopyalanıyor'
$h = Get-Service $Hizmet -ErrorAction SilentlyContinue
if ($h -and $h.Status -ne 'Stopped') { Stop-Service $Hizmet -Force; $h.WaitForStatus('Stopped', [TimeSpan]::FromSeconds(30)); Tamam 'Hizmet durduruldu (güncelleme).' }
New-Item -ItemType Directory -Force -Path $Klasor | Out-Null
# /MIR: eski sürümden kalan dosyalar silinir. Loglar ve ayarlar ProgramData'da olduğu için etkilenmez.
robocopy (Join-Path $Kaynak 'uygulama') $Klasor /MIR /NFL /NDL /NJH /NJS /NP | Out-Null
if ($LASTEXITCODE -ge 8) { throw "Dosyalar kopyalanamadı (robocopy $LASTEXITCODE)." }
Tamam "Kuruldu: $Klasor"

# ---------------------------------------------------------------- 2. Salt okunur SQL kullanıcısı
Adim 'SQL salt okunur kullanıcı'
if (-not $SqlParola) {
    if ($eski -and $eski.Verim.SistemBaglanti) {
        $sb = New-Object System.Data.SqlClient.SqlConnectionStringBuilder $eski.Verim.SistemBaglanti
        $SqlParola = $sb['Password']
    } else { $SqlParola = RastgeleMetin 24 }
}
if (-not $KullaniciAcma) {
    $yb = SqlBaglanti 'master' $SqlYonetici $SqlYoneticiParola
    $sql = @"
DECLARE @s nvarchar(max);
IF NOT EXISTS (SELECT 1 FROM sys.server_principals WHERE name = @k)
    SET @s = N'CREATE LOGIN ' + QUOTENAME(@k) + N' WITH PASSWORD = ' + QUOTENAME(@p, '''') + N', CHECK_POLICY = ON, CHECK_EXPIRATION = OFF, DEFAULT_DATABASE = [master]';
ELSE
    SET @s = N'ALTER LOGIN ' + QUOTENAME(@k) + N' WITH PASSWORD = ' + QUOTENAME(@p, '''');
EXEC (@s);
SET @s = N'GRANT CONNECT ANY DATABASE TO ' + QUOTENAME(@k) + N'; GRANT SELECT ALL USER SECURABLES TO ' + QUOTENAME(@k) + N';';
EXEC (@s);
"@
    SqlCalistir $yb $sql @{ '@k' = $SqlKullanici; '@p' = $SqlParola } | Out-Null
    # Parola içeren kolonlar okunmasın: VerimSQL'de kullanıcı + kolon düzeyinde DENY (sunucu düzeyindeki okuma iznini geçersiz kılar).
    $deny = @"
IF DATABASE_PRINCIPAL_ID(@k) IS NULL EXEC (N'CREATE USER ' + QUOTENAME(@k) + N' FOR LOGIN ' + QUOTENAME(@k));
DECLARE @kolonlar nvarchar(max) = N'';
SELECT @kolonlar = @kolonlar + CASE WHEN @kolonlar = N'' THEN N'' ELSE N', ' END + QUOTENAME(name)
FROM sys.columns WHERE object_id = OBJECT_ID(N'dbo.FIRMA')
  AND name IN (N'UserName', N'Password', N'EFaturaUsername', N'EFaturaPassword', N'EArsivSMTP', N'EArsivSMTPParola', N'UtsToken', N'MensupKey');
IF @kolonlar <> N'' EXEC (N'DENY SELECT ON dbo.FIRMA (' + @kolonlar + N') TO ' + QUOTENAME(@k));
"@
    SqlCalistir (SqlBaglanti 'VerimSQL' $SqlYonetici $SqlYoneticiParola) $deny @{ '@k' = $SqlKullanici } | Out-Null
    Tamam "Kullanıcı hazır: $SqlKullanici (yalnız okuma; FIRMA parola kolonları kapalı)"
}
$sistem = SqlBaglanti 'VerimSQL' $SqlKullanici $SqlParola
$adet = SqlCalistir $sistem "SELECT COUNT(*) FROM FIRMA f WHERE COALESCE(f.ARSIVDE,0)=0 AND DB_ID(REPLACE(@kalip,'{0}',CAST(f.Firma_ID AS varchar(10)))) IS NOT NULL" @{ '@kalip' = $VeritabaniKalibi }
Tamam "VerimSQL'e bağlanıldı; bu sunucuda $adet firma veritabanı bulundu."

# ---------------------------------------------------------------- 3. HTTPS sertifikası
Adim 'HTTPS sertifikası'
$sertifika = Get-ChildItem Cert:\LocalMachine\My | Where-Object { $_.FriendlyName -eq 'VerimRapor' -and $_.NotAfter -gt (Get-Date).AddDays(30) } | Sort-Object NotAfter -Descending | Select-Object -First 1
if (-not $sertifika) {
    $adlar = @($env:COMPUTERNAME, 'localhost')
    try { $fqdn = [System.Net.Dns]::GetHostEntry($env:COMPUTERNAME).HostName; if ($fqdn -and $adlar -notcontains $fqdn) { $adlar += $fqdn } } catch { }
    $ipler = Get-NetIPAddress -AddressFamily IPv4 -ErrorAction SilentlyContinue | Where-Object { $_.IPAddress -notlike '169.254.*' } | ForEach-Object { $_.IPAddress }
    $san = (@($adlar | ForEach-Object { "DNS=$_" }) + @($ipler | ForEach-Object { "IPAddress=$_" })) -join '&'
    $sertifika = New-SelfSignedCertificate -Subject "CN=VerimRapor $env:COMPUTERNAME" -FriendlyName 'VerimRapor' -CertStoreLocation Cert:\LocalMachine\My `
        -NotAfter (Get-Date).AddYears(5) -KeyExportPolicy NonExportable -KeyAlgorithm RSA -KeyLength 2048 `
        -TextExtension @("2.5.29.17={text}$san", '2.5.29.37={text}1.3.6.1.5.5.7.3.1')
    Tamam "Sertifika üretildi: $($sertifika.Thumbprint)"
} else { Tamam "Mevcut sertifika kullanılıyor: $($sertifika.Thumbprint)" }
# İstemcilerin güvenmesi için ortak anahtar (gizli değil) kurulum klasörüne.
Export-Certificate -Cert $sertifika -FilePath (Join-Path $Klasor 'VerimRapor-sertifika.cer') | Out-Null

# ---------------------------------------------------------------- 4. Hizmet hesabı ve izinler
Adim 'Windows hizmeti'
if (-not (Get-Service $Hizmet -ErrorAction SilentlyContinue)) {
    New-Service -Name $Hizmet -BinaryPathName "`"$Klasor\VerimApi.exe`"" -DisplayName 'Verim Rapor' `
        -Description 'Verim ERP rapor uygulaması (salt okuma).' -StartupType Automatic | Out-Null
    Tamam 'Hizmet oluşturuldu.'
}
sc.exe config $Hizmet obj= $HizmetHesabi start= delayed-auto | Out-Null
sc.exe failure $Hizmet reset= 86400 actions= restart/60000/restart/60000/restart/60000 | Out-Null
Tamam "Hesap: $HizmetHesabi, gecikmeli otomatik başlatma, çökerse 1 dk sonra yeniden başlatma."

New-Item -ItemType Directory -Force -Path (Join-Path $AyarKlasoru 'logs') | Out-Null
# Ayar klasörü: yalnız SYSTEM, Yöneticiler ve hizmet (parola içerir).
icacls $AyarKlasoru /inheritance:r /grant:r 'SYSTEM:(OI)(CI)F' '*S-1-5-32-544:(OI)(CI)F' "${HizmetHesabi}:(OI)(CI)R" | Out-Null
icacls (Join-Path $AyarKlasoru 'logs') /grant "${HizmetHesabi}:(OI)(CI)M" | Out-Null
# Sertifikanın gizli anahtarını hizmet okuyabilsin.
$rsa = [System.Security.Cryptography.X509Certificates.RSACertificateExtensions]::GetRSAPrivateKey($sertifika)
$anahtarAdi = $rsa.Key.UniqueName
$anahtarYolu = Get-ChildItem "$env:ProgramData\Microsoft\Crypto\Keys\$anahtarAdi", "$env:ProgramData\Microsoft\Crypto\RSA\MachineKeys\$anahtarAdi" -ErrorAction SilentlyContinue | Select-Object -First 1
if (-not $anahtarYolu) { throw 'Sertifikanın gizli anahtar dosyası bulunamadı.' }
icacls $anahtarYolu.FullName /grant "${HizmetHesabi}:R" | Out-Null
Tamam 'İzinler verildi.'

# ---------------------------------------------------------------- 5. Ayarlar
Adim 'Ayarlar'
$jwt = if ($eski -and $eski.Jwt.Anahtar) { $eski.Jwt.Anahtar } else { RastgeleMetin 64 }
$ayar = [ordered]@{
    Verim   = [ordered]@{
        SistemBaglanti        = (SqlBaglanti 'VerimSQL' $SqlKullanici $SqlParola) + ';Encrypt=False'
        FirmalariOtomatikBul  = $true
        FirmaVeritabaniKalibi = $VeritabaniKalibi
        GiristeFirmaListesi   = $true
    }
    Jwt     = [ordered]@{ Anahtar = $jwt; SureSaat = 10 }
    Log     = [ordered]@{ Klasor = (Join-Path $AyarKlasoru 'logs') }
    Kestrel = [ordered]@{ Endpoints = [ordered]@{ Https = [ordered]@{
        Url         = "https://*:$Port"
        # Konu adıyla aranır; tarayıcı adresi SAN'dan (bilgisayar adı, IP) doğrular.
        Certificate = [ordered]@{ Subject = $sertifika.Subject.Substring(3); Store = 'My'; Location = 'LocalMachine'; AllowInvalid = $true }
    } } }
}
# UTF-8 (BOM'suz) yaz: .NET okur. Parola yalnız bu dosyada.
[System.IO.File]::WriteAllText($AyarDosyasi, ($ayar | ConvertTo-Json -Depth 6), (New-Object System.Text.UTF8Encoding $false))
Tamam "Ayarlar yazıldı: $AyarDosyasi"

# ---------------------------------------------------------------- 6. Güvenlik duvarı, başlatma, denetim
Adim 'Güvenlik duvarı ve başlatma'
Get-NetFirewallRule -DisplayName 'Verim Rapor' -ErrorAction SilentlyContinue | Remove-NetFirewallRule
New-NetFirewallRule -DisplayName 'Verim Rapor' -Direction Inbound -Protocol TCP -LocalPort $Port -Action Allow -Profile Domain, Private | Out-Null
Tamam "TCP $Port yerel ağa (Etki alanı, Özel) açıldı."

Start-Service $Hizmet
[System.Net.ServicePointManager]::ServerCertificateValidationCallback = { $true }
[System.Net.ServicePointManager]::SecurityProtocol = [System.Net.SecurityProtocolType]::Tls12
$saglik = $null
for ($i = 0; $i -lt 20 -and -not $saglik; $i++) {
    Start-Sleep -Seconds 2
    try { $saglik = Invoke-RestMethod "https://localhost:$Port/saglik" -TimeoutSec 5 } catch { }
}
if (-not $saglik) { throw "Hizmet başladı ama yanıt vermiyor. Log: $AyarKlasoru\logs ve Olay Görüntüleyicisi > Uygulama." }
Tamam "Sağlık: $($saglik.durum)"

Write-Host "`nKurulum tamam." -ForegroundColor Green
Write-Host "Adres: https://$($env:COMPUTERNAME):$Port   (bu sunucuda: https://localhost:$Port)"
Write-Host "Tarayıcı uyarısını kaldırmak için istemcilerde '$Klasor\VerimRapor-sertifika.cer' dosyasını"
Write-Host "  'Güvenilen Kök Sertifika Yetkilileri' deposuna kurun (çift tık > Sertifika Yükle > Yerel Makine)."

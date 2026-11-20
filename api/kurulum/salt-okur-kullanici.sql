/* =====================================================================
   Verim Rapor için SALT OKUNUR SQL kullanıcısı (SQL Server 2014 ve üstü)

   Kur.ps1 bu betiği kendisi çalıştırır. Elle kurmak isterseniz SSMS'te
   SQLCMD modunu açın (Sorgu > SQLCMD Modu), aşağıdaki iki değişkeni
   doldurun ve sistem yöneticisi (sa ya da Windows yöneticisi) olarak çalıştırın.

   Neden sunucu düzeyinde izin:
   - CONNECT ANY DATABASE + SELECT ALL USER SECURABLES: bütün veritabanlarını
     yalnız OKUR. Yazma, silme, prosedür çalıştırma, şema değiştirme izni YOK.
   - Her yıl açılan yeni firma veritabanı (Verim_<id>) için ayrıca bir şey
     yapmak gerekmez; izin otomatik geçerlidir.
   ===================================================================== */

:setvar Kullanici "verim_rapor"
:setvar Parola    "BURAYA_GUCLU_BIR_PAROLA"

USE [master];

IF NOT EXISTS (SELECT 1 FROM sys.server_principals WHERE name = N'$(Kullanici)')
    CREATE LOGIN [$(Kullanici)] WITH PASSWORD = N'$(Parola)', CHECK_POLICY = ON, CHECK_EXPIRATION = OFF, DEFAULT_DATABASE = [master];
ELSE
    ALTER LOGIN [$(Kullanici)] WITH PASSWORD = N'$(Parola)';

GRANT CONNECT ANY DATABASE TO [$(Kullanici)];
GRANT SELECT ALL USER SECURABLES TO [$(Kullanici)];

-- Parola içeren kolonlar okunmasın (e-Fatura, SMTP, bağlantı bilgisi). Kolon düzeyindeki DENY sunucu iznini geçersiz kılar.
USE [VerimSQL];
IF DATABASE_PRINCIPAL_ID(N'$(Kullanici)') IS NULL CREATE USER [$(Kullanici)] FOR LOGIN [$(Kullanici)];
DECLARE @kolonlar nvarchar(max) = N'';
SELECT @kolonlar = @kolonlar + CASE WHEN @kolonlar = N'' THEN N'' ELSE N', ' END + QUOTENAME(name)
FROM sys.columns WHERE object_id = OBJECT_ID(N'dbo.FIRMA')
  AND name IN (N'UserName', N'Password', N'EFaturaUsername', N'EFaturaPassword', N'EArsivSMTP', N'EArsivSMTPParola', N'UtsToken', N'MensupKey');
IF @kolonlar <> N'' EXEC (N'DENY SELECT ON dbo.FIRMA (' + @kolonlar + N') TO [$(Kullanici)]');
USE [master];

-- Kontrol: sunucuda yalnız bu iki izin olmalı.
SELECT pr.name AS Kullanici, pe.permission_name AS Izin, pe.state_desc AS Durum
FROM sys.server_permissions pe JOIN sys.server_principals pr ON pr.principal_id = pe.grantee_principal_id
WHERE pr.name = N'$(Kullanici)';

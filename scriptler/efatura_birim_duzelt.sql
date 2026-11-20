/* =====================================================================
   e-Fatura birim düzeltme (Şematron 11204: unitCode geçersiz, ör. 'TRY')
   SQL Server 2014 uyumlu. Hatayı veren FİRMA veritabanında çalıştırın
   (ör. USE [Verim_25]).

   ÇALIŞMA ŞEKLİ
   1. Önce @Uygula = 0 ile çalıştırın: hiçbir şey değişmez, yalnız
      neyin değişeceği ve elle bakılması gerekenler listelenir.
   2. Liste doğruysa veritabanının tam yedeğini alın, @Uygula = 1 yapıp
      tekrar çalıştırın.

   NE DEĞİŞİR
   - Yalnız BIRIMTANIMDT.EFaturaBirimi ve INDMASHIZ.EFaturaBirimi.
   - Yalnız e-fatura birimi para birimi olan satırlar
     (TRY, TL, TRL, USD, EUR, GBP).
   - Yeni değer satırın birim adından çıkarılır (ADET → C62, KG → KGM…).
     Adı tanınmayan satıra dokunulmaz, "elle bakın" listesine düşer.
   - Bu iki tabloda trigger yok; başka tabloya etkisi olmaz.
   - Eski değerler dbo.__YEDEK_EFATURABIRIM tablosuna yazılır.
     Geri alma betiği dosyanın en altında.
   ===================================================================== */

SET NOCOUNT ON;
SET XACT_ABORT ON;

DECLARE @Uygula bit = 0;   -- 0 = yalnız göster, 1 = düzelt

/* Birim adı → GİB birim kodu */
IF OBJECT_ID('tempdb..#Eslem') IS NOT NULL DROP TABLE #Eslem;
CREATE TABLE #Eslem (Ad nvarchar(30) PRIMARY KEY, Kod varchar(10) NOT NULL);
INSERT INTO #Eslem (Ad, Kod) VALUES
 (N'ADET','C62'), (N'AD','C62'), (N'ADT','C62'),
 (N'KG','KGM'), (N'KĞ','KGM'), (N'KİLOGRAM','KGM'), (N'KILOGRAM','KGM'),
 (N'GR','GRM'), (N'GRAM','GRM'),
 (N'TON','TNE'),
 (N'METRE','MTR'), (N'MT','MTR'), (N'M','MTR'),
 (N'M2','MTK'), (N'METRE KARE','MTK'),
 (N'M3','MTQ'), (N'METRE KÜP','MTQ'),
 (N'CM','CMT'), (N'SANTİMETRE','CMT'),
 (N'LT','LTR'), (N'LİTRE','LTR'),
 (N'PAKET','PA'), (N'PK','PA'), (N'PKT','PA'),
 (N'KUTU','BX'),
 (N'SET','SET'), (N'TAKIM','SET'),
 (N'ÇİFT','PR'),
 (N'KWH','KWH');

/* Değişecek satırlar */
IF OBJECT_ID('tempdb..#Degisecek') IS NOT NULL DROP TABLE #Degisecek;
SELECT 'BIRIMTANIMDT' AS Tablo, b.BirimTanimDT_ID AS Id, b.StokKart_FID,
       CAST(NULL AS varchar(30)) AS HizmetKodu, b.BIRIM AS Birim,
       b.EFaturaBirimi AS Eski, e.Kod AS Yeni
INTO #Degisecek
FROM BIRIMTANIMDT b
LEFT JOIN #Eslem e ON e.Ad = UPPER(LTRIM(RTRIM(b.BIRIM)))
WHERE UPPER(LTRIM(RTRIM(b.EFaturaBirimi))) IN ('TRY','TL','TRL','USD','EUR','GBP')
UNION ALL
SELECT 'INDMASHIZ', h.IndMasHiz_ID, NULL, h.KODU, h.BIRIMI,
       h.EFaturaBirimi, e.Kod
FROM INDMASHIZ h
LEFT JOIN #Eslem e ON e.Ad = UPPER(LTRIM(RTRIM(h.BIRIMI)))
WHERE UPPER(LTRIM(RTRIM(h.EFaturaBirimi))) IN ('TRY','TL','TRL','USD','EUR','GBP');

SELECT N'1) DÜZELTİLECEK' AS Liste, * FROM #Degisecek WHERE Yeni IS NOT NULL ORDER BY Tablo, Id;
SELECT N'2) ELLE BAKIN: birim adı tanınmadı, dokunulmayacak' AS Liste, * FROM #Degisecek WHERE Yeni IS NULL ORDER BY Tablo, Id;

/* Bilgi: kod gibi görünmeyen diğer şüpheli değerler (dokunulmaz) */
SELECT N'3) BİLGİ: şüpheli diğer değerler, Verim ekranından kontrol edin' AS Liste, Tablo, Id, Birim, EFaturaBirimi
FROM (
  SELECT 'BIRIMTANIMDT' AS Tablo, BirimTanimDT_ID AS Id, BIRIM AS Birim, EFaturaBirimi FROM BIRIMTANIMDT
  UNION ALL
  SELECT 'INDMASHIZ', IndMasHiz_ID, BIRIMI, EFaturaBirimi FROM INDMASHIZ
) x
WHERE EFaturaBirimi IS NOT NULL AND EFaturaBirimi <> ''
  AND UPPER(LTRIM(RTRIM(EFaturaBirimi))) NOT IN ('TRY','TL','TRL','USD','EUR','GBP')
  AND ( EFaturaBirimi LIKE '%[^A-Z0-9]%' COLLATE Latin1_General_BIN   -- küçük harf, Türkçe harf, boşluk
        OR LEN(EFaturaBirimi) > 3
        OR EFaturaBirimi NOT LIKE '%[A-Z]%' COLLATE Latin1_General_BIN ); -- yalnız rakam ('11', '26')

IF @Uygula = 0
BEGIN
  PRINT N'Önizleme: hiçbir şey değişmedi. Düzeltmek için @Uygula = 1 yapın.';
  RETURN;
END

BEGIN TRY
  BEGIN TRAN;

  IF OBJECT_ID('dbo.__YEDEK_EFATURABIRIM') IS NULL
    CREATE TABLE dbo.__YEDEK_EFATURABIRIM (
      YedekId int IDENTITY PRIMARY KEY,
      Tarih datetime NOT NULL DEFAULT GETDATE(),
      Tablo varchar(20) NOT NULL,
      Id int NOT NULL,
      Eski varchar(10) NULL,
      Yeni varchar(10) NULL);

  INSERT INTO dbo.__YEDEK_EFATURABIRIM (Tablo, Id, Eski, Yeni)
  SELECT Tablo, Id, Eski, Yeni FROM #Degisecek WHERE Yeni IS NOT NULL;

  UPDATE b SET EFaturaBirimi = d.Yeni
  FROM BIRIMTANIMDT b
  JOIN #Degisecek d ON d.Tablo = 'BIRIMTANIMDT' AND d.Id = b.BirimTanimDT_ID AND d.Yeni IS NOT NULL;
  PRINT CAST(@@ROWCOUNT AS varchar(10)) + N' birim tanımı düzeltildi.';

  UPDATE h SET EFaturaBirimi = d.Yeni
  FROM INDMASHIZ h
  JOIN #Degisecek d ON d.Tablo = 'INDMASHIZ' AND d.Id = h.IndMasHiz_ID AND d.Yeni IS NOT NULL;
  PRINT CAST(@@ROWCOUNT AS varchar(10)) + N' hizmet/masraf kartı düzeltildi.';

  COMMIT;
  PRINT N'Tamam. Eski değerler dbo.__YEDEK_EFATURABIRIM tablosunda.';
END TRY
BEGIN CATCH
  IF @@TRANCOUNT > 0 ROLLBACK;
  PRINT N'HATA, hiçbir şey değişmedi: ' + ERROR_MESSAGE();
END CATCH;

/* ---------------------------------------------------------------------
   GERİ ALMA (gerekirse ayrı çalıştırın; <tarih> yerine düzeltme günü)
   ---------------------------------------------------------------------
UPDATE b SET EFaturaBirimi = y.Eski
FROM BIRIMTANIMDT b JOIN dbo.__YEDEK_EFATURABIRIM y ON y.Tablo = 'BIRIMTANIMDT' AND y.Id = b.BirimTanimDT_ID
WHERE CONVERT(date, y.Tarih) = '<tarih>';
UPDATE h SET EFaturaBirimi = y.Eski
FROM INDMASHIZ h JOIN dbo.__YEDEK_EFATURABIRIM y ON y.Tablo = 'INDMASHIZ' AND y.Id = h.IndMasHiz_ID
WHERE CONVERT(date, y.Tarih) = '<tarih>';
--------------------------------------------------------------------- */

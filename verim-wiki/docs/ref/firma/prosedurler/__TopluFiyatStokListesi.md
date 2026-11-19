# __TopluFiyatStokListesi

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Toplu fiyat güncelleme ekranı için filtreli stok listesi ve her fiyat grubundaki fiyatlar.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@StokGrubu_FID` | int |  |
| 2 | `@OzelKod1_FID` | int |  |
| 3 | `@OzelKod2_FID` | int |  |
| 4 | `@OzelKod3_FID` | int |  |
| 5 | `@OzelKod4_FID` | int |  |
| 6 | `@Markasi_FID` | int |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [FIYATGRUBU](../tablolar/FIYATGRUBU.md) — kolonlar: `FiyatGrubu_ID, Tanim`

## Çağırdığı prosedür / fonksiyonlar

[__TurkceKarakterVeBoslukKaldir](../fonksiyonlar/__TurkceKarakterVeBoslukKaldir.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:33 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:05 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:25 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:47 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:11 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:04 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:46 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:22 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:56 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:43 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash fe856b084a)"

    ````sql
    
    	CREATE PROCEDURE [dbo].[__TopluFiyatStokListesi]
    		@StokGrubu_FID INT,
    		@OzelKod1_FID INT,
    		@OzelKod2_FID INT,
    		@OzelKod3_FID INT,
    		@OzelKod4_FID INT,
    		@Markasi_FID INT
    	AS
    	BEGIN
    		SET NOCOUNT ON;
    		-- Temp Table Kaldırılıyor
    		IF OBJECT_ID('tempdb..#STOKLAR') IS NOT NULL DROP TABLE #STOKLAR
    
    		-- Temel Tablo Olusturuluyor
    		CREATE TABLE #STOKLAR
    		(
    			-- STOKKART
    			StokKart_ID INT,
    			STOKKODU VARCHAR(30),
    			STOKADI VARCHAR(100),
    			ALISFIYATISK DECIMAL(18, 6),
    			SATISFIYATISK DECIMAL(18, 6),
    			ORTMALIYET DECIMAL(38,22),
    			KDV DECIMAL(18, 6),
    			AlisKdvOrani DECIMAL(18, 6),
    			DOVIZTURU VARCHAR(5),
    			BirimTanim_FID INT,
    			StokKategori_FID INT,
    			GRUBU VARCHAR(20),
    			-- StokKategori
    			StokKategoriAdi VARCHAR(35),
    			-- OzelList
    			StokGrupAdi VARCHAR(40),
    			-- BIRIMTANIMDT
    			BIRIM VARCHAR(10),
    			-- __N11_STOK
    			N11_Aktif BIT,
    			N11_Aktif_2 BIT,
    			-- __HB_STOK
    			hbAktif BIT,
    			-- __EPTT_STOK
    			ePttAktif BIT,
    			-- __TY_STOK
    			TrendyolAktif BIT
    		)
    
    		-- Sorgu Hazırlanıyor
    		DECLARE @SqlInsertSorgu VARCHAR(2000) = 'INSERT INTO #STOKLAR (StokKart_ID, STOKKODU, STOKADI, ALISFIYATISK, SATISFIYATISK, ORTMALIYET, KDV, AlisKdvOrani, DOVIZTURU, BirimTanim_FID, StokKategori_FID, StokKategoriAdi, GRUBU, StokGrupAdi, BIRIM, N11_Aktif, N11_Aktif_2, hbAktif, ePttAktif, TrendyolAktif'
    		DECLARE @SqlInsertParamSorgu VARCHAR(2000) = 'SELECT StokKart_ID, STOKKODU, STOKADI, ALISFIYATI, SATISFIYATI, ORTMALIYET, KDV, AlisKdvOrani, DOVIZTURU, BirimTanim_FID, StokKategori_FID, (SELECT KategoriAdi FROM STOKKATEGORI WHERE StokKategori_ID = S.StokKategori_FID), GRUBU, (SELECT OZELKOD FROM OZELLIST WHERE TURU = ''StokKart_StokGrubu_FID'' AND OzelList_ID = S.StokGrubu_FID), (SELECT  COALESCE((SELECT BIRIM FROM BIRIMTANIMDT WHERE BirimTanimDT_ID = VarsayilanBirim_FID), (SELECT TOP 1 BIRIM FROM BIRIMTANIMDT WHERE CARPAN = 1 AND BirimTanim_FID = STOKKART.BirimTanim_FID), (SELECT BIRIM FROM BIRIMTANIMDT WHERE BIRIM = STOKKART.VarsayilanBirim)) AS Varsayilan FROM STOKKART WHERE StokKart_ID = S.StokKart_ID) AS BIRIM, (SELECT TOP 1 N11_Aktif FROM __N11_STOK WHERE StokKart_ID = S.StokKart_ID) AS N11Aktif, (SELECT TOP 1 N11_Aktif_2 FROM __N11_STOK WHERE StokKart_ID = S.StokKart_ID) AS N11Aktif2, (SELECT TOP 1 hbAktif FROM __HB_STOK WHERE StokKart_ID = S.StokKart_ID) AS HepsiburadaAktif, (SELECT TOP 1 UrunDurumu FROM __EPTT_STOK WHERE StokKart_FID = S.StokKart_ID) AS EPttAktif, (SELECT TOP 1 Aktif FROM __TY_STOK WHERE StokKart_FID = S.StokKart_ID) AS TrendyolAktif'
    		DECLARE @SqlFiyatSorgu VARCHAR(2000) = ''
    
    		-- Fiyat Grubu Adları Ekleniyor
    		DECLARE @fiyatGrubuId INT
    		DECLARE CRS_FiyatGrubu CURSOR FOR
    			SELECT FiyatGrubu_ID FROM FIYATGRUBU
    		OPEN CRS_FiyatGrubu
    		FETCH NEXT FROM CRS_FiyatGrubu INTO @fiyatGrubuId
    		WHILE @@FETCH_STATUS = 0
    		BEGIN
    			DECLARE @fiyatGrubuAdi VARCHAR(20) = (SELECT Tanim FROM FIYATGRUBU WHERE FiyatGrubu_ID = @fiyatGrubuId), @Sql VARCHAR(MAX)
    			SET @Sql = 'ALTER TABLE #STOKLAR ADD ' + dbo.__TurkceKarakterVeBoslukKaldir(@fiyatGrubuAdi) + ' DECIMAL(18, 6)'
    			SET @SqlInsertSorgu  = @SqlInsertSorgu + ', ' + dbo.__TurkceKarakterVeBoslukKaldir(@fiyatGrubuAdi)
    			SET @SqlFiyatSorgu = @SqlFiyatSorgu + ', (SELECT TOP 1 BirimFiyati FROM FIYAT WHERE FiyatGrubu_FID = ' + CONVERT(VARCHAR(3), @fiyatGrubuId) + ' AND StokKart_FID = S.StokKart_ID)'
    			EXEC (@Sql)
    
    			FETCH NEXT FROM CRS_FiyatGrubu INTO @fiyatGrubuId
    		END
    		CLOSE CRS_FiyatGrubu
    		DEALLOCATE CRS_FiyatGrubu
    
    		DECLARE @StokKartFiltre VARCHAR(300) = ' FROM STOKKART AS S'
    		IF(@StokGrubu_FID != -1)
    		BEGIN
    			SET @StokKartFiltre = @StokKartFiltre + CASE WHEN @StokKartFiltre LIKE '% STOKKART AS S' THEN ' WHERE StokGrubu_FID = ' + CONVERT(VARCHAR(10), @StokGrubu_FID) ELSE  ' AND StokGrubu_FID = ' + CONVERT(VARCHAR(10), @StokGrubu_FID) END
    		END
    		IF(@OzelKod1_FID != -1)
    		BEGIN
    			SET @StokKartFiltre = @StokKartFiltre + CASE WHEN @StokKartFiltre LIKE '% STOKKART AS S' THEN ' WHERE OzelKod1_FID = ' + CONVERT(VARCHAR(10), @OzelKod1_FID) ELSE  ' AND OzelKod1_FID = ' + CONVERT(VARCHAR(10), @OzelKod1_FID) END
    		END
    		IF(@OzelKod2_FID != -1)
    		BEGIN
    			SET @StokKartFiltre = @StokKartFiltre + CASE WHEN @StokKartFiltre LIKE '% STOKKART AS S' THEN ' WHERE OzelKod2_FID = ' + CONVERT(VARCHAR(10), @OzelKod2_FID) ELSE  ' AND OzelKod2_FID = ' + CONVERT(VARCHAR(10), @OzelKod2_FID) END
    		END
    		IF(@OzelKod3_FID != -1)
    		BEGIN
    			SET @StokKartFiltre = @StokKartFiltre + CASE WHEN @StokKartFiltre LIKE '% STOKKART AS S' THEN ' WHERE OzelKod3_FID = ' + CONVERT(VARCHAR(10), @OzelKod3_FID) ELSE  ' AND OzelKod3_FID = ' + CONVERT(VARCHAR(10), @OzelKod3_FID) END
    		END
    		IF(@OzelKod4_FID != -1)
    		BEGIN
    			SET @StokKartFiltre = @StokKartFiltre + CASE WHEN @StokKartFiltre LIKE '% STOKKART AS S' THEN ' WHERE OzelKod4_FID = ' + CONVERT(VARCHAR(10), @OzelKod4_FID) ELSE  ' AND OzelKod4_FID = ' + CONVERT(VARCHAR(10), @OzelKod4_FID) END
    		END
    		IF(@Markasi_FID != -1)
    		BEGIN
    			SET @StokKartFiltre = @StokKartFiltre + CASE WHEN @StokKartFiltre LIKE '% STOKKART AS S' THEN ' WHERE Markasi_FID = ' + CONVERT(VARCHAR(10), @Markasi_FID) ELSE  ' AND Markasi_FID = ' + CONVERT(VARCHAR(10), @Markasi_FID) END
    		END
    
    		EXEC (@SqlInsertSorgu + ')' + @SqlInsertParamSorgu + @SqlFiyatSorgu + ' ' +@StokKartFiltre)
    
    		SELECT * FROM #STOKLAR ORDER BY STOKADI
    	END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__TopluFiyatStokListesi.md`</small>

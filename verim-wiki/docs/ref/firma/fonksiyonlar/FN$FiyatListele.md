# FN$FiyatListele

**Tür:** Tablo Fonksiyonu · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Bir stok/cari/birim için bütün geçerli fiyatları (her fiyat grubundan) listeler.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@gelenStokKart_ID` | int |  |
| 2 | `@gelenCariKart_ID` | int |  |
| 3 | `@gelenBirim` | varchar(5) |  |

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `Fiyat_ID` | int |  |  |
| 2 | `Fiyat_FID` | int | ✓ |  |
| 3 | `FiyatGrubu_FID` | int | ✓ |  |
| 4 | `StokKart_FID` | int | ✓ |  |
| 5 | `StokGrubu_FID` | int | ✓ |  |
| 6 | `CariKart_FID` | int | ✓ |  |
| 7 | `CariGrubu_FID` | int | ✓ |  |
| 8 | `Birimi` | varchar(10) | ✓ |  |
| 9 | `ParaBirimi` | varchar(5) | ✓ |  |
| 10 | `BirimFiyati` | decimal(18,6) | ✓ |  |
| 11 | `IndirimYuzde` | decimal(6,3) | ✓ |  |
| 12 | `ZamYuzde` | decimal(6,3) | ✓ |  |
| 13 | `BaslangicTarihi` | date | ✓ |  |
| 14 | `BitisTarihi` | date | ✓ |  |
| 15 | `KampanyaKodu` | varchar(20) | ✓ |  |
| 16 | `IndMasHiz_FID` | int | ✓ |  |
| 17 | `IndMasHizGrubu` | varchar(20) | ✓ |  |
| 18 | `IsDefault` | bit | ✓ |  |
| 19 | `KdvDurumKodu` | varchar(20) | ✓ |  |
| 20 | `KdvDurumu` | varchar(20) | ✓ |  |
| 21 | `PriceType` | varchar(30) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [CARIKART](../tablolar/CARIKART.md) — kolonlar: `CariGrubu_FID, CariKart_ID`
- [FIYAT](../tablolar/FIYAT.md) — kolonlar: `BaslangicTarihi, BirimFiyati, Birimi, BitisTarihi, CariGrubu_FID, CariKart_FID, FiyatGrubu_FID, Fiyat_FID, Fiyat_ID, IndMasHizGrubu, IndMasHiz_FID, IndirimYuzde, IsDefault, KampanyaKodu, KdvDurumKodu, KdvDurumu, ParaBirimi, StokGrubu_FID, StokKart_FID, ZamYuzde`
- [FIYATGRUBU](../tablolar/FIYATGRUBU.md) — kolonlar: `FiyatGrubu_ID`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `StokGrubu_FID, StokKart_ID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:34:52 |
| Rest·Altın | restoran | A | 2020-08-21 13:36:18 |
| Sip·V1 | siparis | A | 2026-10-13 12:28:43 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:37 |
| Mezb·V3 | mezbaha | A | 2026-10-13 12:31:02 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | A | 2026-10-17 12:37:47 |
| eTic·DBMob | eticaret | A | 2026-08-24 14:51:38 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:04:41 |
| Ürt·Zelmira | uretim | A | 2026-03-30 09:30:18 |
| Ürt·Brango | uretim | A | 2026-11-11 10:37:03 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash c780a4803b)"

    ````sql
    CREATE FUNCTION dbo.[FN$FiyatListele]
    (
    	@gelenStokKart_ID INT,
    	@gelenCariKart_ID INT,
    	@gelenBirim	VARCHAR(5)
    )
    RETURNS @table_variable TABLE (
    								Fiyat_ID int NOT NULL,
    								Fiyat_FID int NULL,
    								FiyatGrubu_FID int NULL,
    								StokKart_FID int NULL,
    								StokGrubu_FID int NULL,
    								CariKart_FID int NULL,
    								CariGrubu_FID int NULL,
    								Birimi varchar(10) NULL,
    								ParaBirimi varchar(5) NULL,
    								BirimFiyati decimal(18, 6) NULL,
    								IndirimYuzde decimal(6, 3) NULL,
    								ZamYuzde decimal(6, 3) NULL,
    								BaslangicTarihi date NULL,
    								BitisTarihi date NULL,
    								KampanyaKodu varchar(20) NULL,
    								IndMasHiz_FID int NULL,
    								IndMasHizGrubu varchar(20) NULL,
    								IsDefault bit NULL,
    								KdvDurumKodu varchar(20) NULL,
    								KdvDurumu varchar(20) NULL,
    								PriceType varchar(30) NULL
    							  )
    AS
    BEGIN
    
    IF @gelenCariKart_ID = 0
    	SET @gelenCariKart_ID = NULL
    
    IF @gelenStokKart_ID = 0
    	SET @gelenStokKart_ID = NULL
    
    DECLARE @cariGrubu			VARCHAR(20),
    		@stokGrubu_FID		VARCHAR(20),
    		@cariFiyatGrubu_FID INT,
    		@birimfiyat			DECIMAL(18,6),
    		@FiyatGrubu_FID		INT,
    		@PriceType			VARCHAR(30)
    
    
    SELECT  @cariGrubu = CariGrubu_FID
    		FROM dbo.CARIKART
    		WHERE CariKart_ID = @gelenCariKart_ID
    
    SELECT  @stokGrubu_FID = StokGrubu_FID
    		FROM dbo.STOKKART
    		WHERE StokKart_ID = @gelenStokKart_ID
    
    
    DECLARE @table_variable2 TABLE (StokKart_FID INT, Seviye smallint)
    DECLARE @table_variable3 TABLE (StokKart_FID INT, Seviye smallint)
    
    
    -- cari kartın özel fiyat anlaşması
    INSERT INTO @table_variable
    SELECT TOP (1) Fiyat_ID, Fiyat_FID, FiyatGrubu_FID, StokKart_FID, StokGrubu_FID, CariKart_FID, CariGrubu_FID, Birimi, ParaBirimi,
    		BirimFiyati, IndirimYuzde, ZamYuzde, BaslangicTarihi, BitisTarihi, KampanyaKodu, IndMasHiz_FID, IndMasHizGrubu, IsDefault, KdvDurumKodu, KdvDurumu, 'CariyeOzelFiyat'
    FROM dbo.FIYAT
    	WHERE (StokKart_FID = @gelenStokKart_ID) AND (CariKart_FID = @gelenCariKart_ID)	AND (CariKart_FID IS NOT NULL) AND (BirimFiyati IS NOT NULL) AND (CariGrubu_FID IS NULL) AND (StokGrubu_FID IS NULL) AND (FiyatGrubu_FID IS NOT NULL)  AND (Birimi = @gelenBirim) AND (Birimi IS NOT NULL)
    	ORDER BY Fiyat_ID DESC
    
    
    DECLARE @xID1 INT
    DECLARE LOOP1 CURSOR FOR SELECT FiyatGrubu_ID FROM dbo.FIYATGRUBU
    OPEN LOOP1
    FETCH NEXT FROM LOOP1 INTO @xID1
    WHILE @@FETCH_STATUS <> -1
    BEGIN
    	SET @FiyatGrubu_FID = @xID1;
    
    	-- Cari kartın grubuna göre tanımlanan bir fiyat var mı?
    	INSERT INTO @table_variable
    	SELECT Fiyat_ID, Fiyat_FID, FiyatGrubu_FID, StokKart_FID, StokGrubu_FID, CariKart_FID, CariGrubu_FID, Birimi, ParaBirimi,
    			BirimFiyati, IndirimYuzde, ZamYuzde, BaslangicTarihi, BitisTarihi, KampanyaKodu, IndMasHiz_FID, IndMasHizGrubu, IsDefault, KdvDurumKodu, KdvDurumu, 'NormalVeyaCariGrubaOzelFiyat'
    	FROM dbo.FIYAT
    		WHERE (StokKart_FID = @gelenStokKart_ID) AND (BirimFiyati IS NOT NULL) AND (StokKart_FID IS NOT NULL) AND (Birimi = @gelenBirim) AND (Birimi IS NOT NULL) AND (CariKart_FID IS NULL) AND ((CariGrubu_FID = @cariGrubu) OR (CariGrubu_FID IS NULL)) AND (FiyatGrubu_FID IS NOT NULL) AND (FiyatGrubu_FID = @FiyatGrubu_FID)
    		ORDER BY Fiyat_ID DESC
    
    	IF EXISTS (
    	SELECT * FROM @table_variable WHERE FiyatGrubu_FID = @FiyatGrubu_FID
    	)
    	BEGIN
    		-- cari kartın stok grubuna göre ÖZEL indirimleri
    		INSERT INTO @table_variable
    		SELECT  Fiyat_ID, Fiyat_FID, FiyatGrubu_FID, StokKart_FID, StokGrubu_FID, CariKart_FID, CariGrubu_FID, Birimi, ParaBirimi,
    				BirimFiyati, IndirimYuzde, ZamYuzde, BaslangicTarihi, BitisTarihi, KampanyaKodu, IndMasHiz_FID, IndMasHizGrubu, IsDefault, KdvDurumKodu, KdvDurumu, 'iCarininStokGrubunaGore'
    		FROM dbo.FIYAT
    		WHERE (CariKart_FID = @gelenCariKart_ID) AND (BirimFiyati IS NULL) AND (StokGrubu_FID = @stokGrubu_FID) AND (CariKart_FID IS NOT NULL) AND (StokGrubu_FID IS NOT NULL) AND (FiyatGrubu_FID IS NOT NULL) AND (FiyatGrubu_FID = @FiyatGrubu_FID)
    		--)
    
    		--IF EXISTS (
    		-- cari kartın stok kartına göre ÖZEL indirimleri
    		INSERT INTO @table_variable
    		SELECT  Fiyat_ID, Fiyat_FID, FiyatGrubu_FID, StokKart_FID, StokGrubu_FID, CariKart_FID, CariGrubu_FID, Birimi, ParaBirimi,
    				BirimFiyati, IndirimYuzde, ZamYuzde, BaslangicTarihi, BitisTarihi, KampanyaKodu, IndMasHiz_FID, IndMasHizGrubu, IsDefault, KdvDurumKodu, KdvDurumu, 'iCarininStokKartinaGore'
    		FROM dbo.FIYAT
    		WHERE (CariKart_FID = @gelenCariKart_ID) AND (BirimFiyati IS NULL) AND (StokGrubu_FID IS NULL) AND (CariGrubu_FID IS NULL) AND (CariKart_FID IS NOT NULL) AND (StokKart_FID = @gelenStokKart_ID) AND (FiyatGrubu_FID IS NOT NULL) AND (FiyatGrubu_FID = @FiyatGrubu_FID)
    		--)
    
    
    		-- stok kartının cari grubuna göre indirimleri
    		INSERT INTO @table_variable
    		SELECT  Fiyat_ID, Fiyat_FID, FiyatGrubu_FID, StokKart_FID, StokGrubu_FID, CariKart_FID, CariGrubu_FID, Birimi, ParaBirimi,
    				BirimFiyati, IndirimYuzde, ZamYuzde, BaslangicTarihi, BitisTarihi, KampanyaKodu, IndMasHiz_FID, IndMasHizGrubu, IsDefault, KdvDurumKodu, KdvDurumu, 'iStokgunCariGrubunaGore'
    		FROM dbo.FIYAT
    		WHERE (StokKart_FID = @gelenStokKart_ID) AND (BirimFiyati IS NULL) AND (CariGrubu_FID = @cariGrubu) AND (StokKart_FID IS NOT NULL) AND (CariGrubu_FID IS NOT NULL) AND (CariKart_FID IS NULL) AND (FiyatGrubu_FID IS NOT NULL) AND (FiyatGrubu_FID = @FiyatGrubu_FID)
    
    
    		-- cari kartın stok grubuna göre özel indirimi OK
    		INSERT INTO @table_variable
    		SELECT  Fiyat_ID, Fiyat_FID, FiyatGrubu_FID, StokKart_FID, StokGrubu_FID, CariKart_FID, CariGrubu_FID, Birimi, ParaBirimi,
    				BirimFiyati, IndirimYuzde, ZamYuzde, BaslangicTarihi, BitisTarihi, KampanyaKodu, IndMasHiz_FID, IndMasHizGrubu, IsDefault, KdvDurumKodu, KdvDurumu, 'iCarininStokGrubunaGore'
    		FROM dbo.FIYAT
    		WHERE (CariKart_FID = @gelenCariKart_ID) AND (BirimFiyati IS NULL) AND (CariKart_FID IS NOT NULL) AND (StokKart_FID IS NULL) AND (StokGrubu_FID = @stokGrubu_FID) AND (StokGrubu_FID IS NOT NULL) AND (FiyatGrubu_FID IS NOT NULL) AND (FiyatGrubu_FID = @FiyatGrubu_FID)
    
    
    		-- cari grubunun stok grubuna özel indirimi var mı? OK
    		INSERT INTO @table_variable
    		SELECT  Fiyat_ID, Fiyat_FID, FiyatGrubu_FID, StokKart_FID, StokGrubu_FID, CariKart_FID, CariGrubu_FID, Birimi, ParaBirimi,
    				BirimFiyati, IndirimYuzde, ZamYuzde, BaslangicTarihi, BitisTarihi, KampanyaKodu, IndMasHiz_FID, IndMasHizGrubu, IsDefault, KdvDurumKodu, KdvDurumu, 'iCariGrubunStokGrubunaGore'
    		FROM dbo.FIYAT
    		WHERE (CariGrubu_FID = @cariGrubu) AND (StokGrubu_FID = @stokGrubu_FID) AND (BirimFiyati IS NULL) AND (CariGrubu_FID IS NOT NULL) AND (StokGrubu_FID IS NOT NULL) AND (CariKart_FID IS NULL) AND (StokKart_FID IS NULL) AND (FiyatGrubu_FID IS NOT NULL) AND (FiyatGrubu_FID = @FiyatGrubu_FID)
    
    
    		-- cari grubuna özel indirim
    		INSERT INTO @table_variable
    		SELECT  Fiyat_ID, Fiyat_FID, FiyatGrubu_FID, StokKart_FID, StokGrubu_FID, CariKart_FID, CariGrubu_FID, Birimi, ParaBirimi,
    				BirimFiyati, IndirimYuzde, ZamYuzde, BaslangicTarihi, BitisTarihi, KampanyaKodu, IndMasHiz_FID, IndMasHizGrubu, IsDefault, KdvDurumKodu, KdvDurumu, 'iCarininGrubunaGenel'
    		FROM dbo.FIYAT
    		WHERE (CariGrubu_FID = @cariGrubu) AND (CariGrubu_FID IS NOT NULL) AND (BirimFiyati IS NULL) AND (CariKart_FID IS NULL) AND (StokKart_FID IS NULL) AND (StokGrubu_FID IS NULL) AND (FiyatGrubu_FID IS NOT NULL) AND (FiyatGrubu_FID = @FiyatGrubu_FID)
    
    		-- Stoğun Fiyat grubuna göre indirimi (EN GENEL İNDİRİMDİR) (stok ve cari grubu olmadan) OK
    		INSERT INTO @table_variable
    		SELECT  Fiyat_ID, Fiyat_FID, FiyatGrubu_FID, StokKart_FID, StokGrubu_FID, CariKart_FID, CariGrubu_FID, Birimi, ParaBirimi,
    				BirimFiyati, IndirimYuzde, ZamYuzde, BaslangicTarihi, BitisTarihi, KampanyaKodu, IndMasHiz_FID, IndMasHizGrubu, IsDefault, KdvDurumKodu, KdvDurumu, 'iStogunFiyatGrubunaGenel'
    		FROM dbo.FIYAT
    		WHERE (CariGrubu_FID IS NULL) AND (BirimFiyati IS NULL) AND (CariKart_FID IS NULL) AND (StokGrubu_FID IS NULL) AND (FiyatGrubu_FID IS NOT NULL) AND (FiyatGrubu_FID = @FiyatGrubu_FID)
    	END
    	FETCH NEXT FROM LOOP1 INTO @xID1
    END
    CLOSE LOOP1
    DEALLOCATE LOOP1
    
    
    RETURN
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FN$FiyatListele.md`</small>

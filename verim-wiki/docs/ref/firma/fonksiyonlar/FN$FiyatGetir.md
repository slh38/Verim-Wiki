# FN$FiyatGetir

**Tür:** Tablo Fonksiyonu · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Bir stok için cari, birim ve fiyat grubuna göre geçerli fiyatı ve uygulanacak indirimleri kademeli öncelik kuralıyla çözen ana fiyat fonksiyonu.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@gelenStokKart_ID` | int |  |
| 2 | `@gelenCariKart_ID` | int |  |
| 3 | `@gelenBirim` | varchar(10) |  |
| 4 | `@gelenFiyatGrubu_FID` | int |  |
| 5 | `@olmayanBirimFiyatiniUret` | smallint |  |

## Açıklama

## Kullanım

```sql
SELECT * FROM dbo.[FN$FiyatGetir](@StokKart_ID, @CariKart_ID, @Birim, @FiyatGrubu_FID, @olmayanBirimFiyatiniUret)
-- 0 verilen ID'ler NULL kabul edilir. @olmayanBirimFiyatiniUret = 1 ise istenen birimde fiyat yoksa başka birimin fiyatından çarpanla üretir.
```

Dönüş: fiyat satır(lar)ı — `BirimFiyati`, `IndirimYuzde`, `ZamYuzde`, `KdvDurumKodu`, `PriceType`, `Carpan`…

## Öncelik sırası (fiyat)

Fiyat grubu verilmemişse **carinin fiyat grubu** (`CARIKART.FiyatGrubu_FID`), o da yoksa **varsayılan satış fiyat grubu** (`SECENEK.FiyatGrubu_FID`) kullanılır. İlk bulunan kazanır:

1. **Cariye özel fiyat** — FIYAT.CariKart_FID = cari (`PriceType = 'CariyeOzelFiyat'`)
2. **Cari grubuna özel fiyat** — FIYAT.CariGrubu_FID = carinin grubu (`'CariGrubaOzelFiyat'`)
3. **Fiyat grubuna göre genel fiyat** — stok + fiyat grubu + birim (`'FiyatGrubunaGoreFiyat'`)
4. Cari verilmemişse varsayılan satış fiyat grubundaki fiyat (`'StandartTanimliFiyat'`)
5. Hiçbiri yoksa ve izin verildiyse **başka birimin fiyatından üret** (BIRIMTANIMDT.CARPAN) (`'UretilenFiyat'`)

`BirimFiyati = 0` satırları elenir.

## İndirimler (BirimFiyati NULL olan FIYAT satırları)

Fiyat cariye özel değilse ayrıca indirim satırları eklenir:

| PriceType | Kapsam |
|---|---|
| `iCarininStokKartinaGoreBirimli` / `…Birimsiz` | Bu cariye bu stokta indirim |
| `iCarininStokGrubunaGoreBirimsiz` | Bu cariye stok grubunda indirim |
| `iCarininGenelIndirimiBirimli` / `…Birimsiz` | Carinin genel indirimi |
| `iStokgunCariGrubunaGoreBirimli` | Cari grubuna bu stokta indirim |
| `iCariGrubunStokGrubunaGore` | Cari grubuna stok grubunda indirim |
| `iCarininGrubunaGenel` | Cari grubunun genel indirimi |
| `iStogunFiyatGrubunaGenelBirimli` / `…Birimsiz` | Fiyat grubundaki stok indirimi |

## API için

- Satış ekranı / sipariş / pazar yeri fiyatı hep bu fonksiyonla alınmalı; `STOKKART.SATISFIYATI` son satış fiyatıdır, liste fiyatı değildir.
- Çoklu tablo değişkenli (multi-statement) fonksiyon olduğundan büyük listelerde satır başına çağrı yavaştır. Toplu fiyat listesi için `__TopluFiyatStokListesi` / `FN$FiyatListele` / `FN$YeniFiyatGetir` (CTE tabanlı) değerlendirilmeli.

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
| 21 | `PriceType` | varchar(40) | ✓ |  |
| 22 | `BirimTanim_FID` | int | ✓ |  |
| 23 | `BirimTanimDT_FID` | int | ✓ |  |
| 24 | `Carpan` | decimal(18,6) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [BIRIMCARPAN](../tablolar/BIRIMCARPAN.md) — kolonlar: `BirimCarpan_ID, BirimTanimDT_FID, Carpan, StokKart_FID`
- [BIRIMTANIMDT](../tablolar/BIRIMTANIMDT.md) — kolonlar: `BIRIM, BirimTanimDT_ID, BirimTanim_FID, CARPAN, StokKart_FID`
- [CARIKART](../tablolar/CARIKART.md) — kolonlar: `CariGrubu_FID, CariKart_ID, FiyatGrubu_FID`
- [FIYAT](../tablolar/FIYAT.md) — kolonlar: `AnaBirimCarpani, BaslangicTarihi, BirimFiyati, BirimTanimDT_FID, BirimTanim_FID, Birimi, BitisTarihi, CariGrubu_FID, CariKart_FID, FiyatGrubu_FID, Fiyat_FID, Fiyat_ID, IndMasHizGrubu, IndMasHiz_FID, IndirimYuzde, IsDefault, KampanyaKodu, KdvDurumKodu, KdvDurumu, ParaBirimi, StokGrubu_FID, StokKart_FID, ZamYuzde`
- [SECENEK](../tablolar/SECENEK.md) — kolonlar: `FiyatGrubu_FID`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `BirimTanim_FID, StokGrubu_FID, StokKart_ID, VarsayilanBirim`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:34:52 |
| Rest·Altın | restoran | A | 2020-08-21 14:02:49 |
| Sip·V1 | siparis | A | 2025-01-04 15:11:10 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:37 |
| Mezb·V3 | mezbaha | A | 2026-10-13 12:31:02 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-10-17 12:37:47 |
| eTic·DBMob | eticaret | A | 2026-08-24 14:51:38 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:04:40 |
| Ürt·Zelmira | uretim | A | 2026-03-30 09:30:18 |
| Ürt·Brango | uretim | A | 2026-11-11 10:37:03 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 29ce304c06)"

    ````sql
    
    
    
    CREATE FUNCTION [FN$FiyatGetir]
    (
    	@gelenStokKart_ID		  INT,
    	@gelenCariKart_ID		  INT,
    	@gelenBirim				  VARCHAR(10),
    	@gelenFiyatGrubu_FID	  INT,
    	@olmayanBirimFiyatiniUret SMALLINT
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
    								PriceType varchar(40) NULL,
    								BirimTanim_FID	int NULL,
    								BirimTanimDT_FID int NULL,
    								Carpan	DECIMAL(18,6)
    								)
    AS
    BEGIN
    
    IF @gelenFiyatGrubu_FID = 0
    	SET @gelenFiyatGrubu_FID = NULL
    
    IF @gelenCariKart_ID = 0
    	SET @gelenCariKart_ID = NULL
    
    IF @gelenStokKart_ID = 0
    	SET @gelenStokKart_ID = NULL
    
    DECLARE @cariGrubu_FID		INT,
    		@stokGrubu_FID		INT,
    		@cariFiyatGrubu_FID INT,
    		@birimfiyat			DECIMAL(18,6),
    		@FiyatGrubu_FID		INT,
    		@PriceType			varchar(30),
    		@VarsayilanBirim	varchar(10),
    		@seceneklerdenVarsayilanSatisFiyati decimal(18,6);
    
    SELECT  @seceneklerdenVarsayilanSatisFiyati = FiyatGrubu_FID
    		FROM SECENEK
    
    SELECT  @cariGrubu_FID = CariGrubu_FID,
    		@cariFiyatGrubu_FID = FiyatGrubu_FID
    		FROM dbo.CARIKART
    		WHERE CariKart_ID = @gelenCariKart_ID
    
    IF COALESCE(@cariFiyatGrubu_FID, 0) = 0
    	SET @cariFiyatGrubu_FID = @seceneklerdenVarsayilanSatisFiyati;
    
    IF COALESCE(@cariFiyatGrubu_FID, 0) = 0
    	SET @cariFiyatGrubu_FID = NULL;
    
    SELECT  @stokGrubu_FID = StokGrubu_FID
    		FROM dbo.STOKKART
    		WHERE StokKart_ID = @gelenStokKart_ID
    
    
    IF (@gelenFiyatGrubu_FID IS NOT NULL) AND (@gelenCariKart_ID IS NOT NULL)
    BEGIN
    	-- cari kartın özel fiyat anlaşması
    	INSERT INTO @table_variable
    	SELECT TOP (1) Fiyat_ID, Fiyat_FID, FiyatGrubu_FID, StokKart_FID, StokGrubu_FID, CariKart_FID, CariGrubu_FID, Birimi, ParaBirimi,
    			BirimFiyati, IndirimYuzde, ZamYuzde, BaslangicTarihi, BitisTarihi, KampanyaKodu, IndMasHiz_FID, IndMasHizGrubu, IsDefault, KdvDurumKodu, KdvDurumu, 'CariyeOzelFiyat', dbo.FIYAT.BirimTanim_FID, dbo.FIYAT.BirimTanimDT_FID, COALESCE(AnaBirimCarpani, 1)
    	FROM dbo.FIYAT
    		WHERE (StokKart_FID = @gelenStokKart_ID) AND (CariKart_FID = @gelenCariKart_ID) AND (BirimFiyati IS NOT NULL) AND (CariGrubu_FID IS NULL) AND (StokGrubu_FID IS NULL) AND (FiyatGrubu_FID IS NOT NULL) AND (FiyatGrubu_FID = @gelenFiyatGrubu_FID) AND (Birimi = @gelenBirim) AND (Birimi IS NOT NULL)
    		ORDER BY Fiyat_ID DESC
    
    	IF NOT EXISTS (
    		SELECT * FROM @table_variable
    	)
    	BEGIN
    		-- Cari kartın grubuna göre tanımlanan bir fiyat var mı?
    		INSERT INTO @table_variable
    		SELECT TOP (1) Fiyat_ID, Fiyat_FID, FiyatGrubu_FID, StokKart_FID, StokGrubu_FID, CariKart_FID, CariGrubu_FID, Birimi, ParaBirimi,
    				BirimFiyati, IndirimYuzde, ZamYuzde, BaslangicTarihi, BitisTarihi, KampanyaKodu, IndMasHiz_FID, IndMasHizGrubu, IsDefault, KdvDurumKodu, KdvDurumu, 'CariGrubaOzelFiyat', dbo.FIYAT.BirimTanim_FID, dbo.FIYAT.BirimTanimDT_FID, COALESCE(AnaBirimCarpani, 1)
    		FROM dbo.FIYAT
    			WHERE (StokKart_FID = @gelenStokKart_ID) AND (BirimFiyati IS NOT NULL) AND (StokKart_FID IS NOT NULL) AND (CariGrubu_FID = @cariGrubu_FID) AND (FiyatGrubu_FID IS NOT NULL) AND (FiyatGrubu_FID = @gelenFiyatGrubu_FID) AND (Birimi = @gelenBirim) AND (Birimi IS NOT NULL) AND (CariKart_FID IS NULL)
    			ORDER BY Fiyat_ID DESC
    	END
    
    	IF NOT EXISTS (
    		SELECT * FROM @table_variable
    	)
    	BEGIN
    		INSERT INTO @table_variable
    		SELECT TOP (1) Fiyat_ID, Fiyat_FID, FiyatGrubu_FID, StokKart_FID, StokGrubu_FID, CariKart_FID, CariGrubu_FID, Birimi, ParaBirimi,
    				BirimFiyati, IndirimYuzde, ZamYuzde, BaslangicTarihi, BitisTarihi, KampanyaKodu, IndMasHiz_FID, IndMasHizGrubu, IsDefault, KdvDurumKodu, KdvDurumu, 'StandartTanimliFiyat', dbo.FIYAT.BirimTanim_FID, dbo.FIYAT.BirimTanimDT_FID, COALESCE(AnaBirimCarpani, 1)
    		FROM dbo.FIYAT
    			WHERE (StokKart_FID = @gelenStokKart_ID) AND (FiyatGrubu_FID = @gelenFiyatGrubu_FID) AND (BirimFiyati IS NOT NULL) AND (CariGrubu_FID IS NULL) AND (Birimi = @gelenBirim) AND (Birimi IS NOT NULL) AND (CariKart_FID IS NULL)
    			ORDER BY Fiyat_ID DESC
    	END
    END
    
    
    IF NOT EXISTS (
    	SELECT * FROM @table_variable
    )
    	IF (@gelenFiyatGrubu_FID IS NULL) AND (@cariFiyatGrubu_FID IS NOT NULL) AND (@gelenCariKart_ID IS NOT NULL)
    	BEGIN
    		-- cari kartın özel fiyat anlaşması
    		INSERT INTO @table_variable
    		SELECT TOP (1) Fiyat_ID, Fiyat_FID, FiyatGrubu_FID, StokKart_FID, StokGrubu_FID, CariKart_FID, CariGrubu_FID, Birimi, ParaBirimi,
    				BirimFiyati, IndirimYuzde, ZamYuzde, BaslangicTarihi, BitisTarihi, KampanyaKodu, IndMasHiz_FID, IndMasHizGrubu, IsDefault, KdvDurumKodu, KdvDurumu, 'CariyeOzelFiyat2', dbo.FIYAT.BirimTanim_FID, dbo.FIYAT.BirimTanimDT_FID, COALESCE(AnaBirimCarpani, 1)
    		FROM dbo.FIYAT
    			WHERE (StokKart_FID = @gelenStokKart_ID) AND (CariKart_FID = @gelenCariKart_ID) AND (BirimFiyati IS NOT NULL) AND (CariGrubu_FID IS NULL) AND (StokGrubu_FID IS NULL) AND (FiyatGrubu_FID IS NOT NULL)  AND (FiyatGrubu_FID = @cariFiyatGrubu_FID) AND (Birimi = @gelenBirim) AND (Birimi IS NOT NULL)
    			ORDER BY Fiyat_ID DESC
    
    		IF NOT EXISTS (
    			SELECT * FROM @table_variable
    		)
    		BEGIN
    			-- Cari kartın grubuna göre tanımlanan bir fiyat var mı?
    			INSERT INTO @table_variable
    			SELECT TOP (1) Fiyat_ID, Fiyat_FID, FiyatGrubu_FID, StokKart_FID, StokGrubu_FID, CariKart_FID, CariGrubu_FID, Birimi, ParaBirimi,
    					BirimFiyati, IndirimYuzde, ZamYuzde, BaslangicTarihi, BitisTarihi, KampanyaKodu, IndMasHiz_FID, IndMasHizGrubu, IsDefault, KdvDurumKodu, KdvDurumu, 'CariGrubaOzelFiyat2', dbo.FIYAT.BirimTanim_FID, dbo.FIYAT.BirimTanimDT_FID, COALESCE(AnaBirimCarpani, 1)
    			FROM dbo.FIYAT
    				WHERE (StokKart_FID = @gelenStokKart_ID) AND (BirimFiyati IS NOT NULL) AND (StokKart_FID IS NOT NULL) AND (CariGrubu_FID IS NOT NULL) AND (CariGrubu_FID = @cariGrubu_FID) AND (FiyatGrubu_FID IS NOT NULL)  AND (FiyatGrubu_FID = @cariFiyatGrubu_FID) AND (Birimi = @gelenBirim) AND (Birimi IS NOT NULL)
    				ORDER BY Fiyat_ID DESC
    		END
    
    		IF NOT EXISTS (
    			SELECT * FROM @table_variable
    		)
    		BEGIN
    			-- cari kartın default fiyatı var ise o fiyatı getirir
    			INSERT INTO @table_variable
    			SELECT TOP (1) Fiyat_ID, Fiyat_FID, FiyatGrubu_FID, StokKart_FID, StokGrubu_FID, CariKart_FID, CariGrubu_FID, Birimi, ParaBirimi,
    					BirimFiyati, IndirimYuzde, ZamYuzde, BaslangicTarihi, BitisTarihi, KampanyaKodu, IndMasHiz_FID, IndMasHizGrubu, IsDefault, KdvDurumKodu, KdvDurumu, 'StandartTanimliFiyat2', dbo.FIYAT.BirimTanim_FID, dbo.FIYAT.BirimTanimDT_FID, COALESCE(AnaBirimCarpani, 1)
    			FROM dbo.FIYAT
    				WHERE (StokKart_FID = @gelenStokKart_ID) AND (FiyatGrubu_FID = @cariFiyatGrubu_FID) AND (BirimFiyati IS NOT NULL) AND (CariGrubu_FID IS NULL) AND (Birimi = @gelenBirim) AND (Birimi IS NOT NULL) AND (CariKart_FID IS NULL)
    				ORDER BY Fiyat_ID DESC
    		END
    	END
    
    IF NOT EXISTS (
    	SELECT * FROM @table_variable
    )
    BEGIN
    	IF (@gelenFiyatGrubu_FID IS NOT NULL) AND (@gelenCariKart_ID IS NULL)
    	BEGIN
    
    		INSERT INTO @table_variable
    		SELECT TOP (1) Fiyat_ID, Fiyat_FID, FiyatGrubu_FID, StokKart_FID, StokGrubu_FID, CariKart_FID, CariGrubu_FID, Birimi, ParaBirimi,
    				BirimFiyati, IndirimYuzde, ZamYuzde, BaslangicTarihi, BitisTarihi, KampanyaKodu, IndMasHiz_FID, IndMasHizGrubu, IsDefault, KdvDurumKodu, KdvDurumu, 'FiyatGrubunaGoreFiyat', dbo.FIYAT.BirimTanim_FID, dbo.FIYAT.BirimTanimDT_FID, COALESCE(AnaBirimCarpani, 1)
    		FROM dbo.FIYAT
    			WHERE (StokKart_FID = @gelenStokKart_ID) AND (CariKart_FID IS NULL) AND (BirimFiyati IS NOT NULL) AND (CariGrubu_FID IS NULL) AND (StokGrubu_FID IS NULL) AND (FiyatGrubu_FID = @gelenFiyatGrubu_FID) AND (Birimi = @gelenBirim) AND (Birimi IS NOT NULL)
    			ORDER BY Fiyat_ID DESC
    	END
    END
    
    IF NOT EXISTS (
    	SELECT * FROM @table_variable
    )
    BEGIN
    	IF (@gelenFiyatGrubu_FID IS NULL) AND (@cariFiyatGrubu_FID IS NOT NULL) AND (@gelenCariKart_ID IS NULL)
    	BEGIN
    
    		INSERT INTO @table_variable
    		SELECT TOP (1) Fiyat_ID, Fiyat_FID, FiyatGrubu_FID, StokKart_FID, StokGrubu_FID, CariKart_FID, CariGrubu_FID, Birimi, ParaBirimi,
    				BirimFiyati, IndirimYuzde, ZamYuzde, BaslangicTarihi, BitisTarihi, KampanyaKodu, IndMasHiz_FID, IndMasHizGrubu, IsDefault, KdvDurumKodu, KdvDurumu, 'FiyatGrubunaGoreFiyat', dbo.FIYAT.BirimTanim_FID, dbo.FIYAT.BirimTanimDT_FID, COALESCE(AnaBirimCarpani, 1)
    		FROM dbo.FIYAT
    			WHERE (StokKart_FID = @gelenStokKart_ID) AND (CariKart_FID IS NULL) AND (BirimFiyati IS NOT NULL) AND (CariGrubu_FID IS NULL) AND (StokGrubu_FID IS NULL) AND (FiyatGrubu_FID = @cariFiyatGrubu_FID) AND (Birimi = @gelenBirim) AND (Birimi IS NOT NULL)
    			ORDER BY Fiyat_ID DESC
    	END
    END
    
    
    IF NOT EXISTS (
    	SELECT * FROM @table_variable
    )
    BEGIN
    	IF (@gelenCariKart_ID IS NULL)
    	BEGIN
    		-- Stok kartının seçeneklerdeki varsayılan  fiyat grubuna göre fiyatı var ise getirir
    		INSERT INTO @table_variable
    		SELECT TOP (1) Fiyat_ID, Fiyat_FID, FiyatGrubu_FID, StokKart_FID, StokGrubu_FID, CariKart_FID, CariGrubu_FID, Birimi, ParaBirimi,
    				BirimFiyati, IndirimYuzde, ZamYuzde, BaslangicTarihi, BitisTarihi, KampanyaKodu, IndMasHiz_FID, IndMasHizGrubu, IsDefault, KdvDurumKodu, KdvDurumu, 'StandartTanimliFiyat3', dbo.FIYAT.BirimTanim_FID, dbo.FIYAT.BirimTanimDT_FID, COALESCE(AnaBirimCarpani, 1)
    		FROM dbo.FIYAT
    			WHERE (StokKart_FID = @gelenStokKart_ID) AND (FiyatGrubu_FID = @seceneklerdenVarsayilanSatisFiyati) AND (BirimFiyati IS NOT NULL) AND (CariGrubu_FID IS NULL) AND (Birimi = @gelenBirim) AND (Birimi IS NOT NULL)
    			ORDER BY Fiyat_ID DESC
    	END
    END
    
    
    
    IF NOT EXISTS (
    	SELECT * FROM @table_variable
    ) AND @olmayanBirimFiyatiniUret = 1
    BEGIN
    
    	DECLARE @fiyatGrubu_ID		 INT;
    	DECLARE @birimTanim_FID		 INT;
    	DECLARE @birimTanimDT_FID	 INT;
    	DECLARE @anaBirimeGoreCarpan DECIMAL(18,6);
    
    	SELECT @birimTanim_FID  = BirimTanim_FID,
    		   @VarsayilanBirim = VarsayilanBirim
    		FROM dbo.STOKKART
    		WHERE StokKart_ID = @gelenStokKart_ID;
    
    	SELECT @birimTanimDT_FID = BirimTanimDT_ID
    		FROM dbo.BIRIMTANIMDT
    		WHERE (BirimTanim_FID = @birimTanim_FID) AND (BIRIM = @gelenBirim);
    
    	select @anaBirimeGoreCarpan =  CASE WHEN (SELECT ISNULL(count(BirimCarpan_ID),0)
    												 FROM BIRIMCARPAN
    									             WHERE StokKart_FID = @gelenStokKart_ID and BirimTanimDT_FID = @birimTanimDT_FID
    											  ) > 0
    											THEN (SELECT Carpan
    												 FROM BIRIMCARPAN
    												 WHERE (StokKart_FID = @gelenStokKart_ID) and (BirimTanimDT_FID = @birimTanimDT_FID)
    												 )
    										WHEN (SELECT ISNULL(count(BirimTanimDT_ID),0)
    													 FROM BIRIMTANIMDT
    													 WHERE StokKart_FID = @gelenStokKart_ID and BIRIM = @gelenBirim
    												  ) > 0
    												THEN (SELECT BIRIMTANIMDT.CARPAN
    																 FROM BIRIMTANIMDT
    																 WHERE StokKart_FID = @gelenStokKart_ID and BIRIM = @gelenBirim
    													 )
    										ELSE (SELECT BIRIMTANIMDT.CARPAN
    														 FROM BIRIMTANIMDT
    														 WHERE BirimTanimDT_ID = @birimTanimDT_FID
    												 )
    								   END;
    
    
    	SET @FiyatGrubu_ID = COALESCE(@gelenFiyatGrubu_FID, 0);
    
    	IF COALESCE(@FiyatGrubu_ID, 0) = 0
    		SELECT @FiyatGrubu_ID = FiyatGrubu_FID FROM dbo.CARIKART WHERE CariKart_ID = @gelenCariKart_ID;
    
    	IF COALESCE(@FiyatGrubu_ID, 0) = 0
    		SELECT @FiyatGrubu_ID = FiyatGrubu_FID FROM dbo.CARIKART;
    
    	IF COALESCE(@FiyatGrubu_ID, 0) = 0
    		SELECT @FiyatGrubu_ID = FiyatGrubu_FID FROM dbo.SECENEK;
    
    	INSERT INTO @table_variable
    		SELECT    TOP (1)  1, dbo.FIYAT.Fiyat_FID, dbo.FIYAT.FiyatGrubu_FID, dbo.FIYAT.StokKart_FID, dbo.FIYAT.StokGrubu_FID, dbo.FIYAT.CariKart_FID,
    							  dbo.FIYAT.CariGrubu_FID, dbo.FIYAT.Birimi, dbo.FIYAT.ParaBirimi, dbo.FIYAT.BirimFiyati, dbo.FIYAT.IndirimYuzde, dbo.FIYAT.ZamYuzde,
    							  dbo.FIYAT.BaslangicTarihi, dbo.FIYAT.BitisTarihi, dbo.FIYAT.KampanyaKodu, dbo.FIYAT.IndMasHiz_FID, dbo.FIYAT.IndMasHizGrubu, dbo.FIYAT.IsDefault,
    							  dbo.FIYAT.KdvDurumKodu, dbo.FIYAT.KdvDurumu, 'UretilenFiyat', dbo.FIYAT.BirimTanim_FID, dbo.FIYAT.BirimTanimDT_FID, COALESCE(AnaBirimCarpani, 1)
    		FROM         dbo.FIYAT
    		WHERE (dbo.FIYAT.FiyatGrubu_FID = @FiyatGrubu_ID) AND (dbo.FIYAT.StokKart_FID = @gelenStokKart_ID) AND (COALESCE(dbo.FIYAT.AnaBirimCarpani, 1) = 1)
    		  AND (dbo.FIYAT.CariKart_FID = @gelenCariKart_ID) AND (COALESCE(dbo.FIYAT.BirimFiyati, 0) <> 0)
    
    	IF NOT EXISTS (
    		SELECT * FROM @table_variable
    	)
    	BEGIN
    	INSERT INTO @table_variable
    		SELECT    TOP (1)  1, dbo.FIYAT.Fiyat_FID, dbo.FIYAT.FiyatGrubu_FID, dbo.FIYAT.StokKart_FID, dbo.FIYAT.StokGrubu_FID, dbo.FIYAT.CariKart_FID,
    							  dbo.FIYAT.CariGrubu_FID, dbo.FIYAT.Birimi, dbo.FIYAT.ParaBirimi, dbo.FIYAT.BirimFiyati, dbo.FIYAT.IndirimYuzde, dbo.FIYAT.ZamYuzde,
    							  dbo.FIYAT.BaslangicTarihi, dbo.FIYAT.BitisTarihi, dbo.FIYAT.KampanyaKodu, dbo.FIYAT.IndMasHiz_FID, dbo.FIYAT.IndMasHizGrubu, dbo.FIYAT.IsDefault,
    							  dbo.FIYAT.KdvDurumKodu, dbo.FIYAT.KdvDurumu, 'UretilenFiyat2', dbo.FIYAT.BirimTanim_FID, dbo.FIYAT.BirimTanimDT_FID, COALESCE(AnaBirimCarpani, 1)
    		FROM         dbo.FIYAT
    		WHERE (dbo.FIYAT.FiyatGrubu_FID = @FiyatGrubu_ID) AND (dbo.FIYAT.StokKart_FID = @gelenStokKart_ID) AND (COALESCE(dbo.FIYAT.AnaBirimCarpani, 1) = 1)
    		  AND (dbo.FIYAT.CariGrubu_FID = @cariGrubu_FID) AND (COALESCE(dbo.FIYAT.BirimFiyati, 0) <> 0)
    	END;
    
    	IF NOT EXISTS (
    		SELECT * FROM @table_variable
    	)
    	BEGIN
    	INSERT INTO @table_variable
    		SELECT    TOP (1)  1, dbo.FIYAT.Fiyat_FID, dbo.FIYAT.FiyatGrubu_FID, dbo.FIYAT.StokKart_FID, dbo.FIYAT.StokGrubu_FID, dbo.FIYAT.CariKart_FID,
    							  dbo.FIYAT.CariGrubu_FID, dbo.FIYAT.Birimi, dbo.FIYAT.ParaBirimi, dbo.FIYAT.BirimFiyati, dbo.FIYAT.IndirimYuzde, dbo.FIYAT.ZamYuzde,
    							  dbo.FIYAT.BaslangicTarihi, dbo.FIYAT.BitisTarihi, dbo.FIYAT.KampanyaKodu, dbo.FIYAT.IndMasHiz_FID, dbo.FIYAT.IndMasHizGrubu, dbo.FIYAT.IsDefault,
    							  dbo.FIYAT.KdvDurumKodu, dbo.FIYAT.KdvDurumu, 'UretilenFiyat3', dbo.FIYAT.BirimTanim_FID, dbo.FIYAT.BirimTanimDT_FID, COALESCE(AnaBirimCarpani, 1)
    		FROM         dbo.FIYAT
    		WHERE (dbo.FIYAT.FiyatGrubu_FID = @FiyatGrubu_ID) AND (CariKart_FID is null) AND (dbo.FIYAT.StokKart_FID = @gelenStokKart_ID) AND (COALESCE(dbo.FIYAT.AnaBirimCarpani, 1) = 1)
    		  AND (COALESCE(dbo.FIYAT.BirimFiyati, 0) <> 0)
    	END;
    
    
    	UPDATE @table_variable
    		SET birimFiyati		 = BirimFiyati * @anaBirimeGoreCarpan,
    			Birimi			 = @gelenBirim,
    			BirimTanim_FID	 = @birimTanim_FID,
    			BirimTanimDT_FID = @birimTanimDT_FID,
    			Carpan			 = @anaBirimeGoreCarpan
    		WHERE Fiyat_ID = 1;
    
    	DELETE FROM @table_variable WHERE COALESCE(BirimFiyati, 0) = 0;
    	--SELECT * FROM @table_variable;
    
    END;
    
    	SELECT @FiyatGrubu_FID = FiyatGrubu_FID, @PriceType = PriceType FROM @table_variable WHERE BirimFiyati IS NOT NULL
    
    	IF @PriceType <> 'CariyeOzelFiyat'
    	BEGIN
    
    		-- cari kartın stok kartına göre birimsiz ÖZEL indirimleri
    		INSERT INTO @table_variable
    		SELECT  Fiyat_ID, Fiyat_FID, FiyatGrubu_FID, StokKart_FID, StokGrubu_FID, CariKart_FID, CariGrubu_FID, Birimi, ParaBirimi,
    				BirimFiyati, IndirimYuzde, ZamYuzde, BaslangicTarihi, BitisTarihi, KampanyaKodu, IndMasHiz_FID, IndMasHizGrubu, IsDefault, KdvDurumKodu, KdvDurumu, 'iCarininStokKartinaGoreBirimsiz', dbo.FIYAT.BirimTanim_FID, dbo.FIYAT.BirimTanimDT_FID, COALESCE(AnaBirimCarpani, 1)
    		FROM dbo.FIYAT
    		WHERE (CariKart_FID = @gelenCariKart_ID) AND (BirimFiyati IS NULL) AND (StokGrubu_FID IS NULL) AND (CariGrubu_FID IS NULL)  AND (StokKart_FID = @gelenStokKart_ID) AND (FiyatGrubu_FID = @FiyatGrubu_FID) AND (Birimi IS NULL)
    		--)
    
    		IF NOT EXISTS (
    		SELECT * FROM @table_variable WHERE PriceType = 'iCarininStokKartinaGoreBirimsiz'
    		)
    		BEGIN
    			-- cari kartın stok kartına göre birimli birimsiz ÖZEL indirimleri
    			INSERT INTO @table_variable
    			SELECT  Fiyat_ID, Fiyat_FID, FiyatGrubu_FID, StokKart_FID, StokGrubu_FID, CariKart_FID, CariGrubu_FID, Birimi, ParaBirimi,
    					BirimFiyati, IndirimYuzde, ZamYuzde, BaslangicTarihi, BitisTarihi, KampanyaKodu, IndMasHiz_FID, IndMasHizGrubu, IsDefault, KdvDurumKodu, KdvDurumu, 'iCarininStokKartinaGoreBirimli', dbo.FIYAT.BirimTanim_FID, dbo.FIYAT.BirimTanimDT_FID, COALESCE(AnaBirimCarpani, 1)
    			FROM dbo.FIYAT
    			WHERE (CariKart_FID = @gelenCariKart_ID) AND (BirimFiyati IS NULL) AND (StokGrubu_FID IS NULL) AND (CariGrubu_FID IS NULL)  AND (StokKart_FID = @gelenStokKart_ID) AND (FiyatGrubu_FID = @FiyatGrubu_FID) AND (Birimi = @gelenBirim)
    		END;
    
    		IF NOT EXISTS (
    		SELECT * FROM @table_variable WHERE PriceType = 'iCarininStokKartinaGoreBirimli'
    		)
    		BEGIN
    			-- stok kartının cari grubuna göre birimli indirimleri
    			INSERT INTO @table_variable
    			SELECT  Fiyat_ID, Fiyat_FID, FiyatGrubu_FID, StokKart_FID, StokGrubu_FID, CariKart_FID, CariGrubu_FID, Birimi, ParaBirimi,
    					BirimFiyati, IndirimYuzde, ZamYuzde, BaslangicTarihi, BitisTarihi, KampanyaKodu, IndMasHiz_FID, IndMasHizGrubu, IsDefault, KdvDurumKodu, KdvDurumu, 'iStokgunCariGrubunaGoreBirimli', dbo.FIYAT.BirimTanim_FID, dbo.FIYAT.BirimTanimDT_FID, COALESCE(AnaBirimCarpani, 1)
    			FROM dbo.FIYAT
    			WHERE (StokKart_FID = @gelenStokKart_ID) AND (BirimFiyati IS NULL) AND (CariGrubu_FID = @cariGrubu_FID) AND (CariKart_FID IS NULL) AND (FiyatGrubu_FID = @FiyatGrubu_FID) AND (Birimi = @gelenBirim)
    		END;
    
    		IF NOT EXISTS (
    		SELECT * FROM @table_variable WHERE PriceType = 'iCarininStokKartinaGoreBirimli' OR PriceType = 'iStokgunCariGrubunaGoreBirimli'
    		)
    		BEGIN
    			-- cari kartın stok grubuna göre birimsiz özel indirimi OK
    			INSERT INTO @table_variable
    			SELECT  Fiyat_ID, Fiyat_FID, FiyatGrubu_FID, StokKart_FID, StokGrubu_FID, CariKart_FID, CariGrubu_FID, Birimi, ParaBirimi,
    					BirimFiyati, IndirimYuzde, ZamYuzde, BaslangicTarihi, BitisTarihi, KampanyaKodu, IndMasHiz_FID, IndMasHizGrubu, IsDefault, KdvDurumKodu, KdvDurumu, 'iCarininStokGrubunaGoreBirimsiz', dbo.FIYAT.BirimTanim_FID, dbo.FIYAT.BirimTanimDT_FID, COALESCE(AnaBirimCarpani, 1)
    			FROM dbo.FIYAT
    			WHERE (CariKart_FID = @gelenCariKart_ID) AND (BirimFiyati IS NULL) AND (StokKart_FID IS NULL) AND (StokGrubu_FID = @stokGrubu_FID) AND (FiyatGrubu_FID = @FiyatGrubu_FID) AND (Birimi IS NULL)
    		END;
    
    		IF NOT EXISTS (
    		SELECT * FROM @table_variable WHERE PriceType = 'iCarininStokKartinaGoreBirimli' OR PriceType = 'iStokgunCariGrubunaGoreBirimli' OR PriceType = 'iCarininStokGrubunaGoreBirimsiz'
    		)
    		BEGIN
    			-- cari kartın genel indirimi birimsiz
    			INSERT INTO @table_variable
    			SELECT  Fiyat_ID, Fiyat_FID, FiyatGrubu_FID, StokKart_FID, StokGrubu_FID, CariKart_FID, CariGrubu_FID, Birimi, ParaBirimi,
    					BirimFiyati, IndirimYuzde, ZamYuzde, BaslangicTarihi, BitisTarihi, KampanyaKodu, IndMasHiz_FID, IndMasHizGrubu, IsDefault, KdvDurumKodu, KdvDurumu, 'iCarininGenelIndirimiBirimsiz', dbo.FIYAT.BirimTanim_FID, dbo.FIYAT.BirimTanimDT_FID, COALESCE(AnaBirimCarpani, 1)
    			FROM dbo.FIYAT
    			WHERE (CariKart_FID = @gelenCariKart_ID) AND (BirimFiyati IS NULL) AND (FiyatGrubu_FID = @FiyatGrubu_FID) AND (StokGrubu_FID IS NULL) AND (StokKart_FID IS NULL) AND (Birimi IS NULL)
    			--)
    		END
    
    		IF NOT EXISTS (
    		SELECT * FROM @table_variable WHERE PriceType = 'iCarininStokKartinaGoreBirimli' OR PriceType = 'iStokgunCariGrubunaGoreBirimli' OR PriceType = 'iCarininStokGrubunaGoreBirimsiz'  OR PriceType = 'iCarininGenelIndirimiBirimsiz'
    		)
    		BEGIN
    			-- cari kartın genel indirimi birimsiz
    			INSERT INTO @table_variable
    			SELECT  Fiyat_ID, Fiyat_FID, FiyatGrubu_FID, StokKart_FID, StokGrubu_FID, CariKart_FID, CariGrubu_FID, Birimi, ParaBirimi,
    					BirimFiyati, IndirimYuzde, ZamYuzde, BaslangicTarihi, BitisTarihi, KampanyaKodu, IndMasHiz_FID, IndMasHizGrubu, IsDefault, KdvDurumKodu, KdvDurumu, 'iCarininGenelIndirimiBirimli', dbo.FIYAT.BirimTanim_FID, dbo.FIYAT.BirimTanimDT_FID, COALESCE(AnaBirimCarpani, 1)
    			FROM dbo.FIYAT
    			WHERE (CariKart_FID = @gelenCariKart_ID) AND (BirimFiyati IS NULL) AND (FiyatGrubu_FID = @FiyatGrubu_FID) AND (StokGrubu_FID IS NULL) AND (StokKart_FID IS NULL) AND (Birimi = @gelenBirim)
    			--)
    		END
    
    		IF NOT EXISTS (
    		SELECT * FROM @table_variable WHERE PriceType = 'iCarininStokKartinaGoreBirimli' OR PriceType = 'iStokgunCariGrubunaGoreBirimli' OR PriceType = 'iCarininStokGrubunaGoreBirimsiz' OR PriceType = 'iCarininGenelIndirimiBirimsiz' OR PriceType = 'iCarininGenelIndirimiBirimli'
    		)
    		BEGIN
    			-- cari grubunun stok grubuna özel indirimi var mı? OK
    			INSERT INTO @table_variable
    			SELECT  Fiyat_ID, Fiyat_FID, FiyatGrubu_FID, StokKart_FID, StokGrubu_FID, CariKart_FID, CariGrubu_FID, Birimi, ParaBirimi,
    					BirimFiyati, IndirimYuzde, ZamYuzde, BaslangicTarihi, BitisTarihi, KampanyaKodu, IndMasHiz_FID, IndMasHizGrubu, IsDefault, KdvDurumKodu, KdvDurumu, 'iCariGrubunStokGrubunaGore', dbo.FIYAT.BirimTanim_FID, dbo.FIYAT.BirimTanimDT_FID, COALESCE(AnaBirimCarpani, 1)
    			FROM dbo.FIYAT
    			WHERE (CariGrubu_FID = @cariGrubu_FID) AND (StokGrubu_FID = @stokGrubu_FID) AND (BirimFiyati IS NULL) AND (CariKart_FID IS NULL) AND (StokKart_FID IS NULL) AND (FiyatGrubu_FID = @FiyatGrubu_FID) AND (Birimi = @gelenBirim)
    
    			-- stok kartın fiyatına indirimi var mı? (EN GENEL 1. İNDİRİMDİR ve BİRİM BAĞIMSIZLIĞI VARDIR)
    			INSERT INTO @table_variable
    			SELECT  Fiyat_ID, Fiyat_FID, FiyatGrubu_FID, StokKart_FID, StokGrubu_FID, CariKart_FID, CariGrubu_FID, Birimi, ParaBirimi,
    					BirimFiyati, IndirimYuzde, ZamYuzde, BaslangicTarihi, BitisTarihi, KampanyaKodu, IndMasHiz_FID, IndMasHizGrubu, IsDefault,KdvDurumKodu, KdvDurumu, 'iStogunFiyatGrubunaGenelBirimsiz', dbo.FIYAT.BirimTanim_FID, dbo.FIYAT.BirimTanimDT_FID, COALESCE(AnaBirimCarpani, 1)
    			FROM dbo.FIYAT
    			WHERE (StokKart_FID = @gelenStokKart_ID) AND (CariGrubu_FID IS NULL) AND (BirimFiyati IS NULL) AND (CariKart_FID IS NULL) AND (StokGrubu_FID IS NULL) AND (FiyatGrubu_FID = @FiyatGrubu_FID) AND (Birimi IS NULL);
    
    			-- stok kartın fiyata indirimi var mı? (EN GENEL 2. İNDİRİMDİR)
    			INSERT INTO @table_variable
    			SELECT  Fiyat_ID, Fiyat_FID, FiyatGrubu_FID, StokKart_FID, StokGrubu_FID, CariKart_FID, CariGrubu_FID, Birimi, ParaBirimi,
    					BirimFiyati, IndirimYuzde, ZamYuzde, BaslangicTarihi, BitisTarihi, KampanyaKodu, IndMasHiz_FID, IndMasHizGrubu, IsDefault, KdvDurumKodu, KdvDurumu, 'iStogunFiyatGrubunaGenelBirimli', dbo.FIYAT.BirimTanim_FID, dbo.FIYAT.BirimTanimDT_FID, COALESCE(AnaBirimCarpani, 1)
    			FROM dbo.FIYAT
    			WHERE (StokKart_FID = @gelenStokKart_ID) AND (CariGrubu_FID IS NULL) AND (BirimFiyati IS NULL) AND (CariKart_FID IS NULL) AND (StokGrubu_FID IS NULL) AND (FiyatGrubu_FID = @FiyatGrubu_FID) AND (Birimi = @gelenBirim)
    
    			-- cari kartın GRUBUNA ÖZEL BİR İNDİRİM VAR MI (EN GENEL 3. İNDİRİMDİR) (stok grubu bağımsız) OK
    			INSERT INTO @table_variable
    			SELECT  Fiyat_ID, Fiyat_FID, FiyatGrubu_FID, StokKart_FID, StokGrubu_FID, CariKart_FID, CariGrubu_FID, Birimi, ParaBirimi,
    					BirimFiyati, IndirimYuzde, ZamYuzde, BaslangicTarihi, BitisTarihi, KampanyaKodu, IndMasHiz_FID, IndMasHizGrubu, IsDefault, KdvDurumKodu, KdvDurumu, 'iCarininGrubunaGenel', dbo.FIYAT.BirimTanim_FID, dbo.FIYAT.BirimTanimDT_FID, COALESCE(AnaBirimCarpani, 1)
    			FROM dbo.FIYAT
    			WHERE (CariGrubu_FID = @cariGrubu_FID) AND (BirimFiyati IS NULL) AND (CariKart_FID IS NULL) AND (StokKart_FID IS NULL) AND (StokGrubu_FID IS NULL) AND (FiyatGrubu_FID = @FiyatGrubu_FID) AND (Birimi = @gelenBirim)
    		END
    	END
    
    RETURN
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FN$FiyatGetir.md`</small>

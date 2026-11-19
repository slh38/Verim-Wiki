# TGR_FIYAT_After_Update

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Fiyat değişince takım ürün bileşen fiyatlarını (TAKIMURUN) günceller ve eski fiyatı FIYAT_UPT'e (fiyat geçmişi) yazar.

## Trigger bilgisi

- **Tablo:** [FIYAT](../tablolar/FIYAT.md)
- **Olaylar:** UPDATE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [FIYAT_UPT](../tablolar/FIYAT_UPT.md) — kolonlar: `AnaBirimCarpani, BARKODU, BaslangicTarihi, BirimFiyati, BirimTanimDT_FID, BirimTanim_FID, Birimi, BitisTarihi, CariGrubu_FID, CariKart_FID, FiyatGrubuSiraNo, FiyatGrubu_FID, FiyatTurKodu, Fiyat_FID, Fiyat_ID, IndMasHizGrubu, IndMasHiz_FID, IndirimYuzde, IsDefault, KampanyaKodu, KdvDurumKodu, KdvDurumu, ListeFiyati, ParaBirimi, StokGrubu_FID, StokKart_FID, UpdateZamani, Yuvarlama, ZamYuzde`
- [TAKIMURUN](../tablolar/TAKIMURUN.md) — kolonlar: `BirimFiyat, ToplamFiyat`

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:19 |
| Rest·Altın | restoran | A | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | A | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | A | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | A | 2025-01-02 13:36:45 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:41 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:48 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:22 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:13 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:25 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 8e5592662c)"

    ````sql
    
    -- =============================================
    -- Author:		<Author,,Levent>
    -- Create date: <Create Date,,28.05.2011:20:23>
    -- Description:	<Description,,
    -- =============================================
    CREATE TRIGGER [dbo].[TGR_FIYAT_After_Update]
       ON  [dbo].[FIYAT]
       AFTER UPDATE
    AS
    BEGIN
    
    DECLARE @updatedBirimFiyati		DECIMAL(18,6),
    		@deletedBirimFiyati		DECIMAL(18,6),
    		@updatedFiyatGrubu_FID	INT,
    		@updatedStokKart_FID	INT,
    		@updatedBirimi			VARCHAR(10),
    		@updatedAnaBirimCarpani DECIMAL(18, 6),
    		@updatedIndirimYuzde	DECIMAL(18, 6),
    		@deletedIndirimYuzde	DECIMAL(18, 6),
    		@updatedZamYuzde	DECIMAL(18, 6),
    		@deletedZamYuzde	DECIMAL(18, 6)
    
    SELECT	@updatedBirimFiyati		= BirimFiyati,
    		@updatedFiyatGrubu_FID	= FiyatGrubu_FID,
    		@updatedStokKart_FID	= StokKart_FID,
    		@updatedBirimi			= Birimi,
    		@updatedAnaBirimCarpani = AnaBirimCarpani,
    		@updatedIndirimYuzde	= Coalesce(IndirimYuzde,0),
    		@updatedZamYuzde		= Coalesce(ZamYuzde,0)
    FROM INSERTED;
    
    SELECT	@deletedBirimFiyati		= BirimFiyati,
    		@deletedIndirimYuzde	= Coalesce(IndirimYuzde,0),
    		@deletedZamYuzde		= Coalesce(ZamYuzde,0)
    FROM DELETED;
    
    	IF EXISTS (SELECT TOP(1) * FROM TAKIMURUN WHERE StokKart_FID = @updatedStokKart_FID)
    	BEGIN
    	IF EXISTS (SELECT BirimFiyat FROM TAKIMURUN WHERE (FiyatGrubu_FID = @updatedFiyatGrubu_FID) AND (StokKart_FID = @updatedStokKart_FID) AND (Birimi = @updatedBirimi))
    		UPDATE TAKIMURUN SET BirimFiyat = @updatedBirimFiyati, ToplamFiyat = Miktar * @updatedBirimFiyati WHERE (FiyatGrubu_FID = @updatedFiyatGrubu_FID) AND (StokKart_FID = @updatedStokKart_FID) AND (Birimi = @updatedBirimi)
    
    	IF EXISTS (SELECT BirimFiyat FROM TAKIMURUN WHERE (FiyatGrubu_FID = @updatedFiyatGrubu_FID) AND (StokKart_FID = @updatedStokKart_FID) AND (Birimi <> @updatedBirimi))
    		UPDATE TAKIMURUN SET BirimFiyat = (@updatedBirimFiyati * RefCarpan), ToplamFiyat = Miktar * (@updatedBirimFiyati * RefCarpan) WHERE (FiyatGrubu_FID = @updatedFiyatGrubu_FID) AND (StokKart_FID = @updatedStokKart_FID) AND (Birimi <> @updatedBirimi)
    	END;
    
    IF (@updatedBirimFiyati <> @deletedBirimFiyati) or (@updatedZamYuzde <> @deletedZamYuzde) or (@updatedIndirimYuzde <> @deletedIndirimYuzde)
    BEGIN
    INSERT INTO FIYAT_UPT ([Fiyat_ID]
               ,[Fiyat_FID]
               ,[FiyatGrubu_FID]
               ,[StokKart_FID]
               ,[StokGrubu_FID]
               ,[CariKart_FID]
               ,[CariGrubu_FID]
               ,[IndMasHiz_FID]
               ,[IndMasHizGrubu]
               ,[Birimi]
               ,[ParaBirimi]
               ,[BirimFiyati]
               ,[BaslangicTarihi]
               ,[BitisTarihi]
               ,[IndirimYuzde]
               ,[ZamYuzde]
               ,[KampanyaKodu]
               ,[KdvDurumKodu]
               ,[KdvDurumu]
               ,[IsDefault]
               ,[Yuvarlama]
               ,[FiyatTurKodu]
               ,[BirimTanim_FID]
               ,[BirimTanimDT_FID]
               ,[AnaBirimCarpani]
               ,[FiyatGrubuSiraNo]
               ,[ListeFiyati]
               ,[BARKODU]
               ,[UpdateZamani])
    SELECT [Fiyat_ID]
               ,[Fiyat_FID]
               ,[FiyatGrubu_FID]
               ,[StokKart_FID]
               ,[StokGrubu_FID]
               ,[CariKart_FID]
               ,[CariGrubu_FID]
               ,[IndMasHiz_FID]
               ,[IndMasHizGrubu]
               ,[Birimi]
               ,[ParaBirimi]
               ,[BirimFiyati]
               ,[BaslangicTarihi]
               ,[BitisTarihi]
               ,[IndirimYuzde]
               ,[ZamYuzde]
               ,[KampanyaKodu]
               ,[KdvDurumKodu]
               ,[KdvDurumu]
               ,[IsDefault]
               ,[Yuvarlama]
               ,[FiyatTurKodu]
               ,[BirimTanim_FID]
               ,[BirimTanimDT_FID]
               ,[AnaBirimCarpani]
               ,[FiyatGrubuSiraNo]
               ,[ListeFiyati]
               ,[BARKODU]
    		   ,GETDATE()
    FROM INSERTED
    
    END
    
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_FIYAT_After_Update.md`</small>

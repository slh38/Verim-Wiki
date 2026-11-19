# TGR_TAKIMURUN_After_InsertUpdate

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Takım bileşeni eklenince/değişince takım stoğu için AutoCreated FIYAT satırını oluşturur/günceller ve STOKKART.TakimUrun=1 yapar.

## Trigger bilgisi

- **Tablo:** [TAKIMURUN](../tablolar/TAKIMURUN.md)
- **Olaylar:** INSERT,UPDATE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [FIYAT](../tablolar/FIYAT.md) — kolonlar: `AnaBirimCarpani, AutoCreated, BirimFiyati, BirimTanimDT_FID, BirimTanim_FID, Birimi, DegismeZamani, FiyatGrubu_FID, FiyatTurKodu, KdvDurumKodu, KdvDurumu, ParaBirimi, StokKart_FID, Upt_Flg`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `TakimUrun`

## Okuduğu tablolar / view'lar

- [BIRIMTANIMDT](../tablolar/BIRIMTANIMDT.md) — kolonlar: `BIRIM, BirimTanimDT_ID, BirimTanim_FID, CARPAN`
- [TAKIMURUN](../tablolar/TAKIMURUN.md) — kolonlar: `StokKart2_FID, StokKart_FID, ToplamFiyat`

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
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:49 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:22 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:13 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:25 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 36046631ae)"

    ````sql
    -- =============================================
    -- Author:		<Author,,Levent>
    -- Create date: <Create Date,,28.05.2011:20:23>
    -- Description:	<Description,,
    -- =============================================
    CREATE TRIGGER [dbo].[TGR_TAKIMURUN_After_InsertUpdate]
       ON  [dbo].[TAKIMURUN]
       after UPDATE, INSERT
    AS
    BEGIN
    
    DECLARE @xID					INT,
    		@stokKart_ID			INT,
    		@stokKart2_ID			INT,
    		@stokBirimTanim_FID		INT,
    		@fiyatGrubu_ID			INT,
    		@takimFiyatGrubu_FID	INT,
    		@kdvYuzdesi				DECIMAL(18,6);
    
    SELECT @stokKart_ID		= StokKart_FID,
    	   @stokKart2_ID	= StokKart2_FID
    	FROM INSERTED;
    
    SELECT @stokBirimTanim_FID = BirimTanim_FID, @kdvYuzdesi = KDV, @takimFiyatGrubu_FID = TakimFiyatGrubu_FID FROM STOKKART WHERE (StokKart_ID = @stokKart2_ID);
    SELECT @fiyatGrubu_ID = FiyatGrubu_FID FROM INSERTED
    
    
    IF @stokKart2_ID <> (SELECT StokKart2_FID FROM DELETED)
    	DELETE FIYAT WHERE (StokKart_FID = (SELECT StokKart2_FID FROM DELETED)) AND (FiyatGrubu_FID = @fiyatGrubu_ID) AND (AutoCreated = 1)
    ELSE IF NOT EXISTS ( SELECT * FROM FIYAT WHERE (StokKart_FID = @stokKart2_ID) AND (FiyatGrubu_FID = @fiyatGrubu_ID) AND (AutoCreated = 1) )
    BEGIN
    	INSERT INTO  [dbo].[FIYAT]
    					([FiyatGrubu_FID]
    					,[StokKart_FID]
    					,[Birimi]
    					,[ParaBirimi]
    					,[BirimFiyati]
    					,[KdvDurumKodu]
    					,[KdvDurumu]
    					,[FiyatTurKodu]
    					,[Upt_Flg]
    					,[BirimTanim_FID]
    					,[BirimTanimDT_FID]
    					,[AnaBirimCarpani]
    					,[DegismeZamani]
    					,[AutoCreated])
            (SELECT TOP(1) @fiyatGrubu_ID
    				,@stokKart2_ID
    				,(SELECT TOP(1) BIRIM FROM BIRIMTANIMDT WHERE (CARPAN = 1) AND (BirimTanim_FID = @stokBirimTanim_FID))
    				,FIYAT.ParaBirimi
    				,(SELECT (  CASE WHEN (FIYAT.KdvDurumKodu = 'Kdv_Dahil') THEN (SUM(CAST(TAKIMURUN.ToplamFiyat as MONEY)) / (1 + (select COALESCE(KDV, 1) from STOKKART WHERE StokKart_ID = @stokKart_ID)/100.0)) * (1 + @kdvYuzdesi/100) ELSE SUM(CAST(TAKIMURUN.ToplamFiyat AS MONEY)) END )
    						FROM TAKIMURUN WHERE StokKart2_FID = @stokKart2_ID)
    				,FIYAT.KdvDurumKodu
    				,FIYAT.KdvDurumu
    				,'Satis_Fiyati'
    				,1
    				,@stokBirimTanim_FID
    				,(SELECT TOP(1) BirimTanimDT_ID FROM BIRIMTANIMDT WHERE (CARPAN = 1) AND (BirimTanim_FID = @stokBirimTanim_FID))
    				,(SELECT TOP(1) AnaBirimCarpani FROM BIRIMTANIMDT WHERE (CARPAN = 1) AND (BirimTanim_FID = @stokBirimTanim_FID))
    				,getdate()
    				, 1
    			FROM [dbo].[FIYAT]
    			INNER JOIN STOKKART ON FIYAT.StokKart_FID = STOKKART.StokKart_ID
    			WHERE (FiyatTurKodu <> 'Alis_Fiyati') AND (FiyatGrubu_FID = @takimFiyatGrubu_FID) AND StokKart_FID = (SELECT TOP(1) StokKart_FID FROM TAKIMURUN WHERE (StokKart2_FID = @stokKart2_ID))
    		);
    END
    ELSE if EXISTS ( SELECT * FROM FIYAT WHERE (StokKart_FID = @stokKart2_ID) AND (FiyatGrubu_FID = @fiyatGrubu_ID) AND (AutoCreated = 1) )
    BEGIN
    	UPDATE  FIYAT SET [FiyatGrubu_FID] = @fiyatGrubu_ID
    								,[StokKart_FID] = @stokKart2_ID
    								,[Birimi] = (SELECT BIRIM FROM BIRIMTANIMDT WHERE (CARPAN = 1) AND (BirimTanim_FID = @stokBirimTanim_FID))
    								,[ParaBirimi] = (SELECT TOP(1) ParaBirimi FROM [dbo].[FIYAT] WHERE (FiyatTurKodu <> 'Alis_Fiyati') AND StokKart_FID = (SELECT TOP(1) StokKart_FID FROM TAKIMURUN WHERE StokKart2_FID = @stokKart2_ID))
    								,[BirimFiyati] = (SELECT (  CASE WHEN (FIYAT.KdvDurumKodu = 'Kdv_Dahil') THEN (SUM(CAST(TAKIMURUN.ToplamFiyat AS MONEY)) / (1 + (select COALESCE(KDV, 1) from STOKKART WHERE StokKart_ID = @stokKart_ID)/100.0)) * (1 + @kdvYuzdesi/100) ELSE SUM(CAST(TAKIMURUN.ToplamFiyat AS MONEY))  END )
    												FROM TAKIMURUN
    												WHERE TAKIMURUN.StokKart2_FID = @stokKart2_ID)
    								,[Upt_Flg] = CASE WHEN FIYAT.Upt_Flg <> 1 THEN 2 END
    								,[BirimTanim_FID] = @stokBirimTanim_FID
    								,[BirimTanimDT_FID] = (SELECT TOP(1) BirimTanimDT_ID FROM BIRIMTANIMDT WHERE (CARPAN = 1) AND (BirimTanim_FID = @stokBirimTanim_FID))
    								,[AnaBirimCarpani] = 1
    								,[DegismeZamani] = getdate()
    								,[AutoCreated] = 1
    			WHERE (FIYAT.StokKart_FID = @stokKart2_ID) AND (FIYAT.FiyatGrubu_FID = @fiyatGrubu_ID) AND (FIYAT.AutoCreated = 1);
    END
    
    
    
    UPDATE STOKKART SET TakimUrun = 1 WHERE StokKart_ID = @stokKart2_ID;
    
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_TAKIMURUN_After_InsertUpdate.md`</small>

# TGR_TAKIMURUN_InsteadOf_Update

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> TAKIMURUN UPDATE'lerini satır satır sabit kolon listesiyle uygular.

## Trigger bilgisi

- **Tablo:** [TAKIMURUN](../tablolar/TAKIMURUN.md)
- **Olaylar:** UPDATE
- **Tür:** INSTEAD OF

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [TAKIMURUN](../tablolar/TAKIMURUN.md) — kolonlar: `BirimFiyat, BirimTanimDT_FID, BirimTanim_FID, Birimi, EnAzMiktar, EnCokMiktar, FiyatGrubu_FID, IndirimsizBirimFiyat, KdvDurumKodu, Miktar, ParaBirimi, RefCarpan, StokAdi, StokKart2_FID, StokKart_FID, StokKodu, ToplamFiyat, Upt_Flg`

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
| Topt·V8 | toptan | A | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:41 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:49 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:22 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:13 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:25 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 024697872e)"

    ````sql
    -- Batch submitted through debugger: SQLQuery21.sql|7|0|C:\Users\Levent\AppData\Local\Temp\~vsDE1.sql
    
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER [TGR_TAKIMURUN_InsteadOf_Update]
       ON  [dbo].[TAKIMURUN]
       INSTEAD OF UPDATE
    AS
    BEGIN
    
    SET NOCOUNT ON;
    
    DECLARE @xID INT
    DECLARE UPDATE_EDILENLER CURSOR FOR SELECT TakimUrun_ID FROM INSERTED
    OPEN UPDATE_EDILENLER
    FETCH NEXT FROM UPDATE_EDILENLER INTO @xID
    WHILE @@FETCH_STATUS <> -1
    BEGIN
    
    	UPDATE TU SET
    		TU.StokKart_FID = INS.StokKart_FID,
    		TU.StokKart2_FID = INS.StokKart2_FID,
    		TU.StokKodu = INS.StokKodu,
    		TU.StokAdi = INS.StokAdi,
    		TU.Miktar = INS.Miktar,
    		TU.Birimi = INS.Birimi,
    		TU.EnAzMiktar = INS.EnAzMiktar,
    		TU.EnCokMiktar = INS.EnCokMiktar,
    		TU.RefCarpan = INS.RefCarpan,
    		TU.FiyatGrubu_FID = INS.FiyatGrubu_FID,
    		TU.BirimFiyat = INS.BirimFiyat,
    		TU.ToplamFiyat = INS.ToplamFiyat,
    		TU.BirimTanim_FID = INS.BirimTanim_FID,
    		TU.BirimTanimDT_FID = INS.BirimTanimDT_FID,
    		TU.IndirimsizBirimFiyat = INS.IndirimsizBirimFiyat,
    		TU.KdvDurumKodu = INS.KdvDurumKodu,
    		TU.Parabirimi = INS.Parabirimi,
    		TU.Upt_Flg = CASE WHEN (TU.Upt_Flg = 1)  AND (INS.Upt_Flg = 2) THEN 1
    						  WHEN (TU.Upt_Flg = 1)  AND (INS.Upt_Flg = 0) THEN 0
    						  WHEN (TU.Upt_Flg = 2)  AND (INS.Upt_Flg = 0) THEN 0
    						  WHEN (TU.Upt_Flg = 0)  AND (INS.Upt_Flg = 0) THEN 0
    						  WHEN (TU.Upt_Flg = 0)  AND (INS.Upt_Flg <> 0) THEN 2
    						  WHEN (TU.Upt_Flg <> 1) AND (INS.Upt_Flg <> 0) THEN 2
    						  ELSE INS.Upt_Flg END
    	 FROM TAKIMURUN TU, INSERTED INS
    		WHERE TU.TakimUrun_ID = @xID AND INS.TakimUrun_ID = @xID
    
    	FETCH NEXT FROM UPDATE_EDILENLER INTO  @xID
    END
    CLOSE UPDATE_EDILENLER
    DEALLOCATE UPDATE_EDILENLER
    
    -- Sipariş bağlatısı var ise ilgili Sipiriş satırını güncelle işlemleri
    
    
    	-- SET NOCOUNT ON added to prevent extra result sets from
    	-- interfering with SELECT statements.
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_TAKIMURUN_InsteadOf_Update.md`</small>

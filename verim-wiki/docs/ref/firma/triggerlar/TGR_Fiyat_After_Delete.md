# TGR_Fiyat_After_Delete

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Silinen fiyatı FIYAT_DEL'e arşivler.

## Trigger bilgisi

- **Tablo:** [FIYAT](../tablolar/FIYAT.md)
- **Olaylar:** DELETE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [FIYAT_DEL](../tablolar/FIYAT_DEL.md) — kolonlar: `AnaBirimCarpani, BARKODU, BaslangicTarihi, BirimFiyati, BirimTanimDT_FID, BirimTanim_FID, Birimi, BitisTarihi, CariGrubu_FID, CariKart_FID, FiyatGrubuSiraNo, FiyatGrubu_FID, FiyatTurKodu, Fiyat_FID, Fiyat_ID, IndMasHizGrubu, IndMasHiz_FID, IndirimYuzde, IsDefault, KampanyaKodu, KdvDurumKodu, KdvDurumu, ListeFiyati, ParaBirimi, SilinmeZamani, StokGrubu_FID, StokKart_FID, Yuvarlama, ZamYuzde`

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:16 |
| Rest·Altın | restoran | A | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | A | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | A | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | A | 2025-01-02 13:36:45 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:40 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:47 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:21 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash c54d8113ef)"

    ````sql
    
    
    -- =============================================
    -- Author:		<Author,,Levent>
    -- Create date: <Create Date,,28.05.2011:20:23>
    -- Description:	<Description,,FATURA tablosu silindiğinde  irsaliyeden (FATURADT.IS_IRSALIYEDEN) gelmemiş FATURADT satırlarını siler>
    -- =============================================
    CREATE TRIGGER [dbo].[TGR_Fiyat_After_Delete]
       ON  [dbo].[FIYAT]
       after DELETE
    AS
    BEGIN
    
    INSERT INTO FIYAT_DEL ([Fiyat_ID]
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
               ,[SilinmeZamani])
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
    FROM deleted
    
    END
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_Fiyat_After_Delete.md`</small>

# TGR_DEKONTFISI_After_Delete

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

> Silinen dekont fişini DEKONTFISI_DEL'e arşivler.

## Trigger bilgisi

- **Tablo:** [DEKONTFISI](../tablolar/DEKONTFISI.md)
- **Olaylar:** DELETE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [DEKONTFISI_DEL](../tablolar/DEKONTFISI_DEL.md) — kolonlar: `ACIKLAMA, ALACAK, BELGENO, BORC, CARIDOVIZI, CARIKURU, DekontFisi_ID, ISLEMKODU, ISLEMKURU, ISLEMTIPI, OZELKOD, OzelKod_FID, PARABIRIMI, Plasiyer_FID, SATICIADI, SATIRACIKLAMASI, SATIRTUTARI, SERINO, Sube_FID, TARIH`

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:16 |
| Rest·Altın | restoran | A | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | A | 2026-09-14 13:49:08 |
| Rest·V2 | restoran | A | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:15 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:40 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:47 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:21 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 55d5d95989)"

    ````sql
    -- Batch submitted through debugger: SQLQuery21.sql|7|0|C:\Users\Levent\AppData\Local\Temp\~vsDE1.sql
    
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER dbo.[TGR_DEKONTFISI_After_Delete]
       ON  [dbo].[DEKONTFISI]
       AFTER DELETE
    AS
    BEGIN
    	SET NOCOUNT ON;
    
    INSERT INTO DEKONTFISI_DEL (DekontFisi_ID, ISLEMTIPI, SERINO, TARIH, BELGENO, OZELKOD, BORC, ALACAK, PARABIRIMI, ISLEMKURU, SATIRTUTARI, SATIRACIKLAMASI, ACIKLAMA, ISLEMKODU, Plasiyer_FID, SATICIADI,
                          OzelKod_FID, CARIDOVIZI, CARIKURU, Sube_FID)
    SELECT     DekontFisi_ID, ISLEMTIPI, SERINO, TARIH, BELGENO, OZELKOD, BORC, ALACAK, PARABIRIMI, ISLEMKURU, SATIRTUTARI, SATIRACIKLAMASI, ACIKLAMA, ISLEMKODU, Plasiyer_FID, SATICIADI,
                          OzelKod_FID, CARIDOVIZI, CARIKURU, Sube_FID
    FROM         deleted
    	-- SET NOCOUNT ON added to prevent extra result sets from
    	-- interfering with SELECT statements.
    	SET NOCOUNT OFF;
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_DEKONTFISI_After_Delete.md`</small>

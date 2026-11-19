# FN$StokBirimGetir

**Tür:** Inline Tablo Fonksiyonu · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Bir stoğun kullanabileceği birimler, çarpanlar ve e-Fatura birim kodları (BIRIMCARPAN istisnaları dahil).

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@StokKart_ID` | int |  |

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `StokKart_ID` | int | ✓ |  |
| 2 | `BIRIM` | varchar(10) | ✓ |  |
| 3 | `EFaturaBirimi` | varchar(10) | ✓ |  |
| 4 | `CARPAN` | decimal(18,6) | ✓ |  |
| 5 | `BOLEN` | decimal(18,6) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [BIRIMCARPAN](../tablolar/BIRIMCARPAN.md) — kolonlar: `BirimCarpan_ID, BirimTanimDT_FID, Bolen, Carpan, StokKart_FID`
- [BIRIMTANIM](../tablolar/BIRIMTANIM.md) — kolonlar: `BirimTanim_ID`
- [BIRIMTANIMDT](../tablolar/BIRIMTANIMDT.md) — kolonlar: `BIRIM, BOLEN, BirimTanimDT_ID, BirimTanim_FID, CARPAN, EFaturaBirimi, StokKart_FID`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `BirimTanim_FID, StokKart_ID`

## Çağırdığı prosedür / fonksiyonlar

—

## Bu nesneyi kullananlar

[__CikisStokFisiDTKaydet](../prosedurler/__CikisStokFisiDTKaydet.md), [__irsaliyeCikisStokFisiDTKaydet](../prosedurler/__irsaliyeCikisStokFisiDTKaydet.md), [__SevkiyatOnayiVer](../prosedurler/__SevkiyatOnayiVer.md), [__SonHareketEderiAl](../fonksiyonlar/__SonHareketEderiAl.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:14 |
| Rest·Altın | restoran | A | 2026-11-14 17:28:43 |
| Sip·V1 | siparis | A | 2025-01-04 15:11:10 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:37 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:34 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-11-17 17:47:40 |
| eTic·DBMob | eticaret | A | 2026-11-17 17:47:54 |
| Ürt·Elitra | uretim | A | 2026-11-17 17:47:47 |
| Ürt·Zelmira | uretim | A | 2026-11-17 17:47:49 |
| Ürt·Brango | uretim | A | 2026-10-08 10:59:41 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 5adcd4a70c)"

    ````sql
    
    
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE FUNCTION [FN$StokBirimGetir]
    (
    @StokKart_ID INT
    )
    RETURNS TABLE
    AS
    RETURN
    SELECT dbo.STOKKART.StokKart_ID, dbo.BIRIMTANIMDT.BIRIM,dbo.BIRIMTANIMDT.EFaturaBirimi,
    	(Case(Select ISNULL(count(BirimCarpan_ID),0) From BIRIMCARPAN
    	Where StokKart_FID = @StokKart_ID and BirimTanimDT_FID = dbo.BIRIMTANIMDT.BirimTanimDT_ID)
    		WHEN 0 then (Select BIRIMTANIMDT.CARPAN From BIRIMTANIMDT
    		Where  BirimTanimDT_ID = dbo.BIRIMTANIMDT.BirimTanimDT_ID)
    		else (Select Top(1) Carpan From BIRIMCARPAN
    		Where StokKart_FID = @StokKart_ID and BirimTanimDT_FID = dbo.BIRIMTANIMDT.BirimTanimDT_ID) END) AS CARPAN
    	,(Case(Select ISNULL(count(BirimCarpan_ID),0) From BIRIMCARPAN
    		Where StokKart_FID = @StokKart_ID and BirimTanimDT_FID = dbo.BIRIMTANIMDT.BirimTanimDT_ID)
    		WHEN 0 then (Select BIRIMTANIMDT.bOLEN From BIRIMTANIMDT
    		Where  BirimTanimDT_ID = dbo.BIRIMTANIMDT.BirimTanimDT_ID)
    		else (Select Top(1) Bolen From BIRIMCARPAN
    		Where StokKart_FID = @StokKart_ID and BirimTanimDT_FID = dbo.BIRIMTANIMDT.BirimTanimDT_ID) END) AS BOLEN
    
    FROM   dbo.STOKKART INNER JOIN
                          dbo.BIRIMTANIM ON dbo.STOKKART.BirimTanim_FID = dbo.BIRIMTANIM.BirimTanim_ID INNER JOIN
                          dbo.BIRIMTANIMDT ON dbo.BIRIMTANIM.BirimTanim_ID = dbo.BIRIMTANIMDT.BirimTanim_FID
    WHERE     (dbo.STOKKART.StokKart_ID = @StokKart_ID)
    UNION
    SELECT StokKart_FID,BIRIM,EFaturaBirimi,CARPAN,BOLEN
    FROM BIRIMTANIMDT
    Where StokKart_FID = @StokKart_ID
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FN$StokBirimGetir.md`</small>

# View_STOKBIRIMLERI

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Stok birimleri (çarpan istisnaları BIRIMCARPAN dahil) — satış/fatura ekranında birim seçimi için.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `StokKart_ID` | int | ✓ |  |
| 2 | `BirimTanimDT_ID` | int | ✓ |  |
| 3 | `BirimTanim_FID` | int | ✓ |  |
| 4 | `BIRIM` | varchar(10) | ✓ |  |
| 5 | `Carpan_1` | decimal(31,19) | ✓ |  |
| 6 | `Carpan_2` | decimal(31,19) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [BIRIMCARPAN](../tablolar/BIRIMCARPAN.md) — kolonlar: `BirimTanimDT_FID, RefCarpan, StokKart_FID`
- [BIRIMTANIMDT](../tablolar/BIRIMTANIMDT.md) — kolonlar: `BIRIM, BirimTanimDT_ID, BirimTanim_FID, RefCarpan, StokKart_FID`
- [View_BIRIMCARPANLISTESI](../viewler/View_BIRIMCARPANLISTESI.md) — kolonlar: `BIRIM, BirimTanimDT_ID, BirimTanim_FID, RefCarpan, StokKart_ID`

## Çağırdığı prosedür / fonksiyonlar

—

## Bu nesneyi kullananlar

[__BarkodFiyatOlustur](../prosedurler/__BarkodFiyatOlustur.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:16 |
| Rest·Altın | restoran | A | 2020-08-21 13:36:20 |
| Sip·V1 | siparis | A | 2025-03-10 13:40:38 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:04 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:34 |
| Topt·V8 | toptan | A | 2025-09-24 10:01:02 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:40 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:47 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:21 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash eab78c7948)"

    ````sql
    
    CREATE VIEW [dbo].[View_STOKBIRIMLERI]
    AS
    Select View_BIRIMCARPANLISTESI.StokKart_ID,
    		View_BIRIMCARPANLISTESI.BirimTanimDT_ID,
    		View_BIRIMCARPANLISTESI.BirimTanim_FID,
    		View_BIRIMCARPANLISTESI.BIRIM,
    		View_BIRIMCARPANLISTESI.RefCarpan as Carpan_1,
    		BIRIMCARPAN.RefCarpan as Carpan_2
    From View_BIRIMCARPANLISTESI
    left join BIRIMCARPAN
    ON View_BIRIMCARPANLISTESI.StokKart_ID =  BIRIMCARPAN.StokKart_FID
    and View_BIRIMCARPANLISTESI.BirimTanimDT_ID = BIRIMCARPAN.BirimTanimDT_FID
    
    Union
    Select StokKart_FID,BirimTanimDT_ID,BirimTanim_FID,BIRIM,null,RefCarpan
    From BIRIMTANIMDT
    WHERE StokKart_FID > 0
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_STOKBIRIMLERI.md`</small>

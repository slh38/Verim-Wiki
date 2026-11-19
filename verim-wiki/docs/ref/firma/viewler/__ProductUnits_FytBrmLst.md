# __ProductUnits_FytBrmLst

**Tür:** View · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Eski web sitesi biçiminde birim listesi (BIRIMTANIM).

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `StokKart_ID` | int |  |  |
| 2 | `BirimTanim_FID` | int | ✓ |  |
| 3 | `BirimTanimDT_ID` | int |  |  |
| 4 | `BIRIM` | varchar(10) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [BIRIMTANIM](../tablolar/BIRIMTANIM.md) — kolonlar: `BirimTanim_ID`
- [BIRIMTANIMDT](../tablolar/BIRIMTANIMDT.md) — kolonlar: `BIRIM, BirimTanimDT_ID, BirimTanim_FID`
- [FIYAT](../tablolar/FIYAT.md) — kolonlar: `BirimTanimDT_FID, StokKart_FID`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `StokKart_ID, WebteYayinla`

## Çağırdığı prosedür / fonksiyonlar

—

## Bu nesneyi kullananlar

[__ProductUnits](../viewler/__ProductUnits.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:31 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:02 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:21 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:43 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:09 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:01 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:38 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:16 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:36 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:40 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 67bf03cb80)"

    ````sql
    
    CREATE VIEW [dbo].[__ProductUnits_FytBrmLst]
    AS
    SELECT DISTINCT
                          TOP (100) PERCENT dbo.STOKKART.StokKart_ID, dbo.BIRIMTANIMDT.BirimTanim_FID, dbo.BIRIMTANIMDT.BirimTanimDT_ID, dbo.BIRIMTANIMDT.BIRIM
    FROM         dbo.BIRIMTANIM INNER JOIN
                          dbo.BIRIMTANIMDT ON dbo.BIRIMTANIM.BirimTanim_ID = dbo.BIRIMTANIMDT.BirimTanim_FID INNER JOIN
                          dbo.FIYAT AS FIYAT INNER JOIN
                          dbo.STOKKART ON FIYAT.StokKart_FID = dbo.STOKKART.StokKart_ID ON dbo.BIRIMTANIMDT.BirimTanimDT_ID = FIYAT.BirimTanimDT_FID
    WHERE     (dbo.STOKKART.WebteYayinla = 1)
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__ProductUnits_FytBrmLst.md`</small>

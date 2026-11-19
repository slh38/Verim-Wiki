# __View_URETIMSURECIDT

**Tür:** View · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Diğer / Sınıflandırılmamış](../moduller/diger.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Üretim süreci aşamaları + aşama adları listesi.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `UretimSureciDT_ID` | int |  |  |
| 2 | `SiraNo` | smallint | ✓ |  |
| 3 | `UretimSureci_FID` | int | ✓ |  |
| 4 | `UretimAsamaAdi_ID` | int |  |  |
| 5 | `UretimAsamaAdi_FID` | int | ✓ |  |
| 6 | `Aciklama` | varchar(50) | ✓ |  |
| 7 | `AsamaAdi` | varchar(30) / varchar(50) | ✓ |  |
| 8 | `KKSablon_FID` | int | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [__URETIMASAMAADI](../tablolar/__URETIMASAMAADI.md) — kolonlar: `AsamaAdi, KKSablon_FID, UretimAsamaAdi_ID`
- [__URETIMSURECIDT](../tablolar/__URETIMSURECIDT.md) — kolonlar: `Aciklama, SiraNo, UretimAsamaAdi_FID, UretimSureciDT_ID, UretimSureci_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:31 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:03 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:22 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:44 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:09 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:02 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:39 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:17 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:40 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:41 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash b8fffd5968)"

    ````sql
    
    CREATE VIEW [dbo].[__View_URETIMSURECIDT]
    AS
    SELECT        dbo.__URETIMSURECIDT.UretimSureciDT_ID, dbo.__URETIMSURECIDT.SiraNo, dbo.__URETIMSURECIDT.UretimSureci_FID, dbo.__URETIMASAMAADI.UretimAsamaAdi_ID, dbo.__URETIMSURECIDT.UretimAsamaAdi_FID,
                             dbo.__URETIMSURECIDT.Aciklama, dbo.__URETIMASAMAADI.AsamaAdi, dbo.__URETIMASAMAADI.KKSablon_FID
    FROM            dbo.__URETIMSURECIDT WITH (nolock) INNER JOIN
                             dbo.__URETIMASAMAADI WITH (nolock) ON dbo.__URETIMSURECIDT.UretimAsamaAdi_FID = dbo.__URETIMASAMAADI.UretimAsamaAdi_ID
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__View_URETIMSURECIDT.md`</small>

# View_URETIMASAMAOZET

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

> Çekirdek aşama özeti (boş tablolardan).

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `Uretim_FID` | int | ✓ |  |
| 2 | `AsamaSirasi` | smallint | ✓ |  |
| 3 | `ISLEMTIPI` | varchar(30) | ✓ |  |
| 4 | `UretimAsamaAdi_FID` | int | ✓ |  |
| 5 | `GIREN` | decimal(38,6) | ✓ |  |
| 6 | `CIKAN` | decimal(38,6) | ✓ |  |
| 7 | `DURUMU` | smallint | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [URETIMASAMA](../tablolar/URETIMASAMA.md) — kolonlar: `AsamaSirasi, CIKAN, GIREN, ISLEMTIPI, OncekiAsama, UretimAsamaAdi_FID, Uretim_FID`
- [URTASAMAHAREKETI](../tablolar/URTASAMAHAREKETI.md) — kolonlar: `AsamaSiraNo, Durumu, Uretim_FID, UrtAsamaHareketi_ID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:13 |
| Rest·Altın | restoran | A | 2020-08-21 13:36:19 |
| Sip·V1 | siparis | A | 2025-03-10 13:40:36 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:03 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:34 |
| Topt·V8 | toptan | A | 2025-09-24 10:01:02 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:38 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:45 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:20 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:11 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash a2994d25ad)"

    ````sql
    
    
    
    
    CREATE VIEW dbo.[View_URETIMASAMAOZET]
    AS
    Select URT1.Uretim_FID,URT1.AsamaSirasi,URT1.ISLEMTIPI,URT1.UretimAsamaAdi_FID,SUM(GIREN)GIREN,
    (select SUM(CIKAN)
    FROM URETIMASAMA as urt2
    Where (urt2.OncekiAsama = urt1.AsamaSirasi) and (URT2.Uretim_FID = URT1.Uretim_FID)) as CIKAN,
    (Select Top(1) URTASAMAHAREKETI.Durumu From URTASAMAHAREKETI Where (Uretim_FID = URT1.Uretim_FID) and (URTASAMAHAREKETI.AsamaSiraNo = URT1.AsamaSirasi) Order By UrtAsamaHareketi_ID desc) as DURUMU
    From URETIMASAMA as urt1
    Group By URT1.Uretim_FID, URT1.AsamaSirasi, URT1.ISLEMTIPI, URT1.UretimAsamaAdi_FID
    
    
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_URETIMASAMAOZET.md`</small>

# View_CARIGORUSME

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Bakım / Onarım / Servis](../moduller/bakim.md) · **Belge durumu:** ✏️ taslak

> Cari görüşmeleri adres ve özel kod adlarıyla listeler.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `Aciklama` | varchar(100) | ✓ |  |
| 2 | `GorusulenKisi` | varchar(30) | ✓ |  |
| 3 | `GorusenKisi` | varchar(30) | ✓ |  |
| 4 | `Saat` | time | ✓ |  |
| 5 | `Tarih` | datetime | ✓ |  |
| 6 | `CariKart_FID` | int | ✓ |  |
| 7 | `Notlar` | text | ✓ |  |
| 8 | `CariGorusme_ID` 🔑 identity | int |  |  |
| 9 | `Adres_FID` | int | ✓ |  |
| 10 | `OZELKOD` | varchar(50) | ✓ |  |
| 11 | `OZELKOD2` | varchar(50) | ✓ |  |
| 12 | `ADRESADI` | varchar(75) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [ADRES](../tablolar/ADRES.md) — kolonlar: `ADRESADI, Adres_ID`
- [CARIGORUSME](../tablolar/CARIGORUSME.md) — kolonlar: `Aciklama, Adres_FID, CariGorusme_ID, CariKart_FID, GorusenKisi, GorusulenKisi, Notlar, OzelKod2_FID, OzelKod_FID, Saat, Tarih`
- [OZELLIST](../tablolar/OZELLIST.md) — kolonlar: `OZELKOD, OzelList_ID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:13 |
| Rest·Altın | restoran | A | 2025-12-20 16:12:22 |
| Sip·V1 | siparis | A | 2025-03-10 13:40:36 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:03 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:34 |
| Topt·V8 | toptan | A | 2025-09-24 10:01:02 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:38 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:44 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:20 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:11 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:23 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 2bcfb70c7c)"

    ````sql
    
    CREATE VIEW [dbo].[View_CARIGORUSME]
    AS
    SELECT     Aciklama, GorusulenKisi, GorusenKisi, Saat, Tarih, CariKart_FID, Notlar, CariGorusme_ID, Adres_FID,
    		(SELECT     OZELKOD
            FROM          dbo.OZELLIST
            WHERE      (OzelList_ID = dbo.CARIGORUSME.OzelKod_FID)) AS OZELKOD,
            (SELECT     OZELKOD
            FROM          dbo.OZELLIST
            WHERE      (OzelList_ID = dbo.CARIGORUSME.OzelKod2_FID)) AS OZELKOD2,
            (SELECT     ADRESADI
            FROM          dbo.ADRES
            WHERE      (Adres_ID = dbo.CARIGORUSME.Adres_FID)) AS ADRESADI
    FROM         dbo.CARIGORUSME
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_CARIGORUSME.md`</small>

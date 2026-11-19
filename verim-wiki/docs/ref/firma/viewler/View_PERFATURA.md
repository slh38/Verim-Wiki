# View_PERFATURA

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Fatura](../moduller/fatura.md) · **Belge durumu:** ✏️ taslak

> Periyodik fatura şablonlarını grup ve özel kod adlarıyla birlikte listeler.

## Açıklama

`PERFATURA.*` + OZELLIST üç kez: `Grubu_FID` → PeriyodikGrup, `OzelKod_FID` → OzelKod, `OzelKod2_FID` → OZELKOD2.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `PerFatura_ID` | int |  |  |
| 2 | `PLANISMI` | varchar(100) | ✓ |  |
| 3 | `CariKart_FID` | int | ✓ |  |
| 4 | `HESAPKODU` | varchar(30) | ✓ |  |
| 5 | `HESAPADI` | varchar(75) | ✓ |  |
| 6 | `GRUBU` | varchar(30) | ✓ |  |
| 7 | `CALISMASEKLI` | varchar(30) | ✓ |  |
| 8 | `PERIYODU` | varchar(20) | ✓ |  |
| 9 | `PERIYODSAYISI` | smallint | ✓ |  |
| 10 | `GUNU` | int | ✓ |  |
| 11 | `BASLANGIC` | datetime | ✓ |  |
| 12 | `TUTARI` | decimal(18,6) | ✓ |  |
| 13 | `PARABIRIMI` | varchar(5) | ✓ |  |
| 14 | `SONOLUSTURMA` | datetime | ✓ |  |
| 15 | `SONRAKIOLUS` | datetime | ✓ |  |
| 16 | `ADEDI` | smallint | ✓ |  |
| 17 | `SECIM` | bit | ✓ |  |
| 18 | `SevkAdres_FID` | int | ✓ |  |
| 19 | `SATICIADI` | varchar(30) | ✓ |  |
| 20 | `Plasiyer_FID` | int | ✓ |  |
| 21 | `BELGENO` | varchar(20) | ✓ |  |
| 22 | `ACIKLAMA` | varchar(100) | ✓ |  |
| 23 | `KesilenAdet` | int | ✓ |  |
| 24 | `Grubu_FID` | int | ✓ |  |
| 25 | `OzelKod_FID` | int | ✓ |  |
| 26 | `OzelKod2_FID` | int | ✓ |  |
| 27 | `PeriyodikGrup` | varchar(50) | ✓ |  |
| 28 | `OzelKod` | varchar(50) | ✓ |  |
| 29 | `OZELKOD2` | varchar(50) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [OZELLIST](../tablolar/OZELLIST.md) — kolonlar: `OZELKOD, OzelList_ID`
- [PERFATURA](../tablolar/PERFATURA.md) — kolonlar: `ACIKLAMA, ADEDI, BASLANGIC, BELGENO, CALISMASEKLI, CariKart_FID, GRUBU, GUNU, Grubu_FID, HESAPADI, HESAPKODU, KesilenAdet, OzelKod2_FID, OzelKod_FID, PARABIRIMI, PERIYODSAYISI, PERIYODU, PLANISMI, PerFatura_ID, Plasiyer_FID, SATICIADI, SECIM, SONOLUSTURMA, SONRAKIOLUS, SevkAdres_FID, TUTARI`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-04-06 23:29:20 |
| Rest·Altın | restoran | A | 2026-06-05 10:30:57 |
| Sip·V1 | siparis | A | 2026-04-27 10:38:53 |
| Rest·V2 | restoran | A | 2026-04-04 15:52:14 |
| Mezb·V3 | mezbaha | A | 2026-06-15 12:58:25 |
| Topt·V8 | toptan | A | 2026-03-31 12:40:21 |
| eTic·Adım | eticaret | A | 2026-03-30 12:39:14 |
| eTic·DBMob | eticaret | A | 2026-04-07 09:02:53 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:04:40 |
| Ürt·Zelmira | uretim | A | 2026-03-30 09:30:18 |
| Ürt·Brango | uretim | A | 2026-10-06 23:33:05 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash b0e1399891)"

    ````sql
    
    
    create VIEW [dbo].[View_PERFATURA]
    AS
    SELECT P.*,O1.OZELKOD as PeriyodikGrup,O2.OZELKOD as OzelKod,O3.OZELKOD as OZELKOD2
    FROM  PERFATURA P
    LEFT JOIN dbo.OZELLIST O1 ON O1.OzelList_ID = P.Grubu_FID
    LEFT JOIN dbo.OZELLIST O2 ON O2.OzelList_ID = P.OzelKod_FID
    LEFT JOIN dbo.OZELLIST O3 ON O3.OzelList_ID = P.OzelKod2_FID
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_PERFATURA.md`</small>

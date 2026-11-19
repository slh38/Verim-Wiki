# View_BAKIMONARIM

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Bakım / Onarım / Servis](../moduller/bakim.md) · **Belge durumu:** ✏️ taslak

> BAKIMONARIM listesi.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `BakimOnarim_ID` 🔑 identity | int |  |  |
| 2 | `CariKart_FID` | int | ✓ |  |
| 3 | `HESAPKODU` | varchar(20) | ✓ |  |
| 4 | `HESAPADI` | varchar(75) | ✓ |  |
| 5 | `URUNTANIMI` | varchar(50) | ✓ |  |
| 6 | `URUNSERINO` | varchar(30) | ✓ |  |
| 7 | `SIKAYET1` | varchar(100) | ✓ |  |
| 8 | `SIKAYET2` | varchar(50) | ✓ |  |
| 9 | `SIKAYET3` | varchar(50) | ✓ |  |
| 10 | `SIKAYET4` | varchar(50) | ✓ |  |
| 11 | `YAPILANISLEM1` | varchar(50) | ✓ |  |
| 12 | `YAPILANISLEM2` | varchar(50) | ✓ |  |
| 13 | `YAPILANISLEM3` | varchar(50) | ✓ |  |
| 14 | `GIRISTARIHI` | datetime | ✓ |  |
| 15 | `BITISTARIHI` | datetime | ✓ |  |
| 16 | `TESLIMTARIHI` | datetime | ✓ |  |
| 17 | `NOTLAR` | text | ✓ |  |
| 18 | `CARIDOVIZI` | varchar(5) | ✓ |  |
| 19 | `StokKart_FID` | int | ✓ |  |
| 20 | `STOKKODU` | varchar(30) | ✓ |  |
| 21 | `C_TESLIMEDEN` | varchar(20) | ✓ |  |
| 22 | `C_TESLIMALAN` | varchar(20) | ✓ |  |
| 23 | `FISDURUMU` | varchar(20) | ✓ |  |
| 24 | `MALZEMEDURUMU` | varchar(20) | ✓ |  |
| 25 | `ODEMESEKLI` | varchar(20) | ✓ |  |
| 26 | `Irsaliye_FID` | int | ✓ |  |
| 27 | `TOPLAMTUTAR` | decimal(18,6) | ✓ |  |
| 28 | `Dekontisl_FID` | int | ✓ |  |
| 29 | `UCRET` | decimal(18,6) | ✓ |  |
| 30 | `G_TESLIMEDEN` | varchar(20) | ✓ |  |
| 31 | `G_TESLIMALAN` | varchar(20) | ✓ |  |
| 32 | `AKSESUAR` | varchar(50) | ✓ |  |
| 33 | `MARKASI` | varchar(50) | ✓ |  |
| 34 | `MODELI` | varchar(50) | ✓ |  |
| 35 | `Plasiyer_FID` | int | ✓ |  |
| 36 | `KasaIslem_FID` | int | ✓ |  |
| 37 | `Fatura_FID` | int | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [BAKIMONARIM](../tablolar/BAKIMONARIM.md) — kolonlar: `AKSESUAR, BITISTARIHI, BakimOnarim_ID, CARIDOVIZI, C_TESLIMALAN, C_TESLIMEDEN, CariKart_FID, Dekontisl_FID, FISDURUMU, Fatura_FID, GIRISTARIHI, G_TESLIMALAN, G_TESLIMEDEN, HESAPADI, HESAPKODU, Irsaliye_FID, KasaIslem_FID, MALZEMEDURUMU, MARKASI, MODELI, NOTLAR, ODEMESEKLI, Plasiyer_FID, SIKAYET1, SIKAYET2, SIKAYET3, SIKAYET4, STOKKODU, StokKart_FID, TESLIMTARIHI, TOPLAMTUTAR, UCRET, URUNSERINO, URUNTANIMI, YAPILANISLEM1, YAPILANISLEM2, YAPILANISLEM3`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:17 |
| Rest·Altın | restoran | A | 2020-08-21 14:02:48 |
| Sip·V1 | siparis | A | 2025-01-04 15:11:09 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:37 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:35 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:40 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:47 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:21 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:13 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 17fce90957)"

    ````sql
    
    CREATE VIEW [View_BAKIMONARIM]
    AS
    SELECT        dbo.BAKIMONARIM.*
    FROM            dbo.BAKIMONARIM
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_BAKIMONARIM.md`</small>

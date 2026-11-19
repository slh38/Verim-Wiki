# View_BARKOD

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Barkod listesi — barkod + stok kodu/adı + barkod grubu adı.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `Barkod_ID` | int |  |  |
| 2 | `StokKart_FID` | int | ✓ |  |
| 3 | `ACIKLAMA` | varchar(50) | ✓ |  |
| 4 | `TURU` | varchar(20) | ✓ |  |
| 5 | `BARKODU` | varchar(50) | ✓ |  |
| 6 | `BIRIMI` | varchar(10) | ✓ |  |
| 7 | `FIYATTANIMI` | varchar(10) | ✓ |  |
| 8 | `DEPARTMANID` | int | ✓ |  |
| 9 | `CARPAN` | decimal(18,6) | ✓ |  |
| 10 | `EN` | decimal(18,6) | ✓ |  |
| 11 | `BOY` | decimal(18,6) | ✓ |  |
| 12 | `YUKSEKLIK` | decimal(18,6) | ✓ |  |
| 13 | `AGIRLIK` | decimal(18,6) | ✓ |  |
| 14 | `URETIMFIRESI` | decimal(18,6) | ✓ |  |
| 15 | `CARPANFIRESI` | decimal(18,6) | ✓ |  |
| 16 | `BOYUT1_FID` | int | ✓ |  |
| 17 | `BOYUT2_FID` | int | ✓ |  |
| 18 | `FiyatGrubu_FID` | int | ✓ |  |
| 19 | `TARTILI` | bit | ✓ |  |
| 20 | `GRUPADI` | varchar(20) | ✓ |  |
| 21 | `SECIM` | bit | ✓ |  |
| 22 | `Grubu_FID` | int | ✓ |  |
| 23 | `DegismeZamani` | datetime | ✓ |  |
| 24 | `SatirVerNo` | timestamp | ✓ |  |
| 25 | `TartiTuru` | varchar(10) | ✓ |  |
| 26 | `Grubu` | varchar(50) | ✓ |  |
| 27 | `STOKKODU` | varchar(30) | ✓ |  |
| 28 | `STOKADI` | varchar(100) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [BARKOD](../tablolar/BARKOD.md) — kolonlar: `ACIKLAMA, AGIRLIK, BARKODU, BIRIMI, BOY, BOYUT1_FID, BOYUT2_FID, Barkod_ID, CARPAN, CARPANFIRESI, DEPARTMANID, DegismeZamani, EN, FIYATTANIMI, FiyatGrubu_FID, GRUPADI, Grubu_FID, SECIM, SatirVerNo, StokKart_FID, TARTILI, TURU, TartiTuru, URETIMFIRESI, YUKSEKLIK`
- [OZELLIST](../tablolar/OZELLIST.md) — kolonlar: `OZELKOD, OzelList_ID`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `STOKADI, STOKKODU, StokKart_ID`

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

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 74fe4d8228)"

    ````sql
    
    
    CREATE VIEW [dbo].[View_BARKOD]
    AS
    SELECT  dbo.BARKOD.*, dbo.OZELLIST.OZELKOD as Grubu,STOKKODU,STOKADI
    FROM dbo.BARKOD
    	LEFT JOIN dbo.OZELLIST ON dbo.BARKOD.Grubu_FID = dbo.OZELLIST.OzelList_ID
    	LEFT JOIN dbo.STOKKART ON dbo.STOKKART.StokKart_ID = dbo.BARKOD.StokKart_FID
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_BARKOD.md`</small>

# Perkon_FiyatGor

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Perkon fiyat gör cihazı/terminali için barkod → ürün adı ve satış fiyatı listesi (sadece V21).

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `StokKart_ID` | int | ✓ |  |
| 2 | `isim` | varchar(100) | ✓ |  |
| 3 | `barkod` | varchar(50) | ✓ |  |
| 4 | `fiyat` | decimal(8,2) | ✓ |  |
| 5 | `doviz` | varchar(2) |  |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [BARKOD](../tablolar/BARKOD.md) — kolonlar: `BARKODU, StokKart_FID`
- [FIYAT](../tablolar/FIYAT.md) — kolonlar: `BirimFiyati, FiyatGrubu_FID, StokKart_FID`
- [SECENEK](../tablolar/SECENEK.md) — kolonlar: `FiyatGrubu_FID`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `STOKADI, StokKart_ID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-26 19:07:13 |
| Rest·Altın | restoran | **yok** | |
| Sip·V1 | siparis | **yok** | |
| Rest·V2 | restoran | **yok** | |
| Mezb·V3 | mezbaha | **yok** | |
| Topt·V8 | toptan | **yok** | |
| eTic·Adım | eticaret | **yok** | |
| eTic·DBMob | eticaret | **yok** | |
| Ürt·Elitra | uretim | **yok** | |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | **yok** | |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21  (hash 1285fc0815)"

    ````sql
    
    
    
    CREATE VIEW [dbo].[Perkon_FiyatGor]
    AS
    SELECT        TOP (100) PERCENT dbo.STOKKART.StokKart_ID, dbo.STOKKART.STOKADI AS isim, dbo.BARKOD.BARKODU AS barkod, CAST
                                 ((SELECT        TOP (1) BirimFiyati
                                     FROM            dbo.FIYAT
                                     WHERE        (StokKart_FID = dbo.STOKKART.StokKart_ID) AND (FiyatGrubu_FID =
                                                                  (SELECT        FiyatGrubu_FID
                                                                    FROM            dbo.SECENEK))) AS decimal(8, 2)) AS fiyat, 'TL' AS doviz
    FROM            dbo.BARKOD LEFT OUTER JOIN
                             dbo.STOKKART ON dbo.STOKKART.StokKart_ID = dbo.BARKOD.StokKart_FID
    WHERE        (dbo.STOKKART.STOKADI IS NOT NULL) AND (dbo.BARKOD.BARKODU IS NOT NULL)
    ORDER BY BARKOD
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/Perkon_FiyatGor.md`</small>

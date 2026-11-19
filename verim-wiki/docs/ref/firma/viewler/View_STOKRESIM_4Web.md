# View_STOKRESIM_4Web

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

> Web için stok resim listesi (STOKRESIM).

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `StokResim_ID` | int |  |  |
| 2 | `StokKart_FID` | int | ✓ |  |
| 3 | `KlasorAdi` | varchar(50) | ✓ |  |
| 4 | `DosyaAdi` | varchar(100) / varchar(25) | ✓ |  |
| 5 | `FileSize` | decimal(16,0) | ✓ |  |
| 6 | `VitrinResim` | bit | ✓ |  |
| 7 | `WebteYayinla` | bit | ✓ |  |
| 8 | `StokKategori_FID` | int | ✓ |  |
| 9 | `BOYUT1_FID` | int | ✓ |  |
| 10 | `BOYUT2_FID` | int | ✓ |  |
| 11 | `AltStokSablonu_FID` | int | ✓ |  |
| 12 | `EklenmeTarihi` | datetime | ✓ |  |
| 13 | `isTransfered` | bit | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `StokKart_ID, WebteYayinla`
- [STOKRESIM](../tablolar/STOKRESIM.md) — kolonlar: `AltStokSablonu_FID, BOYUT1_FID, BOYUT2_FID, DosyaAdi, EklenmeTarihi, FileSize, KlasorAdi, StokKart_FID, StokKategori_FID, StokResim_ID, VitrinResim, WebteYayinla, isTransfered`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:13 |
| Rest·Altın | restoran | A | 2020-08-21 13:36:18 |
| Sip·V1 | siparis | A | 2025-03-10 13:40:36 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:37 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:34 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:38 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:45 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:20 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:11 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 8d380a3aea)"

    ````sql
    CREATE VIEW dbo.View_STOKRESIM_4Web
    AS
    SELECT     INNSER.StokResim_ID, INNSER.StokKart_FID, INNSER.KlasorAdi, INNSER.DosyaAdi, INNSER.FileSize, INNSER.VitrinResim, INNSER.WebteYayinla, INNSER.StokKategori_FID,
                          INNSER.BOYUT1_FID, INNSER.BOYUT2_FID, INNSER.AltStokSablonu_FID, INNSER.EklenmeTarihi, INNSER.isTransfered
    FROM         dbo.STOKRESIM AS INNSER INNER JOIN
                          dbo.STOKKART ON dbo.STOKKART.StokKart_ID = INNSER.StokKart_FID
    WHERE     (dbo.STOKKART.WebteYayinla = 1)
    UNION
    SELECT     StokResim_ID, StokKart_FID, KlasorAdi, DosyaAdi, FileSize, VitrinResim, WebteYayinla, StokKategori_FID,
                          BOYUT1_FID, BOYUT2_FID, AltStokSablonu_FID, EklenmeTarihi, isTransfered
    FROM         dbo.STOKRESIM WHERE StokKart_FID is null
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_STOKRESIM_4Web.md`</small>

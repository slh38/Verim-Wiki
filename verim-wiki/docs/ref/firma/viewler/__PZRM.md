# __PZRM

**Tür:** View · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Pazarama ürün listesi (fiyat grubu 'PazaramaFiyati'; takım ürün stoğu bileşenlerden).

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `StokKart_FID` | int | ✓ |  |
| 2 | `Aktif` | bit | ✓ |  |
| 3 | `Count` | decimal(18,0) |  |  |
| 4 | `listPrice` | decimal(19,6) | ✓ |  |
| 5 | `salePrice` | decimal(18,6) | ✓ |  |
| 6 | `AltStokSablonu_FID` | int | ✓ |  |
| 7 | `OZELKOD4` | varchar(50) | ✓ |  |
| 8 | `MAXSTOK` | decimal(18,6) | ✓ |  |
| 9 | `StoktaYoksaSat` | bit | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [FIYAT](../tablolar/FIYAT.md) — kolonlar: `BirimFiyati, FiyatGrubu_FID, StokKart_FID`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `AltStokSablonu_FID, MAXSTOK, MEVCUT, MINSTOK, NetMiktar, OZELKOD4, StokKart_ID, TakimUrun`
- [TAKIMURUN](../tablolar/TAKIMURUN.md) — kolonlar: `Miktar, StokKart2_FID, StokKart_FID`
- [__FIYATGRUPLARI](../tablolar/__FIYATGRUPLARI.md) — kolonlar: `ProFiyat, VerimFiyat`
- [__PAZARAMA_STOK](../tablolar/__PAZARAMA_STOK.md) — kolonlar: `Aktif, StokKart_FID`
- [__STOKKARTURUNDURUM](../tablolar/__STOKKARTURUNDURUM.md) — kolonlar: `StokKart_FID, StoktaYoksaSat`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:31 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:03 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:21 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:44 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:09 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:02 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:39 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:16 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:39 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:41 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 0d5d21a406)"

    ````sql
    CREATE VIEW [dbo].[__PZRM]
    AS
    SELECT        dbo.__PAZARAMA_STOK.StokKart_FID, dbo.__PAZARAMA_STOK.Aktif, ISNULL((CASE WHEN ISNULL(TakimUrun, 0) = 0 THEN ISNULL((CASE WHEN CAST((ISNULL(dbo.STOKKART.NetMiktar, 0)
                             - ISNULL(dbo.STOKKART.MINSTOK, 0)) AS int) < 0 THEN 0 ELSE CAST((ISNULL(dbo.STOKKART.NetMiktar, 0) - ISNULL(dbo.STOKKART.MINSTOK, 0)) AS int) END), 0) ELSE
                                 (SELECT        ISNULL(MIN(Oran), 0) AS Expr1
                                   FROM            (SELECT        FLOOR(CONVERT(decimal(18, 6), ISNULL
                                                                                           ((SELECT        MEVCUT
                                                                                               FROM            STOKKART AS STOKKART_1
                                                                                               WHERE        (StokKart_ID = TAKIMURUN.StokKart_FID)), 0) / Miktar)) AS Oran
                                                             FROM            TAKIMURUN
                                                             WHERE        (StokKart2_FID = STOKKART.StokKart_ID)) AS Takim) END), 0) AS Count,
                                 (SELECT        TOP (1) BirimFiyati + 10 AS Expr1
                                   FROM            dbo.FIYAT AS FIYAT_1
                                   WHERE        (FiyatGrubu_FID =
                                                                 (SELECT        VerimFiyat
                                                                   FROM            dbo.__FIYATGRUPLARI AS __FIYATGRUPLARI_1
                                                                   WHERE        (ProFiyat = 'PazaramaFiyati'))) AND (StokKart_FID = dbo.STOKKART.StokKart_ID)) AS listPrice,
                                 (SELECT        TOP (1) BirimFiyati
                                   FROM            dbo.FIYAT AS FIYAT_1
                                   WHERE        (FiyatGrubu_FID =
                                                                 (SELECT        VerimFiyat
                                                                   FROM            dbo.__FIYATGRUPLARI AS __FIYATGRUPLARI_1
                                                                   WHERE        (ProFiyat = 'PazaramaFiyati'))) AND (StokKart_FID = dbo.STOKKART.StokKart_ID)) AS salePrice, dbo.STOKKART.AltStokSablonu_FID, dbo.STOKKART.OZELKOD4,
                             dbo.STOKKART.MAXSTOK, dbo.__STOKKARTURUNDURUM.StoktaYoksaSat
    FROM            dbo.__PAZARAMA_STOK LEFT OUTER JOIN
                             dbo.__STOKKARTURUNDURUM ON dbo.__PAZARAMA_STOK.StokKart_FID = dbo.__STOKKARTURUNDURUM.StokKart_FID LEFT OUTER JOIN
                             dbo.STOKKART ON dbo.__PAZARAMA_STOK.StokKart_FID = dbo.STOKKART.StokKart_ID
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__PZRM.md`</small>

# __IDEFIX

**Tür:** View · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 idefix ürün listesi (fiyat grubu 'IdefixFiyati', stok NetMiktar).

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `Aktif` | bit | ✓ |  |
| 2 | `StokKart_FID` | int | ✓ |  |
| 3 | `comparePrice` | decimal(19,6) | ✓ |  |
| 4 | `price` | decimal(18,6) | ✓ |  |
| 5 | `inventoryQuantity` | decimal(38,12) |  |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [FIYAT](../tablolar/FIYAT.md) — kolonlar: `BirimFiyati, FiyatGrubu_FID, StokKart_FID`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `NetMiktar, StokKart_ID`
- [__FIYATGRUPLARI](../tablolar/__FIYATGRUPLARI.md) — kolonlar: `ProFiyat, VerimFiyat`
- [__IDEFIX_STOK](../tablolar/__IDEFIX_STOK.md) — kolonlar: `Aktif, StokKart_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:31 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:02 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:21 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:44 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:09 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:02 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:39 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:16 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:37 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:41 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 308330c699)"

    ````sql
    CREATE VIEW [dbo].[__IDEFIX]
    AS
    SELECT        dbo.__IDEFIX_STOK.Aktif, dbo.__IDEFIX_STOK.StokKart_FID,
                                 (SELECT        TOP (1) BirimFiyati + 10 AS Expr1
                                   FROM            dbo.FIYAT AS FIYAT_1
                                   WHERE        (FiyatGrubu_FID =
                                                                 (SELECT        VerimFiyat
                                                                   FROM            dbo.__FIYATGRUPLARI AS __FIYATGRUPLARI_1
                                                                   WHERE        (ProFiyat = 'IdefixFiyati'))) AND (StokKart_FID = dbo.STOKKART.StokKart_ID)) AS comparePrice,
                                 (SELECT        TOP (1) BirimFiyati
                                   FROM            dbo.FIYAT AS FIYAT_1
                                   WHERE        (FiyatGrubu_FID =
                                                                 (SELECT        VerimFiyat
                                                                   FROM            dbo.__FIYATGRUPLARI AS __FIYATGRUPLARI_1
                                                                   WHERE        (ProFiyat = 'IdefixFiyati'))) AND (StokKart_FID = dbo.STOKKART.StokKart_ID)) AS price, ISNULL(dbo.STOKKART.NetMiktar, 0) AS inventoryQuantity
    FROM            dbo.STOKKART RIGHT OUTER JOIN
                             dbo.__IDEFIX_STOK ON dbo.STOKKART.StokKart_ID = dbo.__IDEFIX_STOK.StokKart_FID
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__IDEFIX.md`</small>

# __GETIRCARSI

**Tür:** View · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Getir Çarşı'ya gönderilecek stok/fiyat listesi — Getir ID, NetMiktar (stok), fiyat ve piyasa fiyatı. Fiyat grubu adlarına sabit bağlı ('Getir Carsi', 'Piyasa Fiyati'); bu adlar FIYATGRUBU'nda birebir yoksa fiyat NULL gelir.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `StokKart_ID` | int |  |  |
| 2 | `STOKKODU` | varchar(30) | ✓ |  |
| 3 | `STOKADI` | varchar(100) | ✓ |  |
| 4 | `getirId` | varchar(150) | ✓ |  |
| 5 | `quantity` | decimal(38,12) | ✓ |  |
| 6 | `price` | decimal(18,6) | ✓ |  |
| 7 | `oldPrice` | decimal(18,6) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [FIYAT](../tablolar/FIYAT.md) — kolonlar: `BirimFiyati, FiyatGrubu_FID, StokKart_FID`
- [FIYATGRUBU](../tablolar/FIYATGRUBU.md) — kolonlar: `FiyatGrubu_ID, Tanim`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `NetMiktar, STOKADI, STOKKODU, StokKart_ID`
- [__GETIRCARSISTOK](../tablolar/__GETIRCARSISTOK.md) — kolonlar: `GetirCarsiId, StokKart_FID`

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
| Topt·V8 | toptan | A | 2026-08-25 12:02:01 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:38 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:16 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:37 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:41 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 06493bf182)"

    ````sql
    
    CREATE VIEW [dbo].[__GETIRCARSI]
    AS
    SELECT        dbo.STOKKART.StokKart_ID, dbo.STOKKART.STOKKODU, dbo.STOKKART.STOKADI, dbo.__GETIRCARSISTOK.GetirCarsiId AS getirId, dbo.STOKKART.NetMiktar AS quantity,
                                 (SELECT        BirimFiyati
                                   FROM            dbo.FIYAT
                                   WHERE        (FiyatGrubu_FID =
                                                                 (SELECT        FiyatGrubu_ID
                                                                   FROM            dbo.FIYATGRUBU
                                                                   WHERE        (Tanim = 'Getir Carsi'))) AND (StokKart_FID = dbo.STOKKART.StokKart_ID)) AS price,
                                 (SELECT        BirimFiyati
                                   FROM            dbo.FIYAT AS FIYAT_1
                                   WHERE        (FiyatGrubu_FID =
                                                                 (SELECT        FiyatGrubu_ID
                                                                   FROM            dbo.FIYATGRUBU AS FIYATGRUBU_1
                                                                   WHERE        (Tanim = 'Piyasa Fiyati'))) AND (StokKart_FID = dbo.STOKKART.StokKart_ID)) AS oldPrice
    FROM            dbo.STOKKART LEFT OUTER JOIN
                             dbo.__GETIRCARSISTOK ON dbo.STOKKART.StokKart_ID = dbo.__GETIRCARSISTOK.StokKart_FID
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__GETIRCARSI.md`</small>

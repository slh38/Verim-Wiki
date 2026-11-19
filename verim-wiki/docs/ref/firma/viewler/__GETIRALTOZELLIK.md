# __GETIRALTOZELLIK

**Tür:** View · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Yemek Platformları (Yemeksepeti, Trendyol Yemek, Getir)](../moduller/yemek.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Eşleştirme ekranı — ürün opsiyonları ve varsa Getir option ID'si.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `StokKart_FID` | int |  |  |
| 2 | `FaturaStokDetaySablonDT_FID` | int |  |  |
| 3 | `FaturaStokDetaySablonDTAdi` | varchar(50) | ✓ |  |
| 4 | `GetirOptions_ID` | varchar(50) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [__FATURASTOKDETAYSABLONDT](../tablolar/__FATURASTOKDETAYSABLONDT.md) — kolonlar: `FaturaStokDetaySablonDTAdi, FaturaStokDetaySablonDT_ID`
- [__GETIROZELLIK](../tablolar/__GETIROZELLIK.md) — kolonlar: `GetirOptions_ID, StokFaturaSablonu_FID, StokKart_FID`
- [__STOKFATURASABLONU](../tablolar/__STOKFATURASABLONU.md) — kolonlar: `FaturaStokDetaySablonDT_FID, StokKart_FID`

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
| Ürt·Brango | uretim | A | 2026-10-06 23:35:40 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 60dfd01f05)"

    ````sql
    CREATE VIEW [dbo].[__GETIRALTOZELLIK]
    AS
    SELECT        dbo.__STOKFATURASABLONU.StokKart_FID, dbo.__STOKFATURASABLONU.FaturaStokDetaySablonDT_FID, dbo.__FATURASTOKDETAYSABLONDT.FaturaStokDetaySablonDTAdi, dbo.__GETIROZELLIK.GetirOptions_ID
    FROM            dbo.__STOKFATURASABLONU LEFT OUTER JOIN
                             dbo.__GETIROZELLIK ON dbo.__STOKFATURASABLONU.StokKart_FID = dbo.__GETIROZELLIK.StokKart_FID AND
                             dbo.__STOKFATURASABLONU.FaturaStokDetaySablonDT_FID = dbo.__GETIROZELLIK.StokFaturaSablonu_FID LEFT OUTER JOIN
                             dbo.__FATURASTOKDETAYSABLONDT ON dbo.__STOKFATURASABLONU.FaturaStokDetaySablonDT_FID = dbo.__FATURASTOKDETAYSABLONDT.FaturaStokDetaySablonDT_ID
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__GETIRALTOZELLIK.md`</small>

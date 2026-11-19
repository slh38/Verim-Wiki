# __YEMEKSEPETIOZELLIKALTOZELLIK

**Tür:** View · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Yemek Platformları (Yemeksepeti, Trendyol Yemek, Getir)](../moduller/yemek.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Eşleştirme ekranı — ürün opsiyonları (__STOKFATURASABLONU + seçenek adı) ve varsa Yemeksepeti option ID'si.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `StokKart_FID` | int |  |  |
| 2 | `FaturaStokDetaySablonDT_FID` | int |  |  |
| 3 | `FaturaStokDetaySablonDTAdi` | varchar(50) | ✓ |  |
| 4 | `YemekSepetiOptions_ID` | varchar(50) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [__FATURASTOKDETAYSABLONDT](../tablolar/__FATURASTOKDETAYSABLONDT.md) — kolonlar: `FaturaStokDetaySablonDTAdi, FaturaStokDetaySablonDT_ID`
- [__STOKFATURASABLONU](../tablolar/__STOKFATURASABLONU.md) — kolonlar: `FaturaStokDetaySablonDT_FID, StokKart_FID`
- [__YEMEKSEPETIOZELLIK](../tablolar/__YEMEKSEPETIOZELLIK.md) — kolonlar: `StokFaturaSablonu_FID, StokKart_FID, YemekSepetiOptions_ID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:31 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:03 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:22 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:44 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:09 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:02 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:39 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:17 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:40 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:41 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 16087386b9)"

    ````sql
    CREATE VIEW [dbo].[__YEMEKSEPETIOZELLIKALTOZELLIK]
    AS
    SELECT        dbo.__STOKFATURASABLONU.StokKart_FID, dbo.__STOKFATURASABLONU.FaturaStokDetaySablonDT_FID, dbo.__FATURASTOKDETAYSABLONDT.FaturaStokDetaySablonDTAdi, dbo.__YEMEKSEPETIOZELLIK.YemekSepetiOptions_ID
    FROM            dbo.__STOKFATURASABLONU LEFT OUTER JOIN
                             dbo.__YEMEKSEPETIOZELLIK ON dbo.__STOKFATURASABLONU.StokKart_FID = dbo.__YEMEKSEPETIOZELLIK.StokKart_FID AND
                             dbo.__STOKFATURASABLONU.FaturaStokDetaySablonDT_FID = dbo.__YEMEKSEPETIOZELLIK.StokFaturaSablonu_FID LEFT OUTER JOIN
                             dbo.__FATURASTOKDETAYSABLONDT ON dbo.__STOKFATURASABLONU.FaturaStokDetaySablonDT_FID = dbo.__FATURASTOKDETAYSABLONDT.FaturaStokDetaySablonDT_ID
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__YEMEKSEPETIOZELLIKALTOZELLIK.md`</small>

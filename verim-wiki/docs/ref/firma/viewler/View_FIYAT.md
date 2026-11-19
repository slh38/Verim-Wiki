# View_FIYAT

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Fiyat listesi ekranı — FIYAT + stok, cari, fiyat grubu ve özel kod adları.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `Fiyat_ID` 🔑 identity | int |  |  |
| 2 | `Fiyat_FID` | int | ✓ |  |
| 3 | `FiyatGrubu_FID` | int | ✓ |  |
| 4 | `StokKart_FID` | int | ✓ |  |
| 5 | `StokGrubu_FID` | int | ✓ |  |
| 6 | `CariKart_FID` | int | ✓ |  |
| 7 | `CariGrubu_FID` | int | ✓ |  |
| 8 | `IndMasHiz_FID` | int | ✓ |  |
| 9 | `IndMasHizGrubu` | varchar(20) | ✓ |  |
| 10 | `Birimi` | varchar(10) | ✓ |  |
| 11 | `ParaBirimi` | varchar(5) | ✓ |  |
| 12 | `BirimFiyati` | decimal(18,6) | ✓ |  |
| 13 | `BaslangicTarihi` | datetime | ✓ |  |
| 14 | `BitisTarihi` | datetime | ✓ |  |
| 15 | `IndirimYuzde` | decimal(6,3) | ✓ |  |
| 16 | `ZamYuzde` | decimal(6,3) | ✓ |  |
| 17 | `KampanyaKodu` | varchar(20) | ✓ |  |
| 18 | `KdvDurumKodu` | varchar(20) | ✓ |  |
| 19 | `KdvDurumu` | varchar(20) | ✓ |  |
| 20 | `IsDefault` | bit | ✓ |  |
| 21 | `Yuvarlama` | smallint | ✓ |  |
| 22 | `FiyatAdi` | varchar(20) | ✓ |  |
| 23 | `TurKodu` | varchar(20) | ✓ |  |
| 24 | `StokKodu` | varchar(30) | ✓ |  |
| 25 | `StokAdi` | varchar(100) | ✓ |  |
| 26 | `CariKodu` | varchar(20) | ✓ |  |
| 27 | `CariAdi` | varchar(75) | ✓ |  |
| 28 | `CariGrubu` | varchar(40) / varchar(50) | ✓ |  |
| 29 | `StokGrubu` | varchar(40) / varchar(50) | ✓ |  |
| 30 | `BirimTanimDT_FID` | int | ✓ |  |
| 31 | `BirimTanim_FID` | int | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [CARIKART](../tablolar/CARIKART.md) — kolonlar: `CariKart_ID, HESAPADI, HESAPKODU`
- [FIYAT](../tablolar/FIYAT.md) — kolonlar: `BaslangicTarihi, BirimFiyati, BirimTanimDT_FID, BirimTanim_FID, Birimi, BitisTarihi, CariGrubu_FID, CariKart_FID, FiyatGrubu_FID, Fiyat_FID, Fiyat_ID, IndMasHizGrubu, IndMasHiz_FID, IndirimYuzde, IsDefault, KampanyaKodu, KdvDurumKodu, KdvDurumu, ParaBirimi, StokGrubu_FID, StokKart_FID, Yuvarlama, ZamYuzde`
- [FIYATGRUBU](../tablolar/FIYATGRUBU.md) — kolonlar: `FiyatGrubu_ID, FiyatTurKodu, Tanim`
- [OZELLIST](../tablolar/OZELLIST.md) — kolonlar: `OZELKOD, OzelList_ID`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `STOKADI, STOKKODU, StokKart_ID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:10 |
| Rest·Altın | restoran | A | 2023-06-09 10:10:16 |
| Sip·V1 | siparis | A | 2025-03-10 13:40:36 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:37 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:33 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:37 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:43 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:19 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:10 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:23 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash d6563f05c6)"

    ````sql
    CREATE VIEW dbo.View_FIYAT
    AS
    SELECT     Fiyat_ID, Fiyat_FID, FiyatGrubu_FID, StokKart_FID, StokGrubu_FID, CariKart_FID, CariGrubu_FID, IndMasHiz_FID, IndMasHizGrubu, Birimi, ParaBirimi, BirimFiyati,
                          BaslangicTarihi, BitisTarihi, IndirimYuzde, ZamYuzde, KampanyaKodu, KdvDurumKodu, KdvDurumu, IsDefault, Yuvarlama,
                              (SELECT     Tanim
                                FROM          dbo.FIYATGRUBU AS FIYATGRUBU
                                WHERE      (FiyatGrubu_ID = dbo.FIYAT.FiyatGrubu_FID)) AS FiyatAdi,
                              (SELECT     FiyatTurKodu
                                FROM          dbo.FIYATGRUBU AS FIYATGRUBU
                                WHERE      (FiyatGrubu_ID = dbo.FIYAT.FiyatGrubu_FID)) AS TurKodu,
                              (SELECT     STOKKODU
                                FROM          dbo.STOKKART AS STOKKART
                                WHERE      (StokKart_ID = dbo.FIYAT.StokKart_FID)) AS StokKodu,
                              (SELECT     STOKADI
                                FROM          dbo.STOKKART AS STOKKART
                                WHERE      (StokKart_ID = dbo.FIYAT.StokKart_FID)) AS StokAdi,
                              (SELECT     HESAPKODU
                                FROM          dbo.CARIKART AS CARIKART
                                WHERE      (CariKart_ID = dbo.FIYAT.CariKart_FID)) AS CariKodu,
                              (SELECT     HESAPADI
                                FROM          dbo.CARIKART AS CARIKART
                                WHERE      (CariKart_ID = dbo.FIYAT.CariKart_FID)) AS CariAdi,
                              (SELECT     OZELKOD
                                FROM          dbo.OZELLIST AS OZELLIST
                                WHERE      (OzelList_ID = dbo.FIYAT.CariGrubu_FID)) AS CariGrubu,
                              (SELECT     OZELKOD
                                FROM          dbo.OZELLIST AS OZELLIST
                                WHERE      (OzelList_ID = dbo.FIYAT.StokGrubu_FID)) AS StokGrubu, BirimTanimDT_FID, BirimTanim_FID
    FROM         dbo.FIYAT
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_FIYAT.md`</small>

# View_Fiyat_4Web

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

> Web için fiyat listesi: FIYAT'ın tamamı UNION cariye özel fiyatlar — ikinci parça birincinin alt kümesi olduğundan UNION onu tekilleştirir; sonuç FIYAT'ın aynısı (gereksiz UNION).

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `Fiyat_ID` | int |  |  |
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
| 22 | `FiyatTurKodu` | varchar(20) | ✓ |  |
| 23 | `Upt_Flg` | smallint | ✓ |  |
| 24 | `BirimTanim_FID` | int | ✓ |  |
| 25 | `BirimTanimDT_FID` | int | ✓ |  |
| 26 | `_Fiyat` | decimal(18,6) | ✓ |  |
| 27 | `AnaBirimCarpani` | decimal(18,6) | ✓ |  |
| 28 | `FiyatGrubuSiraNo` | smallint | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [FIYAT](../tablolar/FIYAT.md) — kolonlar: `AnaBirimCarpani, BaslangicTarihi, BirimFiyati, BirimTanimDT_FID, BirimTanim_FID, Birimi, BitisTarihi, CariGrubu_FID, CariKart_FID, FiyatGrubuSiraNo, FiyatGrubu_FID, FiyatTurKodu, Fiyat_FID, Fiyat_ID, IndMasHizGrubu, IndMasHiz_FID, IndirimYuzde, IsDefault, KampanyaKodu, KdvDurumKodu, KdvDurumu, ParaBirimi, StokGrubu_FID, StokKart_FID, Upt_Flg, Yuvarlama, ZamYuzde, _Fiyat`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:12 |
| Rest·Altın | restoran | A | 2020-08-21 13:36:18 |
| Sip·V1 | siparis | A | 2025-03-10 13:40:36 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:37 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:34 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:38 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:44 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:20 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:11 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:23 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash ea19d71980)"

    ````sql
    CREATE VIEW dbo.View_Fiyat_4Web
    AS
    SELECT     dbo.FIYAT.Fiyat_ID, dbo.FIYAT.Fiyat_FID, dbo.FIYAT.FiyatGrubu_FID, dbo.FIYAT.StokKart_FID, dbo.FIYAT.StokGrubu_FID, dbo.FIYAT.CariKart_FID, dbo.FIYAT.CariGrubu_FID,
                          dbo.FIYAT.IndMasHiz_FID, dbo.FIYAT.IndMasHizGrubu, dbo.FIYAT.Birimi, dbo.FIYAT.ParaBirimi, dbo.FIYAT.BirimFiyati, dbo.FIYAT.BaslangicTarihi, dbo.FIYAT.BitisTarihi, dbo.FIYAT.IndirimYuzde,
                          dbo.FIYAT.ZamYuzde, dbo.FIYAT.KampanyaKodu, dbo.FIYAT.KdvDurumKodu, dbo.FIYAT.KdvDurumu, dbo.FIYAT.IsDefault, dbo.FIYAT.Yuvarlama, dbo.FIYAT.FiyatTurKodu, dbo.FIYAT.Upt_Flg,
                          dbo.FIYAT.BirimTanim_FID, dbo.FIYAT.BirimTanimDT_FID, dbo.FIYAT._Fiyat, dbo.FIYAT.AnaBirimCarpani, dbo.FIYAT.FiyatGrubuSiraNo
    FROM         dbo.FIYAT
    UNION
    SELECT     dbo.FIYAT.Fiyat_ID, dbo.FIYAT.Fiyat_FID, dbo.FIYAT.FiyatGrubu_FID, dbo.FIYAT.StokKart_FID, dbo.FIYAT.StokGrubu_FID, dbo.FIYAT.CariKart_FID, dbo.FIYAT.CariGrubu_FID,
                          dbo.FIYAT.IndMasHiz_FID, dbo.FIYAT.IndMasHizGrubu, dbo.FIYAT.Birimi, dbo.FIYAT.ParaBirimi, dbo.FIYAT.BirimFiyati, dbo.FIYAT.BaslangicTarihi, dbo.FIYAT.BitisTarihi, dbo.FIYAT.IndirimYuzde,
                          dbo.FIYAT.ZamYuzde, dbo.FIYAT.KampanyaKodu, dbo.FIYAT.KdvDurumKodu, dbo.FIYAT.KdvDurumu, dbo.FIYAT.IsDefault, dbo.FIYAT.Yuvarlama, dbo.FIYAT.FiyatTurKodu, dbo.FIYAT.Upt_Flg,
                          dbo.FIYAT.BirimTanim_FID, dbo.FIYAT.BirimTanimDT_FID, dbo.FIYAT._Fiyat, dbo.FIYAT.AnaBirimCarpani, dbo.FIYAT.FiyatGrubuSiraNo
    FROM         FIYAT
    WHERE     CariKart_FID IS NOT NULL
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_Fiyat_4Web.md`</small>

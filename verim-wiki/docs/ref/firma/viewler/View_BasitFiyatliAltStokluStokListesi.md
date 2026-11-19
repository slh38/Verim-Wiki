# View_BasitFiyatliAltStokluStokListesi

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Varyant mevcutları ve fiyatlarıyla sade stok listesi (web/mobil için; V1, V2 ve sonrası).

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `StokKart_ID` | int | ✓ |  |
| 2 | `AltStokSablonu_FID` | int | ✓ |  |
| 3 | `StokKategori_FID` | int | ✓ |  |
| 4 | `OZELKOD` | varchar(20) / varchar(50) | ✓ |  |
| 5 | `OZELKOD2` | varchar(20) / varchar(50) | ✓ |  |
| 6 | `OZELKOD3` | varchar(20) / varchar(50) | ✓ |  |
| 7 | `OZELKOD4` | varchar(20) / varchar(50) | ✓ |  |
| 8 | `STOKADI` | varchar(100) | ✓ |  |
| 9 | `BIRIMA` | varchar(10) | ✓ |  |
| 10 | `BIRIMB` | varchar(10) | ✓ |  |
| 11 | `BIRIMC` | varchar(10) | ✓ |  |
| 12 | `BIRIMBKAT` | decimal(18,6) | ✓ |  |
| 13 | `BIRIMCKAT` | decimal(18,6) | ✓ |  |
| 14 | `KDV` | decimal(18,6) | ✓ |  |
| 15 | `ALISFIYATI` | decimal(18,6) | ✓ |  |
| 16 | `ALISBIRIMI` | varchar(5) | ✓ |  |
| 17 | `SATISFIYATI` | decimal(18,6) | ✓ |  |
| 18 | `SATISBIRIMI` | varchar(5) | ✓ |  |
| 19 | `ACIKLAMA` | varchar(100) | ✓ |  |
| 20 | `GIREN` | decimal(18,6) | ✓ |  |
| 21 | `CIKAN` | decimal(18,6) | ✓ |  |
| 22 | `MINSTOK` | decimal(18,6) | ✓ |  |
| 23 | `MAXSTOK` | decimal(18,6) | ✓ |  |
| 24 | `ORTMALIYET` | decimal(38,22) | ✓ |  |
| 25 | `FIYATA` | decimal(18,6) | ✓ |  |
| 26 | `FIYATB` | decimal(18,6) | ✓ |  |
| 27 | `FIYATC` | decimal(18,6) | ✓ |  |
| 28 | `FIYATD` | decimal(18,6) | ✓ |  |
| 29 | `FIYATE` | decimal(18,6) | ✓ |  |
| 30 | `FIYATF` | decimal(18,6) | ✓ |  |
| 31 | `FIYATG` | decimal(18,6) | ✓ |  |
| 32 | `FIYATH` | decimal(18,6) | ✓ |  |
| 33 | `DOVIZFIYATI` | decimal(18,6) | ✓ |  |
| 34 | `DOVIZTURU` | varchar(5) | ✓ |  |
| 35 | `GRUBU` | varchar(20) / varchar(50) | ✓ |  |
| 36 | `BARKODU` | varchar(16) / varchar(50) | ✓ |  |
| 37 | `DVRMEVCUDU` | decimal(18,6) | ✓ |  |
| 38 | `DVRMALIYETI` | decimal(18,6) | ✓ |  |
| 39 | `ENVANTEREDERI` | decimal(18,6) | ✓ |  |
| 40 | `STOKTURU` | varchar(30) | ✓ |  |
| 41 | `URETICIKODU` | varchar(20) | ✓ |  |
| 42 | `OTV` | decimal(18,6) | ✓ |  |
| 43 | `Expr1` | varchar(5) | ✓ |  |
| 44 | `STOKKODU` | varchar(30) | ✓ |  |
| 45 | `SECDEPOMEVCUT` | decimal(18,6) | ✓ |  |
| 46 | `TEVKIFAT` | bit | ✓ |  |
| 47 | `FIFOMALIYETI` | decimal(18,6) | ✓ |  |
| 48 | `SERINOTAKIP` | bit | ✓ |  |
| 49 | `KDVDURUMU2` | varchar(5) | ✓ |  |
| 50 | `SATISINDIRIM` | decimal(18,6) | ✓ |  |
| 51 | `RETAILGRUP` | smallint | ✓ |  |
| 52 | `BIRIMBMEVCUDU` | decimal(18,6) | ✓ |  |
| 53 | `DEPARTMANID` | smallint | ✓ |  |
| 54 | `TERAZI` | bit | ✓ |  |
| 55 | `IslemKodu` | varchar(25) | ✓ |  |
| 56 | `Expr2` | int | ✓ |  |
| 57 | `BIRIMTANIMKODU` | varchar(50) | ✓ |  |
| 58 | `BIRIMTANIMADI` | varchar(50) | ✓ |  |
| 59 | `OzelKod1_FID` | int | ✓ |  |
| 60 | `OzelKod2_FID` | int | ✓ |  |
| 61 | `OzelKod3_FID` | int | ✓ |  |
| 62 | `OzelKod4_FID` | int | ✓ |  |
| 63 | `OzelKod5_FID` | int | ✓ |  |
| 64 | `VarsayilanBirim` | varchar(20) | ✓ |  |
| 65 | `Expr3` | smallint | ✓ |  |
| 66 | `SECILI` | bit | ✓ |  |
| 67 | `_Adet` | decimal(18,6) | ✓ |  |
| 68 | `MARKASI` | varchar(20) / varchar(30) / varchar(50) | ✓ |  |
| 69 | `WebteYayinla` | bit | ✓ |  |
| 70 | `Markasi_FID` | int | ✓ |  |
| 71 | `ResimSayisi` | int | ✓ |  |
| 72 | `STOKRESIM` | nchar(10) | ✓ |  |
| 73 | `REZERVMIKAR` | decimal(18,6) | ✓ |  |
| 74 | `MEVCUT` | decimal(19,6) | ✓ |  |
| 75 | `Expr4` | int | ✓ |  |
| 76 | `Expr5` | decimal(18,6) | ✓ |  |
| 77 | `DurumKodu` | varchar(25) | ✓ |  |
| 78 | `WebVarsayilanBirim` | varchar(10) | ✓ |  |
| 79 | `AnaSayfaUrunu` | bit | ✓ |  |
| 80 | `TeminSuresiGun` | int | ✓ |  |
| 81 | `SECIM` | bit | ✓ |  |
| 82 | `Aktif` | bit | ✓ |  |
| 83 | `Fiyat_ID` | int |  |  |
| 84 | `Fiyat_FID` | int | ✓ |  |
| 85 | `FiyatGrubu_FID` | int | ✓ |  |
| 86 | `StokKart_FID` | int | ✓ |  |
| 87 | `StokGrubu_FID` | int | ✓ |  |
| 88 | `CariKart_FID` | int | ✓ |  |
| 89 | `CariGrubu_FID` | int | ✓ |  |
| 90 | `IndMasHiz_FID` | int | ✓ |  |
| 91 | `IndMasHizGrubu` | varchar(20) | ✓ |  |
| 92 | `Birimi` | varchar(10) | ✓ |  |
| 93 | `ParaBirimi` | varchar(5) | ✓ |  |
| 94 | `BirimFiyati` | decimal(18,6) | ✓ |  |
| 95 | `BaslangicTarihi` | datetime | ✓ |  |
| 96 | `BitisTarihi` | datetime | ✓ |  |
| 97 | `IndirimYuzde` | decimal(6,3) | ✓ |  |
| 98 | `ZamYuzde` | decimal(6,3) | ✓ |  |
| 99 | `KampanyaKodu` | varchar(20) | ✓ |  |
| 100 | `KdvDurumKodu` | varchar(20) | ✓ |  |
| 101 | `KdvDurumu` | varchar(20) | ✓ |  |
| 102 | `IsDefault` | bit | ✓ |  |
| 103 | `Yuvarlama` | smallint | ✓ |  |
| 104 | `FiyatTurKodu` | varchar(20) | ✓ |  |
| 105 | `Upt_Flg` | smallint | ✓ |  |
| 106 | `BirimTanim_FID` | int | ✓ |  |
| 107 | `BirimTanimDT_FID` | int | ✓ |  |
| 108 | `_Fiyat` | decimal(18,6) | ✓ |  |
| 109 | `AnaBirimCarpani` | decimal(18,6) | ✓ |  |
| 110 | `FiyatGrubuSiraNo` | smallint | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [ALTSTOKSIPARIS](../tablolar/ALTSTOKSIPARIS.md) — kolonlar: `MIKTARI, REFCARP, StokKart_FID`
- [BIRIMTANIMDT](../tablolar/BIRIMTANIMDT.md) — kolonlar: `BIRIM, BirimTanim_FID`
- [FIYAT](../tablolar/FIYAT.md) — kolonlar: `AnaBirimCarpani, BaslangicTarihi, BirimFiyati, BirimTanimDT_FID, BirimTanim_FID, Birimi, BitisTarihi, CariGrubu_FID, CariKart_FID, FiyatGrubuSiraNo, FiyatGrubu_FID, FiyatTurKodu, Fiyat_FID, Fiyat_ID, IndMasHizGrubu, IndMasHiz_FID, IndirimYuzde, IsDefault, KampanyaKodu, KdvDurumKodu, KdvDurumu, ParaBirimi, StokGrubu_FID, StokKart_FID, Upt_Flg, Yuvarlama, ZamYuzde, _Fiyat`
- [rpr_ALTSTOKTOPLAMLARIWITHSIPARIS2](../tablolar/rpr_ALTSTOKTOPLAMLARIWITHSIPARIS2.md) — kolonlar: `MEVCUT, StokKart_FID`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `ACIKLAMA, ALISBIRIMI, ALISFIYATI, Aktif, AltStokSablonu_FID, AnaSayfaUrunu, BARKODU, BIRIMA, BIRIMB, BIRIMBKAT, BIRIMBMEVCUDU, BIRIMC, BIRIMCKAT, BIRIMTANIMADI, BIRIMTANIMKODU, BirimTanim_FID, CIKAN, DEPARTMANID, DOVIZFIYATI, DOVIZTURU, DVRMALIYETI, DVRMEVCUDU, DurumKodu, ENVANTEREDERI, FIFOMALIYETI, FIYATA, FIYATB, FIYATC, FIYATD, FIYATE, FIYATF, FIYATG, FIYATH, GIREN, GRUBU, IslemKodu, KDV, KDVDURUMU, KDVDURUMU2, MARKASI` …

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | **yok** | |
| Rest·Altın | restoran | A | 2020-08-21 13:36:21 |
| Sip·V1 | siparis | A | 2025-03-10 13:40:38 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:38 |
| Mezb·V3 | mezbaha | **yok** | |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | **yok** | |
| eTic·DBMob | eticaret | **yok** | |
| Ürt·Elitra | uretim | **yok** | |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | **yok** | |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — Rest·Altın, Sip·V1, Rest·V2, Topt·V8  (hash 481d8a40ec)"

    ````sql
    CREATE VIEW dbo.View_BasitFiyatliAltStokluStokListesi
    AS
    SELECT DISTINCT
                          dbo.STOKKART.StokKart_ID, dbo.STOKKART.AltStokSablonu_FID, dbo.STOKKART.StokKategori_FID, dbo.STOKKART.OZELKOD, dbo.STOKKART.OZELKOD2,
                          dbo.STOKKART.OZELKOD3, dbo.STOKKART.OZELKOD4, dbo.STOKKART.STOKADI, dbo.STOKKART.BIRIMA, dbo.STOKKART.BIRIMB, dbo.STOKKART.BIRIMC,
                          dbo.STOKKART.BIRIMBKAT, dbo.STOKKART.BIRIMCKAT, dbo.STOKKART.KDV, dbo.STOKKART.ALISFIYATI, dbo.STOKKART.ALISBIRIMI, dbo.STOKKART.SATISFIYATI,
                          dbo.STOKKART.SATISBIRIMI, dbo.STOKKART.ACIKLAMA, dbo.STOKKART.GIREN, dbo.STOKKART.CIKAN, dbo.STOKKART.MINSTOK, dbo.STOKKART.MAXSTOK,
                          dbo.STOKKART.ORTMALIYET, dbo.STOKKART.FIYATA, dbo.STOKKART.FIYATB, dbo.STOKKART.FIYATC, dbo.STOKKART.FIYATD, dbo.STOKKART.FIYATE,
                          dbo.STOKKART.FIYATF, dbo.STOKKART.FIYATG, dbo.STOKKART.FIYATH, dbo.STOKKART.DOVIZFIYATI, dbo.STOKKART.DOVIZTURU, dbo.STOKKART.GRUBU,
                          dbo.STOKKART.BARKODU, dbo.STOKKART.DVRMEVCUDU, dbo.STOKKART.DVRMALIYETI, dbo.STOKKART.ENVANTEREDERI, dbo.STOKKART.STOKTURU,
                          dbo.STOKKART.URETICIKODU, dbo.STOKKART.OTV, dbo.STOKKART.KDVDURUMU AS Expr1, dbo.STOKKART.STOKKODU, dbo.STOKKART.SECDEPOMEVCUT,
                          dbo.STOKKART.TEVKIFAT, dbo.STOKKART.FIFOMALIYETI, dbo.STOKKART.SERINOTAKIP, dbo.STOKKART.KDVDURUMU2, dbo.STOKKART.SATISINDIRIM,
                          dbo.STOKKART.RETAILGRUP, dbo.STOKKART.BIRIMBMEVCUDU, dbo.STOKKART.DEPARTMANID, dbo.STOKKART.TERAZI, dbo.STOKKART.IslemKodu,
                          dbo.STOKKART.BirimTanim_FID AS Expr2, dbo.STOKKART.BIRIMTANIMKODU, dbo.STOKKART.BIRIMTANIMADI, dbo.STOKKART.OzelKod1_FID,
                          dbo.STOKKART.OzelKod2_FID, dbo.STOKKART.OzelKod3_FID, dbo.STOKKART.OzelKod4_FID, dbo.STOKKART.OzelKod5_FID, dbo.STOKKART.VarsayilanBirim,
                          dbo.STOKKART.Upt_Flg AS Expr3, dbo.STOKKART.SECILI, dbo.STOKKART._Adet, dbo.STOKKART.MARKASI, dbo.STOKKART.WebteYayinla,
                          dbo.STOKKART.Markasi_FID, dbo.STOKKART.ResimSayisi, dbo.STOKKART.STOKRESIM, dbo.STOKKART.REZERVMIKAR, dbo.STOKKART.MEVCUT,
                          dbo.STOKKART.StokGrubu_FID AS Expr4, dbo.STOKKART._Fiyat AS Expr5, dbo.STOKKART.DurumKodu, dbo.STOKKART.WebVarsayilanBirim,
                          dbo.STOKKART.AnaSayfaUrunu, dbo.STOKKART.TeminSuresiGun, dbo.STOKKART.SECIM, dbo.STOKKART.Aktif, dbo.FIYAT.Fiyat_ID, dbo.FIYAT.Fiyat_FID,
                          dbo.FIYAT.FiyatGrubu_FID, dbo.FIYAT.StokKart_FID, dbo.FIYAT.StokGrubu_FID, dbo.FIYAT.CariKart_FID, dbo.FIYAT.CariGrubu_FID, dbo.FIYAT.IndMasHiz_FID,
                          dbo.FIYAT.IndMasHizGrubu, dbo.FIYAT.Birimi, dbo.FIYAT.ParaBirimi, dbo.FIYAT.BirimFiyati, dbo.FIYAT.BaslangicTarihi, dbo.FIYAT.BitisTarihi,
                          dbo.FIYAT.IndirimYuzde, dbo.FIYAT.ZamYuzde, dbo.FIYAT.KampanyaKodu, dbo.FIYAT.KdvDurumKodu, dbo.FIYAT.KdvDurumu, dbo.FIYAT.IsDefault,
                          dbo.FIYAT.Yuvarlama, dbo.FIYAT.FiyatTurKodu, dbo.FIYAT.Upt_Flg, dbo.FIYAT.BirimTanim_FID, dbo.FIYAT.BirimTanimDT_FID, dbo.FIYAT._Fiyat,
                          dbo.FIYAT.AnaBirimCarpani, dbo.FIYAT.FiyatGrubuSiraNo
    FROM         dbo.FIYAT LEFT OUTER JOIN
                          dbo.STOKKART INNER JOIN
                          dbo.BIRIMTANIMDT ON dbo.STOKKART.VarsayilanBirim = dbo.BIRIMTANIMDT.BIRIM AND dbo.STOKKART.BirimTanim_FID = dbo.BIRIMTANIMDT.BirimTanim_FID ON
                          dbo.FIYAT.StokKart_FID = dbo.STOKKART.StokKart_ID LEFT OUTER JOIN
                          dbo.ALTSTOKSIPARIS RIGHT OUTER JOIN
                          dbo.rpr_ALTSTOKTOPLAMLARIWITHSIPARIS2 ON dbo.ALTSTOKSIPARIS.StokKart_FID = dbo.rpr_ALTSTOKTOPLAMLARIWITHSIPARIS2.StokKart_FID ON
                          dbo.STOKKART.StokKart_ID = dbo.rpr_ALTSTOKTOPLAMLARIWITHSIPARIS2.StokKart_FID
    WHERE     (COALESCE (dbo.STOKKART.AltStokSablonu_FID, 0) = 0) AND (COALESCE (dbo.STOKKART.MEVCUT, 0) >= 1) AND (dbo.STOKKART.StokKategori_FID = 26) AND
                          (dbo.STOKKART.WebteYayinla = 1) OR
                          (dbo.STOKKART.StokKategori_FID = 26) AND (dbo.STOKKART.WebteYayinla = 1) AND (COALESCE (dbo.rpr_ALTSTOKTOPLAMLARIWITHSIPARIS2.MEVCUT, 0)
                          - COALESCE (dbo.ALTSTOKSIPARIS.MIKTARI, 0) * COALESCE (dbo.ALTSTOKSIPARIS.REFCARP, 0) >= 1)
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_BasitFiyatliAltStokluStokListesi.md`</small>

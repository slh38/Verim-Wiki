# View_STOKKART_4Web

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

> Web için stok kartı — STOKKART alanları, CEVIRIALAN'dan İngilizce/Almanca ad ve açıklama (yoksa Türkçe), özel kod adları, stok türü (VerimSQL.ISLEMKODU).

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `StokKart_ID` 🔑 identity | int |  |  |
| 2 | `StokKategori_FID` | int | ✓ |  |
| 3 | `AltStokSablonu_FID` | int | ✓ |  |
| 4 | `BirimTanim_FID` | int |  |  |
| 5 | `KDV` | decimal(18,6) | ✓ |  |
| 6 | `STOKADI` | varchar(100) | ✓ |  |
| 7 | `ACIKLAMA` | varchar(100) | ✓ |  |
| 8 | `STOKADI_TR` | varchar(100) | ✓ |  |
| 9 | `ACIKLAMA_TR` | varchar(100) | ✓ |  |
| 10 | `STOKADI_EN` | varchar(100) | ✓ |  |
| 11 | `ACIKLAMA_EN` | varchar(100) | ✓ |  |
| 12 | `STOKADI_DE` | varchar(100) | ✓ |  |
| 13 | `ACIKLAMA_DE` | varchar(100) | ✓ |  |
| 14 | `GIREN` | decimal(18,6) | ✓ |  |
| 15 | `CIKAN` | decimal(18,6) | ✓ |  |
| 16 | `MEVCUT` | decimal(19,6) | ✓ |  |
| 17 | `MINSTOK` | decimal(18,6) | ✓ |  |
| 18 | `MAXSTOK` | decimal(18,6) | ✓ |  |
| 19 | `ORTMALIYET` | decimal(38,22) | ✓ |  |
| 20 | `DOVIZTURU` | varchar(5) | ✓ |  |
| 21 | `BARKODU` | varchar(16) / varchar(50) | ✓ |  |
| 22 | `SECIM` | bit | ✓ |  |
| 23 | `StokGrubu_FID` | int | ✓ |  |
| 24 | `OzelKod1_FID` | int | ✓ |  |
| 25 | `OzelKod2_FID` | int | ✓ |  |
| 26 | `OzelKod3_FID` | int | ✓ |  |
| 27 | `OzelKod4_FID` | int | ✓ |  |
| 28 | `OzelKod5_FID` | int | ✓ |  |
| 29 | `WebVarsayilanBirim` | varchar(10) | ✓ |  |
| 30 | `AnaSayfaUrunu` | bit | ✓ |  |
| 31 | `Upt_Flg` | smallint | ✓ |  |
| 32 | `URETICIKODU` | varchar(20) | ✓ |  |
| 33 | `OTV` | decimal(18,6) | ✓ |  |
| 34 | `STOKKODU` | varchar(30) | ✓ |  |
| 35 | `TEVKIFAT` | bit | ✓ |  |
| 36 | `SATISINDIRIM` | decimal(18,6) | ✓ |  |
| 37 | `BIRIMA` | varchar(10) | ✓ |  |
| 38 | `REZERVMIKAR` | decimal(18,6) | ✓ |  |
| 39 | `_Adet` | decimal(18,6) | ✓ |  |
| 40 | `BIRIMTANIMKODU` | varchar(50) | ✓ |  |
| 41 | `BIRIMTANIMADI` | varchar(50) | ✓ |  |
| 42 | `STOKRESIM` | nchar(10) | ✓ |  |
| 43 | `VarsayilanBirim` | varchar(20) | ✓ |  |
| 44 | `DurumKodu` | varchar(25) | ✓ |  |
| 45 | `IslemKodu` | varchar(25) | ✓ |  |
| 46 | `WebListelemeBirimi` | varchar(10) | ✓ |  |
| 47 | `STOKTURU` | varchar(30) | ✓ |  |
| 48 | `OZELKOD1` | varchar(40) / varchar(50) | ✓ |  |
| 49 | `OZELKOD2` | varchar(40) / varchar(50) | ✓ |  |
| 50 | `OZELKOD3` | varchar(40) / varchar(50) | ✓ |  |
| 51 | `OZELKOD4` | varchar(40) / varchar(50) | ✓ |  |
| 52 | `OZELKOD5` | varchar(40) / varchar(50) | ✓ |  |
| 53 | `GRUBU` | varchar(40) / varchar(50) | ✓ |  |
| 54 | `MARKASI` | varchar(40) / varchar(50) | ✓ |  |
| 55 | `USTKATEGORI` | varchar(35) | ✓ |  |
| 56 | `KATEGORI` | varchar(35) | ✓ |  |
| 57 | `FIYATA` | decimal(18,6) | ✓ |  |
| 58 | `FIYATB` | decimal(18,6) | ✓ |  |
| 59 | `FIYATC` | decimal(18,6) | ✓ |  |
| 60 | `VarsayilanBirim_FID` | int | ✓ |  |
| 61 | `VarsayilanBirimCarpan` | decimal(18,6) | ✓ |  |
| 62 | `WebListelemeBirimi_FID` | int | ✓ |  |
| 63 | `WebListelemeBirimiCarpan` | decimal(18,6) | ✓ |  |
| 64 | `WebSatisBirimi_FID` | int | ✓ |  |
| 65 | `WebSatisBirimiCarpan` | decimal(18,6) | ✓ |  |
| 66 | `Markasi_FID` | int | ✓ |  |
| 67 | `WebStokKart_ID` | int | ✓ |  |
| 68 | `WebteYayinla` | bit | ✓ |  |
| 69 | `ResimSayisi` | int | ✓ |  |
| 70 | `miAlternatifiVar` | bit | ✓ |  |
| 71 | `TeminSuresiGun` | int | ✓ |  |
| 72 | `OemKodu` | varchar(150) | ✓ |  |
| 73 | `NOTLAR` | text | ✓ |  |
| 74 | `GununUrunu` | bit | ✓ |  |
| 75 | `KampanyaliUrun` | bit | ✓ |  |
| 76 | `TakimUrun` | bit | ✓ |  |
| 77 | `TakimFiyatGrubu_FID` | int | ✓ |  |
| 78 | `TakimBozma` | bit | ✓ |  |
| 79 | `TakimMiktarArti` | bit | ✓ |  |
| 80 | `TakimMiktarEksi` | bit | ✓ |  |
| 81 | `StokEtiket_FID` | int | ✓ |  |
| 82 | `StokEtiket2_FID` | int | ✓ |  |
| 83 | `IndirimliUrun` | bit | ✓ |  |
| 84 | `YeniUrun` | bit | ✓ |  |
| 85 | `HizliGonderi` | bit | ✓ |  |
| 86 | `KargoBedava` | bit | ✓ |  |
| 87 | `StokKategori3_FID` | int | ✓ |  |
| 88 | `StokKategori2_FID` | int | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [CEVIRIALAN](../tablolar/CEVIRIALAN.md) — kolonlar: `Almanca, Ingilizce, TabloAdi, TabloAlanAdi, Tablo_ID`
- [OZELLIST](../tablolar/OZELLIST.md) — kolonlar: `OZELKOD, OzelList_ID`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `ACIKLAMA, AltStokSablonu_FID, AnaSayfaUrunu, BARKODU, BIRIMA, BIRIMTANIMADI, BIRIMTANIMKODU, BirimTanim_FID, CIKAN, DOVIZTURU, DurumKodu, FIYATA, FIYATB, FIYATC, GIREN, GununUrunu, HizliGonderi, IndirimliUrun, IslemKodu, KDV, KampanyaliUrun, KargoBedava, MAXSTOK, MEVCUT, MINSTOK, Markasi_FID, NOTLAR, ORTMALIYET, OTV, OemKodu, OzelKod1_FID, OzelKod2_FID, OzelKod3_FID, OzelKod4_FID, OzelKod5_FID, REZERVMIKAR, ResimSayisi, SATISINDIRIM, SECIM, STOKADI` …
- [STOKKATEGORI](../tablolar/STOKKATEGORI.md) — kolonlar: `KategoriAdi, StokKategori_FID, StokKategori_ID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:14 |
| Rest·Altın | restoran | A | 2020-08-21 14:02:48 |
| Sip·V1 | siparis | A | 2025-01-04 15:11:09 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:37 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:34 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:38 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:45 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:20 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 5e1934fd40)"

    ````sql
    CREATE VIEW View_STOKKART_4Web
    AS
    SELECT        StokKart_ID, StokKategori_FID, AltStokSablonu_FID, BirimTanim_FID, KDV, STOKADI, ACIKLAMA, STOKADI AS STOKADI_TR, ACIKLAMA AS ACIKLAMA_TR, (CASE WHEN COALESCE
                                 ((SELECT DISTINCT CEVIRIALAN.Ingilizce
                                     FROM            CEVIRIALAN
                                     WHERE        STOKKART.StokKart_ID = CEVIRIALAN.Tablo_ID AND CEVIRIALAN.TabloAdi = 'STOKKART' AND CEVIRIALAN.TabloAlanAdi = 'STOKADI'), '') = '' THEN STOKADI ELSE
                                 (SELECT DISTINCT CEVIRIALAN.Ingilizce
                                   FROM            CEVIRIALAN
                                   WHERE        STOKKART.StokKart_ID = CEVIRIALAN.Tablo_ID AND CEVIRIALAN.TabloAdi = 'STOKKART' AND CEVIRIALAN.TabloAlanAdi = 'STOKADI') END) AS STOKADI_EN, (CASE WHEN COALESCE
                                 ((SELECT DISTINCT CEVIRIALAN.Ingilizce
                                     FROM            CEVIRIALAN
                                     WHERE        STOKKART.StokKart_ID = CEVIRIALAN.Tablo_ID AND CEVIRIALAN.TabloAdi = 'STOKKART' AND CEVIRIALAN.TabloAlanAdi = 'ACIKLAMA'), '') = '' THEN ACIKLAMA ELSE
                                 (SELECT DISTINCT CEVIRIALAN.Ingilizce
                                   FROM            CEVIRIALAN
                                   WHERE        STOKKART.StokKart_ID = CEVIRIALAN.Tablo_ID AND CEVIRIALAN.TabloAdi = 'STOKKART' AND CEVIRIALAN.TabloAlanAdi = 'ACIKLAMA') END) AS ACIKLAMA_EN, (CASE WHEN COALESCE
                                 ((SELECT DISTINCT CEVIRIALAN.Almanca
                                     FROM            CEVIRIALAN
                                     WHERE        STOKKART.StokKart_ID = CEVIRIALAN.Tablo_ID AND CEVIRIALAN.TabloAdi = 'STOKKART' AND CEVIRIALAN.TabloAlanAdi = 'STOKADI'), '') = '' THEN STOKADI ELSE
                                 (SELECT DISTINCT CEVIRIALAN.Almanca
                                   FROM            CEVIRIALAN
                                   WHERE        STOKKART.StokKart_ID = CEVIRIALAN.Tablo_ID AND CEVIRIALAN.TabloAdi = 'STOKKART' AND CEVIRIALAN.TabloAlanAdi = 'STOKADI') END) AS STOKADI_DE, (CASE WHEN COALESCE
                                 ((SELECT DISTINCT CEVIRIALAN.Almanca
                                     FROM            CEVIRIALAN
                                     WHERE        STOKKART.StokKart_ID = CEVIRIALAN.Tablo_ID AND CEVIRIALAN.TabloAdi = 'STOKKART' AND CEVIRIALAN.TabloAlanAdi = 'ACIKLAMA'), '') = '' THEN ACIKLAMA ELSE
                                 (SELECT DISTINCT CEVIRIALAN.Almanca
                                   FROM            CEVIRIALAN
                                   WHERE        STOKKART.StokKart_ID = CEVIRIALAN.Tablo_ID AND CEVIRIALAN.TabloAdi = 'STOKKART' AND CEVIRIALAN.TabloAlanAdi = 'ACIKLAMA') END) AS ACIKLAMA_DE, GIREN, CIKAN, MEVCUT, MINSTOK,
                             MAXSTOK, ORTMALIYET, DOVIZTURU, BARKODU, SECIM, StokGrubu_FID, OzelKod1_FID, OzelKod2_FID, OzelKod3_FID, OzelKod4_FID, OzelKod5_FID, WebVarsayilanBirim, AnaSayfaUrunu, Upt_Flg,
                             URETICIKODU, OTV, STOKKODU, TEVKIFAT, SATISINDIRIM, BIRIMA, REZERVMIKAR, _Adet, BIRIMTANIMKODU, BIRIMTANIMADI, STOKRESIM, VarsayilanBirim, DurumKodu, IslemKodu, WebListelemeBirimi,
                                 (SELECT        Aciklama
                                   FROM            VerimSQL.dbo.ISLEMKODU
                                   WHERE        (ReferansAdi = dbo.STOKKART.IslemKodu)) AS STOKTURU,
                                 (SELECT        OZELKOD
                                   FROM            dbo.OZELLIST AS OZELLIST
                                   WHERE        (OzelList_ID = dbo.STOKKART.OzelKod1_FID)) AS OZELKOD1,
                                 (SELECT        OZELKOD
                                   FROM            dbo.OZELLIST AS OZELLIST
                                   WHERE        (OzelList_ID = dbo.STOKKART.OzelKod2_FID)) AS OZELKOD2,
                                 (SELECT        OZELKOD
                                   FROM            dbo.OZELLIST AS OZELLIST
                                   WHERE        (OzelList_ID = dbo.STOKKART.OzelKod3_FID)) AS OZELKOD3,
                                 (SELECT        OZELKOD
                                   FROM            dbo.OZELLIST AS OZELLIST
                                   WHERE        (OzelList_ID = dbo.STOKKART.OzelKod4_FID)) AS OZELKOD4,
                                 (SELECT        OZELKOD
                                   FROM            dbo.OZELLIST AS OZELLIST
                                   WHERE        (OzelList_ID = dbo.STOKKART.OzelKod5_FID)) AS OZELKOD5,
                                 (SELECT        OZELKOD
                                   FROM            dbo.OZELLIST AS OZELLIST
                                   WHERE        (OzelList_ID = dbo.STOKKART.StokGrubu_FID)) AS GRUBU,
                                 (SELECT        OZELKOD
                                   FROM            dbo.OZELLIST AS OZELLIST
                                   WHERE        (OzelList_ID = dbo.STOKKART.Markasi_FID)) AS MARKASI,
                                 (SELECT        KategoriAdi
                                   FROM            dbo.STOKKATEGORI
                                   WHERE        (StokKategori_ID IN
                                                                 (SELECT        StokKategori_FID
                                                                   FROM            dbo.STOKKATEGORI AS STOKKATEGORI_2
                                                                   WHERE        (StokKategori_ID = dbo.STOKKART.StokKategori_FID)))) AS USTKATEGORI,
                                 (SELECT        KategoriAdi
                                   FROM            dbo.STOKKATEGORI AS STOKKATEGORI_1
                                   WHERE        (StokKategori_ID = dbo.STOKKART.StokKategori_FID)) AS KATEGORI, FIYATA, FIYATB, FIYATC, VarsayilanBirim_FID, VarsayilanBirimCarpan, WebListelemeBirimi_FID, WebListelemeBirimiCarpan,
                             WebSatisBirimi_FID, WebSatisBirimiCarpan, Markasi_FID, WebStokKart_ID, WebteYayinla, ResimSayisi, miAlternatifiVar, TeminSuresiGun, OemKodu, NOTLAR, GununUrunu, KampanyaliUrun, TakimUrun,
                             TakimFiyatGrubu_FID, TakimBozma, TakimMiktarArti, TakimMiktarEksi, StokEtiket_FID, StokEtiket2_FID, IndirimliUrun, YeniUrun, HizliGonderi, KargoBedava, StokKategori3_FID, StokKategori2_FID
    FROM            dbo.STOKKART
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_STOKKART_4Web.md`</small>

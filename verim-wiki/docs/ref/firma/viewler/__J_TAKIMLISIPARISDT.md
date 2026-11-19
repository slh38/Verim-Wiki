# __J_TAKIMLISIPARISDT

**Tür:** View · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Sipariş / Teklif / Rezerv](../moduller/siparis.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Takım ürün içeren sipariş satırlarını bileşenleriyle açılmış (düzleştirilmiş) olarak listeler — sevkiyat/üretim için.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `SIPARISTARIHI` | datetime | ✓ |  |
| 2 | `LOKASYONACIKLAMA` | varchar(500) | ✓ |  |
| 3 | `Depo` | varchar(20) | ✓ |  |
| 4 | `IND` | decimal(18,6) | ✓ |  |
| 5 | `INDTL` | decimal(18,6) | ✓ |  |
| 6 | `SiparisDT_ID` | int | ✓ |  |
| 7 | `SiparisTakimDT_ID` | int | ✓ |  |
| 8 | `Sube` | varchar(50) | ✓ |  |
| 9 | `SevkAdresi` | varchar(75) | ✓ |  |
| 10 | `Siparis_FID` | int | ✓ |  |
| 11 | `CariKart_FID` | int | ✓ |  |
| 12 | `StokKart_FID` | int | ✓ |  |
| 13 | `GRUBU` | varchar(50) | ✓ |  |
| 14 | `OZELKOD2` | varchar(20) | ✓ |  |
| 15 | `OZELKOD3` | varchar(20) | ✓ |  |
| 16 | `IL` | varchar(20) | ✓ |  |
| 17 | `ILCE` | varchar(20) | ✓ |  |
| 18 | `ISLEMTARIHI` | datetime | ✓ |  |
| 19 | `CARIKODU` | varchar(20) | ✓ |  |
| 20 | `ACIKLAMA` | varchar(100) | ✓ |  |
| 21 | `MIKTARI` | decimal(18,6) | ✓ |  |
| 22 | `BIRIMI` | varchar(20) | ✓ |  |
| 23 | `TESLIMTARIHI` | datetime | ✓ |  |
| 24 | `BIRIMFIYAT` | decimal(18,6) | ✓ |  |
| 25 | `PARABIRIMI` | varchar(5) | ✓ |  |
| 26 | `NetMiktar` | decimal(38,12) | ✓ |  |
| 27 | `TOPLAM` | decimal(18,6) | ✓ |  |
| 28 | `KODU` | varchar(30) | ✓ |  |
| 29 | `SATIR` | varchar(8) | ✓ |  |
| 30 | `BARKOD` | varchar(30) | ✓ |  |
| 31 | `SIPARISNO` | varchar(20) | ✓ |  |
| 32 | `CARIADI` | varchar(75) | ✓ |  |
| 33 | `ISLEMKODU` | varchar(25) | ✓ |  |
| 34 | `DURUMKODU` | varchar(25) | ✓ |  |
| 35 | `URETICIKODU` | varchar(20) | ✓ |  |
| 36 | `OZELKOD` | varchar(30) | ✓ |  |
| 37 | `WebTeklif_ID` | int | ✓ |  |
| 38 | `PaketAdedi` | int | ✓ |  |
| 39 | `SevkEdilenPaket` | int | ✓ |  |
| 40 | `DevirKarsilanan` | decimal(18,6) | ✓ |  |
| 41 | `ASAMADURUMU` | varchar(20) | ✓ |  |
| 42 | `DepoMevcudu` | decimal(19,6) | ✓ |  |
| 43 | `ToplamSiparisMiktari` | decimal(18,6) | ✓ |  |
| 44 | `ToplamStokSevkMiktari` | decimal(38,6) | ✓ |  |
| 45 | `ToplamUretimSevkMiktari` | decimal(38,6) | ✓ |  |
| 46 | `ToplamUretilecekMiktar` | decimal(38,6) | ✓ |  |
| 47 | `ToplamUretimdekiMiktar` | decimal(38,6) | ✓ |  |
| 48 | `SatirStokSevkMiktari` | decimal(18,6) | ✓ |  |
| 49 | `SatirUretimSevkMiktari` | decimal(18,6) | ✓ |  |
| 50 | `SatirUretilecekMiktar` | decimal(18,6) | ✓ |  |
| 51 | `ButikUretim` | varchar(1) |  |  |
| 52 | `RezervPlanlama` | varchar(1) |  |  |
| 53 | `SevkDurumu` | varchar(1) |  |  |
| 54 | `Rct_FID` | int | ✓ |  |
| 55 | `PlasiyerAdi` | varchar(75) | ✓ |  |
| 56 | `StokGrubu` | varchar(50) | ✓ |  |
| 57 | `StokOzelKod1` | varchar(50) | ✓ |  |
| 58 | `StokOzelKod2` | varchar(50) | ✓ |  |
| 59 | `StokOzelKod3` | varchar(50) | ✓ |  |
| 60 | `StokOzelKod4` | varchar(50) | ✓ |  |
| 61 | `StokOzelKod5` | varchar(50) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [ADRES](../tablolar/ADRES.md) — kolonlar: `ADRESADI, Adres_ID`
- [CARIKART](../tablolar/CARIKART.md) — kolonlar: `CariKart_ID, IL, ILCE`
- [DEPOLAR](../tablolar/DEPOLAR.md) — kolonlar: `DEPOADI, Depolar_ID`
- [LOKASYON](../tablolar/LOKASYON.md) — kolonlar: `ACIKLAMA, LOKASYON`
- [OZELLIST](../tablolar/OZELLIST.md) — kolonlar: `OZELKOD, OzelList_ID`
- [PLASIYER](../tablolar/PLASIYER.md) — kolonlar: `ADISOYADI, Plasiyer_ID`
- [SEVKIYATBARKOD](../tablolar/SEVKIYATBARKOD.md) — kolonlar: `SevkEdildi, SiparisTakimDT_FID`
- [SIPARIS](../tablolar/SIPARIS.md) — kolonlar: `CariKart_FID, Plasiyer_FID, SevkAdres_FID, Siparis_ID, Sube_FID, TARIH`
- [SIPARISDT](../tablolar/SIPARISDT.md) — kolonlar: `ACIKLAMA, BARKOD, BIRIMFIYAT, BIRIMI, CARIADI, CARIKODU, CariKart_FID, DURUMKODU, Depolar_FID, DevirKarsilanan, IND, INDTL, ISLEMKODU, ISLEMTARIHI, KALAN, KODU, MIKTARI, OZELKOD, OZELKOD2, OZELKOD3, PARABIRIMI, PaketAdedi, SATIR, SIPARISNO, SevkEdilenPaket, SiparisDT_ID, Siparis_FID, StokKart_FID, TESLIMTARIHI, TOPLAM, TakimUrun, URETICIKODU, WebTeklif_ID`
- [SIPARISSTOKDETAY](../tablolar/SIPARISSTOKDETAY.md) — kolonlar: `SiparisDT_FID, SiparisTakimDT_FID`
- [SIPARISTAKIMDT](../tablolar/SIPARISTAKIMDT.md) — kolonlar: `Birimi, Fiyat, Satir, SiparisDT_FID, SiparisTakimDT_ID, Siparis_FID, StokAdi, StokKart_FID, StokKodu, ToplamFiyat, ToplamMiktar`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `DOVIZTURU, NetMiktar, OzelKod1_FID, OzelKod2_FID, OzelKod3_FID, OzelKod4_FID, OzelKod5_FID, StokGrubu_FID, StokKart_ID`
- [SUBE](../tablolar/SUBE.md) — kolonlar: `SubeAdi, Sube_ID`
- [__REZERVDURUMLARI](../viewler/__REZERVDURUMLARI.md) — kolonlar: `MEVCUT, SiparisMiktari, StokKart_ID, StokSevkMiktari, UretilecekMiktar, UretimSevkMiktari, UretimdekiMiktar`
- [__REZERVSTOK](../tablolar/__REZERVSTOK.md) — kolonlar: `SiparisDT_FID, SiparisMiktari, SiparisTakimDT_FID, StokSevkMiktari, UretilecekMiktar, UretimSevkMiktari`
- [__SiparisDTRct](../tablolar/__SiparisDTRct.md) — kolonlar: `AnaRct, Rct_ID, SiparisDT_ID`
- [__SiparisDTTakimRct](../tablolar/__SiparisDTTakimRct.md) — kolonlar: `AnaRct, Rct_ID, Satir, SiparisDT_ID`
- [__TOPLUURETIM](../tablolar/__TOPLUURETIM.md) — kolonlar: `PARTINO, SiparisDT_FID, SiparisTakimDT_FID`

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
| eTic·Adım | eticaret | A | 2026-10-31 10:03:40 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:17 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:40 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:41 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 93103c1bc3)"

    ````sql
    CREATE VIEW [dbo].[__J_TAKIMLISIPARISDT]
    AS
    
    SELECT        SIPARIS.TARIH AS SIPARISTARIHI, LOKASYON.ACIKLAMA AS LOKASYONACIKLAMA,
                                 (SELECT        DEPOLAR.DEPOADI
                                   FROM            DEPOLAR
                                   WHERE        DEPOLAR.Depolar_ID = dbo.SIPARISDT.Depolar_FID) AS Depo, dbo.SIPARISDT.IND, dbo.SIPARISDT.INDTL, dbo.SIPARISDT.SiparisDT_ID, NULL AS SiparisTakimDT_ID, dbo.SUBE.SubeAdi AS Sube,
                             dbo.ADRES.ADRESADI AS SevkAdresi, dbo.SIPARISDT.Siparis_FID, dbo.SIPARISDT.CariKart_FID, dbo.SIPARISDT.StokKart_FID, dbo.OZELLIST.OZELKOD AS GRUBU, dbo.SIPARISDT.OZELKOD2, dbo.SIPARISDT.OZELKOD3,
                             dbo.CARIKART.IL, dbo.CARIKART.ILCE, dbo.SIPARISDT.ISLEMTARIHI, dbo.SIPARISDT.CARIKODU, dbo.SIPARISDT.ACIKLAMA, dbo.SIPARISDT.MIKTARI, dbo.SIPARISDT.BIRIMI, dbo.SIPARISDT.TESLIMTARIHI,
                             dbo.SIPARISDT.BIRIMFIYAT, dbo.SIPARISDT.PARABIRIMI, dbo.STOKKART.NetMiktar, dbo.SIPARISDT.TOPLAM, dbo.SIPARISDT.KODU, dbo.SIPARISDT.SATIR, dbo.SIPARISDT.BARKOD, dbo.SIPARISDT.SIPARISNO,
                             dbo.SIPARISDT.CARIADI, dbo.SIPARISDT.ISLEMKODU, dbo.SIPARISDT.DURUMKODU, dbo.SIPARISDT.URETICIKODU, dbo.SIPARISDT.OZELKOD, dbo.SIPARISDT.WebTeklif_ID, dbo.SIPARISDT.PaketAdedi,
                             dbo.SIPARISDT.SevkEdilenPaket, dbo.SIPARISDT.DevirKarsilanan, __TOPLUURETIM.PARTINO AS ASAMADURUMU, dbo.__REZERVDURUMLARI.MEVCUT AS DepoMevcudu,
                             dbo.__REZERVDURUMLARI.SiparisMiktari AS ToplamSiparisMiktari, dbo.__REZERVDURUMLARI.StokSevkMiktari AS ToplamStokSevkMiktari, dbo.__REZERVDURUMLARI.UretimSevkMiktari AS ToplamUretimSevkMiktari,
                             dbo.__REZERVDURUMLARI.UretilecekMiktar AS ToplamUretilecekMiktar, dbo.__REZERVDURUMLARI.UretimdekiMiktar AS ToplamUretimdekiMiktar, dbo.__REZERVSTOK.StokSevkMiktari AS SatirStokSevkMiktari,
                             dbo.__REZERVSTOK.UretimSevkMiktari AS SatirUretimSevkMiktari, dbo.__REZERVSTOK.UretilecekMiktar AS SatirUretilecekMiktar, CASE WHEN y.DtRct > 0 THEN '1' WHEN y_1.stokDt > 0 THEN '2' ELSE '0' END AS ButikUretim,
                              CASE WHEN rezerv.RezervSayi > 0 THEN '1' ELSE '0' END AS RezervPlanlama, CASE WHEN sevk.StokSevkMiktari = sevk.SiparisMiktari THEN '1' ELSE '0' END AS SevkDurumu, dbo.__SiparisDTRct.Rct_ID AS Rct_FID,
                                 (SELECT        PLASIYER.ADISOYADI
                                   FROM            PLASIYER
                                   WHERE        PLASIYER.Plasiyer_ID = dbo.SIPARIS.Plasiyer_FID) AS PlasiyerAdi,
                                 (SELECT        OZELLIST.OZELKOD
                                   FROM            OZELLIST
                                   WHERE        OZELLIST.OzelList_ID =
                                                                 (SELECT        STOKKART.StokGrubu_FID
                                                                   FROM            STOKKART
                                                                   WHERE        STOKKART.StokKart_ID = SIPARISDT.StokKart_FID)) AS StokGrubu,
                                 (SELECT        OZELLIST.OZELKOD
                                   FROM            OZELLIST
                                   WHERE        OZELLIST.OzelList_ID =
                                                                 (SELECT        STOKKART.OzelKod1_FID
                                                                   FROM            STOKKART
                                                                   WHERE        STOKKART.StokKart_ID = SIPARISDT.StokKart_FID)) AS StokOzelKod1,
                                 (SELECT        OZELLIST.OZELKOD
                                   FROM            OZELLIST
                                   WHERE        OZELLIST.OzelList_ID =
                                                                 (SELECT        STOKKART.OzelKod2_FID
                                                                   FROM            STOKKART
                                                                   WHERE        STOKKART.StokKart_ID = SIPARISDT.StokKart_FID)) AS StokOzelKod2,
                                 (SELECT        OZELLIST.OZELKOD
                                   FROM            OZELLIST
                                   WHERE        OZELLIST.OzelList_ID =
                                                                 (SELECT        STOKKART.OzelKod3_FID
                                                                   FROM            STOKKART
                                                                   WHERE        STOKKART.StokKart_ID = SIPARISDT.StokKart_FID)) AS StokOzelKod3,
                                 (SELECT        OZELLIST.OZELKOD
                                   FROM            OZELLIST
                                   WHERE        OZELLIST.OzelList_ID =
                                                                 (SELECT        STOKKART.OzelKod4_FID
                                                                   FROM            STOKKART
                                                                   WHERE        STOKKART.StokKart_ID = SIPARISDT.StokKart_FID)) AS StokOzelKod4,
                                 (SELECT        OZELLIST.OZELKOD
                                   FROM            OZELLIST
                                   WHERE        OZELLIST.OzelList_ID =
                                                                 (SELECT        STOKKART.OzelKod5_FID
                                                                   FROM            STOKKART
                                                                   WHERE        STOKKART.StokKart_ID = SIPARISDT.StokKart_FID)) AS StokOzelKod5
    FROM            (SELECT        SUM(StokSevkMiktari) AS StokSevkMiktari, SUM(SiparisMiktari) AS SiparisMiktari, SiparisDT_FID
                              FROM            dbo.__REZERVSTOK AS __REZERVSTOK_2
                              GROUP BY SiparisDT_FID) AS sevk RIGHT OUTER JOIN
                             dbo.__SiparisDTRct RIGHT OUTER JOIN
                             dbo.SIPARISDT ON dbo.__SiparisDTRct.SiparisDT_ID = dbo.SIPARISDT.SiparisDT_ID AND dbo.__SiparisDTRct.AnaRct = 1 ON sevk.SiparisDT_FID = dbo.SIPARISDT.SiparisDT_ID LEFT OUTER JOIN
                                 (SELECT        SiparisDT_FID, COUNT(*) AS stokDt
                                   FROM            dbo.SIPARISSTOKDETAY
                                   GROUP BY SiparisDT_FID) AS y_1 ON dbo.SIPARISDT.SiparisDT_ID = y_1.SiparisDT_FID LEFT OUTER JOIN
                                 (SELECT        SiparisDT_ID, COUNT(*) AS DtRct
                                   FROM            dbo.__SiparisDTRct AS __SiparisDTRct_1
                                   GROUP BY SiparisDT_ID) AS y ON dbo.SIPARISDT.SiparisDT_ID = y.SiparisDT_ID LEFT OUTER JOIN
                             dbo.__REZERVSTOK ON dbo.SIPARISDT.SiparisDT_ID = dbo.__REZERVSTOK.SiparisDT_FID LEFT OUTER JOIN
                             dbo.__REZERVDURUMLARI ON dbo.SIPARISDT.StokKart_FID = dbo.__REZERVDURUMLARI.StokKart_ID LEFT OUTER JOIN
                                 (SELECT        SiparisDT_FID, COUNT(*) AS RezervSayi
                                   FROM            dbo.__REZERVSTOK AS __REZERVSTOK_1
                                   GROUP BY SiparisDT_FID) AS rezerv ON dbo.SIPARISDT.SiparisDT_ID = rezerv.SiparisDT_FID LEFT OUTER JOIN
                             dbo.__TOPLUURETIM ON dbo.SIPARISDT.SiparisDT_ID = dbo.__TOPLUURETIM.SiparisDT_FID LEFT OUTER JOIN
                             dbo.STOKKART LEFT OUTER JOIN
                             dbo.OZELLIST ON dbo.STOKKART.StokGrubu_FID = dbo.OZELLIST.OzelList_ID ON dbo.SIPARISDT.StokKart_FID = dbo.STOKKART.StokKart_ID LEFT OUTER JOIN
                             dbo.SUBE RIGHT OUTER JOIN
                             dbo.CARIKART RIGHT OUTER JOIN
                             dbo.SIPARIS ON dbo.CARIKART.CariKart_ID = dbo.SIPARIS.CariKart_FID LEFT OUTER JOIN
                             dbo.ADRES ON dbo.SIPARIS.SevkAdres_FID = dbo.ADRES.Adres_ID ON dbo.SUBE.Sube_ID = dbo.SIPARIS.Sube_FID ON dbo.SIPARISDT.Siparis_FID = dbo.SIPARIS.Siparis_ID LEFT OUTER JOIN
                             dbo.LOKASYON ON dbo.LOKASYON.LOKASYON = CONVERT(varchar, dbo.__SiparisDTRct.Rct_ID)
    WHERE        (dbo.SIPARISDT.TakimUrun = 0 OR
                             dbo.SIPARISDT.TakimUrun IS NULL) AND (dbo.SIPARISDT.DURUMKODU <> 'SP_Karsilandi') AND (dbo.SIPARISDT.DURUMKODU <> 'SP_Tamamlandi') AND (dbo.SIPARISDT.DURUMKODU <> 'SP_IptalEdildi') AND
                             (dbo.SIPARISDT.ISLEMKODU = 'SP_AlinanSiparis')  and ISNULL(dbo.SIPARISDT.KALAN, 0)>0
    UNION ALL
    SELECT        SIPARIS.TARIH AS SIPARISTARIHI, LOKASYON.ACIKLAMA AS LOKASYONACIKLAMA,
                                 (SELECT        DEPOLAR.DEPOADI
                                   FROM            DEPOLAR
                                   WHERE        DEPOLAR.Depolar_ID = dbo.SIPARISDT.Depolar_FID) AS Depo, dbo.SIPARISDT.IND, dbo.SIPARISDT.INDTL, dbo.SIPARISTAKIMDT.SiparisDT_FID, dbo.SIPARISTAKIMDT.SiparisTakimDT_ID, dbo.SUBE.SubeAdi,
                             dbo.ADRES.ADRESADI, dbo.SIPARISTAKIMDT.Siparis_FID, dbo.SIPARISDT.CariKart_FID, dbo.SIPARISTAKIMDT.StokKart_FID, dbo.OZELLIST.OZELKOD, dbo.SIPARISDT.OZELKOD2, dbo.SIPARISDT.OZELKOD3, dbo.CARIKART.IL,
                             dbo.CARIKART.ILCE, dbo.SIPARISDT.ISLEMTARIHI, dbo.SIPARISDT.CARIKODU, dbo.SIPARISTAKIMDT.StokAdi, dbo.SIPARISTAKIMDT.ToplamMiktar, dbo.SIPARISTAKIMDT.Birimi, dbo.SIPARISDT.TESLIMTARIHI,
                             dbo.SIPARISTAKIMDT.Fiyat, dbo.STOKKART.DOVIZTURU, dbo.STOKKART.NetMiktar, dbo.SIPARISTAKIMDT.ToplamFiyat, dbo.SIPARISTAKIMDT.StokKodu, dbo.SIPARISTAKIMDT.Satir, NULL AS BARKOD,
                             dbo.SIPARISDT.SIPARISNO, dbo.SIPARISDT.CARIADI, dbo.SIPARISDT.ISLEMKODU, dbo.SIPARISDT.DURUMKODU, dbo.SIPARISDT.URETICIKODU, dbo.SIPARISDT.OZELKOD AS Expr1, dbo.SIPARISDT.WebTeklif_ID, x.PaketAdedi,
                             x_1.SevkEdilenPaket, NULL AS DevirKarsilanan, __TOPLUURETIM.PARTINO AS ASAMADURUMU, dbo.__REZERVDURUMLARI.MEVCUT, dbo.__REZERVDURUMLARI.SiparisMiktari, dbo.__REZERVDURUMLARI.StokSevkMiktari,
                             dbo.__REZERVDURUMLARI.UretimSevkMiktari, dbo.__REZERVDURUMLARI.UretilecekMiktar, dbo.__REZERVDURUMLARI.UretimdekiMiktar, dbo.__REZERVSTOK.StokSevkMiktari AS Expr2,
                             dbo.__REZERVSTOK.UretimSevkMiktari AS Expr3, dbo.__REZERVSTOK.UretilecekMiktar AS Expr4, CASE WHEN y.DtRct > 0 THEN '1' WHEN y_1.stokDt > 0 THEN '2' ELSE '0' END AS ButikUretim,
                             CASE WHEN rezerv.RezervSayi > 0 THEN '1' ELSE '0' END AS RezervPlanlama, CASE WHEN sevk.StokSevkMiktari = sevk.SiparisMiktari THEN '1' ELSE '0' END AS SevkDurumu, dbo.__SiparisDTTakimRct.Rct_ID,
                                 (SELECT        ADISOYADI
                                   FROM            dbo.PLASIYER
                                   WHERE        (Plasiyer_ID = dbo.SIPARIS.Plasiyer_FID)) AS PlasiyerAdi,
                                 (SELECT        OZELLIST.OZELKOD
                                   FROM            OZELLIST
                                   WHERE        OZELLIST.OzelList_ID =
                                                                 (SELECT        STOKKART.StokGrubu_FID
                                                                   FROM            STOKKART
                                                                   WHERE        STOKKART.StokKart_ID = SIPARISTAKIMDT.StokKart_FID)) AS StokGrubu,
                                 (SELECT        OZELLIST.OZELKOD
                                   FROM            OZELLIST
                                   WHERE        OZELLIST.OzelList_ID =
                                                                 (SELECT        STOKKART.OzelKod1_FID
                                                                   FROM            STOKKART
                                                                   WHERE        STOKKART.StokKart_ID = SIPARISTAKIMDT.StokKart_FID)) AS StokOzelKod1,
                                 (SELECT        OZELLIST.OZELKOD
                                   FROM            OZELLIST
                                   WHERE        OZELLIST.OzelList_ID =
                                                                 (SELECT        STOKKART.OzelKod2_FID
                                                                   FROM            STOKKART
                                                                   WHERE        STOKKART.StokKart_ID = SIPARISTAKIMDT.StokKart_FID)) AS StokOzelKod2,
                                 (SELECT        OZELLIST.OZELKOD
                                   FROM            OZELLIST
                                   WHERE        OZELLIST.OzelList_ID =
                                                                 (SELECT        STOKKART.OzelKod3_FID
                                                                   FROM            STOKKART
                                                                   WHERE        STOKKART.StokKart_ID = SIPARISTAKIMDT.StokKart_FID)) AS StokOzelKod3,
                                 (SELECT        OZELLIST.OZELKOD
                                   FROM            OZELLIST
                                   WHERE        OZELLIST.OzelList_ID =
                                                                 (SELECT        STOKKART.OzelKod4_FID
                                                                   FROM            STOKKART
                                                                   WHERE        STOKKART.StokKart_ID = SIPARISTAKIMDT.StokKart_FID)) AS StokOzelKod4,
                                 (SELECT        OZELLIST.OZELKOD
                                   FROM            OZELLIST
                                   WHERE        OZELLIST.OzelList_ID =
                                                                 (SELECT        STOKKART.OzelKod5_FID
                                                                   FROM            STOKKART
                                                                   WHERE        STOKKART.StokKart_ID = SIPARISTAKIMDT.StokKart_FID)) AS StokOzelKod5
    FROM            (SELECT        SiparisTakimDT_FID, COUNT(*) AS RezervSayi
                              FROM            dbo.__REZERVSTOK AS __REZERVSTOK_1
                              GROUP BY SiparisTakimDT_FID) AS rezerv RIGHT OUTER JOIN
                                 (SELECT        SUM(StokSevkMiktari) AS StokSevkMiktari, SUM(SiparisMiktari) AS SiparisMiktari, SiparisTakimDT_FID
                                   FROM            dbo.__REZERVSTOK AS __REZERVSTOK_2
                                   GROUP BY SiparisTakimDT_FID) AS sevk RIGHT OUTER JOIN
                             dbo.SIPARISTAKIMDT ON sevk.SiparisTakimDT_FID = dbo.SIPARISTAKIMDT.SiparisTakimDT_ID ON rezerv.SiparisTakimDT_FID = dbo.SIPARISTAKIMDT.SiparisTakimDT_ID LEFT OUTER JOIN
                                 (SELECT        SiparisTakimDT_FID, COUNT(*) AS stokDt
                                   FROM            dbo.SIPARISSTOKDETAY
                                   GROUP BY SiparisTakimDT_FID) AS y_1 ON dbo.SIPARISTAKIMDT.SiparisTakimDT_ID = y_1.SiparisTakimDT_FID LEFT OUTER JOIN
                                 (SELECT        SiparisDT_ID, Satir, COUNT(*) AS DtRct
                                   FROM            dbo.__SiparisDTTakimRct AS __SiparisDTTakimRct_1
                                   GROUP BY SiparisDT_ID, Satir) AS y ON dbo.SIPARISTAKIMDT.SiparisDT_FID = y.SiparisDT_ID AND dbo.SIPARISTAKIMDT.Satir = y.Satir LEFT OUTER JOIN
                             dbo.__SiparisDTTakimRct ON dbo.SIPARISTAKIMDT.SiparisDT_FID = dbo.__SiparisDTTakimRct.SiparisDT_ID AND dbo.SIPARISTAKIMDT.Satir = dbo.__SiparisDTTakimRct.Satir AND
                             dbo.__SiparisDTTakimRct.AnaRct = 1 LEFT OUTER JOIN
                             dbo.__REZERVSTOK ON dbo.SIPARISTAKIMDT.SiparisTakimDT_ID = dbo.__REZERVSTOK.SiparisTakimDT_FID LEFT OUTER JOIN
                             dbo.__REZERVDURUMLARI ON dbo.SIPARISTAKIMDT.StokKart_FID = dbo.__REZERVDURUMLARI.StokKart_ID LEFT OUTER JOIN
                                 (SELECT        SiparisTakimDT_FID, COUNT(*) AS SevkEdilenPaket
                                   FROM            dbo.SEVKIYATBARKOD AS SEVKIYATBARKOD_1
                                   WHERE        (SevkEdildi = 1)
                                   GROUP BY SiparisTakimDT_FID) AS x_1 ON dbo.SIPARISTAKIMDT.SiparisTakimDT_ID = x_1.SiparisTakimDT_FID LEFT OUTER JOIN
                             dbo.STOKKART LEFT OUTER JOIN
                             dbo.OZELLIST ON dbo.STOKKART.StokGrubu_FID = dbo.OZELLIST.OzelList_ID ON dbo.SIPARISTAKIMDT.StokKart_FID = dbo.STOKKART.StokKart_ID LEFT OUTER JOIN
                             dbo.CARIKART RIGHT OUTER JOIN
                             dbo.SIPARISDT ON dbo.CARIKART.CariKart_ID = dbo.SIPARISDT.CariKart_FID ON dbo.SIPARISTAKIMDT.SiparisDT_FID = dbo.SIPARISDT.SiparisDT_ID LEFT OUTER JOIN
                             dbo.ADRES RIGHT OUTER JOIN
                             dbo.SIPARIS ON dbo.ADRES.Adres_ID = dbo.SIPARIS.SevkAdres_FID LEFT OUTER JOIN
                             dbo.SUBE ON dbo.SIPARIS.Sube_FID = dbo.SUBE.Sube_ID ON dbo.SIPARISTAKIMDT.Siparis_FID = dbo.SIPARIS.Siparis_ID LEFT OUTER JOIN
                                 (SELECT        SiparisTakimDT_FID, COUNT(*) AS PaketAdedi
                                   FROM            dbo.SEVKIYATBARKOD
                                   GROUP BY SiparisTakimDT_FID) AS x ON dbo.SIPARISTAKIMDT.SiparisTakimDT_ID = x.SiparisTakimDT_FID LEFT OUTER JOIN
                             dbo.__TOPLUURETIM ON dbo.SIPARISTAKIMDT.SiparisTakimDT_ID = dbo.__TOPLUURETIM.SiparisTakimDT_FID LEFT OUTER JOIN
                             dbo.LOKASYON ON dbo.LOKASYON.LOKASYON = CONVERT(varchar, dbo.__SiparisDTTakimRct.Rct_ID)
    WHERE        (dbo.SIPARISDT.DURUMKODU <> 'SP_Karsilandi') AND (dbo.SIPARISDT.ISLEMKODU = 'SP_AlinanSiparis') AND (dbo.SIPARISDT.DURUMKODU <> 'SP_Tamamlandi') AND (dbo.SIPARISDT.DURUMKODU <> 'SP_IptalEdildi') and ISNULL(dbo.SIPARISDT.KALAN, 0)>0
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__J_TAKIMLISIPARISDT.md`</small>

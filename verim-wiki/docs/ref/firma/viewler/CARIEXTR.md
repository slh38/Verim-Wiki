# CARIEXTR

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Cari Hesap / Adres / Plasiyer / Risk](../moduller/cari.md) · **Belge durumu:** ✏️ taslak

> Tüm carilerin hesap hareketlerini (fatura, kasa, banka, dekont, çek/senet bordrosu, POS tahsilat, taksit) tek listede birleştiren cari ekstre view'ı.

## Açıklama

## Kaynaklar (UNION)

| TabloAdi | Kaynak | Not |
|---|---|---|
| FATURA | FATURA (NETBORC/NETALACAK) | İşlem tipi VerimSQL.ISLEMKODU'ndan |
| KASAISLEM | Kasa tahsilat/ödemeleri | |
| BANKAISLEM | Banka hareketleri (havale, POS…) | |
| DEKONTISL | Dekont (mahsup) satırları | |
| CEKBORDRO | Çek/senet bordroları | |
| POSTAHSIL | POS tahsilatları | |
| TAKSITPLANI | Taksit planları | |

Ortak kolonlar: `Belge_ID`, `Kart_ID`, `TabloAdi`, `IDAlanAdi`, `ISLEMTIPI`, `TARIH`, `SAAT`, `SERINO`, `CariKart_FID`, `BELGENO`, `ACIKLAMA`, `BORC`, `ALACAK`, `DOVIZBORC`, `DOVIZALACAK`, `TLBORC`, `TLALACAK`, `PARABIRIMI`, `ISLEMKODU`, `OzelKod_FID`, plasiyer, şube.

## Kullanım

```sql
SELECT * FROM CARIEXTR WHERE CariKart_FID = @cari ORDER BY TARIH, SAAT;
```

Tek cari için parametreli sürüm: `FN$CariHesapExtresi(@cariid)` (GeraPOSWeb `CariHesapExtresiController` bunu kullanıyor). Web için: `View_CariEkstre_Web`. Özet: `FN$CariHesapExtreOzeti`, aylık: `FN$CariHesapOzeti(@id, @yil)`. Vade/valör analizi: `FN$CariValor*`.

**Bu 7 kaynak**, CARIKART bakiyesini trigger'la güncelleyen tabloların aynısıdır; ekstre toplamı ile `CARIKART.BAKIYE*` eşit olmalıdır (değilse `SP$BakimCariKartToplamlari`).

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `Belge_ID` | int |  |  |
| 2 | `Kart_ID` | int | ✓ |  |
| 3 | `TabloAdi` | varchar(11) |  |  |
| 4 | `IDAlanAdi` | varchar(14) |  |  |
| 5 | `ISLEMTIPI` | varchar(30) | ✓ |  |
| 6 | `TARIH` | datetime | ✓ |  |
| 7 | `SAAT` | time | ✓ |  |
| 8 | `VADESI` | datetime | ✓ |  |
| 9 | `SERINO` | varchar(20) | ✓ |  |
| 10 | `CariKart_FID` | int | ✓ |  |
| 11 | `HESAPKODU` | varchar(50) | ✓ |  |
| 12 | `HESAPADI` | varchar(75) | ✓ |  |
| 13 | `BELGENO` | varchar(20) | ✓ |  |
| 14 | `OZELKOD` | varchar(50) | ✓ |  |
| 15 | `ACIKLAMA` | varchar(100) | ✓ |  |
| 16 | `BORC` | decimal(18,6) | ✓ |  |
| 17 | `ALACAK` | decimal(18,6) | ✓ |  |
| 18 | `DOVIZBORC` | decimal(18,6) | ✓ |  |
| 19 | `DOVIZALACAK` | decimal(18,6) | ✓ |  |
| 20 | `TLBORC` | decimal(18,6) | ✓ |  |
| 21 | `TLALACAK` | decimal(18,6) | ✓ |  |
| 22 | `PARABIRIMI` | varchar(5) | ✓ |  |
| 23 | `ISLEMKODU` | varchar(25) | ✓ |  |
| 24 | `FISTURU` | int |  |  |
| 25 | `ONAY` | varchar(1) | ✓ |  |
| 26 | `Muhasebe` | varchar(2) | ✓ |  |
| 27 | `BakiyeBorc` | decimal(18,6) | ✓ |  |
| 28 | `BakiyeAlacak` | decimal(18,6) | ✓ |  |
| 29 | `KIMLIK` | varchar(31) | ✓ |  |
| 30 | `SATICIADI` | varchar(30) | ✓ |  |
| 31 | `VadeFarki` | decimal(18,6) | ✓ |  |
| 32 | `FaizTarihi` | datetime | ✓ |  |
| 33 | `VadeUygula` | int | ✓ |  |
| 34 | `VFDekontisl_FID` | int | ✓ |  |
| 35 | `FaizGunSay` | int | ✓ |  |
| 36 | `Upt_Flg` | smallint | ✓ |  |
| 37 | `SubeAdi` | varchar(50) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [BANKAISLEM](../tablolar/BANKAISLEM.md) — kolonlar: `ACIKLAMA, ALACAK, BELGENO, BORC, BakiyeAlacak, BakiyeBorc, BankaIslem_ID, BankaKart_FID, CARIHESAPADI, CARIHESAPNO, CariKart_FID, DOVIZALACAK, DOVIZBORC, FaizTarihi, IslemKodu, Muhasebe, ONAY, OzelKod_FID, PARABIRIMI, Plasiyer_FID, SAAT, SERINO, Sube_FID, TARIH, TLALACAK, TLBORC, Upt_Flg, VFDekontisl_FID, VadeFarki, VadeUygula`
- [CEKBORDRO](../tablolar/CEKBORDRO.md) — kolonlar: `ACIKLAMA, ALACAK, BELGENO, BORC, BakiyeAlacak, BakiyeBorc, CariKart_FID, CekBordro_ID, DOVIZALACAK, DOVIZBORC, FaizTarihi, HESAPADI, HESAPKODU, ISLEMKODU, Muhasebe, ONAY, ORTALAMAVADE, OzelKod_FID, PARABIRIMI, Plasiyer_FID, SAAT, SERINO, Sube_FID, TARIHI, TLALACAK, TLBORC, Upt_Flg, VFDekontisl_FID, VadeFarki, VadeUygula`
- [DEKONTISL](../tablolar/DEKONTISL.md) — kolonlar: `ACIKLAMA, ALACAK, BELGENO, BORC, BakiyeAlacak, BakiyeBorc, CariKart_FID, DOVIZALACAK, DOVIZBORC, DekontIsl_ID, FaizTarihi, HESAPADI, HESAPKODU, ISLEMKODU, Muhasebe, ONAY, OzelKod_FID, PARABIRIMI, Plasiyer_FID, SAAT, SERINO, Sube_FID, TARIH, TLALACAK, TLBORC, Upt_Flg, VADESI, VFDekontisl_FID, VadeFarki, VadeUygula`
- [FATURA](../tablolar/FATURA.md) — kolonlar: `ACIKLAMA, BELGENO, BakiyeAlacak, BakiyeBorc, CariKart_FID, DOVIZALACAK, DOVIZBORC, FATURANO, FaizTarihi, Fatura_ID, HESAPADI, HESAPKODU, ISLEMKODU, Muhasebe, NETALACAK, NETBORC, ONAY, OzelKod_FID, PARABIRIMI, Plasiyer_FID, SAAT, Sube_FID, TARIH, TLALACAK, TLBORC, Upt_Flg, VADESI, VFDekontisl_FID, VadeFarki, VadeUygula`
- [KASAISLEM](../tablolar/KASAISLEM.md) — kolonlar: `ACIKLAMA, ALACAK, BELGENO, BORC, BakiyeAlacak, BakiyeBorc, CariKart_FID, DOVIZALACAK, DOVIZBORC, FaizTarihi, HESAPADI, HESAPKODU, IslemKodu, KasaIslem_ID, KasaKart_FID, Muhasebe, ONAY, OzelKod_FID, PARABIRIMI, Plasiyer_FID, SAAT, SERINO, Sube_FID, TARIH, TLALACAK, TLBORC, Upt_Flg, VFDekontisl_FID, VadeFarki, VadeUygula`
- [OZELLIST](../tablolar/OZELLIST.md) — kolonlar: `OZELKOD, OzelList_ID`
- [PLASIYER](../tablolar/PLASIYER.md) — kolonlar: `KISAADI, Plasiyer_ID`
- [POSTAHSIL](../tablolar/POSTAHSIL.md) — kolonlar: `ACIKLAMA, ALACAK, BELGENO, BORC, BakiyeAlacak, BakiyeBorc, CARIADI, CARIKODU, CariKart_FID, DOVIZALACAK, DOVIZBORC, FaizTarihi, ISLEMKODU, Muhasebe, OZELKOD, PARABIRIMI, Plasiyer_FID, PosTahsil_ID, SAAT, SERINO, Sube_FID, TARIH, TLALACAK, TLBORC, Upt_Flg, VFDekontisl_FID, VadeUygula`
- [SUBE](../tablolar/SUBE.md) — kolonlar: `SubeAdi, Sube_ID`
- [TAKSITPLANI](../tablolar/TAKSITPLANI.md) — kolonlar: `ACIKLAMA, ALACAK, BELGENO, BORC, BakiyeAlacak, BakiyeBorc, CariKart_FID, DOVIZALACAK, DOVIZBORC, HESAPADI, HESAPKODU, ISLEMDOVIZI, ISLEMKODU, Muhasebe, ONAY, OZELKOD, Plasiyer_FID, SAAT, SERINO, Sube_FID, TARIH, TLALACAK, TLBORC, TaksitPlani_ID, Upt_Flg, VADESI, VFDekontisl_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Bu nesneyi kullananlar

[FN$AylikAlis](../fonksiyonlar/FN$AylikAlis.md), [FN$AylikKarlilik](../fonksiyonlar/FN$AylikKarlilik.md), [FN$CariHesapOzeti](../fonksiyonlar/FN$CariHesapOzeti.md), [FN$CariValor](../fonksiyonlar/FN$CariValor.md), [FN$CariValorAlacak](../fonksiyonlar/FN$CariValorAlacak.md), [FN$CariValorOzel](../fonksiyonlar/FN$CariValorOzel.md), [FN$CariValorTarih](../fonksiyonlar/FN$CariValorTarih.md), [FN$GunlukKarlilik](../fonksiyonlar/FN$GunlukKarlilik.md), [SP$BakimCariKartToplamlariTEK](../prosedurler/SP$BakimCariKartToplamlariTEK.md), [View_BAGLIPROJEDT](../viewler/View_BAGLIPROJEDT.md), [View_GMSS_Aktar](../viewler/View_GMSS_Aktar.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:34:52 |
| Rest·Altın | restoran | A | 2026-11-04 15:32:28 |
| Sip·V1 | siparis | A | 2026-10-13 12:28:43 |
| Rest·V2 | restoran | A | 2026-10-13 12:29:50 |
| Mezb·V3 | mezbaha | A | 2026-10-13 12:31:02 |
| Topt·V8 | toptan | A | 2026-10-13 12:32:16 |
| eTic·Adım | eticaret | A | 2026-10-17 12:37:47 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:43 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:19 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:11 |
| Ürt·Brango | uretim | A | 2026-11-11 10:37:03 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash cac8d71b49)"

    ````sql
    
    
    
    CREATE VIEW [dbo].[CARIEXTR]
    AS
    SELECT     Fatura_ID AS Belge_ID, Fatura_ID AS Kart_ID, 'FATURA' AS TabloAdi, 'Fatura_ID' AS IDAlanAdi,
                              (SELECT     [VerimSQL].[dbo].[ISLEMKODU].[Aciklama]
                                FROM          [VerimSQL].[dbo].[ISLEMKODU]
                                WHERE      [VerimSQL].[dbo].[ISLEMKODU].[ReferansAdi] = [dbo].[FATURA].[ISLEMKODU]) AS ISLEMTIPI, TARIH, SAAT, (CASE WHEN VADESI IS NULL THEN TARIH ELSE VADESI END) AS VADESI,
                          FATURANO AS SERINO, CariKart_FID, HESAPKODU, HESAPADI, BELGENO,
                              (SELECT     OZELLIST.OZELKOD
                                FROM          OZELLIST
                                WHERE      OZELLIST.OzelList_ID = FATURA.OzelKod_FID) OZELKOD, ACIKLAMA, NETBORC AS BORC, NETALACAK AS ALACAK, DOVIZBORC, DOVIZALACAK, TLBORC, TLALACAK, PARABIRIMI,
                          ISLEMKODU, FISTURU = 1, ONAY, Muhasebe, BakiyeBorc, BakiyeAlacak, ('1' + CONVERT(varchar, Fatura_ID)) AS KIMLIK,
                              (SELECT     KISAADI
                                FROM          PLASIYER
                                WHERE      Plasiyer_ID = FATURA.Plasiyer_FID) SATICIADI, VadeFarki, FaizTarihi, VadeUygula, VFDekontisl_FID, (CASE WHEN VadeUygula = 1 THEN (CASE WHEN FaizTarihi IS NULL
                          THEN DATEDIFF(D, TARIH,
                              (SELECT     CONVERT(DATETIME, CONVERT(VARCHAR, GETDATE(), 101)))) ELSE DATEDIFF(D, TARIH, FaizTarihi) END) ELSE 0 END) AS FaizGunSay, Upt_Flg,(Select SubeAdi from SUBE where Sube_ID=FATURA.Sube_FID)SubeAdi
    FROM         FATURA
    WHERE     (CariKart_FID > 0)
    UNION
    SELECT     DekontIsl_ID, DekontIsl_ID, 'DEKONTISL', 'DekontIsl_ID',
                              (SELECT     [VerimSQL].[dbo].[ISLEMKODU].[Aciklama]
                                FROM          [VerimSQL].[dbo].[ISLEMKODU]
                                WHERE      [VerimSQL].[dbo].[ISLEMKODU].[ReferansAdi] = [dbo].[DEKONTISL].[ISLEMKODU]) AS ISLEMTIPI, TARIH, SAAT, (CASE WHEN VADESI IS NULL THEN TARIH ELSE VADESI END)
                          AS VADESI, SERINO, CariKart_FID, HESAPKODU, HESAPADI, BELGENO,
                              (SELECT     OZELLIST.OZELKOD
                                FROM          OZELLIST
                                WHERE      OZELLIST.OzelList_ID = DEKONTISL.OzelKod_FID) OZELKOD, ACIKLAMA, BORC, ALACAK, DOVIZBORC, DOVIZALACAK, TLBORC, TLALACAK, PARABIRIMI, ISLEMKODU, FISTURU = 2,
                          ONAY, Muhasebe, BakiyeBorc, BakiyeAlacak, ('2' + CONVERT(varchar, DekontIsl_ID)) AS KIMLIK,
                              (SELECT     KISAADI
                                FROM          PLASIYER
                                WHERE      Plasiyer_ID = DEKONTISL.Plasiyer_FID) SATICIADI, VadeFarki, FaizTarihi, VadeUygula, VFDekontisl_FID, (CASE WHEN VadeUygula = 1 THEN (CASE WHEN FaizTarihi IS NULL
                          THEN DATEDIFF(D, TARIH,
                              (SELECT     CONVERT(DATETIME, CONVERT(VARCHAR, GETDATE(), 101)))) ELSE DATEDIFF(D, TARIH, FaizTarihi) END) ELSE 0 END) AS FaizGunSay, Upt_Flg,(Select SubeAdi from SUBE where Sube_ID=DEKONTISL.Sube_FID)SubeAdi
    FROM         DEKONTISL
    WHERE     (CariKart_FID > 0)
    UNION
    SELECT     KasaIslem_ID, KasaKart_FID, 'KASAISLEM', 'KasaIslem_ID',
                              (SELECT     [VerimSQL].[dbo].[ISLEMKODU].[Aciklama]
                                FROM          [VerimSQL].[dbo].[ISLEMKODU]
                                WHERE      [VerimSQL].[dbo].[ISLEMKODU].[ReferansAdi] = [dbo].[KASAISLEM].[ISLEMKODU]) AS ISLEMTIPI, TARIH, SAAT, TARIH, SERINO, CariKart_FID, HESAPKODU, HESAPADI, BELGENO,
                              (SELECT     OZELLIST.OZELKOD
                                FROM          OZELLIST
                                WHERE      OZELLIST.OzelList_ID = KASAISLEM.OzelKod_FID) OZELKOD, ACIKLAMA, ALACAK, BORC, DOVIZALACAK, DOVIZBORC, TLALACAK, TLBORC, PARABIRIMI, ISLEMKODU, FISTURU = 3,
                          ONAY, Muhasebe, BakiyeBorc, BakiyeAlacak, ('3' + CONVERT(varchar, KasaIslem_ID)) AS KIMLIK,
                              (SELECT     KISAADI
                                FROM          PLASIYER
                                WHERE      Plasiyer_ID = KASAISLEM.Plasiyer_FID) SATICIADI, VadeFarki, FaizTarihi, VadeUygula, VFDekontisl_FID, (CASE WHEN VadeUygula = 1 THEN (CASE WHEN FaizTarihi IS NULL
                          THEN DATEDIFF(D, TARIH,
                              (SELECT     CONVERT(DATETIME, CONVERT(VARCHAR, GETDATE(), 101)))) ELSE DATEDIFF(D, TARIH, FaizTarihi) END) ELSE 0 END) AS FaizGunSay, Upt_Flg,(Select SubeAdi from SUBE where Sube_ID=KASAISLEM.Sube_FID)SubeAdi
    FROM         dbo.KASAISLEM
    WHERE     (CariKart_FID > 0)
    UNION
    SELECT     CekBordro_ID, CekBordro_ID, 'CEKBORDRO', 'CekBordro_ID',
                              (SELECT     [VerimSQL].[dbo].[ISLEMKODU].[Aciklama]
                                FROM          [VerimSQL].[dbo].[ISLEMKODU]
                                WHERE      [VerimSQL].[dbo].[ISLEMKODU].[ReferansAdi] = [dbo].[CEKBORDRO].[ISLEMKODU]) AS ISLEMTIPI, TARIHI, SAAT, ORTALAMAVADE, SERINO, CariKart_FID, HESAPKODU, HESAPADI,
                          BELGENO,
                              (SELECT     OZELLIST.OZELKOD
                                FROM          OZELLIST
                                WHERE      OZELLIST.OzelList_ID = CEKBORDRO.OzelKod_FID) OZELKOD, ACIKLAMA, BORC, ALACAK, DOVIZBORC, DOVIZALACAK, TLBORC, TLALACAK, PARABIRIMI, ISLEMKODU, FISTURU = 4,
                          ONAY, Muhasebe, BakiyeBorc, BakiyeAlacak, ('4' + CONVERT(varchar, CekBordro_ID)) AS KIMLIK,
                              (SELECT     KISAADI
                                FROM          PLASIYER
                                WHERE      Plasiyer_ID = CEKBORDRO.Plasiyer_FID) SATICIADI, VadeFarki, FaizTarihi, VadeUygula, VFDekontisl_FID, (CASE WHEN VadeUygula = 1 THEN (CASE WHEN FaizTarihi IS NULL
                          THEN DATEDIFF(D, TARIHI,
                              (SELECT     CONVERT(DATETIME, CONVERT(VARCHAR, GETDATE(), 101)))) ELSE DATEDIFF(D, TARIHI, FaizTarihi) END) ELSE 0 END) AS FaizGunSay, Upt_Flg,(Select SubeAdi from SUBE where Sube_ID=CEKBORDRO.Sube_FID)SubeAdi
    FROM         dbo.CEKBORDRO
    WHERE     (CariKart_FID > 0)
    UNION
    SELECT     BankaIslem_ID, BankaKart_FID, 'BANKAISLEM', 'BankaIslem_ID',
                              (SELECT     [VerimSQL].[dbo].[ISLEMKODU].[Aciklama]
                                FROM          [VerimSQL].[dbo].[ISLEMKODU]
                                WHERE      [VerimSQL].[dbo].[ISLEMKODU].[ReferansAdi] = [dbo].[BANKAISLEM].[ISLEMKODU]) AS ISLEMTIPI, TARIH, SAAT, TARIH, SERINO, CariKart_FID, CARIHESAPNO, CARIHESAPADI,
                          BELGENO,
                              (SELECT     OZELLIST.OZELKOD
                                FROM          OZELLIST
                                WHERE      OZELLIST.OzelList_ID = BANKAISLEM.OzelKod_FID) OZELKOD, ACIKLAMA, ALACAK, BORC, DOVIZALACAK, DOVIZBORC, TLALACAK, TLBORC, PARABIRIMI, ISLEMKODU, FISTURU = 5,
                          ONAY, Muhasebe, BakiyeBorc, BakiyeAlacak, ('5' + CONVERT(varchar, BankaIslem_ID)) AS KIMLIK,
                              (SELECT     KISAADI
                                FROM          PLASIYER
                                WHERE      Plasiyer_ID = BANKAISLEM.Plasiyer_FID) SATICIADI, VadeFarki, FaizTarihi, VadeUygula, VFDekontisl_FID, (CASE WHEN VadeUygula = 1 THEN (CASE WHEN FaizTarihi IS NULL
                          THEN DATEDIFF(D, TARIH,
                              (SELECT     CONVERT(DATETIME, CONVERT(VARCHAR, GETDATE(), 101)))) ELSE DATEDIFF(D, TARIH, FaizTarihi) END) ELSE 0 END) AS FaizGunSay, Upt_Flg,(Select SubeAdi from SUBE where Sube_ID=BANKAISLEM.Sube_FID)SubeAdi
    FROM         dbo.BANKAISLEM
    WHERE     (CariKart_FID > 0)
    UNION
    SELECT     TaksitPlani_ID, TaksitPlani_ID, 'TAKSITPLANI', 'TaksitPlani_ID',
                              (SELECT     [VerimSQL].[dbo].[ISLEMKODU].[Aciklama]
                                FROM          [VerimSQL].[dbo].[ISLEMKODU]
                                WHERE      [VerimSQL].[dbo].[ISLEMKODU].[ReferansAdi] = [dbo].[TAKSITPLANI].[ISLEMKODU]) AS ISLEMTIPI, TARIH, SAAT, VADESI, SERINO, CariKart_FID, HESAPKODU, HESAPADI, BELGENO,
                          OZELKOD, ACIKLAMA, BORC, ALACAK, DOVIZBORC, DOVIZALACAK, TLBORC, TLALACAK, ISLEMDOVIZI, ISLEMKODU, FISTURU = 6, ONAY, Muhasebe, BakiyeBorc, BakiyeAlacak, ('6' + CONVERT(varchar,
                          TaksitPlani_ID)) AS KIMLIK,
                              (SELECT     KISAADI
                                FROM          PLASIYER
                                WHERE      Plasiyer_ID = TAKSITPLANI.Plasiyer_FID) SATICIADI, NULL, TARIH, 0, VFDekontisl_FID, (0) AS FaizGunSay, Upt_Flg,(Select SubeAdi from SUBE where Sube_ID=TAKSITPLANI.Sube_FID)SubeAdi
    FROM         dbo.TAKSITPLANI
    UNION
    SELECT     PosTahsil_ID, Postahsil_ID, 'POSTAHSIL', 'PosTahsil_ID',
                              (SELECT     [VerimSQL].[dbo].[ISLEMKODU].[Aciklama]
                                FROM          [VerimSQL].[dbo].[ISLEMKODU]
                                WHERE      [VerimSQL].[dbo].[ISLEMKODU].[ReferansAdi] = [dbo].[POSTAHSIL].[ISLEMKODU]) AS ISLEMTIPI, TARIH, SAAT, TARIH, SERINO, CariKart_FID, CARIKODU, CARIADI, BELGENO, OZELKOD,
                           ACIKLAMA, ALACAK, BORC, DOVIZALACAK, DOVIZBORC, TLALACAK, TLBORC, PARABIRIMI, ISLEMKODU, FISTURU = 7, NULL, Muhasebe, BakiyeBorc, BakiyeAlacak, ('7' + CONVERT(varchar, Postahsil_ID))
                          AS KIMLIK,
                              (SELECT     KISAADI
                                FROM          PLASIYER
                                WHERE      Plasiyer_ID = POSTAHSIL.Plasiyer_FID) SATICIADI, NULL, FaizTarihi, VadeUygula, VFDekontisl_FID, (CASE WHEN VadeUygula = 1 THEN (CASE WHEN FaizTarihi IS NULL
                          THEN DATEDIFF(D, TARIH,
                              (SELECT     CONVERT(DATETIME, CONVERT(VARCHAR, GETDATE(), 101)))) ELSE DATEDIFF(D, TARIH, FaizTarihi) END) ELSE 0 END) AS FaizGunSay, Upt_Flg,(Select SubeAdi from SUBE where Sube_ID=POSTAHSIL.Sube_FID)SubeAdi
    FROM         dbo.POSTAHSIL
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/CARIEXTR.md`</small>

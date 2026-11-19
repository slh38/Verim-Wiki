# FN$CariHesapExtresi

**Tür:** Inline Tablo Fonksiyonu · **Köken:** 🟦 Verim çekirdek · **Modül:** [Cari Hesap / Adres / Plasiyer / Risk](../moduller/cari.md) · **Belge durumu:** ✏️ taslak

> Tek carinin hesap ekstresi (fatura, kasa, banka, dekont, çek bordrosu… birleşik) — GeraPOSWeb CariHesapExtresi ekranının kaynağı.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@cariid` | int |  |

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `Belge_ID` | int |  |  |
| 2 | `Kart_ID` | int | ✓ |  |
| 3 | `ISLEMTIPI` | varchar(30) | ✓ |  |
| 4 | `TARIH` | datetime | ✓ |  |
| 5 | `DONEMI` | varchar(7) | ✓ |  |
| 6 | `SAAT` | time | ✓ |  |
| 7 | `VADESI` | datetime | ✓ |  |
| 8 | `SERINO` | varchar(20) | ✓ |  |
| 9 | `CariKart_FID` | int | ✓ |  |
| 10 | `BELGENO` | varchar(20) | ✓ |  |
| 11 | `ISLEMKURU` | decimal(18,6) | ✓ |  |
| 12 | `OZELKOD` | varchar(50) | ✓ |  |
| 13 | `ACIKLAMA` | varchar(100) | ✓ |  |
| 14 | `BORC` | decimal(18,6) | ✓ |  |
| 15 | `ALACAK` | decimal(18,6) | ✓ |  |
| 16 | `DOVIZBORC` | decimal(18,6) | ✓ |  |
| 17 | `DOVIZALACAK` | decimal(18,6) | ✓ |  |
| 18 | `TLBORC` | decimal(18,6) | ✓ |  |
| 19 | `TLALACAK` | decimal(18,6) | ✓ |  |
| 20 | `PARABIRIMI` | varchar(5) | ✓ |  |
| 21 | `ISLEMKODU` | varchar(25) | ✓ |  |
| 22 | `FISTURU` | int |  |  |
| 23 | `ONAY` | varchar(1) | ✓ |  |
| 24 | `Muhasebe` | varchar(2) | ✓ |  |
| 25 | `BakiyeBorc` | decimal(18,6) | ✓ |  |
| 26 | `BakiyeAlacak` | decimal(18,6) | ✓ |  |
| 27 | `KIMLIK` | varchar(31) | ✓ |  |
| 28 | `SATICIADI` | varchar(30) | ✓ |  |
| 29 | `VadeFarki` | decimal(18,6) | ✓ |  |
| 30 | `FaizTarihi` | datetime | ✓ |  |
| 31 | `VadeUygula` | int | ✓ |  |
| 32 | `VFDekontisl_FID` | int | ✓ |  |
| 33 | `FaizGunSay` | int | ✓ |  |
| 34 | `Aktarim` | varchar(1) |  |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [BANKAISLEM](../tablolar/BANKAISLEM.md) — kolonlar: `ACIKLAMA, ALACAK, Aktarim, BELGENO, BORC, BakiyeAlacak, BakiyeBorc, BankaIslem_ID, BankaKart_FID, CariKart_FID, DOVIZALACAK, DOVIZBORC, FaizTarihi, ISLEMKURU, IslemKodu, Muhasebe, ONAY, OzelKod_FID, PARABIRIMI, Plasiyer_FID, SAAT, SERINO, TARIH, TLALACAK, TLBORC, VFDekontisl_FID, VadeFarki, VadeUygula`
- [CEKBORDRO](../tablolar/CEKBORDRO.md) — kolonlar: `ACIKLAMA, ALACAK, Aktarim, BELGENO, BORC, BakiyeAlacak, BakiyeBorc, CariKart_FID, CekBordro_ID, DOVIZALACAK, DOVIZBORC, FaizTarihi, ISLEMKODU, ISLEMKURU, Muhasebe, ONAY, ORTALAMAVADE, OzelKod_FID, PARABIRIMI, Plasiyer_FID, SAAT, SERINO, TARIHI, TLALACAK, TLBORC, VFDekontisl_FID, VadeFarki, VadeUygula`
- [DEKONTISL](../tablolar/DEKONTISL.md) — kolonlar: `ACIKLAMA, ALACAK, BELGENO, BORC, BakiyeAlacak, BakiyeBorc, CariKart_FID, DOVIZALACAK, DOVIZBORC, DekontIsl_ID, FaizTarihi, ISLEMKODU, ISLEMKURU, Muhasebe, ONAY, OzelKod_FID, PARABIRIMI, Plasiyer_FID, SAAT, SERINO, TARIH, TLALACAK, TLBORC, VADESI, VFDekontisl_FID, VadeFarki, VadeUygula`
- [FATURA](../tablolar/FATURA.md) — kolonlar: `ACIKLAMA, Aktarim, BELGENO, BakiyeAlacak, BakiyeBorc, CariKart_FID, DOVIZALACAK, DOVIZBORC, FATURANO, FaizTarihi, Fatura_ID, ISLEMKODU, ISLEMKURU, Muhasebe, NETALACAK, NETBORC, ONAY, OzelKod_FID, PARABIRIMI, Plasiyer_FID, SAAT, TARIH, TLALACAK, TLBORC, VADESI, VFDekontisl_FID, VadeFarki, VadeUygula`
- [KASAISLEM](../tablolar/KASAISLEM.md) — kolonlar: `ACIKLAMA, ALACAK, Aktarim, BELGENO, BORC, BakiyeAlacak, BakiyeBorc, CariKart_FID, DOVIZALACAK, DOVIZBORC, FaizTarihi, ISLEMKURU, IslemKodu, KasaIslem_ID, KasaKart_FID, Muhasebe, ONAY, OzelKod_FID, PARABIRIMI, Plasiyer_FID, SAAT, SERINO, TARIH, TLALACAK, TLBORC, VFDekontisl_FID, VadeFarki, VadeUygula`
- [OZELLIST](../tablolar/OZELLIST.md) — kolonlar: `OZELKOD, OzelList_ID`
- [PLASIYER](../tablolar/PLASIYER.md) — kolonlar: `KISAADI, Plasiyer_ID`
- [POSTAHSIL](../tablolar/POSTAHSIL.md) — kolonlar: `ACIKLAMA, ALACAK, Aktarim, BELGENO, BORC, BakiyeAlacak, BakiyeBorc, CariKart_FID, DOVIZALACAK, DOVIZBORC, FaizTarihi, ISLEMKODU, ISLEMKURU, Muhasebe, OzelKod_FID, PARABIRIMI, Plasiyer_FID, PosTahsil_ID, SAAT, SERINO, TARIH, TLALACAK, TLBORC, VFDekontisl_FID, VadeUygula`
- [TAKSITPLANI](../tablolar/TAKSITPLANI.md) — kolonlar: `ACIKLAMA, ALACAK, BELGENO, BORC, BakiyeAlacak, BakiyeBorc, CariKart_FID, DOVIZALACAK, DOVIZBORC, ISLEMDOVIZI, ISLEMKODU, ISLEMKURU, Muhasebe, ONAY, OZELKOD, Plasiyer_FID, SAAT, SERINO, TARIH, TLALACAK, TLBORC, TaksitPlani_ID, VADESI, VFDekontisl_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:34:52 |
| Rest·Altın | restoran | A | 2026-11-14 17:28:43 |
| Sip·V1 | siparis | A | 2026-10-13 12:28:43 |
| Rest·V2 | restoran | A | 2026-10-13 12:29:50 |
| Mezb·V3 | mezbaha | A | 2026-10-13 12:31:02 |
| Topt·V8 | toptan | A | 2026-10-13 12:32:16 |
| eTic·Adım | eticaret | A | 2026-11-17 17:47:40 |
| eTic·DBMob | eticaret | A | 2026-11-17 17:47:54 |
| Ürt·Elitra | uretim | A | 2026-11-17 17:47:47 |
| Ürt·Zelmira | uretim | A | 2026-11-17 17:47:49 |
| Ürt·Brango | uretim | A | 2026-11-11 10:37:03 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash fd33f19409)"

    ````sql
    
    
    CREATE FUNCTION [dbo].[FN$CariHesapExtresi](@cariid INT)
    RETURNS TABLE
    AS
    RETURN
    
    
    SELECT     Fatura_ID AS Belge_ID, Fatura_ID AS Kart_ID,
                          (SELECT     [VerimSQL].[dbo].[ISLEMKODU].[Aciklama]
                          FROM          [VerimSQL].[dbo].[ISLEMKODU]
                          WHERE      [VerimSQL].[dbo].[ISLEMKODU].[ReferansAdi] = [dbo].[FATURA].[ISLEMKODU]) AS ISLEMTIPI, TARIH,Right(convert(varchar(10), TARIH, 104),7) as DONEMI,SAAT,(CASE WHEN VADESI IS NULL
                          THEN TARIH ELSE VADESI END) AS VADESI, FATURANO AS SERINO, CariKart_FID, BELGENO,ISLEMKURU,
                          (SELECT OZELLIST.OZELKOD FROM OZELLIST Where OZELLIST.OzelList_ID=FATURA.OzelKod_FID) OZELKOD, ACIKLAMA, NETBORC AS BORC,
                          NETALACAK AS ALACAK, DOVIZBORC, DOVIZALACAK, TLBORC, TLALACAK, PARABIRIMI, ISLEMKODU, FISTURU = 1, ONAY, Muhasebe, BakiyeBorc, BakiyeAlacak,
                          ('1' + CONVERT(varchar, Fatura_ID)) AS KIMLIK, (SELECT KISAADI FROM PLASIYER Where Plasiyer_ID=FATURA.Plasiyer_FID)SATICIADI,VadeFarki,FaizTarihi,VadeUygula,VFDekontisl_FID,
                          (CASE WHEN VadeUygula = 1 THEN
    						(CASE WHEN FaizTarihi IS NULL THEN
    						DATEDIFF(D,TARIH,(SELECT CONVERT(DATETIME, CONVERT(VARCHAR, GETDATE(), 106))))
    						ELSE DATEDIFF(D,TARIH,FaizTarihi)END)ELSE 0 END)As FaizGunSay,(CASE Aktarim WHEN 1 THEN '+' ELSE '' END) AS Aktarim
    
    FROM         FATURA
    WHERE     (CariKart_FID=@cariid)
    UNION
    SELECT     DekontIsl_ID, DekontIsl_ID,
                              (SELECT     [VerimSQL].[dbo].[ISLEMKODU].[Aciklama]
                                FROM          [VerimSQL].[dbo].[ISLEMKODU]
                                WHERE      [VerimSQL].[dbo].[ISLEMKODU].[ReferansAdi] = [dbo].[DEKONTISL].[ISLEMKODU]) AS ISLEMTIPI, TARIH,Right(convert(varchar(10), TARIH, 104),7) as DONEMI, SAAT,(CASE WHEN VADESI IS NULL
                          THEN TARIH ELSE VADESI END) AS VADESI, SERINO, CariKart_FID, BELGENO,ISLEMKURU,
                          (SELECT OZELLIST.OZELKOD FROM OZELLIST Where OZELLIST.OzelList_ID=DEKONTISL.OzelKod_FID) OZELKOD, ACIKLAMA, BORC, ALACAK, DOVIZBORC,
                          DOVIZALACAK, TLBORC, TLALACAK, PARABIRIMI, ISLEMKODU, FISTURU = 2, ONAY, Muhasebe, BakiyeBorc, BakiyeAlacak, ('2' + CONVERT(varchar, DekontIsl_ID))
                          AS KIMLIK, (SELECT KISAADI FROM PLASIYER Where Plasiyer_ID=DEKONTISL.Plasiyer_FID)SATICIADI,VadeFarki,FaizTarihi,VadeUygula,VFDekontisl_FID,
                          (CASE WHEN VadeUygula = 1 THEN
    						(CASE WHEN FaizTarihi IS NULL THEN
    						DATEDIFF(D,TARIH,(SELECT CONVERT(DATETIME, CONVERT(VARCHAR, GETDATE(), 106))))
    						ELSE DATEDIFF(D,TARIH,FaizTarihi)END)ELSE 0 END)As FaizGunSay,''
    FROM         DEKONTISL
    WHERE     (CariKart_FID=@cariid)
    UNION
    SELECT     KasaIslem_ID, KasaKart_FID,
                              (SELECT     [VerimSQL].[dbo].[ISLEMKODU].[Aciklama]
                                FROM          [VerimSQL].[dbo].[ISLEMKODU]
                                WHERE      [VerimSQL].[dbo].[ISLEMKODU].[ReferansAdi] = [dbo].[KASAISLEM].[ISLEMKODU]) AS ISLEMTIPI, TARIH,Right(convert(varchar(10), TARIH, 104),7) as DONEMI, SAAT ,TARIH, SERINO, CariKart_FID,
                          BELGENO,ISLEMKURU,
                          (SELECT OZELLIST.OZELKOD FROM OZELLIST Where OZELLIST.OzelList_ID=KASAISLEM.OzelKod_FID)  OZELKOD, ACIKLAMA, ALACAK, BORC, DOVIZALACAK, DOVIZBORC, TLALACAK, TLBORC, PARABIRIMI, ISLEMKODU, FISTURU = 3,
                          ONAY, Muhasebe, BakiyeBorc, BakiyeAlacak, ('3' + CONVERT(varchar, KasaIslem_ID)) AS KIMLIK,(SELECT KISAADI FROM PLASIYER Where Plasiyer_ID=KASAISLEM.Plasiyer_FID) SATICIADI,VadeFarki,FaizTarihi,VadeUygula,VFDekontisl_FID,
                          (CASE WHEN VadeUygula = 1 THEN
    						(CASE WHEN FaizTarihi IS NULL THEN
    						DATEDIFF(D,TARIH,(SELECT CONVERT(DATETIME, CONVERT(VARCHAR, GETDATE(), 106))))
    						ELSE DATEDIFF(D,TARIH,FaizTarihi)END)ELSE 0 END)As FaizGunSay,(CASE Aktarim WHEN 1 THEN '+' ELSE '' END) AS Aktarim
    FROM         dbo.KASAISLEM
    WHERE     (CariKart_FID=@cariid)
    UNION
    SELECT     CekBordro_ID, CekBordro_ID,
                               (SELECT     [VerimSQL].[dbo].[ISLEMKODU].[Aciklama]
                                FROM          [VerimSQL].[dbo].[ISLEMKODU]
                                WHERE      [VerimSQL].[dbo].[ISLEMKODU].[ReferansAdi] = [dbo].[CEKBORDRO].[ISLEMKODU]) AS ISLEMTIPI, TARIHI,Right(convert(varchar(10), TARIHI, 104),7) as DONEMI, SAAT ,ORTALAMAVADE, SERINO, CariKart_FID,
                          BELGENO,ISLEMKURU,
                          (SELECT OZELLIST.OZELKOD FROM OZELLIST Where OZELLIST.OzelList_ID=CEKBORDRO.OzelKod_FID)OZELKOD, ACIKLAMA, BORC, ALACAK, DOVIZBORC, DOVIZALACAK, TLBORC, TLALACAK, PARABIRIMI, ISLEMKODU, FISTURU = 4,
                          ONAY, Muhasebe, BakiyeBorc, BakiyeAlacak, ('4' + CONVERT(varchar, CekBordro_ID)) AS KIMLIK, (SELECT KISAADI FROM PLASIYER Where Plasiyer_ID=CEKBORDRO.Plasiyer_FID)SATICIADI,VadeFarki,FaizTarihi,VadeUygula,VFDekontisl_FID,
                          (CASE WHEN VadeUygula = 1 THEN
    						(CASE WHEN FaizTarihi IS NULL THEN
    						DATEDIFF(D,TARIHI,(SELECT CONVERT(DATETIME, CONVERT(VARCHAR, GETDATE(), 106))))
    						ELSE DATEDIFF(D,TARIHI,FaizTarihi)END)ELSE 0 END)As FaizGunSay,(CASE Aktarim WHEN 1 THEN '+' ELSE '' END) AS Aktarim
    
    FROM         dbo.CEKBORDRO
    WHERE     (CariKart_FID=@cariid)
    UNION
    SELECT     BankaIslem_ID, BankaKart_FID,
                              (SELECT     [VerimSQL].[dbo].[ISLEMKODU].[Aciklama]
                                FROM          [VerimSQL].[dbo].[ISLEMKODU]
                                WHERE      [VerimSQL].[dbo].[ISLEMKODU].[ReferansAdi] = [dbo].[BANKAISLEM].[ISLEMKODU]) AS ISLEMTIPI, TARIH,Right(convert(varchar(10), TARIH, 104),7) as DONEMI, SAAT ,TARIH, SERINO, CariKart_FID,
                          BELGENO,ISLEMKURU,(SELECT OZELLIST.OZELKOD FROM OZELLIST Where OZELLIST.OzelList_ID=BANKAISLEM.OzelKod_FID) OZELKOD, ACIKLAMA, ALACAK, BORC, DOVIZALACAK, DOVIZBORC, TLALACAK, TLBORC, PARABIRIMI, ISLEMKODU, FISTURU = 5, ONAY,
                          Muhasebe, BakiyeBorc, BakiyeAlacak, ('5' + CONVERT(varchar, BankaIslem_ID)) AS KIMLIK, (SELECT KISAADI FROM PLASIYER Where Plasiyer_ID=BANKAISLEM.Plasiyer_FID)SATICIADI,VadeFarki,FaizTarihi,VadeUygula,VFDekontisl_FID,
                          (CASE WHEN VadeUygula = 1 THEN
    						(CASE WHEN FaizTarihi IS NULL THEN
    						DATEDIFF(D,TARIH,(SELECT CONVERT(DATETIME, CONVERT(VARCHAR, GETDATE(), 106))))
    						ELSE DATEDIFF(D,TARIH,FaizTarihi)END)ELSE 0 END)As FaizGunSay,(CASE Aktarim WHEN 1 THEN '+' ELSE '' END) AS Aktarim
    
    FROM         dbo.BankaIsleM
    WHERE     (CariKart_FID=@cariid)
    UNION
    SELECT     TaksitPlani_ID, TaksitPlani_ID,
                              (SELECT     [VerimSQL].[dbo].[ISLEMKODU].[Aciklama]
                                FROM          [VerimSQL].[dbo].[ISLEMKODU]
                                WHERE      [VerimSQL].[dbo].[ISLEMKODU].[ReferansAdi] = [dbo].[TAKSITPLANI].[ISLEMKODU]) AS ISLEMTIPI, TARIH,Right(convert(varchar(10), TARIH, 104),7) as DONEMI, SAAT ,VADESI, SERINO, CariKart_FID,
                          BELGENO,ISLEMKURU, OZELKOD, ACIKLAMA, BORC, ALACAK, DOVIZBORC, DOVIZALACAK, TLBORC, TLALACAK, ISLEMDOVIZI, ISLEMKODU, FISTURU = 6, ONAY,
                          Muhasebe, BakiyeBorc, BakiyeAlacak, ('6' + CONVERT(varchar, TaksitPlani_ID)) AS KIMLIK,(SELECT KISAADI FROM PLASIYER Where Plasiyer_ID=TAKSITPLANI.Plasiyer_FID) SATICIADI,null,TARIH,0,VFDekontisl_FID,
                          (0) As FaizGunSay,''
    FROM         dbo.TAKSITPLANI
    WHERE     (CariKart_FID=@cariid)
    UNION
    SELECT     Postahsil_ID, Postahsil_ID,
                              (SELECT     [VerimSQL].[dbo].[ISLEMKODU].[Aciklama]
                                FROM          [VerimSQL].[dbo].[ISLEMKODU]
                                WHERE      [VerimSQL].[dbo].[ISLEMKODU].[ReferansAdi] = [dbo].[POSTAHSIL].[ISLEMKODU]) AS ISLEMTIPI, TARIH,Right(convert(varchar(10), TARIH, 104),7) as DONEMI, SAAT ,TARIH, SERINO, CariKart_FID,
                          BELGENO, ISLEMKURU,
    					  (SELECT OZELLIST.OZELKOD FROM OZELLIST Where OZELLIST.OzelList_ID=POSTAHSIL.OzelKod_FID) OZELKOD,
    					  ACIKLAMA, ALACAK, BORC, DOVIZALACAK, DOVIZBORC, TLALACAK, TLBORC, PARABIRIMI, ISLEMKODU, FISTURU = 7, NULL,
                          Muhasebe, BakiyeBorc, BakiyeAlacak, ('7' + CONVERT(varchar, Postahsil_ID)) AS KIMLIK,(SELECT KISAADI FROM PLASIYER Where Plasiyer_ID=POSTAHSIL.Plasiyer_FID) SATICIADI,null,FaizTarihi,VadeUygula,VFDekontisl_FID,
                          (CASE WHEN VadeUygula = 1 THEN
    						(CASE WHEN FaizTarihi IS NULL THEN
    						DATEDIFF(D,TARIH,(SELECT CONVERT(DATETIME, CONVERT(VARCHAR, GETDATE(), 106))))
    						ELSE DATEDIFF(D,TARIH,FaizTarihi)END)ELSE 0 END)As FaizGunSay,(CASE Aktarim WHEN 1 THEN '+' ELSE '' END) AS Aktarim
    
    FROM         dbo.POSTAHSIL
    WHERE     (CariKart_FID=@cariid)
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FN$CariHesapExtresi.md`</small>

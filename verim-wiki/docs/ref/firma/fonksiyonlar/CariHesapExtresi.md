# CariHesapExtresi

**Tür:** Inline Tablo Fonksiyonu · **Köken:** 🟦 Verim çekirdek · **Modül:** [Cari Hesap / Adres / Plasiyer / Risk](../moduller/cari.md) · **Belge durumu:** ✏️ taslak

> Tek carinin hesap ekstresi (FN$CariHesapExtresi'nin eski/adı farklı kopyası).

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
| 11 | `OZELKOD` | varchar(40) / varchar(50) | ✓ |  |
| 12 | `ACIKLAMA` | varchar(100) | ✓ |  |
| 13 | `BORC` | decimal(18,6) | ✓ |  |
| 14 | `ALACAK` | decimal(18,6) | ✓ |  |
| 15 | `DOVIZBORC` | decimal(18,6) | ✓ |  |
| 16 | `DOVIZALACAK` | decimal(18,6) | ✓ |  |
| 17 | `TLBORC` | decimal(18,6) | ✓ |  |
| 18 | `TLALACAK` | decimal(18,6) | ✓ |  |
| 19 | `PARABIRIMI` | varchar(5) | ✓ |  |
| 20 | `ISLEMKODU` | varchar(25) | ✓ |  |
| 21 | `FISTURU` | int |  |  |
| 22 | `ONAY` | varchar(1) | ✓ |  |
| 23 | `Muhasebe` | varchar(2) | ✓ |  |
| 24 | `BakiyeBorc` | decimal(18,6) | ✓ |  |
| 25 | `BakiyeAlacak` | decimal(18,6) | ✓ |  |
| 26 | `KIMLIK` | varchar(31) | ✓ |  |
| 27 | `SATICIADI` | varchar(30) | ✓ |  |
| 28 | `VadeFarki` | decimal(18,6) | ✓ |  |
| 29 | `FaizTarihi` | datetime | ✓ |  |
| 30 | `VadeUygula` | int | ✓ |  |
| 31 | `VFDekontisl_FID` | int | ✓ |  |
| 32 | `FaizGunSay` | int | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [BANKAISLEM](../tablolar/BANKAISLEM.md) — kolonlar: `ACIKLAMA, ALACAK, BELGENO, BORC, BakiyeAlacak, BakiyeBorc, BankaIslem_ID, BankaKart_FID, CariKart_FID, DOVIZALACAK, DOVIZBORC, FaizTarihi, IslemKodu, Muhasebe, ONAY, OzelKod_FID, PARABIRIMI, Plasiyer_FID, SAAT, SERINO, TARIH, TLALACAK, TLBORC, VFDekontisl_FID, VadeFarki, VadeUygula`
- [CEKBORDRO](../tablolar/CEKBORDRO.md) — kolonlar: `ACIKLAMA, ALACAK, BELGENO, BORC, BakiyeAlacak, BakiyeBorc, CariKart_FID, CekBordro_ID, DOVIZALACAK, DOVIZBORC, FaizTarihi, ISLEMKODU, Muhasebe, ONAY, ORTALAMAVADE, OzelKod_FID, PARABIRIMI, Plasiyer_FID, SAAT, SERINO, TARIHI, TLALACAK, TLBORC, VFDekontisl_FID, VadeFarki, VadeUygula`
- [DEKONTISL](../tablolar/DEKONTISL.md) — kolonlar: `ACIKLAMA, ALACAK, BELGENO, BORC, BakiyeAlacak, BakiyeBorc, CariKart_FID, DOVIZALACAK, DOVIZBORC, DekontIsl_ID, FaizTarihi, ISLEMKODU, Muhasebe, ONAY, OzelKod_FID, PARABIRIMI, Plasiyer_FID, SAAT, SERINO, TARIH, TLALACAK, TLBORC, VADESI, VFDekontisl_FID, VadeFarki, VadeUygula`
- [FATURA](../tablolar/FATURA.md) — kolonlar: `ACIKLAMA, BELGENO, BakiyeAlacak, BakiyeBorc, CariKart_FID, DOVIZALACAK, DOVIZBORC, FATURANO, FaizTarihi, Fatura_ID, ISLEMKODU, Muhasebe, NETALACAK, NETBORC, ONAY, OzelKod_FID, PARABIRIMI, Plasiyer_FID, SAAT, TARIH, TLALACAK, TLBORC, VADESI, VFDekontisl_FID, VadeFarki, VadeUygula`
- [KASAISLEM](../tablolar/KASAISLEM.md) — kolonlar: `ACIKLAMA, ALACAK, BELGENO, BORC, BakiyeAlacak, BakiyeBorc, CariKart_FID, DOVIZALACAK, DOVIZBORC, FaizTarihi, IslemKodu, KasaIslem_ID, KasaKart_FID, Muhasebe, ONAY, OzelKod_FID, PARABIRIMI, Plasiyer_FID, SAAT, SERINO, TARIH, TLALACAK, TLBORC, VFDekontisl_FID, VadeFarki, VadeUygula`
- [OZELLIST](../tablolar/OZELLIST.md) — kolonlar: `OZELKOD, OzelList_ID`
- [PLASIYER](../tablolar/PLASIYER.md) — kolonlar: `KISAADI, Plasiyer_ID`
- [POSTAHSIL](../tablolar/POSTAHSIL.md) — kolonlar: `ACIKLAMA, ALACAK, BELGENO, BORC, BakiyeAlacak, BakiyeBorc, CariKart_FID, DOVIZALACAK, DOVIZBORC, FaizTarihi, ISLEMKODU, Muhasebe, OZELKOD, PARABIRIMI, Plasiyer_FID, PosTahsil_ID, SAAT, SERINO, TARIH, TLALACAK, TLBORC, VFDekontisl_FID, VadeUygula`
- [TAKSITPLANI](../tablolar/TAKSITPLANI.md) — kolonlar: `ACIKLAMA, ALACAK, BELGENO, BORC, BakiyeAlacak, BakiyeBorc, CariKart_FID, DOVIZALACAK, DOVIZBORC, ISLEMDOVIZI, ISLEMKODU, Muhasebe, ONAY, OZELKOD, Plasiyer_FID, SAAT, SERINO, TARIH, TLALACAK, TLBORC, TaksitPlani_ID, VADESI, VFDekontisl_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:10 |
| Rest·Altın | restoran | A | 2026-11-14 17:28:43 |
| Sip·V1 | siparis | A | 2025-01-04 15:11:10 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:37 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:33 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-11-17 17:47:40 |
| eTic·DBMob | eticaret | A | 2026-11-17 17:47:54 |
| Ürt·Elitra | uretim | A | 2026-11-17 17:47:47 |
| Ürt·Zelmira | uretim | A | 2026-11-17 17:47:49 |
| Ürt·Brango | uretim | A | 2026-10-08 10:59:41 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 561564c86f)"

    ````sql
    
    
    CREATE FUNCTION [CariHesapExtresi](@cariid INT)
    RETURNS TABLE
    AS
    RETURN
    
    
    SELECT     Fatura_ID AS Belge_ID, Fatura_ID AS Kart_ID,
                          (SELECT     [VerimSQL].[dbo].[ISLEMKODU].[Aciklama]
                          FROM          [VerimSQL].[dbo].[ISLEMKODU]
                          WHERE      [VerimSQL].[dbo].[ISLEMKODU].[ReferansAdi] = [dbo].[FATURA].[ISLEMKODU]) AS ISLEMTIPI, TARIH,Right(convert(varchar(10), TARIH, 104),7) as DONEMI,SAAT,(CASE WHEN VADESI IS NULL
                          THEN TARIH ELSE VADESI END) AS VADESI, FATURANO AS SERINO, CariKart_FID, BELGENO,
                          (SELECT OZELLIST.OZELKOD FROM OZELLIST Where OZELLIST.OzelList_ID=FATURA.OzelKod_FID) OZELKOD, ACIKLAMA, NETBORC AS BORC,
                          NETALACAK AS ALACAK, DOVIZBORC, DOVIZALACAK, TLBORC, TLALACAK, PARABIRIMI, ISLEMKODU, FISTURU = 1, ONAY, Muhasebe, BakiyeBorc, BakiyeAlacak,
                          ('1' + CONVERT(varchar, Fatura_ID)) AS KIMLIK, (SELECT KISAADI FROM PLASIYER Where Plasiyer_ID=FATURA.Plasiyer_FID)SATICIADI,VadeFarki,FaizTarihi,VadeUygula,VFDekontisl_FID,
                          (CASE WHEN VadeUygula = 1 THEN
    						(CASE WHEN FaizTarihi IS NULL THEN
    						DATEDIFF(D,TARIH,(SELECT CONVERT(DATETIME, CONVERT(VARCHAR, GETDATE(), 106))))
    						ELSE DATEDIFF(D,TARIH,FaizTarihi)END)ELSE 0 END)As FaizGunSay
    
    FROM         FATURA
    WHERE     (CariKart_FID=@cariid)
    UNION
    SELECT     DekontIsl_ID, DekontIsl_ID,
                              (SELECT     [VerimSQL].[dbo].[ISLEMKODU].[Aciklama]
                                FROM          [VerimSQL].[dbo].[ISLEMKODU]
                                WHERE      [VerimSQL].[dbo].[ISLEMKODU].[ReferansAdi] = [dbo].[DEKONTISL].[ISLEMKODU]) AS ISLEMTIPI, TARIH,Right(convert(varchar(10), TARIH, 104),7) as DONEMI, SAAT,(CASE WHEN VADESI IS NULL
                          THEN TARIH ELSE VADESI END) AS VADESI, SERINO, CariKart_FID, BELGENO,
                          (SELECT OZELLIST.OZELKOD FROM OZELLIST Where OZELLIST.OzelList_ID=DEKONTISL.OzelKod_FID) OZELKOD, ACIKLAMA, BORC, ALACAK, DOVIZBORC,
                          DOVIZALACAK, TLBORC, TLALACAK, PARABIRIMI, ISLEMKODU, FISTURU = 2, ONAY, Muhasebe, BakiyeBorc, BakiyeAlacak, ('2' + CONVERT(varchar, DekontIsl_ID))
                          AS KIMLIK, (SELECT KISAADI FROM PLASIYER Where Plasiyer_ID=DEKONTISL.Plasiyer_FID)SATICIADI,VadeFarki,FaizTarihi,VadeUygula,VFDekontisl_FID,
                          (CASE WHEN VadeUygula = 1 THEN
    						(CASE WHEN FaizTarihi IS NULL THEN
    						DATEDIFF(D,TARIH,(SELECT CONVERT(DATETIME, CONVERT(VARCHAR, GETDATE(), 106))))
    						ELSE DATEDIFF(D,TARIH,FaizTarihi)END)ELSE 0 END)As FaizGunSay
    FROM         DEKONTISL
    WHERE     (CariKart_FID=@cariid)
    UNION
    SELECT     KasaIslem_ID, KasaKart_FID,
                              (SELECT     [VerimSQL].[dbo].[ISLEMKODU].[Aciklama]
                                FROM          [VerimSQL].[dbo].[ISLEMKODU]
                                WHERE      [VerimSQL].[dbo].[ISLEMKODU].[ReferansAdi] = [dbo].[KASAISLEM].[ISLEMKODU]) AS ISLEMTIPI, TARIH,Right(convert(varchar(10), TARIH, 104),7) as DONEMI, SAAT ,TARIH, SERINO, CariKart_FID,
                          BELGENO,
                          (SELECT OZELLIST.OZELKOD FROM OZELLIST Where OZELLIST.OzelList_ID=KASAISLEM.OzelKod_FID)  OZELKOD, ACIKLAMA, ALACAK, BORC, DOVIZALACAK, DOVIZBORC, TLALACAK, TLBORC, PARABIRIMI, ISLEMKODU, FISTURU = 3,
                          ONAY, Muhasebe, BakiyeBorc, BakiyeAlacak, ('3' + CONVERT(varchar, KasaIslem_ID)) AS KIMLIK,(SELECT KISAADI FROM PLASIYER Where Plasiyer_ID=KASAISLEM.Plasiyer_FID) SATICIADI,VadeFarki,FaizTarihi,VadeUygula,VFDekontisl_FID,
                          (CASE WHEN VadeUygula = 1 THEN
    						(CASE WHEN FaizTarihi IS NULL THEN
    						DATEDIFF(D,TARIH,(SELECT CONVERT(DATETIME, CONVERT(VARCHAR, GETDATE(), 106))))
    						ELSE DATEDIFF(D,TARIH,FaizTarihi)END)ELSE 0 END)As FaizGunSay
    FROM         dbo.KASAISLEM
    WHERE     (CariKart_FID=@cariid)
    UNION
    SELECT     CekBordro_ID, CekBordro_ID,
                               (SELECT     [VerimSQL].[dbo].[ISLEMKODU].[Aciklama]
                                FROM          [VerimSQL].[dbo].[ISLEMKODU]
                                WHERE      [VerimSQL].[dbo].[ISLEMKODU].[ReferansAdi] = [dbo].[CEKBORDRO].[ISLEMKODU]) AS ISLEMTIPI, TARIHI,Right(convert(varchar(10), TARIHI, 104),7) as DONEMI, SAAT ,ORTALAMAVADE, SERINO, CariKart_FID,
                          BELGENO,
                          (SELECT OZELLIST.OZELKOD FROM OZELLIST Where OZELLIST.OzelList_ID=CEKBORDRO.OzelKod_FID)OZELKOD, ACIKLAMA, BORC, ALACAK, DOVIZBORC, DOVIZALACAK, TLBORC, TLALACAK, PARABIRIMI, ISLEMKODU, FISTURU = 4,
                          ONAY, Muhasebe, BakiyeBorc, BakiyeAlacak, ('4' + CONVERT(varchar, CekBordro_ID)) AS KIMLIK, (SELECT KISAADI FROM PLASIYER Where Plasiyer_ID=CEKBORDRO.Plasiyer_FID)SATICIADI,VadeFarki,FaizTarihi,VadeUygula,VFDekontisl_FID,
                          (CASE WHEN VadeUygula = 1 THEN
    						(CASE WHEN FaizTarihi IS NULL THEN
    						DATEDIFF(D,TARIHI,(SELECT CONVERT(DATETIME, CONVERT(VARCHAR, GETDATE(), 106))))
    						ELSE DATEDIFF(D,TARIHI,FaizTarihi)END)ELSE 0 END)As FaizGunSay
    
    FROM         dbo.CEKBORDRO
    WHERE     (CariKart_FID=@cariid)
    UNION
    SELECT     BankaIslem_ID, BankaKart_FID,
                              (SELECT     [VerimSQL].[dbo].[ISLEMKODU].[Aciklama]
                                FROM          [VerimSQL].[dbo].[ISLEMKODU]
                                WHERE      [VerimSQL].[dbo].[ISLEMKODU].[ReferansAdi] = [dbo].[BANKAISLEM].[ISLEMKODU]) AS ISLEMTIPI, TARIH,Right(convert(varchar(10), TARIH, 104),7) as DONEMI, SAAT ,TARIH, SERINO, CariKart_FID,
                          BELGENO,(SELECT OZELLIST.OZELKOD FROM OZELLIST Where OZELLIST.OzelList_ID=BANKAISLEM.OzelKod_FID) OZELKOD, ACIKLAMA, ALACAK, BORC, DOVIZALACAK, DOVIZBORC, TLALACAK, TLBORC, PARABIRIMI, ISLEMKODU, FISTURU = 5, ONAY,
                          Muhasebe, BakiyeBorc, BakiyeAlacak, ('5' + CONVERT(varchar, BankaIslem_ID)) AS KIMLIK, (SELECT KISAADI FROM PLASIYER Where Plasiyer_ID=BANKAISLEM.Plasiyer_FID)SATICIADI,VadeFarki,FaizTarihi,VadeUygula,VFDekontisl_FID,
                          (CASE WHEN VadeUygula = 1 THEN
    						(CASE WHEN FaizTarihi IS NULL THEN
    						DATEDIFF(D,TARIH,(SELECT CONVERT(DATETIME, CONVERT(VARCHAR, GETDATE(), 106))))
    						ELSE DATEDIFF(D,TARIH,FaizTarihi)END)ELSE 0 END)As FaizGunSay
    
    FROM         dbo.BankaIsleM
    WHERE     (CariKart_FID=@cariid)
    UNION
    SELECT     TaksitPlani_ID, TaksitPlani_ID,
                              (SELECT     [VerimSQL].[dbo].[ISLEMKODU].[Aciklama]
                                FROM          [VerimSQL].[dbo].[ISLEMKODU]
                                WHERE      [VerimSQL].[dbo].[ISLEMKODU].[ReferansAdi] = [dbo].[TAKSITPLANI].[ISLEMKODU]) AS ISLEMTIPI, TARIH,Right(convert(varchar(10), TARIH, 104),7) as DONEMI, SAAT ,VADESI, SERINO, CariKart_FID,
                          BELGENO, OZELKOD, ACIKLAMA, BORC, ALACAK, DOVIZBORC, DOVIZALACAK, TLBORC, TLALACAK, ISLEMDOVIZI, ISLEMKODU, FISTURU = 6, ONAY,
                          Muhasebe, BakiyeBorc, BakiyeAlacak, ('6' + CONVERT(varchar, TaksitPlani_ID)) AS KIMLIK,(SELECT KISAADI FROM PLASIYER Where Plasiyer_ID=TAKSITPLANI.Plasiyer_FID) SATICIADI,null,TARIH,0,VFDekontisl_FID,
                          (0) As FaizGunSay
    FROM         dbo.TAKSITPLANI
    WHERE     (CariKart_FID=@cariid)
    UNION
    SELECT     Postahsil_ID, Postahsil_ID,
                              (SELECT     [VerimSQL].[dbo].[ISLEMKODU].[Aciklama]
                                FROM          [VerimSQL].[dbo].[ISLEMKODU]
                                WHERE      [VerimSQL].[dbo].[ISLEMKODU].[ReferansAdi] = [dbo].[POSTAHSIL].[ISLEMKODU]) AS ISLEMTIPI, TARIH,Right(convert(varchar(10), TARIH, 104),7) as DONEMI, SAAT ,TARIH, SERINO, CariKart_FID,
                          BELGENO, OZELKOD, ACIKLAMA, ALACAK, BORC, DOVIZALACAK, DOVIZBORC, TLALACAK, TLBORC, PARABIRIMI, ISLEMKODU, FISTURU = 7, NULL,
                          Muhasebe, BakiyeBorc, BakiyeAlacak, ('7' + CONVERT(varchar, Postahsil_ID)) AS KIMLIK,(SELECT KISAADI FROM PLASIYER Where Plasiyer_ID=POSTAHSIL.Plasiyer_FID) SATICIADI,null,FaizTarihi,VadeUygula,VFDekontisl_FID,
                          (CASE WHEN VadeUygula = 1 THEN
    						(CASE WHEN FaizTarihi IS NULL THEN
    						DATEDIFF(D,TARIH,(SELECT CONVERT(DATETIME, CONVERT(VARCHAR, GETDATE(), 106))))
    						ELSE DATEDIFF(D,TARIH,FaizTarihi)END)ELSE 0 END)As FaizGunSay
    
    FROM         dbo.POSTAHSIL
    WHERE     (CariKart_FID=@cariid)
    
    
    
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/CariHesapExtresi.md`</small>

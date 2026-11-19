# View_CariEkstre_Web

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Cari Hesap / Adres / Plasiyer / Risk](../moduller/cari.md) · **Belge durumu:** ✏️ taslak

> Web/B2B portalı için cari ekstre (CARIEXTR'nin web sürümü, aynı 7 kaynak).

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
| 14 | `OZELKOD` | varchar(30) / varchar(40) / varchar(50) | ✓ |  |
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
| 26 | `BakiyeBorc` | decimal(18,6) | ✓ |  |
| 27 | `BakiyeAlacak` | decimal(18,6) | ✓ |  |
| 28 | `KIMLIK` | varchar(31) | ✓ |  |
| 29 | `SATICIADI` | varchar(30) | ✓ |  |
| 30 | `VadeFarki` | decimal(18,6) | ✓ |  |
| 31 | `FaizTarihi` | datetime | ✓ |  |
| 32 | `VadeUygula` | int | ✓ |  |
| 33 | `VFDekontisl_FID` | int | ✓ |  |
| 34 | `FaizGunSay` | int | ✓ |  |
| 35 | `Upt_Flg` | smallint | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [BANKAISLEM](../tablolar/BANKAISLEM.md) — kolonlar: `ACIKLAMA, ALACAK, BELGENO, BORC, BakiyeAlacak, BakiyeBorc, BankaIslem_ID, BankaKart_FID, CARIHESAPADI, CARIHESAPNO, CariKart_FID, DOVIZALACAK, DOVIZBORC, FaizTarihi, IslemKodu, ONAY, OzelKod_FID, PARABIRIMI, Plasiyer_FID, SAAT, SERINO, TARIH, TLALACAK, TLBORC, Upt_Flg, VFDekontisl_FID, VadeFarki, VadeUygula`
- [CEKBORDRO](../tablolar/CEKBORDRO.md) — kolonlar: `ACIKLAMA, ALACAK, BELGENO, BORC, BakiyeAlacak, BakiyeBorc, CariKart_FID, CekBordro_ID, DOVIZALACAK, DOVIZBORC, FaizTarihi, HESAPADI, HESAPKODU, ISLEMKODU, ONAY, ORTALAMAVADE, OzelKod_FID, PARABIRIMI, Plasiyer_FID, SAAT, SERINO, TARIHI, TLALACAK, TLBORC, Upt_Flg, VFDekontisl_FID, VadeFarki, VadeUygula`
- [DEKONTISL](../tablolar/DEKONTISL.md) — kolonlar: `ACIKLAMA, ALACAK, BELGENO, BORC, BakiyeAlacak, BakiyeBorc, CariKart_FID, DOVIZALACAK, DOVIZBORC, DekontIsl_ID, FaizTarihi, HESAPADI, HESAPKODU, ISLEMKODU, ONAY, OzelKod_FID, PARABIRIMI, Plasiyer_FID, SAAT, SERINO, TARIH, TLALACAK, TLBORC, Upt_Flg, VADESI, VFDekontisl_FID, VadeFarki, VadeUygula`
- [FATURA](../tablolar/FATURA.md) — kolonlar: `ACIKLAMA, BELGENO, BakiyeAlacak, BakiyeBorc, CariKart_FID, DOVIZALACAK, DOVIZBORC, FATURANO, FaizTarihi, Fatura_ID, HESAPADI, HESAPKODU, ISLEMKODU, NETALACAK, NETBORC, ONAY, OzelKod_FID, PARABIRIMI, Plasiyer_FID, SAAT, TARIH, TLALACAK, TLBORC, Upt_Flg, VADESI, VFDekontisl_FID, VadeFarki, VadeUygula`
- [KASAISLEM](../tablolar/KASAISLEM.md) — kolonlar: `ACIKLAMA, ALACAK, BELGENO, BORC, BakiyeAlacak, BakiyeBorc, CariKart_FID, DOVIZALACAK, DOVIZBORC, FaizTarihi, HESAPADI, HESAPKODU, IslemKodu, KasaIslem_ID, KasaKart_FID, ONAY, OzelKod_FID, PARABIRIMI, Plasiyer_FID, SAAT, SERINO, TARIH, TLALACAK, TLBORC, Upt_Flg, VFDekontisl_FID, VadeFarki, VadeUygula`
- [OZELLIST](../tablolar/OZELLIST.md) — kolonlar: `OZELKOD, OzelList_ID`
- [PLASIYER](../tablolar/PLASIYER.md) — kolonlar: `KISAADI, Plasiyer_ID`
- [POSTAHSIL](../tablolar/POSTAHSIL.md) — kolonlar: `ACIKLAMA, ALACAK, BELGENO, BORC, BakiyeAlacak, BakiyeBorc, CARIADI, CARIKODU, CariKart_FID, DOVIZALACAK, DOVIZBORC, FaizTarihi, ISLEMKODU, OZELKOD, PARABIRIMI, Plasiyer_FID, PosTahsil_ID, SAAT, SERINO, TARIH, TLALACAK, TLBORC, Upt_Flg, VFDekontisl_FID, VadeUygula`
- [TAKSITPLANI](../tablolar/TAKSITPLANI.md) — kolonlar: `ACIKLAMA, ALACAK, BELGENO, BORC, BakiyeAlacak, BakiyeBorc, CariKart_FID, DOVIZALACAK, DOVIZBORC, HESAPADI, HESAPKODU, ISLEMDOVIZI, ISLEMKODU, ONAY, OZELKOD, Plasiyer_FID, SAAT, SERINO, TARIH, TLALACAK, TLBORC, TaksitPlani_ID, Upt_Flg, VADESI, VFDekontisl_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:17 |
| Rest·Altın | restoran | A | 2020-08-21 13:36:21 |
| Sip·V1 | siparis | A | 2025-03-10 13:40:38 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:37 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:35 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:40 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:47 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:21 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 9b32d5db32)"

    ````sql
    CREATE VIEW dbo.View_CariEkstre_Web
    AS
    SELECT     Fatura_ID AS Belge_ID, Fatura_ID AS Kart_ID, 'FATURA' AS TabloAdi, 'Fatura_ID' AS IDAlanAdi,
                              (SELECT     [VerimSQL].[dbo].[ISLEMKODU].[Aciklama]
                                FROM          [VerimSQL].[dbo].[ISLEMKODU]
                                WHERE      [VerimSQL].[dbo].[ISLEMKODU].[ReferansAdi] = [dbo].[FATURA].[ISLEMKODU]) AS ISLEMTIPI, TARIH, SAAT, (CASE WHEN VADESI IS NULL THEN TARIH ELSE VADESI END) AS VADESI,
                          FATURANO AS SERINO, CariKart_FID, HESAPKODU, HESAPADI, BELGENO,
                              (SELECT     OZELLIST.OZELKOD
                                FROM          OZELLIST
                                WHERE      OZELLIST.OzelList_ID = FATURA.OzelKod_FID) OZELKOD, ACIKLAMA, NETBORC AS BORC, NETALACAK AS ALACAK, DOVIZBORC, DOVIZALACAK, TLBORC, TLALACAK, PARABIRIMI,
                          ISLEMKODU, FISTURU = 1, ONAY, BakiyeBorc, BakiyeAlacak, ('1' + CONVERT(varchar, Fatura_ID)) AS KIMLIK,
                              (SELECT     KISAADI
                                FROM          PLASIYER
                                WHERE      Plasiyer_ID = FATURA.Plasiyer_FID) SATICIADI, VadeFarki, FaizTarihi, VadeUygula, VFDekontisl_FID, (CASE WHEN VadeUygula = 1 THEN (CASE WHEN FaizTarihi IS NULL
                          THEN DATEDIFF(D, TARIH,
                              (SELECT     CONVERT(DATETIME, CONVERT(VARCHAR, GETDATE(), 101)))) ELSE DATEDIFF(D, TARIH, FaizTarihi) END) ELSE 0 END) AS FaizGunSay, Upt_Flg
    FROM         FATURA
    UNION
    SELECT     DekontIsl_ID, DekontIsl_ID, 'DEKONTISL', 'DekontIsl_ID',
                              (SELECT     [VerimSQL].[dbo].[ISLEMKODU].[Aciklama]
                                FROM          [VerimSQL].[dbo].[ISLEMKODU]
                                WHERE      [VerimSQL].[dbo].[ISLEMKODU].[ReferansAdi] = [dbo].[DEKONTISL].[ISLEMKODU]) AS ISLEMTIPI, TARIH, SAAT, (CASE WHEN VADESI IS NULL THEN TARIH ELSE VADESI END)
                          AS VADESI, SERINO, CariKart_FID, HESAPKODU, HESAPADI, BELGENO,
                              (SELECT     OZELLIST.OZELKOD
                                FROM          OZELLIST
                                WHERE      OZELLIST.OzelList_ID = DEKONTISL.OzelKod_FID) OZELKOD, ACIKLAMA, BORC, ALACAK, DOVIZBORC, DOVIZALACAK, TLBORC, TLALACAK, PARABIRIMI, ISLEMKODU, FISTURU = 2,
                          ONAY, BakiyeBorc, BakiyeAlacak, ('2' + CONVERT(varchar, DekontIsl_ID)) AS KIMLIK,
                              (SELECT     KISAADI
                                FROM          PLASIYER
                                WHERE      Plasiyer_ID = DEKONTISL.Plasiyer_FID) SATICIADI, VadeFarki, FaizTarihi, VadeUygula, VFDekontisl_FID, (CASE WHEN VadeUygula = 1 THEN (CASE WHEN FaizTarihi IS NULL
                          THEN DATEDIFF(D, TARIH,
                              (SELECT     CONVERT(DATETIME, CONVERT(VARCHAR, GETDATE(), 101)))) ELSE DATEDIFF(D, TARIH, FaizTarihi) END) ELSE 0 END) AS FaizGunSay, Upt_Flg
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
                          ONAY, BakiyeBorc, BakiyeAlacak, ('3' + CONVERT(varchar, KasaIslem_ID)) AS KIMLIK,
                              (SELECT     KISAADI
                                FROM          PLASIYER
                                WHERE      Plasiyer_ID = KASAISLEM.Plasiyer_FID) SATICIADI, VadeFarki, FaizTarihi, VadeUygula, VFDekontisl_FID, (CASE WHEN VadeUygula = 1 THEN (CASE WHEN FaizTarihi IS NULL
                          THEN DATEDIFF(D, TARIH,
                              (SELECT     CONVERT(DATETIME, CONVERT(VARCHAR, GETDATE(), 101)))) ELSE DATEDIFF(D, TARIH, FaizTarihi) END) ELSE 0 END) AS FaizGunSay, Upt_Flg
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
                          ONAY, BakiyeBorc, BakiyeAlacak, ('4' + CONVERT(varchar, CekBordro_ID)) AS KIMLIK,
                              (SELECT     KISAADI
                                FROM          PLASIYER
                                WHERE      Plasiyer_ID = CEKBORDRO.Plasiyer_FID) SATICIADI, VadeFarki, FaizTarihi, VadeUygula, VFDekontisl_FID, (CASE WHEN VadeUygula = 1 THEN (CASE WHEN FaizTarihi IS NULL
                          THEN DATEDIFF(D, TARIHI,
                              (SELECT     CONVERT(DATETIME, CONVERT(VARCHAR, GETDATE(), 101)))) ELSE DATEDIFF(D, TARIHI, FaizTarihi) END) ELSE 0 END) AS FaizGunSay, Upt_Flg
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
                          ONAY, BakiyeBorc, BakiyeAlacak, ('5' + CONVERT(varchar, BankaIslem_ID)) AS KIMLIK,
                              (SELECT     KISAADI
                                FROM          PLASIYER
                                WHERE      Plasiyer_ID = BANKAISLEM.Plasiyer_FID) SATICIADI, VadeFarki, FaizTarihi, VadeUygula, VFDekontisl_FID, (CASE WHEN VadeUygula = 1 THEN (CASE WHEN FaizTarihi IS NULL
                          THEN DATEDIFF(D, TARIH,
                              (SELECT     CONVERT(DATETIME, CONVERT(VARCHAR, GETDATE(), 101)))) ELSE DATEDIFF(D, TARIH, FaizTarihi) END) ELSE 0 END) AS FaizGunSay, Upt_Flg
    FROM         dbo.BANKAISLEM
    WHERE     (CariKart_FID > 0)
    UNION
    SELECT     TaksitPlani_ID, TaksitPlani_ID, 'TAKSITPLANI', 'TaksitPlani_ID',
                              (SELECT     [VerimSQL].[dbo].[ISLEMKODU].[Aciklama]
                                FROM          [VerimSQL].[dbo].[ISLEMKODU]
                                WHERE      [VerimSQL].[dbo].[ISLEMKODU].[ReferansAdi] = [dbo].[TAKSITPLANI].[ISLEMKODU]) AS ISLEMTIPI, TARIH, SAAT, VADESI, SERINO, CariKart_FID, HESAPKODU, HESAPADI, BELGENO,
                          OZELKOD, ACIKLAMA, BORC, ALACAK, DOVIZALACAK, DOVIZBORC, TLALACAK, TLBORC, ISLEMDOVIZI, ISLEMKODU, FISTURU = 6, ONAY, BakiyeBorc, BakiyeAlacak, ('6' + CONVERT(varchar,
                          TaksitPlani_ID)) AS KIMLIK,
                              (SELECT     KISAADI
                                FROM          PLASIYER
                                WHERE      Plasiyer_ID = TAKSITPLANI.Plasiyer_FID) SATICIADI, NULL, TARIH, 0, VFDekontisl_FID, (0) AS FaizGunSay, Upt_Flg
    FROM         dbo.TAKSITPLANI
    UNION
    SELECT     PosTahsil_ID, Postahsil_ID, 'POSTAHSIL', 'PosTahsil_ID',
                              (SELECT     [VerimSQL].[dbo].[ISLEMKODU].[Aciklama]
                                FROM          [VerimSQL].[dbo].[ISLEMKODU]
                                WHERE      [VerimSQL].[dbo].[ISLEMKODU].[ReferansAdi] = [dbo].[POSTAHSIL].[ISLEMKODU]) AS ISLEMTIPI, TARIH, SAAT, TARIH, SERINO, CariKart_FID, CARIKODU, CARIADI, BELGENO, OZELKOD,
                           ACIKLAMA, ALACAK, BORC, DOVIZALACAK, DOVIZBORC, TLALACAK, TLBORC, PARABIRIMI, ISLEMKODU, FISTURU = 7, NULL, BakiyeBorc, BakiyeAlacak, ('7' + CONVERT(varchar, Postahsil_ID))
                          AS KIMLIK,
                              (SELECT     KISAADI
                                FROM          PLASIYER
                                WHERE      Plasiyer_ID = POSTAHSIL.Plasiyer_FID) SATICIADI, NULL, FaizTarihi, VadeUygula, VFDekontisl_FID, (CASE WHEN VadeUygula = 1 THEN (CASE WHEN FaizTarihi IS NULL
                          THEN DATEDIFF(D, TARIH,
                              (SELECT     CONVERT(DATETIME, CONVERT(VARCHAR, GETDATE(), 101)))) ELSE DATEDIFF(D, TARIH, FaizTarihi) END) ELSE 0 END) AS FaizGunSay, Upt_Flg
    FROM         dbo.POSTAHSIL
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_CariEkstre_Web.md`</small>

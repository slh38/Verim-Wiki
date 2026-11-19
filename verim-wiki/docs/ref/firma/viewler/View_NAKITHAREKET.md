# View_NAKITHAREKET

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

> Kasa + banka hareketleri tek listede (Belge_ID, tablo adı, KIMLIK = '3'+ID / … ; plasiyer, şube, faiz günü). Nakit akış raporu kaynağı.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `Belge_ID` | int |  |  |
| 2 | `Kart_ID` | int | ✓ |  |
| 3 | `TabloAdi` | varchar(10) |  |  |
| 4 | `IDAlanAdi` | varchar(13) |  |  |
| 5 | `DONEM` | nvarchar(30) | ✓ |  |
| 6 | `ISLEMTIPI` | varchar(30) | ✓ |  |
| 7 | `TARIH` | datetime | ✓ |  |
| 8 | `SAAT` | time | ✓ |  |
| 9 | `VADESI` | datetime | ✓ |  |
| 10 | `SERINO` | varchar(20) | ✓ |  |
| 11 | `CariKart_FID` | int | ✓ |  |
| 12 | `HESAPKODU` | varchar(20) | ✓ |  |
| 13 | `HESAPADI` | varchar(75) | ✓ |  |
| 14 | `BELGENO` | varchar(20) | ✓ |  |
| 15 | `OZELKOD` | varchar(40) / varchar(50) | ✓ |  |
| 16 | `ACIKLAMA` | varchar(100) | ✓ |  |
| 17 | `ALACAK` | decimal(18,6) | ✓ |  |
| 18 | `BORC` | decimal(18,6) | ✓ |  |
| 19 | `DOVIZALACAK` | decimal(18,6) | ✓ |  |
| 20 | `DOVIZBORC` | decimal(18,6) | ✓ |  |
| 21 | `TLALACAK` | decimal(18,6) | ✓ |  |
| 22 | `TLBORC` | decimal(18,6) | ✓ |  |
| 23 | `PARABIRIMI` | varchar(5) | ✓ |  |
| 24 | `ISLEMKODU` | varchar(25) | ✓ |  |
| 25 | `FISTURU` | int |  |  |
| 26 | `ONAY` | varchar(1) | ✓ |  |
| 27 | `Muhasebe` | varchar(2) | ✓ |  |
| 28 | `BakiyeBorc` | decimal(18,6) | ✓ |  |
| 29 | `BakiyeAlacak` | decimal(18,6) | ✓ |  |
| 30 | `KIMLIK` | varchar(31) | ✓ |  |
| 31 | `SATICIADI` | varchar(30) | ✓ |  |
| 32 | `VadeFarki` | decimal(18,6) | ✓ |  |
| 33 | `FaizTarihi` | datetime | ✓ |  |
| 34 | `VadeUygula` | bit | ✓ |  |
| 35 | `VFDekontisl_FID` | int | ✓ |  |
| 36 | `FaizGunSay` | int | ✓ |  |
| 37 | `Upt_Flg` | smallint | ✓ |  |
| 38 | `SubeAdi` | varchar(50) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [BANKAISLEM](../tablolar/BANKAISLEM.md) — kolonlar: `ACIKLAMA, ALACAK, BELGENO, BORC, BakiyeAlacak, BakiyeBorc, BankaIslem_ID, BankaKart_FID, CARIHESAPADI, CARIHESAPNO, CariKart_FID, DOVIZALACAK, DOVIZBORC, FaizTarihi, IslemKodu, Muhasebe, ONAY, OzelKod_FID, PARABIRIMI, Plasiyer_FID, SAAT, SERINO, Sube_FID, TARIH, TLALACAK, TLBORC, Upt_Flg, VADESI, VFDekontisl_FID, VadeFarki, VadeUygula`
- [KASAISLEM](../tablolar/KASAISLEM.md) — kolonlar: `ACIKLAMA, ALACAK, BELGENO, BORC, BakiyeAlacak, BakiyeBorc, CariKart_FID, DOVIZALACAK, DOVIZBORC, FaizTarihi, HESAPADI, HESAPKODU, IslemKodu, KasaIslem_ID, KasaKart_FID, Muhasebe, ONAY, OzelKod_FID, PARABIRIMI, Plasiyer_FID, SAAT, SERINO, Sube_FID, TARIH, TLALACAK, TLBORC, Upt_Flg, VADESI, VFDekontisl_FID, VadeFarki, VadeUygula`
- [OZELLIST](../tablolar/OZELLIST.md) — kolonlar: `OZELKOD, OzelList_ID`
- [PLASIYER](../tablolar/PLASIYER.md) — kolonlar: `KISAADI, Plasiyer_ID`
- [SUBE](../tablolar/SUBE.md) — kolonlar: `SubeAdi, Sube_ID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:18 |
| Rest·Altın | restoran | A | 2023-01-07 17:17:08 |
| Sip·V1 | siparis | A | 2025-01-04 15:11:10 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:37 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:35 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:41 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:48 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:22 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:13 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:25 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 533fd2abdb)"

    ````sql
    
    
    
    
    
    CREATE VIEW [View_NAKITHAREKET]
    AS
    
    SELECT     KasaIslem_ID as Belge_ID, KasaKart_FID as Kart_ID, 'KASAISLEM' AS TabloAdi, 'KasaIslem_ID' AS IDAlanAdi,datename(MONTH,TARIH)DONEM,
                              (SELECT     [VerimSQL].[dbo].[ISLEMKODU].[Aciklama]
                                FROM          [VerimSQL].[dbo].[ISLEMKODU]
                                WHERE      [VerimSQL].[dbo].[ISLEMKODU].[ReferansAdi] = [dbo].[KASAISLEM].[ISLEMKODU]) AS ISLEMTIPI, TARIH, SAAT, VADESI, SERINO, CariKart_FID, HESAPKODU, HESAPADI, BELGENO,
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
    SELECT     BankaIslem_ID, BankaKart_FID, 'BANKAISLEM', 'BankaIslem_ID',datename(MONTH,TARIH)DONEM,
                              (SELECT     [VerimSQL].[dbo].[ISLEMKODU].[Aciklama]
                                FROM          [VerimSQL].[dbo].[ISLEMKODU]
                                WHERE      [VerimSQL].[dbo].[ISLEMKODU].[ReferansAdi] = [dbo].[BANKAISLEM].[ISLEMKODU]) AS ISLEMTIPI, TARIH, SAAT, VADESI, SERINO, CariKart_FID, CARIHESAPNO, CARIHESAPADI,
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
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_NAKITHAREKET.md`</small>

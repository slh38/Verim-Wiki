# FN$CariTaksitOdemeTahsil

**Tür:** Inline Tablo Fonksiyonu · **Köken:** 🟦 Verim çekirdek · **Modül:** [Cari Hesap / Adres / Plasiyer / Risk](../moduller/cari.md) · **Belge durumu:** ✏️ taslak

> Carinin taksitli ödeme/tahsilat hareketleri (kasa, banka, POS tahsilat).

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@cariid` | int |  |

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `Islem_ID` | int |  |  |
| 2 | `Kart_FID` | int | ✓ |  |
| 3 | `ISLEMTIPI` | varchar(30) | ✓ |  |
| 4 | `OZELKOD` | varchar(40) / varchar(50) | ✓ |  |
| 5 | `TARIH` | datetime | ✓ |  |
| 6 | `DONEMI` | varchar(7) | ✓ |  |
| 7 | `SAAT` | time | ✓ |  |
| 8 | `SERINO` | varchar(20) | ✓ |  |
| 9 | `CariKart_FID` | int | ✓ |  |
| 10 | `BELGENO` | varchar(20) | ✓ |  |
| 11 | `ACIKLAMA` | varchar(100) | ✓ |  |
| 12 | `ALACAK` | decimal(18,6) | ✓ |  |
| 13 | `BORC` | decimal(18,6) | ✓ |  |
| 14 | `DOVIZALACAK` | decimal(18,6) | ✓ |  |
| 15 | `DOVIZBORC` | decimal(18,6) | ✓ |  |
| 16 | `TLALACAK` | decimal(18,6) | ✓ |  |
| 17 | `TLBORC` | decimal(18,6) | ✓ |  |
| 18 | `PARABIRIMI` | varchar(5) | ✓ |  |
| 19 | `ISLEMKODU` | varchar(25) | ✓ |  |
| 20 | `FISTURU` | int |  |  |
| 21 | `ONAY` | varchar(1) | ✓ |  |
| 22 | `KIMLIK` | varchar(31) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [BANKAISLEM](../tablolar/BANKAISLEM.md) — kolonlar: `ACIKLAMA, ALACAK, BELGENO, BORC, BankaIslem_ID, BankaKart_FID, DOVIZALACAK, DOVIZBORC, IslemKodu, KrediCariKart_FID, ONAY, OzelKod_FID, PARABIRIMI, SAAT, SERINO, TARIH, TLALACAK, TLBORC`
- [KASAISLEM](../tablolar/KASAISLEM.md) — kolonlar: `ACIKLAMA, ALACAK, BELGENO, BORC, DOVIZALACAK, DOVIZBORC, IslemKodu, KasaIslem_ID, KasaKart_FID, KrediCariKart_FID, ONAY, OzelKod_FID, PARABIRIMI, SAAT, SERINO, TARIH, TLALACAK, TLBORC`
- [OZELLIST](../tablolar/OZELLIST.md) — kolonlar: `OZELKOD, OzelList_ID`
- [POSTAHSIL](../tablolar/POSTAHSIL.md) — kolonlar: `ACIKLAMA, ALACAK, BELGENO, BORC, BankaKart_FID, DOVIZALACAK, DOVIZBORC, ISLEMKODU, KrediCariKart_FID, ONAY, OzelKod_FID, PARABIRIMI, PosTahsil_ID, SAAT, SERINO, TARIH, TLALACAK, TLBORC`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:13 |
| Rest·Altın | restoran | A | 2026-11-14 17:28:43 |
| Sip·V1 | siparis | A | 2025-01-04 15:11:10 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:37 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:34 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-11-17 17:47:40 |
| eTic·DBMob | eticaret | A | 2026-11-17 17:47:54 |
| Ürt·Elitra | uretim | A | 2026-11-17 17:47:47 |
| Ürt·Zelmira | uretim | A | 2026-11-17 17:47:49 |
| Ürt·Brango | uretim | A | 2026-10-08 10:59:41 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 58076a26c2)"

    ````sql
    
    
    CREATE FUNCTION [FN$CariTaksitOdemeTahsil](@cariid INT)
    RETURNS TABLE
    AS
    RETURN
    
    SELECT KasaIslem_ID as Islem_ID, KasaKart_FID as Kart_FID,
           (SELECT [VerimSQL].[dbo].[ISLEMKODU].[Aciklama] FROM [VerimSQL].[dbo].[ISLEMKODU] WHERE [VerimSQL].[dbo].[ISLEMKODU].[ReferansAdi] = ISLEMKODU) AS ISLEMTIPI,
    	   (SELECT OZELLIST.OZELKOD FROM OZELLIST Where OZELLIST.OzelList_ID=KASAISLEM.OzelKod_FID)  OZELKOD,
    		TARIH,Right(convert(varchar(10), TARIH, 104),7) as DONEMI, SAAT ,SERINO, KrediCariKart_FID as CariKart_FID,BELGENO,
            ACIKLAMA, ALACAK, BORC, DOVIZALACAK, DOVIZBORC, TLALACAK, TLBORC, PARABIRIMI, ISLEMKODU, FISTURU = 3,
            ONAY, ('3' + CONVERT(varchar, KasaIslem_ID)) AS KIMLIK
    FROM         dbo.KASAISLEM
    WHERE     (KrediCariKart_FID=@cariid)
    UNION
    SELECT  BankaIslem_ID, BankaKart_FID,
            (SELECT     [VerimSQL].[dbo].[ISLEMKODU].[Aciklama] FROM [VerimSQL].[dbo].[ISLEMKODU] WHERE [VerimSQL].[dbo].[ISLEMKODU].[ReferansAdi] = ISLEMKODU) AS ISLEMTIPI,
    		(SELECT OZELLIST.OZELKOD FROM OZELLIST Where OZELLIST.OzelList_ID=BANKAISLEM.OzelKod_FID) OZELKOD,
    		TARIH,Right(convert(varchar(10), TARIH, 104),7) as DONEMI, SAAT ,SERINO, KrediCariKart_FID, BELGENO,
    		ACIKLAMA, ALACAK, BORC, DOVIZALACAK, DOVIZBORC, TLALACAK, TLBORC, PARABIRIMI, ISLEMKODU, FISTURU = 5,
    		ONAY, ('5' + CONVERT(varchar, BankaIslem_ID)) AS KIMLIK
    FROM         dbo.BANKAISLEM
    WHERE     (KrediCariKart_FID=@cariid)
    UNION
    SELECT  PosTahsil_ID, BankaKart_FID,
            (SELECT     [VerimSQL].[dbo].[ISLEMKODU].[Aciklama] FROM [VerimSQL].[dbo].[ISLEMKODU] WHERE [VerimSQL].[dbo].[ISLEMKODU].[ReferansAdi] = ISLEMKODU) AS ISLEMTIPI,
    		(SELECT OZELLIST.OZELKOD FROM OZELLIST Where OZELLIST.OzelList_ID=POSTAHSIL.OzelKod_FID) OZELKOD,
    		TARIH,Right(convert(varchar(10), TARIH, 104),7) as DONEMI, SAAT ,SERINO, KrediCariKart_FID, BELGENO,
    		ACIKLAMA, ALACAK, BORC, DOVIZALACAK, DOVIZBORC, TLALACAK, TLBORC, PARABIRIMI, ISLEMKODU, FISTURU = 7,
    		ONAY, ('7' + CONVERT(varchar, PosTahsil_ID)) AS KIMLIK
    FROM         dbo.POSTAHSIL
    WHERE     (KrediCariKart_FID=@cariid)
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FN$CariTaksitOdemeTahsil.md`</small>

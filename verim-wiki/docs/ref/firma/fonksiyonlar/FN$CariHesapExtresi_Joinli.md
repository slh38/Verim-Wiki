# FN$CariHesapExtresi_Joinli

**Tür:** Inline Tablo Fonksiyonu · **Köken:** 🟦 Verim çekirdek · **Modül:** [Cari Hesap / Adres / Plasiyer / Risk](../moduller/cari.md) · **Belge durumu:** ✏️ taslak

> FN$CariHesapExtresi'nin plasiyer/özel kod adlarıyla birleştirilmiş sürümü.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@cariid` | int |  |

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `Belge_ID` | int |  |  |
| 2 | `Kart_ID` | int | ✓ |  |
| 3 | `ISLEMKODU` | varchar(25) | ✓ |  |
| 4 | `OzelKod_FID` | int | ✓ |  |
| 5 | `TARIH` | datetime | ✓ |  |
| 6 | `SAAT` | time | ✓ |  |
| 7 | `SERINO` | varchar(20) | ✓ |  |
| 8 | `CariKart_FID` | int | ✓ |  |
| 9 | `BELGENO` | varchar(20) | ✓ |  |
| 10 | `ISLEMKURU` | decimal(18,6) | ✓ |  |
| 11 | `ACIKLAMA` | varchar(100) | ✓ |  |
| 12 | `BORC` | decimal(18,6) | ✓ |  |
| 13 | `ALACAK` | decimal(18,6) | ✓ |  |
| 14 | `DOVIZBORC` | decimal(18,6) | ✓ |  |
| 15 | `DOVIZALACAK` | decimal(18,6) | ✓ |  |
| 16 | `TLBORC` | decimal(18,6) | ✓ |  |
| 17 | `TLALACAK` | decimal(18,6) | ✓ |  |
| 18 | `PARABIRIMI` | varchar(5) | ✓ |  |
| 19 | `FISTURU` | int |  |  |
| 20 | `ONAY` | varchar(1) | ✓ |  |
| 21 | `Muhasebe` | varchar(2) | ✓ |  |
| 22 | `BakiyeBorc` | decimal(18,6) | ✓ |  |
| 23 | `BakiyeAlacak` | decimal(18,6) | ✓ |  |
| 24 | `KIMLIK` | varchar(31) | ✓ |  |
| 25 | `Plasiyer_FID` | int | ✓ |  |
| 26 | `VadeFarki` | decimal(18,6) | ✓ |  |
| 27 | `FaizTarihi` | datetime | ✓ |  |
| 28 | `VadeUygula` | int | ✓ |  |
| 29 | `VFDekontisl_FID` | int | ✓ |  |
| 30 | `OZELKOD` | varchar(50) | ✓ |  |
| 31 | `ISLEMTIPI` | varchar(30) | ✓ |  |
| 32 | `SATICIADI` | varchar(30) | ✓ |  |
| 33 | `DONEMI` | varchar(7) | ✓ |  |
| 34 | `VADESI` | datetime | ✓ |  |
| 35 | `Aktarim` | varchar(1) |  |  |
| 36 | `FaizGunSay` | int | ✓ |  |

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
- [TAKSITPLANI](../tablolar/TAKSITPLANI.md) — kolonlar: `ACIKLAMA, ALACAK, BELGENO, BORC, BakiyeAlacak, BakiyeBorc, CariKart_FID, DOVIZALACAK, DOVIZBORC, ISLEMDOVIZI, ISLEMKODU, ISLEMKURU, Muhasebe, ONAY, OzelKod_FID, Plasiyer_FID, SAAT, SERINO, TARIH, TLALACAK, TLBORC, TaksitPlani_ID, VADESI, VFDekontisl_FID`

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
| eTic·DBMob | eticaret | **yok** | |
| Ürt·Elitra | uretim | **yok** | |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-11-11 10:37:03 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, Ürt·Brango  (hash e566e1d172)"

    ````sql
    
    CREATE FUNCTION [dbo].[FN$CariHesapExtresi_Joinli](@cariid INT)
    RETURNS TABLE
    AS
    RETURN
    
    SELECT	Belge_ID, Kart_ID,X.ISLEMKODU,X.OzelKod_FID,TARIH,SAAT, SERINO, X.CariKart_FID, BELGENO,ISLEMKURU, X.ACIKLAMA,BORC, ALACAK,
    		DOVIZBORC, DOVIZALACAK, TLBORC, TLALACAK, PARABIRIMI, FISTURU = 1, ONAY, X.Muhasebe, BakiyeBorc, BakiyeAlacak,
            KIMLIK, Plasiyer_FID, VadeFarki,FaizTarihi,VadeUygula,VFDekontisl_FID,
    O_L.OZELKOD,i_k.Aciklama as ISLEMTIPI,P.KISAADI as SATICIADI,
    Right(convert(varchar(10), TARIH, 104),7) as DONEMI,
    (CASE WHEN VADESI IS NULL THEN TARIH ELSE VADESI END) AS VADESI,
    (CASE Aktarim WHEN 1 THEN '+' ELSE '' END) AS Aktarim,
    (CASE WHEN VadeUygula = 1 THEN
    	(CASE WHEN FaizTarihi IS NULL THEN
    	DATEDIFF(D,TARIH,(SELECT CONVERT(DATETIME, CONVERT(VARCHAR, GETDATE(), 106))))
    	ELSE DATEDIFF(D,TARIH,FaizTarihi)END)ELSE 0 END)As FaizGunSay
    
    FROM (
    SELECT	Fatura_ID AS Belge_ID, Fatura_ID AS Kart_ID,ISLEMKODU,OzelKod_FID,
                          TARIH,SAAT, VADESI, FATURANO AS SERINO, CariKart_FID, BELGENO,ISLEMKURU, FATURA.ACIKLAMA,NETBORC AS BORC, NETALACAK AS ALACAK,
    					  DOVIZBORC, DOVIZALACAK, TLBORC, TLALACAK, PARABIRIMI, FISTURU = 1, ONAY, Muhasebe, BakiyeBorc, BakiyeAlacak,
                          ('1' + CONVERT(varchar, Fatura_ID)) AS KIMLIK, Plasiyer_FID, VadeFarki,FaizTarihi,VadeUygula,VFDekontisl_FID, Aktarim
    FROM  FATURA WHERE CariKart_FID=@cariid
    UNION ALL
    SELECT	DekontIsl_ID, DekontIsl_ID,ISLEMKODU,OzelKod_FID,
                          TARIH, SAAT, VADESI, SERINO, CariKart_FID, BELGENO,ISLEMKURU,DEKONTISL.ACIKLAMA,BORC, ALACAK,
    					  DOVIZBORC, DOVIZALACAK, TLBORC, TLALACAK, PARABIRIMI, FISTURU = 2, ONAY, Muhasebe, BakiyeBorc, BakiyeAlacak,
    					  ('2' + CONVERT(varchar, DekontIsl_ID)) AS KIMLIK, Plasiyer_FID,VadeFarki,FaizTarihi,VadeUygula,VFDekontisl_FID,''
    FROM DEKONTISL WHERE CariKart_FID=@cariid
    UNION ALL
    SELECT	KasaIslem_ID, KasaKart_FID,IslemKodu,OzelKod_FID,
                          TARIH, SAAT ,TARIH, SERINO, CariKart_FID, BELGENO,ISLEMKURU, KASAISLEM.ACIKLAMA, ALACAK, BORC,
    					  DOVIZALACAK, DOVIZBORC, TLALACAK, TLBORC, PARABIRIMI, FISTURU = 3, ONAY, Muhasebe, BakiyeBorc, BakiyeAlacak,
    					  ('3' + CONVERT(varchar, KasaIslem_ID)) AS KIMLIK,Plasiyer_FID,VadeFarki,FaizTarihi,VadeUygula,VFDekontisl_FID,Aktarim
    FROM dbo.KASAISLEM WHERE CariKart_FID=@cariid
    UNION ALL
    SELECT	CekBordro_ID, CekBordro_ID,ISLEMKODU,OzelKod_FID,
                          TARIHI,SAAT ,ORTALAMAVADE, SERINO, CariKart_FID, BELGENO,ISLEMKURU, CEKBORDRO.ACIKLAMA,BORC, ALACAK,
    					  DOVIZBORC, DOVIZALACAK, TLBORC, TLALACAK, PARABIRIMI, FISTURU = 4, ONAY, Muhasebe, BakiyeBorc, BakiyeAlacak,
    					  ('4' + CONVERT(varchar, CekBordro_ID)) AS KIMLIK, Plasiyer_FID,VadeFarki,FaizTarihi,VadeUygula,VFDekontisl_FID,Aktarim
    FROM dbo.CEKBORDRO WHERE CariKart_FID=@cariid
    UNION ALL
    SELECT	BankaIslem_ID, BankaKart_FID,IslemKodu,OzelKod_FID,
                          TARIH, SAAT ,TARIH, SERINO, CariKart_FID, BELGENO,ISLEMKURU, BANKAISLEM.ACIKLAMA, ALACAK, BORC,
    					  DOVIZALACAK, DOVIZBORC, TLALACAK, TLBORC, PARABIRIMI, FISTURU = 5, ONAY, Muhasebe, BakiyeBorc, BakiyeAlacak,
    					  ('5' + CONVERT(varchar, BankaIslem_ID)) AS KIMLIK, Plasiyer_FID,VadeFarki,FaizTarihi,VadeUygula,VFDekontisl_FID,Aktarim
    FROM dbo.BANKAISLEM WHERE CariKart_FID=@cariid
    UNION ALL
    SELECT	TaksitPlani_ID, TaksitPlani_ID,ISLEMKODU,OzelKod_FID,
                          TARIH, SAAT ,VADESI, SERINO, CariKart_FID, BELGENO,ISLEMKURU, TAKSITPLANI.ACIKLAMA, BORC, ALACAK,
    					  DOVIZBORC, DOVIZALACAK, TLBORC, TLALACAK, ISLEMDOVIZI, FISTURU = 6, ONAY, Muhasebe, BakiyeBorc, BakiyeAlacak,
    					  ('6' + CONVERT(varchar, TaksitPlani_ID)) AS KIMLIK, Plasiyer_FID,null,TARIH,0,VFDekontisl_FID,''
    FROM dbo.TAKSITPLANI WHERE CariKart_FID=@cariid
    UNION ALL
    SELECT	Postahsil_ID, Postahsil_ID,ISLEMKODU,OzelKod_FID,
                          TARIH, SAAT ,TARIH, SERINO, CariKart_FID, BELGENO, ISLEMKURU, POSTAHSIL.ACIKLAMA, ALACAK, BORC,
    					  DOVIZALACAK, DOVIZBORC, TLALACAK, TLBORC, PARABIRIMI, FISTURU = 7, NULL, Muhasebe, BakiyeBorc, BakiyeAlacak,
    					  ('7' + CONVERT(varchar, Postahsil_ID)) AS KIMLIK, Plasiyer_FID,null,FaizTarihi,VadeUygula,VFDekontisl_FID,Aktarim
    FROM dbo.POSTAHSIL WHERE CariKart_FID=@cariid
    ) X
    LEFT JOIN OZELLIST O_L ON OzelList_ID = OzelKod_FID
    LEFT JOIN VerimSQL.dbo.ISLEMKODU i_k on i_k.ReferansAdi = X.ISLEMKODU
    LEFT JOIN PLASIYER P ON Plasiyer_ID = X.Plasiyer_FID
    
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FN$CariHesapExtresi_Joinli.md`</small>

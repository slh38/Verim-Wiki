# FN$SiparisDetayi

**Tür:** Inline Tablo Fonksiyonu · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sipariş / Teklif / Rezerv](../moduller/siparis.md) · **Belge durumu:** ✏️ taslak

> Bir siparişin satırlarını işlem açıklamasıyla döndürür.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@siparisid` | int |  |

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `SiparisDT_ID` | int |  |  |
| 2 | `Siparis_FID` | int | ✓ |  |
| 3 | `CariKart_FID` | int | ✓ |  |
| 4 | `StokKart_FID` | int | ✓ |  |
| 5 | `FaturaDT_FID` | int | ✓ |  |
| 6 | `Depolar_FID` | int | ✓ |  |
| 7 | `Uretim_FID` | int | ✓ |  |
| 8 | `IndMasHiz_FID` | int | ✓ |  |
| 9 | `ISLEMTARIHI` | datetime | ✓ |  |
| 10 | `DONEM` | varchar(20) | ✓ |  |
| 11 | `CARIKODU` | varchar(20) | ✓ |  |
| 12 | `ACIKLAMA` | varchar(100) | ✓ |  |
| 13 | `MIKTARI` | decimal(18,6) | ✓ |  |
| 14 | `GIRENMIKTAR` | decimal(18,6) | ✓ |  |
| 15 | `TEVKIFAT` | bit | ✓ |  |
| 16 | `CIKANMIKTAR` | decimal(18,6) | ✓ |  |
| 17 | `BIRIMI` | varchar(10) | ✓ |  |
| 18 | `TESLIMTARIHI` | datetime | ✓ |  |
| 19 | `BIRIMFIYAT` | decimal(18,6) | ✓ |  |
| 20 | `PARABIRIMI` | varchar(5) | ✓ |  |
| 21 | `TOPLAM` | decimal(18,6) | ✓ |  |
| 22 | `OZELKOD` | varchar(30) | ✓ |  |
| 23 | `IND` | decimal(18,6) | ✓ |  |
| 24 | `INDTL` | decimal(18,6) | ✓ |  |
| 25 | `REFBIRIMI` | varchar(10) | ✓ |  |
| 26 | `REFCARP` | decimal(18,6) | ✓ |  |
| 27 | `KARSILANAN` | decimal(18,6) | ✓ |  |
| 28 | `KDV` | decimal(18,6) | ✓ |  |
| 29 | `KDVTL` | decimal(18,6) | ✓ |  |
| 30 | `LOKASYON` | varchar(20) | ✓ |  |
| 31 | `KODU` | varchar(30) | ✓ |  |
| 32 | `SATIR` | varchar(8) | ✓ |  |
| 33 | `HAZIRLANMATARIHI` | datetime | ✓ |  |
| 34 | `HAZIRTARIHI` | datetime | ✓ |  |
| 35 | `BARKOD` | varchar(30) | ✓ |  |
| 36 | `DVZBIRIMFIYAT` | decimal(18,6) | ✓ |  |
| 37 | `STOKDOVIZEDERI` | decimal(18,6) | ✓ |  |
| 38 | `TURU` | varchar(10) | ✓ |  |
| 39 | `OTVTUTARI` | decimal(18,6) | ✓ |  |
| 40 | `OTV` | decimal(18,6) | ✓ |  |
| 41 | `ALTIND` | decimal(18,6) | ✓ |  |
| 42 | `IND2` | decimal(18,6) | ✓ |  |
| 43 | `IND3` | decimal(18,6) | ✓ |  |
| 44 | `IND4` | decimal(18,6) | ✓ |  |
| 45 | `TOPLAMMALIYET` | decimal(18,6) | ✓ |  |
| 46 | `MASRAF` | decimal(18,6) | ✓ |  |
| 47 | `TEVKIFAT_KDVSI` | decimal(18,6) | ✓ |  |
| 48 | `SIPARISNO` | varchar(20) | ✓ |  |
| 49 | `IPTALTARIHI` | decimal(18,6) | ✓ |  |
| 50 | `CARIADI` | varchar(75) | ✓ |  |
| 51 | `OZELKOD2` | varchar(20) | ✓ |  |
| 52 | `OZELKOD3` | varchar(20) | ✓ |  |
| 53 | `EKACIKLAMA` | varchar(120) | ✓ |  |
| 54 | `HAZIRMIKTAR` | decimal(18,6) | ✓ |  |
| 55 | `BEKLEYENMIKTAR` | decimal(21,6) | ✓ |  |
| 56 | `BEKLEMENEDENI` | varchar(30) | ✓ |  |
| 57 | `EN` | varchar(10) | ✓ |  |
| 58 | `BOY` | varchar(10) | ✓ |  |
| 59 | `YUKSEKLIK` | varchar(10) | ✓ |  |
| 60 | `MFMiktari` | decimal(18,6) | ✓ |  |
| 60 | `AGIRLIK` | varchar(10) | ✓ |  |
| 61 | `EKALAN1` | varchar(50) | ✓ |  |
| 62 | `EKALAN2` | varchar(50) | ✓ |  |
| 63 | `ASAMADURUMU` | varchar(30) | ✓ |  |
| 64 | `EKFIYAT1` | decimal(18,6) | ✓ |  |
| 65 | `ISLEMKODU` | varchar(25) | ✓ |  |
| 66 | `DURUMKODU` | varchar(25) | ✓ |  |
| 67 | `TMP_Serino` | int | ✓ |  |
| 68 | `STOKDOVIZI` | varchar(5) | ✓ |  |
| 69 | `OzelKod_FID` | int | ✓ |  |
| 70 | `OzelKod2_FID` | int | ✓ |  |
| 71 | `OzelKod3_FID` | int | ✓ |  |
| 72 | `ANABIRIMFIYAT` | decimal(18,6) | ✓ |  |
| 73 | `GC_Tipi` | smallint | ✓ |  |
| 74 | `Upt_Flg` | smallint | ✓ |  |
| 75 | `SECIM` | bit | ✓ |  |
| 76 | `URETIMMIKTARI` | decimal(18,6) | ✓ |  |
| 77 | `URETICIKODU` | varchar(20) | ✓ |  |
| 78 | `Miktar2` | decimal(18,6) | ✓ |  |
| 79 | `Miktar3` | decimal(18,6) | ✓ |  |
| 80 | `KalanMiktar2` | decimal(18,6) | ✓ |  |
| 81 | `KalanMiktar3` | decimal(18,6) | ✓ |  |
| 82 | `TakimiBozma` | bit | ✓ |  |
| 83 | `SiparisDT_FID` | int | ✓ |  |
| 84 | `KarsiSiparisMiktari` | decimal(18,6) | ✓ |  |
| 85 | `TakimUrun` | bit | ✓ |  |
| 86 | `SevkEdilenPaket` | smallint | ✓ |  |
| 87 | `PaketAdedi` | smallint | ✓ |  |
| 88 | `Miktar4` | decimal(18,6) | ✓ |  |
| 89 | `SiparisBekleyenTedarikMiktari` | decimal(19,6) | ✓ |  |
| 90 | `KalanTedarikMiktari` | decimal(19,6) | ✓ |  |
| 91 | `SiparislenenTedarikMiktari` | decimal(18,6) | ✓ |  |
| 92 | `ISLEMTIPI` | varchar(30) | ✓ |  |
| 93 | `DURUMU` | varchar(30) | ✓ |  |
| 94 | `ADRESADI` | varchar(75) | ✓ |  |
| 95 | `KarsilananTedarikMiktari` | decimal(18,6) | ✓ |  |
| 96 | `BELGENO` | varchar(20) | ✓ |  |
| 97 | `DevirKarsilanan` | decimal(18,6) | ✓ |  |
| 98 | `KALAN` | decimal(20,6) | ✓ |  |
| 99 | `SonSevkTarih` | datetime | ✓ |  |
| 100 | `SevkiyatTarihi` | datetime | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [ADRES](../tablolar/ADRES.md) — kolonlar: `ADRESADI, Adres_ID`
- [SIPARIS](../tablolar/SIPARIS.md) — kolonlar: `BELGENO, SevkAdres_FID, Siparis_ID`
- [SIPARISDT](../tablolar/SIPARISDT.md) — kolonlar: `ACIKLAMA, AGIRLIK, ALTIND, ANABIRIMFIYAT, ASAMADURUMU, BARKOD, BEKLEMENEDENI, BEKLEYENMIKTAR, BIRIMFIYAT, BIRIMI, BOY, CARIADI, CARIKODU, CIKANMIKTAR, CariKart_FID, DONEM, DURUMKODU, DVZBIRIMFIYAT, Depolar_FID, DevirKarsilanan, EKACIKLAMA, EKALAN1, EKALAN2, EKFIYAT1, EN, FaturaDT_FID, GC_Tipi, GIRENMIKTAR, HAZIRLANMATARIHI, HAZIRMIKTAR, HAZIRTARIHI, IND, IND2, IND3, IND4, INDTL, ISLEMKODU, ISLEMTARIHI, IndMasHiz_FID, KALAN` …
- [SPSEVKIYATPLANIDT](../tablolar/SPSEVKIYATPLANIDT.md) — kolonlar: `SevkiyatTarihi, SiparisDT_FID, Siparis_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-04-06 23:29:19 |
| Rest·Altın | restoran | A | 2026-11-14 17:28:43 |
| Sip·V1 | siparis | A | 2026-04-27 10:38:53 |
| Rest·V2 | restoran | A | 2026-04-04 15:52:14 |
| Mezb·V3 | mezbaha | A | 2026-06-15 12:58:25 |
| Topt·V8 | toptan | A | 2026-08-08 15:37:50 |
| eTic·Adım | eticaret | A | 2026-11-17 17:47:40 |
| eTic·DBMob | eticaret | A | 2026-11-17 17:47:54 |
| Ürt·Elitra | uretim | A | 2026-11-17 17:47:47 |
| Ürt·Zelmira | uretim | B | 2026-11-17 17:47:49 |
| Ürt·Brango | uretim | A | 2026-10-08 10:59:41 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 252ccd67c1)"

    ````sql
    
    
    CREATE FUNCTION [dbo].[FN$SiparisDetayi](@siparisid INT)
    RETURNS TABLE
    AS
    RETURN
    
    with SevkPlan as (Select MAX(SPSEVKIYATPLANIDT.SevkiyatTarihi)SonSevkTarih,SPSEVKIYATPLANIDT.SiparisDT_FID from SPSEVKIYATPLANIDT
    Where SPSEVKIYATPLANIDT.Siparis_FID=@siparisid
    Group by SPSEVKIYATPLANIDT.SiparisDT_FID)
    
    SELECT      SiparisDT_ID, SD.Siparis_FID, SD.CariKart_FID, StokKart_FID, FaturaDT_FID,
                          SD.Depolar_FID, Uretim_FID, IndMasHiz_FID,ISLEMTARIHI,SD.DONEM, CARIKODU, SD.ACIKLAMA, MIKTARI, GIRENMIKTAR,SD.TEVKIFAT,
                          CIKANMIKTAR, BIRIMI, SD.TESLIMTARIHI, BIRIMFIYAT, SD.PARABIRIMI, SD.TOPLAM, SD.OZELKOD, IND, INDTL, REFBIRIMI, REFCARP,
                          KARSILANAN, SD.KDV, KDVTL, LOKASYON, KODU, SATIR, HAZIRLANMATARIHI, HAZIRTARIHI, BARKOD, DVZBIRIMFIYAT, STOKDOVIZEDERI,
                          TURU, OTVTUTARI, SD.OTV, ALTIND, IND2, IND3, IND4, TOPLAMMALIYET, SD.MASRAF, SD.TEVKIFAT_KDVSI, SD.SIPARISNO, DevirKarsilanan
                          IPTALTARIHI, CARIADI, SD.OZELKOD2, SD.OZELKOD3, EKACIKLAMA, HAZIRMIKTAR, BEKLEYENMIKTAR, BEKLEMENEDENI, EN, BOY, YUKSEKLIK, MFMiktari,
    					  AGIRLIK, EKALAN1, EKALAN2, SD.ASAMADURUMU, EKFIYAT1, SD.ISLEMKODU, SD.DURUMKODU, TMP_Serino, STOKDOVIZI, SD.OzelKod_FID, SD.OzelKod2_FID, SD.OzelKod3_FID,
    					  ANABIRIMFIYAT, SD.GC_Tipi, SD.Upt_Flg, SD.SECIM,URETIMMIKTARI, URETICIKODU, Miktar2,Miktar3, KalanMiktar2, KalanMiktar3, TakimiBozma, SD.SiparisDT_FID,
                          KarsiSiparisMiktari,TakimUrun,SevkEdilenPaket,PaketAdedi, Miktar4,SiparisBekleyenTedarikMiktari,KalanTedarikMiktari, SiparislenenTedarikMiktari,
    					  ISLEM.Aciklama as ISLEMTIPI, DURUM.Aciklama as DURUMU,ADRES.ADRESADI, KarsilananTedarikMiktari, S.BELGENO,DevirKarsilanan,KALAN,
    					  SevkPlan.SonSevkTarih,SevkPlan.SonSevkTarih as SevkiyatTarihi
    FROM SIPARISDT SD
    LEFT JOIN SevkPlan  ON (SevkPlan.SiparisDT_FID=SD.SiparisDT_ID)
    LEFT JOIN SIPARIS S ON S.Siparis_ID = SD.Siparis_FID
    LEFT JOIN VerimSQL.dbo.ISLEMKODU ISLEM on ISLEM.ReferansAdi = SD.ISLEMKODU
    LEFT JOIN VerimSQL.dbo.ISLEMKODU DURUM on DURUM.ReferansAdi =  SD.DURUMKODU
    LEFT JOIN ADRES on Adres_ID = S.SevkAdres_FID
    
    Where SD.Siparis_FID=@siparisid
    ````

??? note "Sürüm B — Ürt·Zelmira  (hash 4643ee71c4)"

    ````sql
    
    
    CREATE FUNCTION [dbo].[FN$SiparisDetayi](@siparisid INT)
    RETURNS TABLE
    AS
    RETURN
    
    with SevkPlan as (Select MAX(SPSEVKIYATPLANIDT.SevkiyatTarihi)SonSevkTarih,SPSEVKIYATPLANIDT.SiparisDT_FID from SPSEVKIYATPLANIDT
    Where SPSEVKIYATPLANIDT.Siparis_FID=@siparisid
    Group by SPSEVKIYATPLANIDT.SiparisDT_FID)
    
    SELECT      SiparisDT_ID, SD.Siparis_FID, SD.CariKart_FID, StokKart_FID, FaturaDT_FID,
                          SD.Depolar_FID, Uretim_FID, IndMasHiz_FID,ISLEMTARIHI,SD.DONEM, CARIKODU, SD.ACIKLAMA, MIKTARI, GIRENMIKTAR,SD.TEVKIFAT,
                          CIKANMIKTAR, BIRIMI, SD.TESLIMTARIHI, BIRIMFIYAT, SD.PARABIRIMI, SD.TOPLAM, SD.OZELKOD, IND, INDTL, REFBIRIMI, REFCARP,
                          KARSILANAN, SD.KDV, KDVTL, LOKASYON, KODU, SATIR, HAZIRLANMATARIHI, HAZIRTARIHI, BARKOD, DVZBIRIMFIYAT, STOKDOVIZEDERI,
                          TURU, OTVTUTARI, SD.OTV, ALTIND, IND2, IND3, IND4, TOPLAMMALIYET, SD.MASRAF, SD.TEVKIFAT_KDVSI, SD.SIPARISNO, DevirKarsilanan
                          IPTALTARIHI, CARIADI, SD.OZELKOD2, SD.OZELKOD3, EKACIKLAMA, HAZIRMIKTAR, BEKLEYENMIKTAR, BEKLEMENEDENI, EN, BOY, YUKSEKLIK,
    					  AGIRLIK, EKALAN1, EKALAN2, SD.ASAMADURUMU, EKFIYAT1, SD.ISLEMKODU, SD.DURUMKODU, TMP_Serino, STOKDOVIZI, SD.OzelKod_FID, SD.OzelKod2_FID, SD.OzelKod3_FID,
    					  ANABIRIMFIYAT, SD.GC_Tipi, SD.Upt_Flg, SD.SECIM,URETIMMIKTARI, URETICIKODU, Miktar2,Miktar3, KalanMiktar2, KalanMiktar3, TakimiBozma, SD.SiparisDT_FID,
                          KarsiSiparisMiktari,TakimUrun,SevkEdilenPaket,PaketAdedi, Miktar4,SiparisBekleyenTedarikMiktari,KalanTedarikMiktari, SiparislenenTedarikMiktari,
    					  ISLEM.Aciklama as ISLEMTIPI, DURUM.Aciklama as DURUMU,ADRES.ADRESADI, KarsilananTedarikMiktari, S.BELGENO,DevirKarsilanan,KALAN,
    					  SevkPlan.SonSevkTarih,SevkPlan.SonSevkTarih as SevkiyatTarihi
    FROM SIPARISDT SD
    LEFT JOIN SevkPlan  ON (SevkPlan.SiparisDT_FID=SD.SiparisDT_ID)
    LEFT JOIN SIPARIS S ON S.Siparis_ID = SD.Siparis_FID
    LEFT JOIN VerimSQL.dbo.ISLEMKODU ISLEM on ISLEM.ReferansAdi = SD.ISLEMKODU
    LEFT JOIN VerimSQL.dbo.ISLEMKODU DURUM on DURUM.ReferansAdi =  SD.DURUMKODU
    LEFT JOIN ADRES on Adres_ID = S.SevkAdres_FID
    
    Where SD.Siparis_FID=@siparisid
    
    
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FN$SiparisDetayi.md`</small>

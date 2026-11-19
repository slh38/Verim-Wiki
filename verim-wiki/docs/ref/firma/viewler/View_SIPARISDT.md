# View_SIPARISDT

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sipariş / Teklif / Rezerv](../moduller/siparis.md) · **Belge durumu:** ✏️ taslak

> Sipariş satırları + işlem açıklaması.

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
| 27 | `MFMiktari` | decimal(18,6) | ✓ |  |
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
| 38 | `SevkOnay` | bit | ✓ |  |
| 39 | `UrunToplamaOnay` | bit | ✓ |  |
| 40 | `TURU` | varchar(10) | ✓ |  |
| 41 | `OTVTUTARI` | decimal(18,6) | ✓ |  |
| 42 | `OTV` | decimal(18,6) | ✓ |  |
| 43 | `ALTIND` | decimal(18,6) | ✓ |  |
| 44 | `IND2` | decimal(18,6) | ✓ |  |
| 45 | `IND3` | decimal(18,6) | ✓ |  |
| 46 | `IND4` | decimal(18,6) | ✓ |  |
| 47 | `TOPLAMMALIYET` | decimal(18,6) | ✓ |  |
| 48 | `MASRAF` | decimal(18,6) | ✓ |  |
| 49 | `TEVKIFAT_KDVSI` | decimal(18,6) | ✓ |  |
| 50 | `SIPARISNO` | varchar(20) | ✓ |  |
| 51 | `DevirKarsilanan` | decimal(18,6) | ✓ |  |
| 52 | `KALAN` | decimal(20,6) | ✓ |  |
| 53 | `IPTALTARIHI` | datetime | ✓ |  |
| 54 | `CARIADI` | varchar(75) | ✓ |  |
| 55 | `OZELKOD2` | varchar(20) | ✓ |  |
| 56 | `OZELKOD3` | varchar(20) | ✓ |  |
| 57 | `EKACIKLAMA` | varchar(120) | ✓ |  |
| 58 | `HAZIRMIKTAR` | decimal(18,6) | ✓ |  |
| 59 | `BEKLEYENMIKTAR` | decimal(21,6) | ✓ |  |
| 60 | `BEKLEMENEDENI` | varchar(30) | ✓ |  |
| 61 | `EN` | varchar(10) | ✓ |  |
| 62 | `BOY` | varchar(10) | ✓ |  |
| 63 | `YUKSEKLIK` | varchar(10) | ✓ |  |
| 64 | `AGIRLIK` | varchar(10) | ✓ |  |
| 65 | `EKALAN1` | varchar(50) | ✓ |  |
| 66 | `EKALAN2` | varchar(50) | ✓ |  |
| 67 | `ASAMADURUMU` | varchar(30) | ✓ |  |
| 68 | `EKFIYAT1` | decimal(18,6) | ✓ |  |
| 69 | `ISLEMKODU` | varchar(25) | ✓ |  |
| 70 | `DURUMKODU` | varchar(25) | ✓ |  |
| 71 | `TMP_Serino` | int | ✓ |  |
| 72 | `STOKDOVIZI` | varchar(5) | ✓ |  |
| 73 | `OzelKod_FID` | int | ✓ |  |
| 74 | `OzelKod2_FID` | int | ✓ |  |
| 75 | `OzelKod3_FID` | int | ✓ |  |
| 76 | `ANABIRIMFIYAT` | decimal(18,6) | ✓ |  |
| 77 | `GC_Tipi` | smallint | ✓ |  |
| 78 | `Upt_Flg` | smallint | ✓ |  |
| 79 | `SECIM` | bit | ✓ |  |
| 80 | `URETIMMIKTARI` | decimal(18,6) | ✓ |  |
| 81 | `URETICIKODU` | varchar(20) | ✓ |  |
| 82 | `Miktar2` | decimal(18,6) | ✓ |  |
| 83 | `Miktar3` | decimal(18,6) | ✓ |  |
| 84 | `KalanMiktar2` | decimal(18,6) | ✓ |  |
| 85 | `KalanMiktar3` | decimal(18,6) | ✓ |  |
| 86 | `TakimiBozma` | bit | ✓ |  |
| 87 | `SiparisDT_FID` | int | ✓ |  |
| 88 | `KarsiSiparisMiktari` | decimal(18,6) | ✓ |  |
| 89 | `TakimUrun` | bit | ✓ |  |
| 90 | `SevkEdilenPaket` | smallint | ✓ |  |
| 91 | `PaketAdedi` | smallint | ✓ |  |
| 92 | `Miktar4` | decimal(18,6) | ✓ |  |
| 93 | `SiparisBekleyenTedarikMiktari` | decimal(19,6) | ✓ |  |
| 94 | `KalanTedarikMiktari` | decimal(19,6) | ✓ |  |
| 95 | `SiparislenenTedarikMiktari` | decimal(18,6) | ✓ |  |
| 96 | `ISLEMTIPI` | varchar(30) | ✓ |  |
| 97 | `DURUMU` | varchar(30) | ✓ |  |
| 98 | `ADRESADI` | varchar(75) | ✓ |  |
| 99 | `KarsilananTedarikMiktari` | decimal(18,6) | ✓ |  |
| 100 | `BELGENO` | varchar(20) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [ADRES](../tablolar/ADRES.md) — kolonlar: `ADRESADI, Adres_ID`
- [SIPARIS](../tablolar/SIPARIS.md) — kolonlar: `BELGENO, SevkAdres_FID, Siparis_ID`
- [SIPARISDT](../tablolar/SIPARISDT.md) — kolonlar: `ACIKLAMA, AGIRLIK, ALTIND, ANABIRIMFIYAT, ASAMADURUMU, BARKOD, BEKLEMENEDENI, BEKLEYENMIKTAR, BIRIMFIYAT, BIRIMI, BOY, CARIADI, CARIKODU, CIKANMIKTAR, CariKart_FID, DONEM, DURUMKODU, DVZBIRIMFIYAT, Depolar_FID, DevirKarsilanan, EKACIKLAMA, EKALAN1, EKALAN2, EKFIYAT1, EN, FaturaDT_FID, GC_Tipi, GIRENMIKTAR, HAZIRLANMATARIHI, HAZIRMIKTAR, HAZIRTARIHI, IND, IND2, IND3, IND4, INDTL, IPTALTARIHI, ISLEMKODU, ISLEMTARIHI, IndMasHiz_FID` …

## Çağırdığı prosedür / fonksiyonlar

—

## Bu nesneyi kullananlar

[SP$StokKoduVeyaAdiDegistir](../prosedurler/SP$StokKoduVeyaAdiDegistir.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-06-01 22:58:03 |
| Rest·Altın | restoran | A | 2026-06-05 10:30:57 |
| Sip·V1 | siparis | A | 2026-04-27 10:38:53 |
| Rest·V2 | restoran | A | 2026-06-08 15:35:25 |
| Mezb·V3 | mezbaha | A | 2026-06-15 12:58:25 |
| Topt·V8 | toptan | A | 2026-08-08 15:37:50 |
| eTic·Adım | eticaret | A | 2026-09-11 16:50:42 |
| eTic·DBMob | eticaret | A | 2026-04-22 17:55:54 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:04:40 |
| Ürt·Zelmira | uretim | B | 2026-03-30 09:30:18 |
| Ürt·Brango | uretim | A | 2026-10-06 23:33:05 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash a06644e524)"

    ````sql
    
    
    
    
    CREATE VIEW [dbo].[View_SIPARISDT]
    AS
    SELECT      SiparisDT_ID, SD.Siparis_FID, SD.CariKart_FID, StokKart_FID, FaturaDT_FID,
                          SD.Depolar_FID, Uretim_FID, IndMasHiz_FID,ISLEMTARIHI,SD.DONEM, CARIKODU, SD.ACIKLAMA, MIKTARI, GIRENMIKTAR,SD.TEVKIFAT,
                          CIKANMIKTAR, BIRIMI, SD.TESLIMTARIHI, BIRIMFIYAT, SD.PARABIRIMI, SD.TOPLAM, SD.OZELKOD, IND, INDTL, REFBIRIMI, REFCARP, MFMiktari,
                          KARSILANAN, SD.KDV, KDVTL, LOKASYON, KODU, SATIR, HAZIRLANMATARIHI, HAZIRTARIHI, BARKOD, DVZBIRIMFIYAT, STOKDOVIZEDERI, SevkOnay, UrunToplamaOnay,
                          TURU, OTVTUTARI, SD.OTV, ALTIND, IND2, IND3, IND4, TOPLAMMALIYET, SD.MASRAF, SD.TEVKIFAT_KDVSI, SD.SIPARISNO, DevirKarsilanan,
                          KALAN, IPTALTARIHI, CARIADI, SD.OZELKOD2, SD.OZELKOD3, EKACIKLAMA, HAZIRMIKTAR, BEKLEYENMIKTAR, BEKLEMENEDENI, EN, BOY, YUKSEKLIK,
    					  AGIRLIK, EKALAN1, EKALAN2, SD.ASAMADURUMU, EKFIYAT1, SD.ISLEMKODU, SD.DURUMKODU, TMP_Serino, STOKDOVIZI, SD.OzelKod_FID, SD.OzelKod2_FID, SD.OzelKod3_FID,
    					  ANABIRIMFIYAT, SD.GC_Tipi, SD.Upt_Flg, SD.SECIM,URETIMMIKTARI, URETICIKODU, Miktar2,Miktar3, KalanMiktar2, KalanMiktar3, TakimiBozma, SiparisDT_FID,
                          KarsiSiparisMiktari,TakimUrun,SevkEdilenPaket,PaketAdedi, Miktar4,SiparisBekleyenTedarikMiktari,KalanTedarikMiktari, SiparislenenTedarikMiktari,
    					  ISLEM.Aciklama as ISLEMTIPI, DURUM.Aciklama as DURUMU,ADRES.ADRESADI, KarsilananTedarikMiktari, S.BELGENO
    FROM SIPARISDT SD
    LEFT JOIN SIPARIS S ON S.Siparis_ID = SD.Siparis_FID
    LEFT JOIN VerimSQL.dbo.ISLEMKODU ISLEM on ISLEM.ReferansAdi = SD.ISLEMKODU
    LEFT JOIN VerimSQL.dbo.ISLEMKODU DURUM on DURUM.ReferansAdi =  SD.DURUMKODU
    LEFT JOIN ADRES on Adres_ID = S.SevkAdres_FID
    ````

??? note "Sürüm B — Ürt·Zelmira  (hash 60e234342a)"

    ````sql
    
    
    
    CREATE VIEW [dbo].[View_SIPARISDT]
    AS
    SELECT      SiparisDT_ID, SD.Siparis_FID, SD.CariKart_FID, StokKart_FID, FaturaDT_FID,
                          SD.Depolar_FID, Uretim_FID, IndMasHiz_FID,ISLEMTARIHI,SD.DONEM, CARIKODU, SD.ACIKLAMA, MIKTARI, GIRENMIKTAR,SD.TEVKIFAT,
                          CIKANMIKTAR, BIRIMI, SD.TESLIMTARIHI, BIRIMFIYAT, SD.PARABIRIMI, SD.TOPLAM, SD.OZELKOD, IND, INDTL, REFBIRIMI, REFCARP,
                          KARSILANAN, SD.KDV, KDVTL, LOKASYON, KODU, SATIR, HAZIRLANMATARIHI, HAZIRTARIHI, BARKOD, DVZBIRIMFIYAT, STOKDOVIZEDERI, SevkOnay, UrunToplamaOnay,
                          TURU, OTVTUTARI, SD.OTV, ALTIND, IND2, IND3, IND4, TOPLAMMALIYET, SD.MASRAF, SD.TEVKIFAT_KDVSI, SD.SIPARISNO, DevirKarsilanan,
                          KALAN, IPTALTARIHI, CARIADI, SD.OZELKOD2, SD.OZELKOD3, EKACIKLAMA, HAZIRMIKTAR, BEKLEYENMIKTAR, BEKLEMENEDENI, EN, BOY, YUKSEKLIK,
    					  AGIRLIK, EKALAN1, EKALAN2, SD.ASAMADURUMU, EKFIYAT1, SD.ISLEMKODU, SD.DURUMKODU, TMP_Serino, STOKDOVIZI, SD.OzelKod_FID, SD.OzelKod2_FID, SD.OzelKod3_FID,
    					  ANABIRIMFIYAT, SD.GC_Tipi, SD.Upt_Flg, SD.SECIM,URETIMMIKTARI, URETICIKODU, Miktar2,Miktar3, KalanMiktar2, KalanMiktar3, TakimiBozma, SiparisDT_FID,
                          KarsiSiparisMiktari,TakimUrun,SevkEdilenPaket,PaketAdedi, Miktar4,SiparisBekleyenTedarikMiktari,KalanTedarikMiktari, SiparislenenTedarikMiktari,
    					  ISLEM.Aciklama as ISLEMTIPI, DURUM.Aciklama as DURUMU,ADRES.ADRESADI, KarsilananTedarikMiktari, S.BELGENO
    FROM SIPARISDT SD
    LEFT JOIN SIPARIS S ON S.Siparis_ID = SD.Siparis_FID
    LEFT JOIN VerimSQL.dbo.ISLEMKODU ISLEM on ISLEM.ReferansAdi = SD.ISLEMKODU
    LEFT JOIN VerimSQL.dbo.ISLEMKODU DURUM on DURUM.ReferansAdi =  SD.DURUMKODU
    LEFT JOIN ADRES on Adres_ID = S.SevkAdres_FID
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_SIPARISDT.md`</small>

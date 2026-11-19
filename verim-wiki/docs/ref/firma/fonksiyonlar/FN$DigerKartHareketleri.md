# FN$DigerKartHareketleri

**Tür:** Inline Tablo Fonksiyonu · **Köken:** 🟦 Verim çekirdek · **Modül:** [Cari Hesap / Adres / Plasiyer / Risk](../moduller/cari.md) · **Belge durumu:** ✏️ taslak

> Bir İndirim/Masraf/Hizmet kartının fatura ve stok fişi satırlarındaki hareketleri.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@digerid` | int |  |

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `FisDT_ID` | int |  |  |
| 2 | `Fis_FID` | int | ✓ |  |
| 3 | `Irsaliye_FID` | int | ✓ |  |
| 4 | `FaturaDT_FID` | int | ✓ |  |
| 5 | `StokKart_FID` | int | ✓ |  |
| 6 | `CariKart_FID` | int | ✓ |  |
| 7 | `Karsiislem_FID` | int | ✓ |  |
| 8 | `Depolar_FID` | int | ✓ |  |
| 9 | `Depolar_FID2` | int | ✓ |  |
| 10 | `ISLEMTARIHI` | datetime | ✓ |  |
| 11 | `ACIKLAMA` | varchar(100) | ✓ |  |
| 12 | `GIRENMIKTAR` | decimal(18,6) | ✓ |  |
| 13 | `CIKANMIKTAR` | decimal(18,6) | ✓ |  |
| 14 | `MIKTARI` | decimal(18,6) | ✓ |  |
| 15 | `REFBIRIMI` | varchar(10) | ✓ |  |
| 16 | `REFCARP` | decimal(18,6) | ✓ |  |
| 17 | `BIRIMI` | varchar(10) | ✓ |  |
| 18 | `BIRIMFIYAT` | decimal(18,6) | ✓ |  |
| 19 | `IND` | decimal(18,6) | ✓ |  |
| 20 | `IND2` | decimal(18,6) | ✓ |  |
| 21 | `IND3` | decimal(18,6) | ✓ |  |
| 22 | `IND4` | decimal(18,6) | ✓ |  |
| 23 | `PARABIRIMI` | varchar(5) | ✓ |  |
| 24 | `TOPLAM` | decimal(18,6) | ✓ |  |
| 25 | `OZELKOD` | varchar(30) | ✓ |  |
| 26 | `FATURANO` | varchar(20) | ✓ |  |
| 27 | `DVZBIRIMFIYAT` | decimal(18,6) | ✓ |  |
| 28 | `STOKDOVIZEDERI` | decimal(18,6) | ✓ |  |
| 29 | `SEVKTARIHI` | datetime | ✓ |  |
| 30 | `BIRIMMALIYET` | decimal(18,6) | ✓ |  |
| 31 | `TOPLAMMALIYET` | decimal(18,6) | ✓ |  |
| 32 | `IRSALIYETARIHI` | datetime | ✓ |  |
| 33 | `KODU` | varchar(30) | ✓ |  |
| 34 | `KALAN` | decimal(18,6) | ✓ |  |
| 35 | `DVZBIRIMMALIYETI` | decimal(18,6) | ✓ |  |
| 36 | `DVZTOPLAMMALIYET` | decimal(18,6) | ✓ |  |
| 37 | `OZELKOD2` | varchar(20) | ✓ |  |
| 38 | `BARKOD` | varchar(30) | ✓ |  |
| 39 | `KDVSIZTOPLAM` | decimal(18,6) | ✓ |  |
| 40 | `IndMasHiz_FID` | int | ✓ |  |
| 41 | `INDTL` | decimal(18,6) | ✓ |  |
| 42 | `ALTIND` | decimal(18,6) | ✓ |  |
| 43 | `KDVTL` | decimal(18,6) | ✓ |  |
| 44 | `FISTURU` | int |  |  |
| 45 | `ANABIRIMFIYAT` | decimal(18,6) | ✓ |  |
| 46 | `SATIRKARORANI` | decimal(18,6) | ✓ |  |
| 47 | `Kalite` | decimal(18,6) | ✓ |  |
| 48 | `ISLEMTIPI` | varchar(30) | ✓ |  |
| 49 | `LOKASYON` | varchar(20) | ✓ |  |
| 50 | `KARSILOKASYON` | varchar(20) | ✓ |  |
| 51 | `CARIADI` | varchar(75) | ✓ |  |
| 52 | `EKFIYAT1` | decimal(18,6) | ✓ |  |
| 53 | `EKFIYAT2` | decimal(18,6) | ✓ |  |
| 54 | `EKACIKLAMA` | varchar(60) | ✓ |  |
| 55 | `OZELKOD3` | varchar(20) | ✓ |  |
| 56 | `EKALAN` | varchar(25) | ✓ |  |
| 57 | `Seriler_FID` | int | ✓ |  |
| 58 | `ISLEMKODU` | varchar(25) | ✓ |  |
| 59 | `SevkAdres_FID` | int | ✓ |  |
| 60 | `SATICI` | varchar(30) | ✓ |  |
| 61 | `DONEM` | nvarchar(61) | ✓ |  |
| 62 | `CARIKODU` | varchar(20) | ✓ |  |
| 63 | `BELGENO` | varchar(20) | ✓ |  |
| 64 | `TURU` | varchar(10) | ✓ |  |
| 65 | `KdvDurumKodu` | varchar(20) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [FATURA](../tablolar/FATURA.md) — kolonlar: `BELGENO, Fatura_ID, KdvDurumKodu, Plasiyer_FID, SevkAdres_FID`
- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `ACIKLAMA, ALTIND, ANABIRIMFIYAT, BARKOD, BIRIMFIYAT, BIRIMI, BIRIMMALIYET, CARIADI, CARIKODU, CIKANMIKTAR, CariKart_FID, DVZBIRIMFIYAT, DVZBIRIMMALIYETI, DVZTOPLAMMALIYET, Depolar_FID, Depolar_FID2, EKACIKLAMA, EKALAN, EKFIYAT1, EKFIYAT2, FATURANO, FaturaDT_FID, FaturaDT_ID, Fatura_FID, GIRENMIKTAR, IND, IND2, IND3, IND4, INDTL, IRSALIYETARIHI, ISLEMKODU, ISLEMTARIHI, IndMasHiz_FID, Irsaliye_FID, KALAN, KARSILOKASYON, KDVSIZTOPLAM, KDVTL, KODU` …
- [PLASIYER](../tablolar/PLASIYER.md) — kolonlar: `KISAADI, Plasiyer_ID`
- [STOKFISI](../tablolar/STOKFISI.md) — kolonlar: `BELGENO, KdvDurumKodu, Plasiyer_FID, SevkAdres_FID, StokFisi_ID`
- [STOKFISIDT](../tablolar/STOKFISIDT.md) — kolonlar: `ACIKLAMA, ALTIND, ANABIRIMFIYAT, BARKOD, BIRIMFIYAT, BIRIMI, BIRIMMALIYET, CARIADI, CARIKODU, CIKANMIKTAR, CariKart_FID, DVZBIRIMFIYAT, DVZBIRIMMALIYETI, DVZTOPLAMMALIYET, Depolar_FID, Depolar_FID2, EKACIKLAMA, EKALAN, EKFIYAT1, EKFIYAT2, FATURANO, GIRENMIKTAR, IND, IND2, IND3, IND4, INDTL, IRSALIYETARIHI, ISLEMKODU, ISLEMTARIHI, IndMasHiz_FID, KALAN, KARSILOKASYON, KDVSIZTOPLAM, KDVTL, KODU, LOKASYON, MIKTARI, OZELKOD, OZELKOD2` …

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:17 |
| Rest·Altın | restoran | A | 2026-11-14 17:28:43 |
| Sip·V1 | siparis | A | 2025-03-10 13:40:38 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:04 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:35 |
| Topt·V8 | toptan | A | 2025-09-24 10:01:02 |
| eTic·Adım | eticaret | A | 2026-11-17 17:47:40 |
| eTic·DBMob | eticaret | A | 2026-11-17 17:47:54 |
| Ürt·Elitra | uretim | A | 2026-11-17 17:47:47 |
| Ürt·Zelmira | uretim | A | 2026-11-17 17:47:49 |
| Ürt·Brango | uretim | A | 2026-10-08 10:59:41 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash d6df77c6d4)"

    ````sql
    
    
    
    CREATE FUNCTION [dbo].[FN$DigerKartHareketleri](@digerid INT)
    RETURNS TABLE
    AS
    RETURN
    
    SELECT  FaturaDT_ID AS FisDT_ID, Fatura_FID AS Fis_FID, Irsaliye_FID, FaturaDT_FID, StokKart_FID, FATURADT.CariKart_FID, SiparisDT_FID AS Karsiislem_FID,
            FATURADT.Depolar_FID, Depolar_FID2, ISLEMTARIHI, FATURADT.ACIKLAMA, GIRENMIKTAR, CIKANMIKTAR, MIKTARI, REFBIRIMI, REFCARP, BIRIMI, BIRIMFIYAT,IND,IND2,IND3,IND4,
            FATURADT.PARABIRIMI, FATURADT.TOPLAM, FATURADT.OZELKOD, FATURADT.FATURANO, DVZBIRIMFIYAT, STOKDOVIZEDERI, FATURADT.SEVKTARIHI, BIRIMMALIYET, TOPLAMMALIYET, IRSALIYETARIHI,
            KODU, KALAN, DVZBIRIMMALIYETI, DVZTOPLAMMALIYET, OZELKOD2, BARKOD, KDVSIZTOPLAM, FATURADT.IndMasHiz_FID,INDTL,ALTIND,KDVTL,FISTURU = 1,ANABIRIMFIYAT,SATIRKARORANI,Kalite,
            ISLEM.Aciklama AS ISLEMTIPI,LOKASYON, KARSILOKASYON, FATURADT.CARIADI, EKFIYAT1, EKFIYAT2, EKACIKLAMA, OZELKOD3, EKALAN, Seriler_FID, FATURADT.ISLEMKODU,FATURA.SevkAdres_FID,
    		PLASIYER.KISAADI as SATICI, (DATENAME(MM,IRSALIYETARIHI)+' '+DATENAME(YYYY,IRSALIYETARIHI))DONEM, FATURADT.CARIKODU,FATURA.BELGENO,TURU,FATURA.KdvDurumKodu
    FROM    FATURADT
    LEFT JOIN FATURA ON (FATURA.Fatura_ID=FATURADT.Fatura_FID)
    LEFT JOIN VerimSQL.dbo.ISLEMKODU ISLEM on ReferansAdi = FATURADT.IslemKodu
    LEFT JOIN PLASIYER on Plasiyer_ID = FATURA.Plasiyer_FID
    Where FATURADT.IndMasHiz_FID=@digerid
    UNION
    SELECT StokFisiDT_ID, STOKFISIDT.StokFisi_FID, STOKFISIDT.StokFisi_FID, StokFisiDT_FID, StokKart_FID, STOKFISIDT.CariKart_FID, SiparisDT_FID, STOKFISIDT.Depolar_FID,
    	   STOKFISIDT.Depolar_FID2, ISLEMTARIHI, STOKFISIDT.ACIKLAMA, GIRENMIKTAR, CIKANMIKTAR, MIKTARI, REFBIRIMI, REFCARP, BIRIMI, BIRIMFIYAT, IND,IND2,IND3,IND4,
    	   STOKFISIDT.PARABIRIMI, STOKFISIDT.TOPLAM, STOKFISIDT.OZELKOD, STOKFISIDT.FATURANO, DVZBIRIMFIYAT, STOKDOVIZEDERI, STOKFISIDT.SEVKTARIHI, BIRIMMALIYET, TOPLAMMALIYET, ISLEMTARIHI,
    	   KODU, KALAN, DVZBIRIMMALIYETI, DVZTOPLAMMALIYET, OZELKOD2, BARKOD, KDVSIZTOPLAM, STOKFISIDT.IndMasHiz_FID,INDTL,ALTIND,KDVTL,FISTURU = 2,ANABIRIMFIYAT,NULL,NULL,
           ISLEM.Aciklama AS ISLEMTIPI,LOKASYON, KARSILOKASYON, STOKFISIDT.CARIADI, EKFIYAT1, EKFIYAT2, EKACIKLAMA, OZELKOD3, EKALAN, Seriler_FID, STOKFISIDT.ISLEMKODU,STOKFISI.SevkAdres_FID,
    	   PLASIYER.KISAADI as SATICI, (DATENAME(MM,IRSALIYETARIHI)+ ' ' +DATENAME(YYYY,IRSALIYETARIHI))DONEM,STOKFISIDT.CARIKODU,STOKFISI.BELGENO,TURU,STOKFISI.KdvDurumKodu
    FROM   STOKFISIDT
    LEFT JOIN STOKFISI ON (STOKFISI.StokFisi_ID=STOKFISIDT.StokFisi_FID)
    LEFT JOIN VerimSQL.dbo.ISLEMKODU ISLEM on ReferansAdi = STOKFISIDT.IslemKodu
    LEFT JOIN PLASIYER on Plasiyer_ID = STOKFISI.Plasiyer_FID
    Where STOKFISIDT.IndMasHiz_FID=@digerid
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FN$DigerKartHareketleri.md`</small>

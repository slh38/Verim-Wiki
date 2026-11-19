# StokHareketleri

**Tür:** Inline Tablo Fonksiyonu · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> FN$StokHareketleri'nin eski/adı farklı kopyası (sadece Altıntabak).

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@stokid` | int |  |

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
| 40 | `TOTALSTOK` | decimal(18,6) | ✓ |  |
| 41 | `KALANTUTAR` | decimal(18,6) | ✓ |  |
| 42 | `IndMasHiz_FID` | int | ✓ |  |
| 43 | `INDTL` | decimal(18,6) | ✓ |  |
| 44 | `ALTIND` | decimal(18,6) | ✓ |  |
| 45 | `KDVTL` | decimal(18,6) | ✓ |  |
| 46 | `FISTURU` | int |  |  |
| 47 | `ANABIRIMFIYAT` | decimal(18,6) | ✓ |  |
| 48 | `SATIRKARORANI` | decimal(18,6) | ✓ |  |
| 49 | `Kalite` | decimal(18,6) | ✓ |  |
| 50 | `ISLEMTIPI` | varchar(30) | ✓ |  |
| 51 | `LOKASYON` | varchar(20) | ✓ |  |
| 52 | `KARSILOKASYON` | varchar(20) | ✓ |  |
| 53 | `CARIADI` | varchar(75) | ✓ |  |
| 54 | `EKFIYAT1` | decimal(18,6) | ✓ |  |
| 55 | `EKFIYAT2` | decimal(18,6) | ✓ |  |
| 56 | `EKACIKLAMA` | varchar(60) | ✓ |  |
| 57 | `OZELKOD3` | varchar(20) | ✓ |  |
| 58 | `EKALAN` | varchar(25) | ✓ |  |
| 59 | `Seriler_FID` | int | ✓ |  |
| 60 | `ISLEMKODU` | varchar(25) | ✓ |  |
| 61 | `SevkAdres_FID` | int | ✓ |  |
| 62 | `SATICI` | varchar(30) | ✓ |  |
| 63 | `DONEM` | nvarchar(61) | ✓ |  |
| 64 | `CARIKODU` | varchar(20) | ✓ |  |
| 65 | `BELGENO` | varchar(20) | ✓ |  |
| 66 | `TURU` | varchar(10) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [FATURA](../tablolar/FATURA.md)
- [FATURADT](../tablolar/FATURADT.md)
- [PLASIYER](../tablolar/PLASIYER.md)
- [STOKFISIDT](../tablolar/STOKFISIDT.md)

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | **yok** | |
| Rest·Altın | restoran | **yok** | |
| Sip·V1 | siparis | **yok** | |
| Rest·V2 | restoran | A | 2022-05-09 09:39:38 |
| Mezb·V3 | mezbaha | **yok** | |
| Topt·V8 | toptan | **yok** | |
| eTic·Adım | eticaret | **yok** | |
| eTic·DBMob | eticaret | **yok** | |
| Ürt·Elitra | uretim | **yok** | |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | **yok** | |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — Rest·V2  (hash 113f342bbd)"

    ````sql
    
    
    CREATE FUNCTION [StokHareketleri](@stokid INT)
    RETURNS TABLE
    AS
    RETURN
    
    SELECT     FaturaDT_ID AS FisDT_ID, Fatura_FID AS Fis_FID, Irsaliye_FID, FaturaDT_FID, StokKart_FID, FATURADT.CariKart_FID, SiparisDT_FID AS Karsiislem_FID,
                          FATURADT.Depolar_FID, Depolar_FID2, ISLEMTARIHI, FATURADT.ACIKLAMA, GIRENMIKTAR, CIKANMIKTAR, MIKTARI, REFBIRIMI, REFCARP, BIRIMI, BIRIMFIYAT,IND,IND2,IND3,IND4,
                          FATURADT.PARABIRIMI, FATURADT.TOPLAM, FATURADT.OZELKOD, FATURADT.FATURANO, DVZBIRIMFIYAT, STOKDOVIZEDERI, FATURADT.SEVKTARIHI, BIRIMMALIYET, TOPLAMMALIYET, IRSALIYETARIHI,
                          KODU, KALAN, DVZBIRIMMALIYETI, DVZTOPLAMMALIYET, OZELKOD2, BARKOD, KDVSIZTOPLAM, TOTALSTOK,KALANTUTAR,IndMasHiz_FID,INDTL,ALTIND,KDVTL,FISTURU = 1,ANABIRIMFIYAT,SATIRKARORANI,Kalite,
                              (SELECT     Aciklama
                                FROM          VerimSQL.dbo.ISLEMKODU
                                WHERE      (ReferansAdi = dbo.FATURADT.IslemKodu)) AS ISLEMTIPI, LOKASYON, KARSILOKASYON, CARIADI, EKFIYAT1, EKFIYAT2, EKACIKLAMA,
                          OZELKOD3, EKALAN, Seriler_FID, FATURADT.ISLEMKODU,FATURA.SevkAdres_FID,(SELECT     KISAADI
                                FROM          dbo.PLASIYER
                                WHERE      (Plasiyer_ID = FATURA.Plasiyer_FID)) AS SATICI,
                          (DATENAME(MM,IRSALIYETARIHI)+' '+DATENAME(YYYY,IRSALIYETARIHI))DONEM,CARIKODU,FATURA.BELGENO,TURU
    FROM         FATURADT
    LEFT JOIN FATURA ON (FATURA.Fatura_ID=FATURADT.Fatura_FID)
    Where StokKart_FID=@stokid
    UNION
    SELECT     StokFisiDT_ID, StokFisi_FID, StokFisi_FID, StokFisiDT_FID, StokKart_FID, STOKFISIDT.CariKart_FID, SiparisDT_FID, STOKFISIDT.Depolar_FID, Depolar_FID2, ISLEMTARIHI,
                          STOKFISIDT.ACIKLAMA, GIRENMIKTAR, CIKANMIKTAR, MIKTARI, REFBIRIMI, REFCARP, BIRIMI, BIRIMFIYAT, IND,IND2,IND3,IND4, STOKFISIDT.PARABIRIMI, STOKFISIDT.TOPLAM, STOKFISIDT.OZELKOD, STOKFISIDT.FATURANO,
                          DVZBIRIMFIYAT, STOKDOVIZEDERI, STOKFISIDT.SEVKTARIHI, BIRIMMALIYET, TOPLAMMALIYET, ISLEMTARIHI, KODU, KALAN, DVZBIRIMMALIYETI,
                          DVZTOPLAMMALIYET, OZELKOD2, BARKOD, KDVSIZTOPLAM, TOTALSTOK,KALANTUTAR,IndMasHiz_FID,INDTL,ALTIND,KDVTL,FISTURU = 2,ANABIRIMFIYAT,NULL,NULL,
                              (SELECT     Aciklama
                                FROM          VerimSQL.dbo.ISLEMKODU
                                WHERE      (ReferansAdi = dbo.STOKFISIDT.IslemKodu)) AS ISLEMTIPI, LOKASYON, KARSILOKASYON, CARIADI, EKFIYAT1, EKFIYAT2, EKACIKLAMA,
                          OZELKOD3, EKALAN, Seriler_FID, STOKFISIDT.ISLEMKODU,FATURA.SevkAdres_FID,(SELECT     KISAADI
                                FROM          dbo.PLASIYER
                                WHERE      (Plasiyer_ID = FATURA.Plasiyer_FID)) AS SATICI,
                          (DATENAME(MM,IRSALIYETARIHI)+ ' ' +DATENAME(YYYY,IRSALIYETARIHI))DONEM,CARIKODU,FATURA.BELGENO,TURU
    FROM         STOKFISIDT
    LEFT JOIN FATURA ON (FATURA.Fatura_ID=STOKFISIDT.Fatura_FID)
    Where StokKart_FID=@stokid
    
    
    
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/StokHareketleri.md`</small>

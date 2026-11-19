# View_STOKHAREKETLERI

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Tüm stok hareketleri — fatura/irsaliye satırları (FATURADT) ile stok fişi satırları (STOKFISIDT) birleşik; cari, plasiyer, özel kod ve işlem açıklamasıyla. Stok raporlarının ana kaynağı.

## Açıklama

`FATURADT ⋈ FATURA` (+ CARIKART, ADRES, PLASIYER, OZELLIST) **UNION** `STOKFISIDT ⋈ STOKFISI`. Ortak kolonlar: `FisDT_ID`, `Fis_FID`, `Irsaliye_FID`, `StokKart_FID`, `CariKart_FID`, `Depolar_FID`, `ISLEMTARIHI`, `GIRENMIKTAR`, `CIKANMIKTAR`, `MIKTARI`, `BIRIMI`, maliyet ve fiyat alanları, `ISLEMKODU`, `ISLEMTIPI` (VerimSQL.ISLEMKODU).

Hafif sürümü: `View_STOKHAREKETLERI_KISA` (sadece miktar/depo/işlem kodu). Tek stok için: `FN$StokHareketleri(@stokid)`. Toplamlar: `View_StokToplamlari` (depo transferi hariç), depo bazında: `View_STOKOZET`, `FN$StokHH(@depo)`, `View_StokDevir`.

GeraPOSWeb `VStokHareketleriController` bu view'ı kullanıyor.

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
| 19 | `PARABIRIMI` | varchar(5) | ✓ |  |
| 20 | `TOPLAM` | decimal(18,6) | ✓ |  |
| 21 | `OZELKOD` | varchar(30) | ✓ |  |
| 22 | `FATURANO` | varchar(20) | ✓ |  |
| 23 | `DVZBIRIMFIYAT` | decimal(18,6) | ✓ |  |
| 24 | `STOKDOVIZEDERI` | decimal(18,6) | ✓ |  |
| 25 | `SEVKTARIHI` | datetime | ✓ |  |
| 26 | `BIRIMMALIYET` | decimal(18,6) | ✓ |  |
| 27 | `TOPLAMMALIYET` | decimal(18,6) | ✓ |  |
| 28 | `IRSALIYETARIHI` | datetime | ✓ |  |
| 29 | `KODU` | varchar(30) | ✓ |  |
| 30 | `KALAN` | decimal(18,6) | ✓ |  |
| 31 | `DVZBIRIMMALIYETI` | decimal(18,6) | ✓ |  |
| 32 | `DVZTOPLAMMALIYET` | decimal(18,6) | ✓ |  |
| 33 | `OZELKOD2` | varchar(20) | ✓ |  |
| 34 | `SATIR` | varchar(8) | ✓ |  |
| 35 | `BARKOD` | varchar(30) | ✓ |  |
| 36 | `KDVSIZTOPLAM` | decimal(18,6) | ✓ |  |
| 37 | `TOTALSTOK` | decimal(18,6) | ✓ |  |
| 38 | `KALANTUTAR` | decimal(18,6) | ✓ |  |
| 39 | `IndMasHiz_FID` | int | ✓ |  |
| 40 | `INDTL` | decimal(18,6) | ✓ |  |
| 41 | `ALTIND` | decimal(18,6) | ✓ |  |
| 42 | `KDVTL` | decimal(18,6) | ✓ |  |
| 43 | `FISTURU` | int |  |  |
| 44 | `ANABIRIMFIYAT` | decimal(18,6) | ✓ |  |
| 45 | `SATIRKARORANI` | decimal(18,6) | ✓ |  |
| 46 | `LOKASYON` | varchar(20) | ✓ |  |
| 47 | `KARSILOKASYON` | varchar(20) | ✓ |  |
| 48 | `CARIADI` | varchar(75) | ✓ |  |
| 49 | `EKFIYAT1` | decimal(18,6) | ✓ |  |
| 50 | `EKFIYAT2` | decimal(18,6) | ✓ |  |
| 51 | `EKACIKLAMA` | varchar(60) | ✓ |  |
| 52 | `OZELKOD3` | varchar(20) | ✓ |  |
| 53 | `SevkAdresAdi` | varchar(75) | ✓ |  |
| 54 | `EKALAN` | varchar(25) | ✓ |  |
| 55 | `Seriler_FID` | int | ✓ |  |
| 56 | `ISLEMKODU` | varchar(25) | ✓ |  |
| 57 | `SevkAdres_FID` | int | ✓ |  |
| 58 | `CariOzelkod1` | varchar(50) | ✓ |  |
| 59 | `StokGrubu` | varchar(50) | ✓ |  |
| 60 | `DONEM` | nvarchar(61) | ✓ |  |
| 61 | `CARIKODU` | varchar(20) | ✓ |  |
| 62 | `BELGENO` | varchar(20) | ✓ |  |
| 63 | `TURU` | varchar(10) | ✓ |  |
| 64 | `KonsinyeFaturaDT_FID` | int | ✓ |  |
| 65 | `STOKDOVIZI` | varchar(10) | ✓ |  |
| 66 | `ISLEMKURU` | decimal(18,6) | ✓ |  |
| 67 | `ISLEMTIPI` | varchar(30) | ✓ |  |
| 68 | `SATICI` | varchar(30) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [ADRES](../tablolar/ADRES.md) — kolonlar: `ADRESADI, Adres_ID`
- [CARIKART](../tablolar/CARIKART.md) — kolonlar: `CariKart_ID, OzelKod1_FID`
- [FATURA](../tablolar/FATURA.md) — kolonlar: `BELGENO, CariKart_FID, Fatura_ID, ISLEMKURU, Plasiyer_FID, SevkAdres_FID`
- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `ACIKLAMA, ALTIND, ANABIRIMFIYAT, BARKOD, BIRIMFIYAT, BIRIMI, BIRIMMALIYET, CARIADI, CARIKODU, CIKANMIKTAR, CariKart_FID, DVZBIRIMFIYAT, DVZBIRIMMALIYETI, DVZTOPLAMMALIYET, Depolar_FID, Depolar_FID2, EKACIKLAMA, EKALAN, EKFIYAT1, EKFIYAT2, FATURANO, FaturaDT_FID, FaturaDT_ID, Fatura_FID, GIRENMIKTAR, INDTL, IRSALIYETARIHI, ISLEMKODU, ISLEMTARIHI, IndMasHiz_FID, Irsaliye_FID, KALAN, KALANTUTAR, KARSILOKASYON, KDVSIZTOPLAM, KDVTL, KODU, KonsinyeFaturaDT_FID, LOKASYON, MIKTARI` …
- [OZELLIST](../tablolar/OZELLIST.md) — kolonlar: `OZELKOD, OzelList_ID`
- [PLASIYER](../tablolar/PLASIYER.md) — kolonlar: `KISAADI, Plasiyer_ID`
- [STOKFISI](../tablolar/STOKFISI.md) — kolonlar: `BELGENO, ISLEMKURU, Plasiyer_FID, SevkAdres_FID, StokFisi_ID`
- [STOKFISIDT](../tablolar/STOKFISIDT.md) — kolonlar: `ACIKLAMA, ALTIND, ANABIRIMFIYAT, BARKOD, BIRIMFIYAT, BIRIMI, BIRIMMALIYET, CARIADI, CARIKODU, CIKANMIKTAR, CariKart_FID, DVZBIRIMFIYAT, DVZBIRIMMALIYETI, DVZTOPLAMMALIYET, Depolar_FID, Depolar_FID2, EKACIKLAMA, EKALAN, EKFIYAT1, EKFIYAT2, FATURANO, GIRENMIKTAR, INDTL, IRSALIYETARIHI, ISLEMKODU, ISLEMTARIHI, IndMasHiz_FID, KALAN, KALANTUTAR, KARSILOKASYON, KDVSIZTOPLAM, KDVTL, KODU, LOKASYON, MIKTARI, OZELKOD, OZELKOD2, OZELKOD3, PARABIRIMI, REFBIRIMI` …
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `StokGrubu_FID, StokKart_ID`

## Çağırdığı prosedür / fonksiyonlar

—

## Bu nesneyi kullananlar

[FN$AylikAlis](../fonksiyonlar/FN$AylikAlis.md), [FN$AylikKarlilik](../fonksiyonlar/FN$AylikKarlilik.md), [FN$GunlukKarlilik](../fonksiyonlar/FN$GunlukKarlilik.md), [FN$MasrafHareketOzeti](../fonksiyonlar/FN$MasrafHareketOzeti.md), [FN$OrtMaliyetAl](../fonksiyonlar/FN$OrtMaliyetAl.md), [FN$StokGrubunaHareketOzeti](../fonksiyonlar/FN$StokGrubunaHareketOzeti.md), [Stok_Fifo](../fonksiyonlar/Stok_Fifo.md), [View_StokDevir](../viewler/View_StokDevir.md), [__DepolarinStokMevcuduRezervli](../fonksiyonlar/__DepolarinStokMevcuduRezervli.md), [__GeraPOSStokGetir](../prosedurler/__GeraPOSStokGetir.md), [__GeraPOSStokGetirAlisFiyati](../prosedurler/__GeraPOSStokGetirAlisFiyati.md), [__sonHareketAl](../prosedurler/__sonHareketAl.md), [__SonHareketEderiAl](../fonksiyonlar/__SonHareketEderiAl.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:12 |
| Rest·Altın | restoran | A | 2025-12-20 16:12:21 |
| Sip·V1 | siparis | A | 2025-03-10 13:40:36 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:03 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:33 |
| Topt·V8 | toptan | A | 2025-09-24 10:01:02 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:37 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:44 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:19 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:11 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:23 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 842c463b93)"

    ````sql
    
    
    
    
    CREATE VIEW [dbo].[View_STOKHAREKETLERI]
    AS
    SELECT     FaturaDT_ID AS FisDT_ID, Fatura_FID AS Fis_FID, Irsaliye_FID, FaturaDT_FID, StokKart_FID, FD.CariKart_FID, SiparisDT_FID AS Karsiislem_FID,
                          FD.Depolar_FID, Depolar_FID2, ISLEMTARIHI, FD.ACIKLAMA, GIRENMIKTAR, CIKANMIKTAR, MIKTARI, REFBIRIMI, REFCARP, BIRIMI, BIRIMFIYAT,
                          FD.PARABIRIMI, FD.TOPLAM, FD.OZELKOD, FD.FATURANO, DVZBIRIMFIYAT, STOKDOVIZEDERI, FD.SEVKTARIHI,
                          BIRIMMALIYET, TOPLAMMALIYET, IRSALIYETARIHI, KODU, KALAN, DVZBIRIMMALIYETI, DVZTOPLAMMALIYET, FD.OZELKOD2, SATIR, BARKOD, KDVSIZTOPLAM,
                          TOTALSTOK, KALANTUTAR, FD.IndMasHiz_FID, INDTL, ALTIND, KDVTL, FISTURU = 1, ANABIRIMFIYAT, SATIRKARORANI,
                          LOKASYON, KARSILOKASYON, FD.CARIADI, EKFIYAT1, EKFIYAT2, EKACIKLAMA, FD.OZELKOD3, ADRES.ADRESADI as SevkAdresAdi,
                          EKALAN, Seriler_FID, FD.ISLEMKODU, F.SevkAdres_FID,O1.OZELKOD as CariOzelkod1,O2.OZELKOD AS StokGrubu,
                          (DATENAME(MM, IRSALIYETARIHI) + ' ' + DATENAME(YYYY, IRSALIYETARIHI)) DONEM,
                          FD.CARIKODU, F.BELGENO,FD.TURU,KonsinyeFaturaDT_FID,STOKDOVIZI,F.ISLEMKURU, ISL.Aciklama AS ISLEMTIPI,P.KISAADI AS SATICI
    
    FROM FATURADT FD
    LEFT JOIN FATURA F ON (Fatura_ID = FD.Fatura_FID)
    LEFT JOIN VerimSQL.dbo.ISLEMKODU ISL ON ReferansAdi = FD.IslemKodu
    LEFT JOIN dbo.PLASIYER P ON Plasiyer_ID = F.Plasiyer_FID
    LEFT JOIN ADRES ON Adres_ID = F.SevkAdres_FID
    LEFT JOIN CARIKART C ON CariKart_ID = F.CariKart_FID
    LEFT JOIN OZELLIST O1 ON O1.OzelList_ID = C.OzelKod1_FID
    LEFT JOIN STOKKART S ON StokKart_ID = FD.StokKart_FID
    LEFT JOIN OZELLIST O2 ON O2.OzelList_ID = S.StokGrubu_FID
    UNION
    SELECT     StokFisiDT_ID, SFD.StokFisi_FID, SFD.StokFisi_FID, StokFisiDT_FID, StokKart_FID, SFD.CariKart_FID, SiparisDT_FID, SFD.Depolar_FID,SFD.Depolar_FID2,
                          ISLEMTARIHI, SFD.ACIKLAMA, GIRENMIKTAR, CIKANMIKTAR, MIKTARI, REFBIRIMI, REFCARP, BIRIMI, BIRIMFIYAT, SFD.PARABIRIMI,
                          SFD.TOPLAM, SFD.OZELKOD, SFD.FATURANO, DVZBIRIMFIYAT, STOKDOVIZEDERI, SFD.SEVKTARIHI, BIRIMMALIYET,
                          TOPLAMMALIYET, ISLEMTARIHI, KODU, KALAN, DVZBIRIMMALIYETI, DVZTOPLAMMALIYET, OZELKOD2, SATIR, BARKOD, KDVSIZTOPLAM, TOTALSTOK,
                          KALANTUTAR, IndMasHiz_FID, INDTL, ALTIND, KDVTL, FISTURU = 2, ANABIRIMFIYAT, NULL,
                          LOKASYON, KARSILOKASYON, SFD.CARIADI, EKFIYAT1, EKFIYAT2, EKACIKLAMA, OZELKOD3, NULL,
                          EKALAN, Seriler_FID, SFD.ISLEMKODU, SF.SevkAdres_FID,NULL,NULL,
                          (DATENAME(MM, IRSALIYETARIHI) + ' ' + DATENAME(YYYY, IRSALIYETARIHI)) DONEM,
                          SFD.CARIKODU, SF.BELGENO,TURU,NULL,STOKDOVIZI,SF.ISLEMKURU, ISL2.Aciklama AS ISLEMTIPI,P2.KISAADI AS SATICI
    FROM STOKFISIDT SFD
    LEFT JOIN STOKFISI SF ON (Stokfisi_ID = SFD.Stokfisi_FID)
    LEFT JOIN VerimSQL.dbo.ISLEMKODU ISL2 ON ReferansAdi = SFD.IslemKodu
    LEFT JOIN dbo.PLASIYER P2 ON Plasiyer_ID = SF.Plasiyer_FID
    
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_STOKHAREKETLERI.md`</small>

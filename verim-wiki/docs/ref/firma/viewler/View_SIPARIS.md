# View_SIPARIS

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sipariş / Teklif / Rezerv](../moduller/siparis.md) · **Belge durumu:** ✏️ taslak

> Sipariş listesi ekranı — SIPARIS + özel kod, plasiyer, işlem açıklaması.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `Siparis_ID` | int |  |  |
| 2 | `SevkAdres_FID` | int | ✓ |  |
| 3 | `Plasiyer_FID` | int | ✓ |  |
| 4 | `CariKart_FID` | int | ✓ |  |
| 5 | `SIPARISNO` | varchar(20) | ✓ |  |
| 6 | `TedarikNo` | varchar(20) | ✓ |  |
| 7 | `TARIH` | datetime | ✓ |  |
| 8 | `DONEM` | varchar(10) | ✓ |  |
| 9 | `HESAPKODU` | varchar(20) | ✓ |  |
| 10 | `HESAPADI` | varchar(75) | ✓ |  |
| 11 | `BELGENO` | varchar(20) | ✓ |  |
| 12 | `ACIKLAMA` | varchar(100) | ✓ |  |
| 13 | `INDIRIM` | decimal(18,6) | ✓ |  |
| 14 | `TOPLAM` | decimal(18,6) | ✓ |  |
| 15 | `NETBORC` | decimal(18,6) | ✓ |  |
| 16 | `NETALACAK` | decimal(18,6) | ✓ |  |
| 17 | `PARABIRIMI` | varchar(5) | ✓ |  |
| 18 | `ISLEMKURU` | decimal(18,6) | ✓ |  |
| 19 | `CARIKURU` | decimal(18,6) | ✓ |  |
| 20 | `TLBORC` | decimal(18,6) | ✓ |  |
| 21 | `TLALACAK` | decimal(18,6) | ✓ |  |
| 22 | `DOVIZBORC` | decimal(18,6) | ✓ |  |
| 23 | `DOVIZALACAK` | decimal(18,6) | ✓ |  |
| 24 | `CARIDOVIZI` | varchar(5) | ✓ |  |
| 25 | `KDV` | decimal(18,6) | ✓ |  |
| 26 | `KDVDAHIL` | varchar(5) | ✓ |  |
| 27 | `TESLIMTARIHI` | datetime | ✓ |  |
| 28 | `ACIKLAMA2` | varchar(100) | ✓ |  |
| 29 | `Tevk_Payi` | decimal(18,6) | ✓ |  |
| 30 | `Tevk_Paydasi` | decimal(18,6) | ✓ |  |
| 31 | `TevkifatKodu` | varchar(10) | ✓ |  |
| 32 | `ACIKLAMA3` | varchar(100) | ✓ |  |
| 33 | `OTV` | decimal(18,6) | ✓ |  |
| 34 | `MASRAF` | decimal(18,6) | ✓ |  |
| 35 | `TEVKIFAT_KDVSI` | decimal(18,6) | ✓ |  |
| 36 | `TEVKIFAT` | bit | ✓ |  |
| 37 | `SAAT` | time | ✓ |  |
| 38 | `ASAMADURUMU` | varchar(30) | ✓ |  |
| 39 | `VADESI` | datetime | ✓ |  |
| 40 | `ISLEMKODU` | varchar(25) | ✓ |  |
| 41 | `DONEMNO` | varchar(10) | ✓ |  |
| 42 | `URTGRUBU` | varchar(20) | ✓ |  |
| 43 | `URTOZELKODU` | varchar(20) | ✓ |  |
| 44 | `ONAY` | varchar(1) |  |  |
| 45 | `SabitKur` | bit | ✓ |  |
| 46 | `MagazaMaili` | varchar(50) | ✓ |  |
| 47 | `Depolar_FID` | int | ✓ |  |
| 48 | `DURUMKODU` | varchar(25) | ✓ |  |
| 49 | `KdvDurumKodu` | varchar(20) | ✓ |  |
| 50 | `OzelKod_FID` | int | ✓ |  |
| 51 | `OzelKod2_FID` | int | ✓ |  |
| 52 | `OzelKod3_FID` | int | ✓ |  |
| 53 | `ToplamMiktar` | decimal(18,6) | ✓ |  |
| 54 | `ToplamReferansMiktar` | decimal(18,6) | ✓ |  |
| 55 | `WebSiparis_ID` | int | ✓ |  |
| 56 | `FaturaAdres_FID` | int | ✓ |  |
| 57 | `GC_Tipi` | smallint | ✓ |  |
| 58 | `TeklifDurumu` | bit | ✓ |  |
| 59 | `TeslimGun` | smallint | ✓ |  |
| 60 | `Sube_FID` | int | ✓ |  |
| 61 | `DURUMU` | varchar(30) | ✓ |  |
| 62 | `OZELKOD` | varchar(50) |  |  |
| 63 | `SATICIADI` | varchar(30) | ✓ |  |
| 64 | `ISLEMTIPI` | varchar(30) | ✓ |  |
| 65 | `Siparis_FID` | int | ✓ |  |
| 66 | `ADRESADI` | varchar(75) | ✓ |  |
| 67 | `SECIM` | bit | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [ADRES](../tablolar/ADRES.md) — kolonlar: `ADRESADI, Adres_ID`
- [OZELLIST](../tablolar/OZELLIST.md) — kolonlar: `OZELKOD, OzelList_ID`
- [PLASIYER](../tablolar/PLASIYER.md) — kolonlar: `KISAADI, Plasiyer_ID`
- [SIPARIS](../tablolar/SIPARIS.md) — kolonlar: `ACIKLAMA, ACIKLAMA2, ACIKLAMA3, ASAMADURUMU, BELGENO, CARIDOVIZI, CARIKURU, CariKart_FID, DONEM, DONEMNO, DOVIZALACAK, DOVIZBORC, DURUMKODU, Depolar_FID, FaturaAdres_FID, GC_Tipi, HESAPADI, HESAPKODU, INDIRIM, ISLEMKODU, ISLEMKURU, KDV, KDVDAHIL, KdvDurumKodu, MASRAF, MagazaMaili, NETALACAK, NETBORC, ONAY, OTV, OzelKod2_FID, OzelKod3_FID, OzelKod_FID, PARABIRIMI, Plasiyer_FID, SAAT, SECIM, SIPARISNO, SabitKur, SevkAdres_FID` …

## Çağırdığı prosedür / fonksiyonlar

—

## Bu nesneyi kullananlar

[View_Siparis_UretimRecete](../viewler/View_Siparis_UretimRecete.md), [View_TABLODEGKISI](../viewler/View_TABLODEGKISI.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:11 |
| Rest·Altın | restoran | A | 2025-12-20 16:12:21 |
| Sip·V1 | siparis | A | 2025-08-16 15:38:02 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:03 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:33 |
| Topt·V8 | toptan | A | 2025-09-24 10:01:02 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:37 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:43 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:19 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:10 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:23 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 02b6e50566)"

    ````sql
    
    
    
    
    
    
    CREATE VIEW [dbo].[View_SIPARIS]
    AS
    SELECT Siparis_ID, SevkAdres_FID, Plasiyer_FID, SIPARIS.CariKart_FID, SIPARISNO, TedarikNo, TARIH, DONEM, HESAPKODU, HESAPADI, BELGENO, SIPARIS.ACIKLAMA, INDIRIM, TOPLAM, NETBORC,
           NETALACAK, PARABIRIMI, ISLEMKURU, CARIKURU, TLBORC, TLALACAK, DOVIZBORC, DOVIZALACAK, CARIDOVIZI, KDV, KDVDAHIL, TESLIMTARIHI, ACIKLAMA2, Tevk_Payi,Tevk_Paydasi,TevkifatKodu,
           ACIKLAMA3, OTV, MASRAF, TEVKIFAT_KDVSI, TEVKIFAT, SAAT, ASAMADURUMU, VADESI, SIPARIS.ISLEMKODU, DONEMNO, URTGRUBU, URTOZELKODU, ISNULL(ONAY,'')ONAY,SabitKur, MagazaMaili, SIPARIS.Depolar_FID,
           SIPARIS.DURUMKODU, KdvDurumKodu, SIPARIS.OzelKod_FID, SIPARIS.OzelKod2_FID, OzelKod3_FID, ToplamMiktar, ToplamReferansMiktar, SIPARIS.WebSiparis_ID, FaturaAdres_FID, GC_Tipi,
           TeklifDurumu, TeslimGun,Sube_FID, Islem1.Aciklama AS DURUMU, ISNULL(Ozelkod1.OZELKOD,'')OZELKOD, KISAADI AS SATICIADI, Islem2.Aciklama AS ISLEMTIPI, Siparis_FID,ADRES.ADRESADI,SIPARIS.SECIM
    FROM         dbo.SIPARIS
    LEFT JOIN ADRES on (ADRES.Adres_ID=SIPARIS.SevkAdres_FID)
    LEFT JOIN VerimSQL.dbo.ISLEMKODU Islem1 ON Islem1.ReferansAdi = dbo.SIPARIS.DURUMKODU
    LEFT JOIN dbo.OZELLIST Ozelkod1 ON Ozelkod1.OzelList_ID = dbo.SIPARIS.OzelKod_FID
    LEFT JOIN dbo.PLASIYER ON Plasiyer_ID = dbo.SIPARIS.Plasiyer_FID
    LEFT JOIN VerimSQL.dbo.ISLEMKODU Islem2 ON Islem2.ReferansAdi = dbo.SIPARIS.ISLEMKODU
    
    
    
    
    
    
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_SIPARIS.md`</small>

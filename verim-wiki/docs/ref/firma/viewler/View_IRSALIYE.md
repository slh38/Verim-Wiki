# View_IRSALIYE

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [İrsaliye](../moduller/irsaliye.md) · **Belge durumu:** ✏️ taslak

> İrsaliye listesi ekranı — IRSALIYE + özel kod, plasiyer, işlem açıklaması, kalite kontrol.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `Irsaliye_ID` | int |  |  |
| 2 | `Fatura_FID` | int | ✓ |  |
| 3 | `CariKart_FID` | int | ✓ |  |
| 4 | `Plasiyer_FID` | int | ✓ |  |
| 5 | `Fason_FID` | int | ✓ |  |
| 6 | `SevkAdres_FID` | int | ✓ |  |
| 7 | `IRSALIYENO` | varchar(25) | ✓ |  |
| 8 | `TARIH` | datetime | ✓ |  |
| 9 | `DONEM` | varchar(10) | ✓ |  |
| 10 | `HESAPKODU` | varchar(20) | ✓ |  |
| 11 | `BELGENO` | varchar(20) | ✓ |  |
| 12 | `KDV` | decimal(18,6) | ✓ |  |
| 13 | `ACIKLAMA` | varchar(100) | ✓ |  |
| 14 | `MASRAF` | decimal(18,6) | ✓ |  |
| 15 | `INDIRIM` | decimal(18,6) | ✓ |  |
| 16 | `TOPLAM` | decimal(18,6) | ✓ |  |
| 17 | `NETBORC` | decimal(18,6) | ✓ |  |
| 18 | `NETALACAK` | decimal(18,6) | ✓ |  |
| 19 | `PARABIRIMI` | varchar(5) | ✓ |  |
| 20 | `ISLEMKURU` | decimal(18,6) | ✓ |  |
| 21 | `CARIKURU` | decimal(18,6) | ✓ |  |
| 22 | `TLBORC` | decimal(18,6) | ✓ |  |
| 23 | `TLALACAK` | decimal(18,6) | ✓ |  |
| 24 | `DOVIZBORC` | decimal(18,6) | ✓ |  |
| 25 | `DOVIZALACAK` | decimal(18,6) | ✓ |  |
| 26 | `CARIDOVIZI` | varchar(5) | ✓ |  |
| 27 | `DRM` | varchar(2) | ✓ |  |
| 28 | `TEVKIFAT_KDVSI` | decimal(18,6) | ✓ |  |
| 29 | `TEVKIFAT` | bit | ✓ |  |
| 30 | `HESAPADI` | varchar(75) | ✓ |  |
| 31 | `SAAT` | time | ✓ |  |
| 32 | `ACIKLAMA2` | varchar(100) | ✓ |  |
| 33 | `ACIKLAMA3` | varchar(100) | ✓ |  |
| 34 | `ACIKLAMA4` | varchar(100) | ✓ |  |
| 35 | `OTV` | decimal(18,6) | ✓ |  |
| 36 | `SEVKTARIHI` | datetime | ✓ |  |
| 37 | `Depolar_FID` | smallint | ✓ |  |
| 38 | `VADESI` | datetime | ✓ |  |
| 39 | `HAREKETTURU` | smallint | ✓ |  |
| 40 | `ISLEMKODU` | varchar(25) | ✓ |  |
| 41 | `DONEMNO` | varchar(10) | ✓ |  |
| 42 | `ONAY` | varchar(1) |  |  |
| 43 | `KdvDurumKodu` | varchar(20) | ✓ |  |
| 44 | `OzelKod_FID` | int | ✓ |  |
| 45 | `ToplamMiktar` | decimal(18,6) | ✓ |  |
| 46 | `ToplamReferansMiktar` | decimal(18,6) | ✓ |  |
| 47 | `GC_Tipi` | smallint | ✓ |  |
| 48 | `SECIM` | bit | ✓ |  |
| 49 | `Sube_FID` | int | ✓ |  |
| 50 | `KDVDURUMU` | varchar(30) | ✓ |  |
| 51 | `ISLEMTIPI` | varchar(30) | ✓ |  |
| 52 | `OZELKOD` | varchar(50) | ✓ |  |
| 53 | `KISAADI` | varchar(30) | ✓ |  |
| 53 | `SevkEdilebilir` | bit | ✓ |  |
| 54 | `EIrsaliyeNo` | varchar(20) | ✓ |  |
| 55 | `EIrsaliyeDurumu` | varchar(40) | ✓ |  |
| 56 | `EIrsaliyeTipi` | varchar(20) | ✓ |  |
| 57 | `EIrsaliyeTuru` | varchar(20) | ✓ |  |
| 58 | `EIrsaliyeSenaryo` | varchar(10) | ✓ |  |
| 59 | `UUID` | varchar(50) | ✓ |  |
| 60 | `Aktarim` | varchar(1) |  |  |
| 61 | `Tevk_Payi` | decimal(18,6) | ✓ |  |
| 62 | `Tevk_Paydasi` | decimal(18,6) | ✓ |  |
| 63 | `TevkifatKodu` | varchar(10) | ✓ |  |
| 64 | `Iptal` | varchar(1) |  |  |
| 65 | `KaliteKontrol` | varchar(1) |  |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [IRSALIYE](../tablolar/IRSALIYE.md) — kolonlar: `ACIKLAMA, ACIKLAMA2, ACIKLAMA3, ACIKLAMA4, Aktarim, BELGENO, CARIDOVIZI, CARIKURU, CariKart_FID, DONEM, DONEMNO, DOVIZALACAK, DOVIZBORC, DRM, Depolar_FID, EIrsaliyeDurumu, EIrsaliyeNo, EIrsaliyeSenaryo, EIrsaliyeTipi, EIrsaliyeTuru, Fason_FID, Fatura_FID, GC_Tipi, HAREKETTURU, HESAPADI, HESAPKODU, INDIRIM, IRSALIYENO, ISLEMKODU, ISLEMKURU, Iptal, Irsaliye_ID, KDV, KdvDurumKodu, MASRAF, NETALACAK, NETBORC, ONAY, OTV, OzelKod_FID` …
- [KALITEKONTROL](../tablolar/KALITEKONTROL.md) — kolonlar: `Irsaliye_FID, KaliteKontrol_ID, KontrolEdildi`
- [OZELLIST](../tablolar/OZELLIST.md) — kolonlar: `OZELKOD, OzelList_ID`
- [PLASIYER](../tablolar/PLASIYER.md) — kolonlar: `KISAADI, Plasiyer_ID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:15 |
| Rest·Altın | restoran | B | 2026-11-04 15:32:28 |
| Sip·V1 | siparis | A | 2025-03-10 13:40:37 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:04 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:34 |
| Topt·V8 | toptan | A | 2025-09-24 10:01:02 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:39 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:46 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:20 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | B | 2026-11-11 10:37:03 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira  (hash b5499fd7ee)"

    ````sql
    
    
    
    
    
    
    
    CREATE VIEW [dbo].[View_IRSALIYE]
    AS
    SELECT Irsaliye_ID, Fatura_FID, dbo.IRSALIYE.CariKart_FID, Plasiyer_FID, Fason_FID, SevkAdres_FID, IRSALIYENO, TARIH, DONEM, HESAPKODU, BELGENO, KDV, dbo.IRSALIYE.ACIKLAMA, MASRAF,
           INDIRIM, TOPLAM, NETBORC, NETALACAK, PARABIRIMI, ISLEMKURU, CARIKURU, TLBORC, TLALACAK, DOVIZBORC, DOVIZALACAK, CARIDOVIZI, DRM, TEVKIFAT_KDVSI, TEVKIFAT, HESAPADI,
    	   SAAT, ACIKLAMA2, ACIKLAMA3, ACIKLAMA4, OTV, SEVKTARIHI, dbo.IRSALIYE.Depolar_FID, VADESI, HAREKETTURU, dbo.IRSALIYE.ISLEMKODU, DONEMNO, ISNULL(ONAY,'')ONAY, KdvDurumKodu,
    	   IRSALIYE.OzelKod_FID, ToplamMiktar, ToplamReferansMiktar, GC_Tipi, SECIM, Sube_FID,IS_KOD1.Aciklama as KDVDURUMU,IS_KOD2.Aciklama as ISLEMTIPI,O_KOD1.OZELKOD,
    	   PLS.KISAADI, EIrsaliyeNo,EIrsaliyeDurumu,EIrsaliyeTipi,EIrsaliyeTuru,EIrsaliyeSenaryo,UUID,(CASE Aktarim WHEN 1 THEN '+' ELSE '' END) AS Aktarim,Tevk_Payi,Tevk_Paydasi,TevkifatKodu,
    	   (CASE Iptal WHEN 1 THEN '+' ELSE '' END) AS Iptal,
    	   (Case when EXISTS (Select KaliteKontrol_ID from KALITEKONTROL Where Irsaliye_FID = Irsaliye_ID and KontrolEdildi = 1)
    		and not EXISTS (Select KaliteKontrol_ID from KALITEKONTROL Where Irsaliye_FID = Irsaliye_ID and KontrolEdildi = 0) then '+' else '' end) as KaliteKontrol
    FROM   dbo.IRSALIYE
    		LEFT JOIN VerimSQL.dbo.ISLEMKODU IS_KOD1
    		ON IS_KOD1.ReferansAdi = KdvDurumKodu
    		LEFT JOIN VerimSQL.dbo.ISLEMKODU IS_KOD2
    		ON IS_KOD2.ReferansAdi = dbo.IRSALIYE.ISLEMKODU
    		LEFT JOIN dbo.OZELLIST O_KOD1
    		ON OzelList_ID = dbo.IRSALIYE.OzelKod_FID
    		LEFT JOIN dbo.PLASIYER PLS
    		ON Plasiyer_ID = dbo.IRSALIYE.Plasiyer_FID
    
    
    
    
    
    
    ````

??? note "Sürüm B — Rest·Altın, Ürt·Brango  (hash f19249cd02)"

    ````sql
    
    
    
    
    
    
    
    
    CREATE VIEW [dbo].[View_IRSALIYE]
    AS
    SELECT Irsaliye_ID, Fatura_FID, dbo.IRSALIYE.CariKart_FID, Plasiyer_FID, Fason_FID, SevkAdres_FID, IRSALIYENO, TARIH, DONEM, HESAPKODU, BELGENO, KDV, dbo.IRSALIYE.ACIKLAMA, MASRAF,
           INDIRIM, TOPLAM, NETBORC, NETALACAK, PARABIRIMI, ISLEMKURU, CARIKURU, TLBORC, TLALACAK, DOVIZBORC, DOVIZALACAK, CARIDOVIZI, DRM, TEVKIFAT_KDVSI, TEVKIFAT, HESAPADI,
    	   SAAT, ACIKLAMA2, ACIKLAMA3, ACIKLAMA4, OTV, SEVKTARIHI, dbo.IRSALIYE.Depolar_FID, VADESI, HAREKETTURU, dbo.IRSALIYE.ISLEMKODU, DONEMNO, ISNULL(ONAY,'')ONAY, KdvDurumKodu,
    	   IRSALIYE.OzelKod_FID, ToplamMiktar, ToplamReferansMiktar, GC_Tipi, SECIM, Sube_FID,IS_KOD1.Aciklama as KDVDURUMU,IS_KOD2.Aciklama as ISLEMTIPI,O_KOD1.OZELKOD,SevkEdilebilir,
    	   PLS.KISAADI, EIrsaliyeNo,EIrsaliyeDurumu,EIrsaliyeTipi,EIrsaliyeTuru,EIrsaliyeSenaryo,UUID,(CASE Aktarim WHEN 1 THEN '+' ELSE '' END) AS Aktarim,Tevk_Payi,Tevk_Paydasi,TevkifatKodu,
    	   (CASE Iptal WHEN 1 THEN '+' ELSE '' END) AS Iptal,
    	   (Case when EXISTS (Select KaliteKontrol_ID from KALITEKONTROL Where Irsaliye_FID = Irsaliye_ID and KontrolEdildi = 1)
    		and not EXISTS (Select KaliteKontrol_ID from KALITEKONTROL Where Irsaliye_FID = Irsaliye_ID and KontrolEdildi = 0) then '+' else '' end) as KaliteKontrol
    FROM   dbo.IRSALIYE
    		LEFT JOIN VerimSQL.dbo.ISLEMKODU IS_KOD1
    		ON IS_KOD1.ReferansAdi = KdvDurumKodu
    		LEFT JOIN VerimSQL.dbo.ISLEMKODU IS_KOD2
    		ON IS_KOD2.ReferansAdi = dbo.IRSALIYE.ISLEMKODU
    		LEFT JOIN dbo.OZELLIST O_KOD1
    		ON OzelList_ID = dbo.IRSALIYE.OzelKod_FID
    		LEFT JOIN dbo.PLASIYER PLS
    		ON Plasiyer_ID = dbo.IRSALIYE.Plasiyer_FID
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_IRSALIYE.md`</small>

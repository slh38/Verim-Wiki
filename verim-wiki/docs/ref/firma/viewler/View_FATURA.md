# View_FATURA

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Fatura](../moduller/fatura.md) · **Belge durumu:** ✏️ taslak

> Fatura listesi ekranının view'ı — FATURA başlığını özel kod, plasiyer kısa adı ve işlem kodu açıklamasıyla birleştirir; iptal/aktarım/kapatma alanlarını gösterim için biçimler.

## Açıklama

## Birleştirmeler

- `OZELLIST` (FATURA.OzelKod_FID) → `OZELKOD`
- `PLASIYER` (Plasiyer_FID) → `SATICI` = PLASIYER.KISAADI
- **`VerimSQL.dbo.ISLEMKODU`** (ReferansAdi = FATURA.ISLEMKODU) → `ISLEMTIPI` = ISLEMKODU.Aciklama

## Hesaplanan alanlar

- `Iptal`, `Aktarim`: 1 ise `'+'`, değilse `''`
- `KAPATMA`: NULL ise `'-'`
- `ONAY`, `Muhasebe`: NULL ise `''`

## Sürümler

A: V21, V1, V2, V3, V8 · B: Altın (ek olarak `SevkEdilebilir` kolonu).

## Dikkat

View, sistem veritabanına **`VerimSQL` adıyla** sabit referans verir; firma DB'si ile VerimSQL aynı sunucuda olmalı ve sistem DB'si tam olarak `VerimSQL` adını taşımalıdır.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `Fatura_ID` | int |  |  |
| 2 | `SevkAdres_FID` | int | ✓ |  |
| 3 | `PerFatura_FID` | int | ✓ |  |
| 4 | `Plasiyer_FID` | int | ✓ |  |
| 5 | `CariKart_FID` | int | ✓ |  |
| 6 | `FATURANO` | varchar(20) | ✓ |  |
| 7 | `TARIH` | datetime | ✓ |  |
| 8 | `MASRAF` | decimal(18,6) | ✓ |  |
| 9 | `OzelKod_FID` | int | ✓ |  |
| 10 | `OTV` | decimal(18,6) | ✓ |  |
| 11 | `DONEM` | varchar(10) | ✓ |  |
| 12 | `HESAPKODU` | varchar(20) | ✓ |  |
| 13 | `BELGESERI` | varchar(5) | ✓ |  |
| 14 | `BELGENO` | varchar(20) | ✓ |  |
| 15 | `KDV` | decimal(18,6) | ✓ |  |
| 16 | `ACIKLAMA` | varchar(100) | ✓ |  |
| 17 | `INDIRIM` | decimal(18,6) | ✓ |  |
| 18 | `TOPLAM` | decimal(18,6) | ✓ |  |
| 19 | `NETBORC` | decimal(18,6) | ✓ |  |
| 20 | `NETALACAK` | decimal(18,6) | ✓ |  |
| 21 | `PARABIRIMI` | varchar(5) | ✓ |  |
| 22 | `HESAPADI` | varchar(75) | ✓ |  |
| 23 | `Depolar_FID` | smallint | ✓ |  |
| 24 | `ISLEMKURU` | decimal(18,6) | ✓ |  |
| 25 | `CARIKURU` | decimal(18,6) | ✓ |  |
| 26 | `TLBORC` | decimal(18,6) | ✓ |  |
| 27 | `TLALACAK` | decimal(18,6) | ✓ |  |
| 28 | `DOVIZBORC` | decimal(18,6) | ✓ |  |
| 29 | `DOVIZALACAK` | decimal(18,6) | ✓ |  |
| 30 | `VADESI` | datetime | ✓ |  |
| 31 | `SAAT` | time | ✓ |  |
| 32 | `YAZDIRMA` | smallint | ✓ |  |
| 33 | `SEVKTARIHI` | datetime | ✓ |  |
| 34 | `SATICIPRIMI` | decimal(18,6) | ✓ |  |
| 35 | `SECIM` | bit | ✓ |  |
| 36 | `FATURAMALIYETI` | decimal(18,6) | ✓ |  |
| 37 | `ARATOPLAM` | decimal(18,6) | ✓ |  |
| 38 | `OZELKOD` | varchar(50) | ✓ |  |
| 39 | `BakiyeBorc` | decimal(18,6) | ✓ |  |
| 40 | `BakiyeAlacak` | decimal(18,6) | ✓ |  |
| 41 | `EFaturaDurumu` | varchar(40) | ✓ |  |
| 42 | `EFaturaNO` | varchar(20) | ✓ |  |
| 43 | `KDVDAHIL` | varchar(5) | ✓ |  |
| 44 | `CARIDOVIZI` | varchar(5) | ✓ |  |
| 45 | `ISLEMKODU` | varchar(25) | ✓ |  |
| 45 | `SevkEdilebilir` | bit | ✓ |  |
| 46 | `DONEMNO` | varchar(10) | ✓ |  |
| 47 | `ONAY` | varchar(1) |  |  |
| 48 | `KdvDurumKodu` | varchar(20) | ✓ |  |
| 49 | `ToplamMiktar` | decimal(18,6) | ✓ |  |
| 50 | `ToplamReferansMiktar` | decimal(18,6) | ✓ |  |
| 51 | `Sube_FID` | int | ✓ |  |
| 52 | `Muhasebe` | varchar(2) |  |  |
| 53 | `Iptal` | varchar(1) |  |  |
| 54 | `Aktarim` | varchar(1) |  |  |
| 55 | `KAPATMA` | varchar(20) | ✓ |  |
| 56 | `ISLEMTIPI` | varchar(30) | ✓ |  |
| 57 | `SATICI` | varchar(30) | ✓ |  |
| 58 | `EFaturaSenaryo` | varchar(20) | ✓ |  |
| 59 | `TEVKIFAT_KDVSI` | decimal(18,6) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [FATURA](../tablolar/FATURA.md) — kolonlar: `ACIKLAMA, ARATOPLAM, Aktarim, BELGENO, BELGESERI, BakiyeAlacak, BakiyeBorc, CARIDOVIZI, CARIKURU, CariKart_FID, DONEM, DONEMNO, DOVIZALACAK, DOVIZBORC, Depolar_FID, EFaturaDurumu, EFaturaNO, EFaturaSenaryo, FATURAMALIYETI, FATURANO, Fatura_ID, HESAPADI, HESAPKODU, INDIRIM, ISLEMKODU, ISLEMKURU, Iptal, KAPATMA, KDV, KDVDAHIL, KdvDurumKodu, MASRAF, Muhasebe, NETALACAK, NETBORC, ONAY, OTV, OzelKod_FID, PARABIRIMI, PerFatura_FID` …
- [OZELLIST](../tablolar/OZELLIST.md) — kolonlar: `OZELKOD, OzelList_ID`
- [PLASIYER](../tablolar/PLASIYER.md) — kolonlar: `KISAADI, Plasiyer_ID`

## Çağırdığı prosedür / fonksiyonlar

—

## Bu nesneyi kullananlar

[FN$AylikAlis](../fonksiyonlar/FN$AylikAlis.md), [FN$AylikKarlilik](../fonksiyonlar/FN$AylikKarlilik.md), [View_BABS](../viewler/View_BABS.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:11 |
| Rest·Altın | restoran | B | 2026-11-04 15:32:28 |
| Sip·V1 | siparis | A | 2025-08-16 15:38:02 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:03 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:33 |
| Topt·V8 | toptan | A | 2025-09-24 10:01:02 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:37 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:43 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:19 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:11 |
| Ürt·Brango | uretim | B | 2026-11-11 10:37:03 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira  (hash e39c8cbdb6)"

    ````sql
    
    
    CREATE VIEW [dbo].[View_FATURA]
    AS
    SELECT	Fatura_ID, SevkAdres_FID, PerFatura_FID, FATURA.Plasiyer_FID, FATURA.CariKart_FID, FATURANO, TARIH,MASRAF, FATURA.OzelKod_FID, OTV,
    		DONEM, FATURA.HESAPKODU, BELGESERI, BELGENO, KDV, FATURA.ACIKLAMA, INDIRIM, TOPLAM, NETBORC, NETALACAK, PARABIRIMI, FATURA.HESAPADI, FATURA.Depolar_FID,
    		ISLEMKURU, CARIKURU, FATURA.TLBORC, FATURA.TLALACAK, DOVIZBORC, DOVIZALACAK, VADESI, SAAT, YAZDIRMA, SEVKTARIHI, SATICIPRIMI, FATURA.SECIM,
    		FATURAMALIYETI, ARATOPLAM, OZELLIST.OZELKOD, BakiyeBorc, BakiyeAlacak, EFaturaDurumu, EFaturaNO, KDVDAHIL, FATURA.CARIDOVIZI,
    		FATURA.ISLEMKODU, DONEMNO, ISNULL(FATURA.ONAY,'')ONAY, KdvDurumKodu, ToplamMiktar, ToplamReferansMiktar, Sube_FID, ISNULL(FATURA.Muhasebe,'')Muhasebe,
    	   (CASE Iptal WHEN 1 THEN '+' ELSE '' END) AS Iptal,
    	   (CASE Aktarim WHEN 1 THEN '+' ELSE '' END) AS Aktarim,
    	   (CASE WHEN FATURA.KAPATMA IS NULL THEN '-' ELSE FATURA.KAPATMA END) AS KAPATMA,
           ISL.Aciklama AS ISLEMTIPI, PLASIYER.KISAADI as SATICI, EFaturaSenaryo,TEVKIFAT_KDVSI
    FROM dbo.FATURA
    LEFT JOIN OZELLIST ON (OZELLIST.OZellist_ID=FATURA.Ozelkod_FID)
    LEFT JOIN PLASIYER ON (PLASIYER.Plasiyer_ID=FATURA.Plasiyer_FID)
    LEFT JOIN VerimSQL.Dbo.ISLEMKODU ISL ON (ISL.ReferansAdi=FATURA.ISLEMKODU)
    
    
    
    
    ````

??? note "Sürüm B — Rest·Altın, Ürt·Brango  (hash b1a91323af)"

    ````sql
    
    
    
    CREATE VIEW [dbo].[View_FATURA]
    AS
    SELECT	Fatura_ID, SevkAdres_FID, PerFatura_FID, FATURA.Plasiyer_FID, FATURA.CariKart_FID, FATURANO, TARIH,MASRAF, FATURA.OzelKod_FID, OTV,
    		DONEM, FATURA.HESAPKODU, BELGESERI, BELGENO, KDV, FATURA.ACIKLAMA, INDIRIM, TOPLAM, NETBORC, NETALACAK, PARABIRIMI, FATURA.HESAPADI, FATURA.Depolar_FID,
    		ISLEMKURU, CARIKURU, FATURA.TLBORC, FATURA.TLALACAK, DOVIZBORC, DOVIZALACAK, VADESI, SAAT, YAZDIRMA, SEVKTARIHI, SATICIPRIMI, FATURA.SECIM,
    		FATURAMALIYETI, ARATOPLAM, OZELLIST.OZELKOD, BakiyeBorc, BakiyeAlacak, EFaturaDurumu, EFaturaNO, KDVDAHIL, FATURA.CARIDOVIZI, SevkEdilebilir,
    		FATURA.ISLEMKODU, DONEMNO, ISNULL(FATURA.ONAY,'')ONAY, KdvDurumKodu, ToplamMiktar, ToplamReferansMiktar, Sube_FID, ISNULL(FATURA.Muhasebe,'')Muhasebe,
    	   (CASE Iptal WHEN 1 THEN '+' ELSE '' END) AS Iptal,
    	   (CASE Aktarim WHEN 1 THEN '+' ELSE '' END) AS Aktarim,
    	   (CASE WHEN FATURA.KAPATMA IS NULL THEN '-' ELSE FATURA.KAPATMA END) AS KAPATMA,
           ISL.Aciklama AS ISLEMTIPI, PLASIYER.KISAADI as SATICI, EFaturaSenaryo,TEVKIFAT_KDVSI
    FROM dbo.FATURA
    LEFT JOIN OZELLIST ON (OZELLIST.OZellist_ID=FATURA.Ozelkod_FID)
    LEFT JOIN PLASIYER ON (PLASIYER.Plasiyer_ID=FATURA.Plasiyer_FID)
    LEFT JOIN VerimSQL.Dbo.ISLEMKODU ISL ON (ISL.ReferansAdi=FATURA.ISLEMKODU)
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_FATURA.md`</small>

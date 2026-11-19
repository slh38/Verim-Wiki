# View_POSTAHSIL

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

> POS tahsilatları ve taksit satırları listesi.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `PosTahsil_ID` | int |  |  |
| 2 | `BankaKart_FID` | int | ✓ |  |
| 3 | `HESAPNO` | varchar(20) | ✓ |  |
| 4 | `BANKAHESAPADI` | varchar(50) | ✓ |  |
| 5 | `TARIH` | datetime | ✓ |  |
| 6 | `BELGENO` | varchar(10) | ✓ |  |
| 7 | `SERINO` | varchar(20) | ✓ |  |
| 8 | `TUTAR` | decimal(18,6) | ✓ |  |
| 9 | `Fatura_FID` | int | ✓ |  |
| 10 | `PARABIRIMI` | varchar(5) | ✓ |  |
| 11 | `CARIDOVIZI` | varchar(5) | ✓ |  |
| 12 | `ACIKLAMA` | varchar(100) | ✓ |  |
| 13 | `CARIKODU` | varchar(30) | ✓ |  |
| 14 | `CARIADI` | varchar(75) | ✓ |  |
| 15 | `CARIKURU` | decimal(18,6) | ✓ |  |
| 16 | `ISLEMKURU` | decimal(18,6) | ✓ |  |
| 17 | `BORC` | decimal(18,6) | ✓ |  |
| 18 | `ALACAK` | decimal(18,6) | ✓ |  |
| 19 | `TLBORC` | decimal(18,6) | ✓ |  |
| 20 | `TLALACAK` | decimal(18,6) | ✓ |  |
| 21 | `DOVIZBORC` | decimal(18,6) | ✓ |  |
| 22 | `DOVIZALACAK` | decimal(18,6) | ✓ |  |
| 23 | `BankaIslem_FID` | int | ✓ |  |
| 24 | `TAKSITSAYISI` | smallint | ✓ |  |
| 25 | `KARTSAHIBI` | varchar(30) | ✓ |  |
| 26 | `BANKAADI` | varchar(30) | ✓ |  |
| 27 | `KENDIBANKASI` | bit | ✓ |  |
| 28 | `BASKABANKA` | bit | ✓ |  |
| 29 | `CALISMASEKLI` | varchar(20) | ✓ |  |
| 30 | `DONEMNO` | varchar(10) | ✓ |  |
| 31 | `CariKart_FID` | int | ✓ |  |
| 32 | `ISLEMKODU` | varchar(25) | ✓ |  |
| 33 | `BakiyeBorc` | decimal(18,6) | ✓ |  |
| 34 | `BakiyeAlacak` | decimal(18,6) | ✓ |  |
| 35 | `Plasiyer_FID` | int | ✓ |  |
| 36 | `FaizTarihi` | datetime | ✓ |  |
| 37 | `VadeUygula` | bit | ✓ |  |
| 38 | `VFDekontisl_FID` | int | ✓ |  |
| 39 | `SAAT` | time | ✓ |  |
| 40 | `Sube_FID` | int | ✓ |  |
| 41 | `TaksitOdemesi` | bit | ✓ |  |
| 42 | `KrediCariKart_FID` | int | ✓ |  |
| 43 | `OzelKod_FID` | int | ✓ |  |
| 44 | `TaksitPlani_FID` | int | ✓ |  |
| 45 | `TaksitPlaniDT_FID` | int | ✓ |  |
| 46 | `ONAY` | varchar(1) |  |  |
| 47 | `Aktarim` | varchar(1) |  |  |
| 48 | `DONEM` | nvarchar(30) | ✓ |  |
| 49 | `SATICIADI` | varchar(30) | ✓ |  |
| 50 | `ISLEMTIPI` | varchar(30) | ✓ |  |
| 51 | `OZELKOD` | varchar(50) | ✓ |  |
| 52 | `Muhasebe` | varchar(2) |  |  |
| 53 | `HesabaGecen` | varchar(3) |  |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [OZELLIST](../tablolar/OZELLIST.md) — kolonlar: `OZELKOD, OzelList_ID`
- [PLASIYER](../tablolar/PLASIYER.md) — kolonlar: `CariKart_FID, KISAADI, Plasiyer_ID`
- [POSTAHSIL](../tablolar/POSTAHSIL.md) — kolonlar: `ACIKLAMA, ALACAK, Aktarim, BANKAADI, BANKAHESAPADI, BASKABANKA, BELGENO, BORC, BakiyeAlacak, BakiyeBorc, BankaIslem_FID, BankaKart_FID, CALISMASEKLI, CARIADI, CARIDOVIZI, CARIKODU, CARIKURU, DONEMNO, DOVIZALACAK, DOVIZBORC, FaizTarihi, Fatura_FID, HESAPNO, ISLEMKODU, ISLEMKURU, KARTSAHIBI, KENDIBANKASI, KrediCariKart_FID, Muhasebe, ONAY, OzelKod_FID, PARABIRIMI, Plasiyer_FID, PosTahsil_ID, SAAT, SERINO, Sube_FID, TAKSITSAYISI, TARIH, TLALACAK` …
- [POSTAHSILDT](../tablolar/POSTAHSILDT.md) — kolonlar: `HESABAGECME, PosTahsil_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:18 |
| Rest·Altın | restoran | A | 2025-12-20 16:12:22 |
| Sip·V1 | siparis | A | 2025-03-10 13:40:38 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:04 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:35 |
| Topt·V8 | toptan | A | 2025-09-24 10:01:02 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:41 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:48 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:22 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:13 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:25 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 553cbce1a4)"

    ````sql
    
    
    
    
    CREATE VIEW [dbo].[View_POSTAHSIL]
    AS
    SELECT		[PosTahsil_ID]
    			,[BankaKart_FID]
               ,[HESAPNO]
               ,[BANKAHESAPADI]
               ,[TARIH]
               ,[BELGENO]
               ,[SERINO]
               ,[TUTAR]
               ,[Fatura_FID]
               ,[PARABIRIMI]
               ,[CARIDOVIZI]
               ,POSTAHSIL.ACIKLAMA
               ,POSTAHSIL.CARIKODU
               ,POSTAHSIL.CARIADI
               ,[CARIKURU]
               ,[ISLEMKURU]
               ,[BORC]
               ,[ALACAK]
               ,[TLBORC]
               ,[TLALACAK]
               ,[DOVIZBORC]
               ,[DOVIZALACAK]
               ,[BankaIslem_FID]
               ,[TAKSITSAYISI]
               ,[KARTSAHIBI]
               ,[BANKAADI]
               ,[KENDIBANKASI]
               ,[BASKABANKA]
               ,[CALISMASEKLI]
               ,[DONEMNO]
               ,PLASIYER.CariKart_FID
               ,POSTAHSIL.ISLEMKODU
               ,[BakiyeBorc]
               ,[BakiyeAlacak]
               ,[Plasiyer_FID]
               ,[FaizTarihi]
               ,[VadeUygula]
               ,[VFDekontisl_FID]
               ,[SAAT]
               ,[Sube_FID]
               ,[TaksitOdemesi]
               ,[KrediCariKart_FID]
               ,POSTAHSIL.OzelKod_FID
               ,[TaksitPlani_FID]
               ,[TaksitPlaniDT_FID],
    		ISNULL(POSTAHSIL.ONAY,'')ONAY,
    		(CASE Aktarim WHEN 1 THEN '+' ELSE '' END) AS Aktarim,datename(MONTH,TARIH)DONEM,
    		PLASIYER.KISAADI AS SATICIADI, ISLEM.Aciklama AS ISLEMTIPI, OZEL.OZELKOD AS OZELKOD,ISNULL(POSTAHSIL.Muhasebe,'')Muhasebe,
    		(Case when (EXISTS (Select HESABAGECME from POSTAHSILDT where PosTahsil_FID = PosTahsil_ID and HESABAGECME = 1) )then 'Var' else 'Yok' end) HesabaGecen
    FROM    dbo.POSTAHSIL
    		LEFT JOIN PLASIYER ON Plasiyer_ID = dbo.POSTAHSIL.Plasiyer_FID
    		LEFT JOIN VerimSQL.dbo.ISLEMKODU ISLEM ON ReferansAdi = dbo.POSTAHSIL.IslemKodu
    		LEFT JOIN OZELLIST OZEL ON OzelList_ID = dbo.POSTAHSIL.OzelKod_FID
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_POSTAHSIL.md`</small>

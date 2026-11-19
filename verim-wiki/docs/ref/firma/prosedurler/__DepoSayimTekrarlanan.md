# __DepoSayimTekrarlanan

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Depo / Lokasyon / Sayım / Transfer / Lot / Seri](../moduller/depo.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Sayımın kopyasını açar; aynı stoğun tekrar okutulmuş satırlarını SUM(SAYILAN) ile birleştirir ve yeni DepoSay_ID döndürür. Eski sayım kalır.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@DepoSay_ID` | int |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [DEPOSAY](../tablolar/DEPOSAY.md) — kolonlar: `ACIKLAMA, DEPOADI, Depolar_FID, KdvDurumKodu, MEVCUTEDERI, OZELKOD, SATISEDERI, SAYIMEDERI, SAYIMNO, TARIH`
- [DEPOSAYDT](../tablolar/DEPOSAYDT.md) — kolonlar: `ANABIRIM, ANABIRIMFIYAT, BARKOD, BIRIMFIYAT, BIRIMI, DepoSay_FID, Depolar_FID, MEVCUT, REFCARP, SATISEDERI, SAYILAN, SAYIMEDERI, SONSATISFIYATI, STOKADI, STOKKODU, StokKart_FID, TARIH`

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:32 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:04 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:23 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:45 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:10 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:03 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:42 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:18 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:46 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:42 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash c8ff04ad3b)"

    ````sql
    
    CREATE PROCEDURE [dbo].[__DepoSayimTekrarlanan]
    	@DepoSay_ID INT
    AS
    BEGIN
    	SET NOCOUNT ON;
    
    	DECLARE @DepoSayDT TABLE
    	(
    		DepoSay_FID int,
    		Depolar_FID int,
    		StokKart_FID int,
    		STOKADI varchar(100),
    		MEVCUT decimal(18,6),
    		SAYIMMEVCUDU decimal(18,6),
    		FARK decimal(18,6),
    		BIRIMFIYAT decimal(18,6),
    		SONSATISFIYATI decimal(18,6),
    		MEVCUTEDERI decimal(18,6),
    		SAYIMEDERI decimal(18,6),
    		SATISEDERI decimal(18,6),
    		STOKKODU varchar(30),
    		TARIH datetime,
    		BARKOD varchar(30),
    		SATIR varchar(8),
    		LOKASYON varchar(20),
    		SAYILAN decimal(18,6),
    		BIRIMI varchar(10),
    		REFCARP decimal(18,6),
    		BIRIMFARK decimal(18,6),
    		ANABIRIM varchar(10),
    		ANABIRIMFIYAT decimal(18,6)
    	)
    
    	------ Depo Sayim Ekleniyor
    	INSERT INTO DEPOSAY (SAYIMNO, TARIH, DEPOADI, Depolar_FID, OZELKOD, MEVCUTEDERI, SAYIMEDERI, SATISEDERI, ACIKLAMA, KdvDurumKodu) SELECT SAYIMNO, TARIH, DEPOADI, Depolar_FID, OZELKOD, MEVCUTEDERI, SAYIMEDERI, SATISEDERI, ACIKLAMA, KdvDurumKodu FROM DEPOSAY WHERE DepoSay_ID = @DepoSay_ID
    	DECLARE @YeniDepoSayID INT = (SELECT SCOPE_IDENTITY())
    
    	------ Depo Sayim Detay Ekleniyor
    
    	INSERT INTO DEPOSAYDT (DepoSay_FID, Depolar_FID, StokKart_FID, STOKADI, MEVCUT, BIRIMFIYAT, SONSATISFIYATI, STOKKODU, TARIH, BARKOD, BIRIMI, REFCARP, ANABIRIM,ANABIRIMFIYAT, SAYILAN, SAYIMEDERI, SATISEDERI)
    		SELECT
    		@YeniDepoSayID,
    		Depolar_FID,
    		StokKart_FID,
    		STOKADI,
    		MEVCUT,
    		BIRIMFIYAT,
    		SONSATISFIYATI,
    		STOKKODU,
    		TARIH,
    		BARKOD,
    		BIRIMI,
    		REFCARP,
    		ANABIRIM,
    		ANABIRIMFIYAT,
    		SUM(SAYILAN) AS TOPLAMSAYILAN,
    		SUM(SAYIMEDERI) AS SayimEderi,
    		SUM(SATISEDERI) AS SatisEderi
    	FROM DEPOSAYDT WHERE DepoSay_FID = @DepoSay_ID
    	GROUP BY
    		Depolar_FID, StokKart_FID, STOKADI, MEVCUT, BIRIMFIYAT, SONSATISFIYATI, STOKKODU, TARIH, BARKOD, BIRIMI, REFCARP, ANABIRIM, ANABIRIMFIYAT
    
    	SELECT @YeniDepoSayID
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__DepoSayimTekrarlanan.md`</small>

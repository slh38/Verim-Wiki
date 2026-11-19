# __Hayvan_Onliste_HayvanSiparisYaz

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Mezbaha / Hayvan](../moduller/mezbaha.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Mezbaha ön listesinin başlığını açar: SIPARIS (ISLEMKODU 'FT_Mustahsil', ISLEMTIPI 'Müstahsil Makbuzu', DURUMKODU 'SP_Bekliyor'). OZELKOD = araç plakası, ACIKLAMA2 = rapor no, ACIKLAMA3 = alt müşteri adı, SevkAdres_FID = alt müşteri ID. Cari HESAPKODU ile LIKE eşleşmesiyle bulunur. Tevk_Payi/Paydasi 2/3 sabit yazılır (anlamı bilinmiyor). GeraPOSWeb 'api/Hayvan/HayvanOnlisteHayvanSiparisYaz' çağırır; yeni ID'yi döndürür.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@hesapKodu` | varchar(50) |  |
| 2 | `@hesapAdi` | varchar(50) |  |
| 3 | `@depo_ID` | int |  |
| 4 | `@firmaId` | int |  |
| 5 | `@altMusteri` | varchar(50) |  |
| 6 | `@altMusteri_ID` | varchar(50) |  |
| 7 | `@siparisNo` | varchar(50) |  |
| 8 | `@plaka` | varchar(50) |  |
| 9 | `@raporNo` | varchar(50) |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [SIPARIS](../tablolar/SIPARIS.md) — kolonlar: `ACIKLAMA2, ACIKLAMA3, ARATOPLAM, CARIDOVIZI, CariKart_FID, DURUMKODU, DURUMU, GC_Tipi, HESAPADI, HESAPKODU, INDIRIM, ISLEMKODU, ISLEMTIPI, KDV, KdvDurumKodu, MASRAF, OTV, OZELKOD, PARABIRIMI, SAAT, SIPARISNO, SevkAdres_FID, TARIH, TEVKIFAT_KDVSI, TOPLAM, Tevk_Paydasi, Tevk_Payi, Upt_Flg`

## Okuduğu tablolar / view'lar

- [CARIKART](../tablolar/CARIKART.md) — kolonlar: `CariKart_ID, HESAPKODU`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:32 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:04 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:24 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:46 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:11 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:04 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:44 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:20 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:54 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:43 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 066ab16fd1)"

    ````sql
    CREATE PROCEDURE [dbo].[__Hayvan_Onliste_HayvanSiparisYaz]
    	@hesapKodu varchar(50),
    	@hesapAdi varchar(50),
    	@depo_ID int,
    	@firmaId int,
    	@altMusteri varchar(50),
    	@altMusteri_ID varchar(50),
    	@siparisNo varchar(50),
    	@plaka varchar(50),
    	@raporNo varchar(50)
    AS
    BEGIN
    
    
    	SET NOCOUNT ON;
    	set language turkish
    
    	declare /*@fatura_fid int = (select Siparis_ID from SIPARIS with (nolock) where SIPARISNO = @siparisNo)
    	,*/ @bugununTarihi date = dateadd(day, 0, getdate()) --bugün
    	,@saat time = (select CONVERT(varchar(10), GETDATE(),108)),
    	@cariId varchar(50) = (select CariKart_ID from CARIKART where HESAPKODU like @hesapKodu)
    
    
    
    	INSERT INTO SIPARIS (
    	 CariKart_FID
    	,SIPARISNO
    	,ISLEMTIPI
    	,TARIH
    	,HESAPKODU
    	,KDV
    	,MASRAF
    	,INDIRIM
    	,TOPLAM
    	,PARABIRIMI
    	,CARIDOVIZI
    	,ARATOPLAM
    	,OTV
    	,TEVKIFAT_KDVSI
    	,HESAPADI
    	,ISLEMKODU
    	,KdvDurumKodu
    	,GC_Tipi
    	,Upt_Flg
    	,Tevk_Payi
    	,Tevk_Paydasi
    	,DURUMU
    	,DURUMKODU
    	,SAAT
    	,OZELKOD
    	,ACIKLAMA2
    	,ACIKLAMA3
    	,SevkAdres_FID
    	)
    	VALUES
    	(
    	@cariId		--CariKart_FID
    	,@siparisNo			--SIPARISNO
    	,'Müstahsil Makbuzu'			--ISLEMTIPI
    	,@bugununTarihi				--TARIH
    	,@hesapKodu			--HESAPKODU
    	,0				--KDV
    	,0			--MASRAF
    	,0			--INDIRIM
    	,0			--TOPLAM
    	,'TL'		--PARABIRIMI
    	,'TL'		--CARIDOVIZI
    	,0			--ARATOPLAM
    	,0				--OTV
    	,0	--TEVKIFAT_KDVSI
    	,@hesapAdi			--HESAPADI
    	,'FT_Mustahsil'			--ISLEMKODU
    	,'Kdv_Haric'		--KdvDurumKodu
    	,1			--GC_Tipi
    	,1			--Upt_Flg
    	,2			--Tevk_Payi
    	,3		--Tevk_Paydasi
    	,'Bekliyor'			--DURUMU
    	,'SP_Bekliyor'			--DURUMKODU
    	,@saat				--SAAT
    	,@plaka				--OZELKOD
    	,@raporNo			--ACIKLAMA2
    	,@altMusteri		--ACIKLAMA3
    	,@altMusteri_ID		--SevkAdres_FID
    	)
    
    	select SCOPE_IDENTITY() as ID
    
    END
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__Hayvan_Onliste_HayvanSiparisYaz.md`</small>

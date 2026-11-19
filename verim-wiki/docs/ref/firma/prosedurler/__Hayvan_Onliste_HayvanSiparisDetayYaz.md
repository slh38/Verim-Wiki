# __Hayvan_Onliste_HayvanSiparisDetayYaz

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Mezbaha / Hayvan](../moduller/mezbaha.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Ön listeye bir hayvan satırı ekler (SIPARISDT, 1 ADET / KG): LOKASYON = kulak no, TESLIMTARIHI = doğum tarihi, EKACIKLAMA = hayvan türü, EKALAN1 = hayvan sahibi, EKALAN2 = sahibinin TC kimlik no (kişisel veri), SATIR = satır değeri. Hayvan 36 aylık (1080 gün) ya da daha yaşlıysa URETICIKODU = 'Analiz Takip'. GeraPOSWeb 'api/Hayvan/HayvanOnlisteHayvanSiparisDetayYaz' çağırır.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@partiNo` | varchar(50) |  |
| 2 | `@siparisId` | varchar(50) |  |
| 3 | `@firmaId` | int |  |
| 4 | `@stokKart_ID` | int |  |
| 5 | `@hesapkodu` | varchar(50) |  |
| 6 | `@depoId` | int |  |
| 7 | `@dogumTarihi` | date |  |
| 8 | `@hayvanTuru` | varchar(50) |  |
| 9 | `@satirDegeri` | varchar(50) |  |
| 10 | `@lokasyon` | varchar(50) |  |
| 11 | `@hayvanSahibi` | varchar(50) |  |
| 12 | `@stokAdi` | varchar(50) |  |
| 13 | `@cariAdi` | varchar(50) |  |
| 14 | `@hayvanSahibiTC` | varchar(50) |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [SIPARISDT](../tablolar/SIPARISDT.md) — kolonlar: `ACIKLAMA, BIRIMI, CARIADI, CARIKODU, CariKart_FID, DURUMKODU, DURUMU, Depolar_FID, EKACIKLAMA, EKALAN1, EKALAN2, GC_Tipi, GIRENMIKTAR, ISLEMKODU, ISLEMTARIHI, KODU, LOKASYON, MIKTARI, OZELKOD, PARABIRIMI, REFBIRIMI, REFCARP, SATIR, SIPARISNO, STOKDOVIZI, Siparis_FID, StokKart_FID, TESLIMTARIHI, TURU, URETICIKODU, Upt_Flg`

## Okuduğu tablolar / view'lar

- [CARIKART](../tablolar/CARIKART.md) — kolonlar: `CariKart_ID, HESAPKODU`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `STOKKODU, StokKart_ID`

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
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:19 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:54 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:43 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 70aced3b44)"

    ````sql
    CREATE PROCEDURE [dbo].[__Hayvan_Onliste_HayvanSiparisDetayYaz]
    	@partiNo varchar(50), --siparişno
    	@siparisId varchar(50),
    	@firmaId int,
    	@stokKart_ID int,
    	@hesapkodu varchar(50),
    	@depoId int,
    	@dogumTarihi date,
    	@hayvanTuru varchar(50),
    	@satirDegeri varchar(50),
    	@lokasyon varchar(50),
    	@hayvanSahibi varchar(50),
    	@stokAdi varchar(50),
    	@cariAdi varchar(50),
    	@hayvanSahibiTC varchar(50)
    AS
    BEGIN
    
    
    	SET NOCOUNT ON;
    	set language turkish
    
    	declare /*@fatura_fid int = (select Siparis_ID from SIPARIS with (nolock) where SIPARISNO = @siparisNo)
    	,*/ @bugununTarihi date = dateadd(day, 0, getdate()) --bugün
    	,@analizTakipli varchar(20) = '',
    	@stokKodu varchar(20) = (select STOKKODU from STOKKART with (nolock) where StokKart_ID = @stokKart_ID),
    	@cariKart_ID int = (select CariKart_ID from CARIKART with (nolock) where HESAPKODU = @hesapkodu)
    
    	declare @fark int
    
    	set @fark = (select datediff(day, @dogumTarihi, @bugununTarihi) as datediff)
    	--Analiz Takip olarak işaretlenmesi için hayvanın doğum tarihi ile bugün arasında en az 36 ay olmalı. 1080 gün = 36 ay (1080. gün dahil en az 36 ay)
    	if(@fark >= 1080 or @fark <= -1080)
    	begin
    	set @analizTakipli = 'Analiz Takip'
    	end
    	else
    	begin
    	set @analizTakipli = ''
    	end
    	--select @analizTakipli as 'Analiz Takip', @fark as 'Arasındaki Fark'
    
    
    	INSERT INTO SIPARISDT
    	(
    	Siparis_FID
    	,StokKart_FID
    	,CariKart_FID
    	,Depolar_FID
    	,ISLEMTARIHI
    	,TURU
    	,CARIKODU
    	,ACIKLAMA
    	,GIRENMIKTAR
    	,MIKTARI
    	,REFBIRIMI
    	,REFCARP
    	,BIRIMI
    	,PARABIRIMI
    	,OZELKOD
    	,SIPARISNO
    	,KODU
    	,SATIR
    	,LOKASYON
    	,CARIADI
    	,STOKDOVIZI
    	,ISLEMKODU
    	,GC_Tipi
    	,Upt_Flg
    	,EKALAN1
    	,DURUMKODU
    	,DURUMU
    	,EKACIKLAMA
    	,URETICIKODU
    	,TESLIMTARIHI
    	,EKALAN2
    	)
    	VALUES
    	(
    	  @siparisId			--Siparis_FID
    	,@stokKart_ID			--,StokKart_FID
    	,@cariKart_ID			--,CariKart_FID
    	,@depoId			--,Depolar_FID
    	,@bugununTarihi			--,ISLEMTARIHI
    	,'Stok'					--,TURU
    	,@hesapkodu				--,CARIKODU
    	,@stokAdi				--,ACIKLAMA
    	,1			--,GIRENMIKTAR
    	,1				--,MIKTARI
    	,'ADET'				--,REFBIRIMI
    	,1				--,REFCARP
    	,'KG'				--,BIRIMI
    	,'TL'			--,PARABIRIMI
    	,1				--,OZELKOD
    	,@partiNo				--,SIPARISNO
    	,@stokKodu					--,KODU
    	,@satirDegeri					--,SATIR
    	,@lokasyon				--,LOKASYON
    	,@cariAdi				--,CARIADI
    	,'TL'			--,STOKDOVIZI
    	,'FT_Mustahsil'				--,ISLEMKODU
    	,1				--,GC_Tipi
    	,1				--,Upt_Flg
    	,@hayvanSahibi			--,EKALAN1
    	,'SP_Bekliyor'				--,DURUMKODU
    	,'Bekliyor'				--,DURUMU
    	,@hayvanTuru		--,EKACIKLAMA --hayvantürü
    	,@analizTakipli			--,URETICIKODU
    	,@dogumTarihi			--,TESLIMTARIHI
    	,@hayvanSahibiTC		--EKALAN2
    	)
    
    	select SCOPE_IDENTITY() as ID
    
    END
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__Hayvan_Onliste_HayvanSiparisDetayYaz.md`</small>

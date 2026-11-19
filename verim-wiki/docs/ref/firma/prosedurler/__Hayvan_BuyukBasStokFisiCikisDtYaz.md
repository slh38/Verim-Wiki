# __Hayvan_BuyukBasStokFisiCikisDtYaz

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Mezbaha / Hayvan](../moduller/mezbaha.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Büyükbaş kesimde canlı hayvanın stoktan çıkışını yazar: çıkış fişine tek STOKFISIDT satırı (hayvanın stoğu, CIKANMIKTAR = @cikisMiktar, LOKASYON = kulak no, FFFaturaDT_FID = müstahsil satırı). Depo, stoğun ilk __URETIMRCT reçetesinden alınır (@depoId parametresi ezilir). Tekil alt sorgular aynı kulak no birden çok satırda geçerse hata verir. GeraPOSWeb 'api/Hayvan/HayvanBuyukBasStokFisiDetayCikisYaz' çağırır.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@kulakNumarasi` | varchar(50) |  |
| 2 | `@cikisMiktar` | decimal(18,6) |  |
| 3 | `@firmaId` | int |  |
| 4 | `@depoId` | int |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [STOKFISIDT](../tablolar/STOKFISIDT.md) — kolonlar: `ACIKLAMA, BIRIMI, CARIADI, CARIKODU, CIKANMIKTAR, DONEM, Depolar_FID, FFFaturaDT_FID, Fatura_FID, GC_Tipi, IR_SATIR, ISLEMKODU, ISLEMTARIHI, IS_IRSALIYEDEN, KARSILOKASYON, KODU, LOKASYON, MIKTARI, PARABIRIMI, REFBIRIMI, REFCARP, STOKDOVIZI, StokFisi_FID, StokKart_FID, TEVKIFAT, TURU`

## Okuduğu tablolar / view'lar

- [FATURA](../tablolar/FATURA.md) — kolonlar: `Fatura_ID, TARIH`
- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `FaturaDT_ID, Fatura_FID, ISLEMKODU, LOKASYON, StokKart_FID`
- [STOKFISI](../tablolar/STOKFISI.md) — kolonlar: `Fatura_FID, IRSALIYENO, ISLEMTIPI, StokFisi_ID`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `BIRIMA, STOKADI, STOKKODU, StokKart_ID`
- [__URETIMRCT](../tablolar/__URETIMRCT.md) — kolonlar: `Depolar_FID, StokKart_FID`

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
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:52 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:43 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash f9aec5c449)"

    ````sql
    CREATE PROCEDURE [dbo].[__Hayvan_BuyukBasStokFisiCikisDtYaz]
    	@kulakNumarasi varchar(50),
    	@cikisMiktar decimal(18, 6),
    	@firmaId int,
    	@depoId int
    AS
    BEGIN
    
    
    	SET NOCOUNT ON;
    	set language turkish
    
    	declare
    	 @bugununTarihi date = dateadd(day, 0, getdate()) --bugün
    	,@saat time = (select CONVERT(varchar(10), GETDATE(),108))
    	,@fisId int = (SELECT StokFisi_ID FROM STOKFISI WITH (NOLOCK) where IRSALIYENO like @kulakNumarasi and ISLEMTIPI='Üretim Çıkış' and Fatura_FID is not null)
    	,@stokId int = (SELECT StokKart_FID FROM FATURADT WITH (NOLOCK) where LOKASYON= @kulakNumarasi and ISLEMKODU = 'FT_Mustahsil')
    
    	declare
    	 @stokAdi varchar(100) = (select STOKADI from STOKKART with (nolock) where StokKart_ID = @stokId)
    	,@stokBirimi varchar(100) = (select BIRIMA from STOKKART with (nolock) where StokKart_ID = @stokId)
    	,@stokKodu varchar(100) = (select STOKKODU from STOKKART with (nolock) where StokKart_ID = @stokId)
    	,@faturaDtId int = (select FaturaDT_ID from FATURADT with (nolock) where LOKASYON = @kulakNumarasi)
    	,@faturaId int = (select Fatura_FID from FATURADT with (nolock) where LOKASYON = @kulakNumarasi)
    
    	set @depoId = (select TOP 1 __URETIMRCT.Depolar_FID from __URETIMRCT with (nolock) where StokKart_FID = @stokId)
    
    	declare
    	 @faturadanTarih date = Convert(date, (select TARIH from FATURA with (nolock) where Fatura_ID = @faturaId), 108)
    
    
    	INSERT INTO STOKFISIDT
    	(
    	 StokFisi_FID
    	,StokKart_FID
    	,Depolar_FID
    	,ISLEMTARIHI
    	,DONEM
    	,TURU
    	,CARIKODU
    	,ACIKLAMA
    	,CIKANMIKTAR
    	,MIKTARI
    	,REFBIRIMI
    	,REFCARP
    	,BIRIMI
    	,PARABIRIMI
    	,KODU
    	,IR_SATIR
    	,TEVKIFAT
    	,LOKASYON
    	,KARSILOKASYON
    	,CARIADI
    	,STOKDOVIZI
    	,IS_IRSALIYEDEN
    	,ISLEMKODU
    	,GC_Tipi
    	,FATURA_FID
    	,FFFaturaDT_FID
    	)
    	VALUES
    	(
    	 @fisId			--StokFisi_FID
    	,@stokId			--StokKart_FID
    	,@depoId			--Depolar_FID
    	,@faturadanTarih		--ISLEMTARIHI
    	,''						--DONEM
    	,'Stok'					--TURU
    	,''						--CARIKODU
    	,@stokAdi				--ACIKLAMA
    	,@cikisMiktar			--CIKANMIKTAR
    	,@cikisMiktar			--MIKTARI
    	,@stokBirimi			--REFBIRIMI
    	,1						--REFCARP
    	,@stokBirimi			--BIRIMI
    	,'TL'					--PARABIRIMI
    	,@stokKodu				--KODU
    	,''						--IR_SATIR
    	,0						--TEVKIFAT
    	,@kulakNumarasi			--LOKASYON
    	,''						--KARSILOKASYON
    	,''						--CARIADI
    	,'TL'					--STOKDOVIZI
    	,1						--IS_IRSALIYEDEN
    	,'ST_UretimCikis'		--ISLEMKODU
    	,2						--GC_Tipi
    	,@faturaId			--FATURA_FID
    	,@faturaDtId		--FFFaturaDT_FID
    	)
    
    	select SCOPE_IDENTITY() as ID
    
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__Hayvan_BuyukBasStokFisiCikisDtYaz.md`</small>

# __maliyetAl

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Bir stoğun maliyetini KDV durumuna ve kura göre döndürür (fatura/üretim maliyet hesabı).

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@stokKart_ID` | int |  |
| 2 | `@kdvDurum` | varchar(15) |  |
| 3 | `@birimFiyat` | varchar(50) | OUTPUT |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [FIYAT](../tablolar/FIYAT.md) — kolonlar: `BirimFiyati, FiyatGrubu_FID, Fiyat_ID, StokKart_FID`
- [KURTBL](../tablolar/KURTBL.md) — kolonlar: `DOVIZTURU, SERBESTKURU, TARIH`
- [SECENEK](../tablolar/SECENEK.md) — kolonlar: `MALIYETTURU, MaliyetFiyatGrubu_FID`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `DOVIZTURU, FIFOMALIYETI, ORTMALIYET, StokKart_ID`

## Çağırdığı prosedür / fonksiyonlar

[__fiyatDonustur](../prosedurler/__fiyatDonustur.md), [__sonHareketAl](../prosedurler/__sonHareketAl.md)

## Bu nesneyi kullananlar

[__AlisFaturasiGirisCikislariniYap](../prosedurler/__AlisFaturasiGirisCikislariniYap.md), [__AlisIrsaliyesiGirisCikislariniYap](../prosedurler/__AlisIrsaliyesiGirisCikislariniYap.md), [__CikisStokFisiDTKaydet](../prosedurler/__CikisStokFisiDTKaydet.md), [__GirisStokFisiDTKaydet](../prosedurler/__GirisStokFisiDTKaydet.md), [__irsaliyeCikisStokFisiDTKaydet](../prosedurler/__irsaliyeCikisStokFisiDTKaydet.md), [__TekliCikisStokFisiDTKaydet](../prosedurler/__TekliCikisStokFisiDTKaydet.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:32 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:03 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:23 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:45 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:10 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:03 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:41 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:18 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:45 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:41 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 1516b102e8)"

    ````sql
    CREATE PROCEDURE [dbo].[__maliyetAl]
    	@stokKart_ID int,
    	@kdvDurum varchar(15),
    	@birimFiyat varchar(50) output
    as
    BEGIN
    	SET NOCOUNT ON;
    	DECLARE	@sonHareketFiyat decimal(18, 6)
    	declare @kur decimal(18,6)
    	set @kur=1
    	declare @paraBirimi varchar(5)
    	select @paraBirimi = ISNULL(DOVIZTURU, 'TL') from STOKKART with(nolock) where StokKart_ID = @stokKart_ID
    
    	if(@paraBirimi != 'TL')
    	BEGIN
    		select @kur=SERBESTKURU from KURTBL with(nolock) where TARIH=CONVERT(date, getdate()) and DOVIZTURU=@paraBirimi
    	END
    
    	EXEC [dbo].[__sonHareketAl] @kdvDurumKodu = N'Kdv_Haric', @stokKart_ID = @stokKart_ID, @sonHareketFiyat = @sonHareketFiyat OUTPUT
    
    	SELECT @birimFiyat =
    			(CASE MALIYETTURU
    				WHEN 'Kullanıcı Tanımlı'
    				THEN
    					(case
    					when Exists(select top 1 * from FIYAT as fiyat2 with(nolock) where fiyat2.StokKart_FID =@stokKart_ID and fiyat2.FiyatGrubu_FID = (select MaliyetFiyatGrubu_FID from SECENEK with(nolock)) and fiyat2.BirimFiyati is not null and fiyat2.BirimFiyati!=0)
    						THEN
    						(select
    						case fiyat.BirimFiyati
    							when null then Convert(varchar(50), @sonHareketFiyat)
    							when 0 then Convert(varchar(50), @sonHareketFiyat)
    							else Convert(varchar(50), ('fiyatid'+ Convert(varchar(25), fiyat.Fiyat_ID)))
    							end
    							from FIYAT as fiyat with(nolock) where fiyat.StokKart_FID = @stokKart_ID and FiyatGrubu_FID = (select MaliyetFiyatGrubu_FID from SECENEK with(nolock))
    						)
    						else
    							Convert(varchar(50), (@sonHareketFiyat * @kur))
    						end)
    				 WHEN 'Alışların Ortalaması'
    				 THEN
    					(case
    					when exists(select * from STOKKART with(nolock) where StokKart_ID=@stokKart_ID and ORTMALIYET is not null and ORTMALIYET!=0)
    					THEN
    						Convert(varchar(50), (Convert(decimal(18, 6), (select ISNULL(ORTMALIYET, 0) from STOKKART with(nolock) where StokKart_ID=@stokKart_ID)*@kur)))
    					else
    						Convert(varchar(50), (@sonHareketFiyat * @kur))
    					end)
    				 WHEN 'Fifo'
    				 THEN
    					(case
    					when exists(select * from STOKKART with(nolock) where StokKart_ID=@stokKart_ID and FIFOMALIYETI is not null and FIFOMALIYETI!=0)
    					THEN
    						Convert(varchar(50), (Convert(decimal(18, 6), (select ISNULL(FIFOMALIYETI, 0) from STOKKART with(nolock) where StokKart_ID=@stokKart_ID)*@kur)))
    					else
    						Convert(varchar(50), (@sonHareketFiyat * @kur))
    					end)
    				 ELSE
    					Convert(varchar(50), (@sonHareketFiyat * @kur))
    			END) FROM SECENEK
    
    			if(@birimFiyat like '%fiyatid%')
    			BEGIN
    				declare @fiyatId int
    				set @fiyatId  =Convert(int, REPLACE(@BirimFiyat, 'fiyatid', ''))
    
    				DECLARE	@donenFiyat decimal(18, 6)
    
    				EXEC	[dbo].[__fiyatDonustur]
    				@stok_id = @stokKart_ID,
    				@fiyat_id = @fiyatId,
    				@kdvDurumKod = @kdvDurum,
    				@donenFiyat = @donenFiyat OUTPUT
    
    				set @BirimFiyat = @donenFiyat
    			END
    
    			if(Convert(decimal, @birimFiyat) >9999)
    			BEGIN
    			set @birimFiyat='0'
    			END
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__maliyetAl.md`</small>

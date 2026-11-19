# __UretimGirisCikisYapAltUretimli

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 GeraPOSWeb 'UretimAsamaIlerlet' giriş noktası: emri (ve izin varsa alt üretimleri) __UretimGirisCikisYap ile bildirir.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@uretim_ID` | int |  |
| 2 | `@Miktar` | decimal(18,6) |  |
| 3 | `@Miktar2` | decimal(18,6) |  |
| 4 | `@Miktar3` | decimal(18,6) |  |
| 5 | `@asamaId` | int |  |
| 6 | `@Operator` | varchar(50) |  |
| 7 | `@altGirisCikisIzni` | bit |  |
| 8 | `@baslangicZaman` | datetime |  |
| 9 | `@bitisZaman` | datetime |  |
| 10 | `@KullaniciID` | int |  |
| 11 | `@BelgeNo` | varchar(50) |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [__URETIM](../tablolar/__URETIM.md) — kolonlar: `GERCEKLESENURT, OZELKOD, URETIMMIKTARI, Uretim_ID`

## Çağırdığı prosedür / fonksiyonlar

[__UretimGirisCikisYap](../prosedurler/__UretimGirisCikisYap.md)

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

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 78e2fef294)"

    ````sql
    CREATE PROCEDURE [dbo].[__UretimGirisCikisYapAltUretimli]
    	@uretim_ID int, --uretim emri id
    	@Miktar decimal(18,6), -- üretilecek miktar
    	@Miktar2 decimal(18,6), -- üretilecek miktar
    	@Miktar3 decimal(18,6), -- üretilecek miktar
    	@asamaId int, --asamasız da üretim yapılabilecek
    	@Operator varchar(50),
    	@altGirisCikisIzni bit,
    	@baslangicZaman datetime,
    	@bitisZaman datetime,
    	@KullaniciID int,
    	@BelgeNo varchar(50)
    as
    BEGIN
    	SET NOCOUNT ON;
    	declare @ozelKod varchar(20)
    	declare @uretimAnaMiktar decimal(18,6)
    
    	select @ozelKod = OZELKOD, @uretimAnaMiktar = ISNULL(URETIMMIKTARI, 0) from __URETIM with(nolock) where Uretim_ID = @uretim_ID
    
    	if exists(select * from __URETIM with(nolock) where Uretim_ID != @uretim_ID and OZELKOD = @ozelKod)
    	BEGIN
    		--tekrar recursive olarak çağır
    		IF(@altGirisCikisIzni=1)
    		BEGIN
    			declare @altUretim_ID int
    			declare @altUretimMiktar decimal(18,6)
    			declare uretimCursor cursor for select uDT.Uretim_ID, uDT.URETIMMIKTARI from __URETIM as uDT with(nolock) where uDT.Uretim_ID != @uretim_ID and uDT.OZELKOD = @ozelKod and ISNULL(uDT.GERCEKLESENURT, -1) != ISNULL(udt.URETIMMIKTARI, -2)
    			open uretimCursor
    			fetch next from uretimCursor
    			into @altUretim_ID, @altUretimMiktar
    			while @@FETCH_STATUS=0
    			begin
    				declare @altUretimMiktarHesap decimal(18,6)
    				set @altUretimMiktarHesap = ((@altUretimMiktar) / (@uretimAnaMiktar) * @Miktar)
    				EXECUTE  [dbo].[__UretimGirisCikisYap]
    					 @Uretim_ID = @altUretim_ID
    					,@Miktar = @altUretimMiktarHesap
    					,@Miktar2 = 0
    					,@Miktar3 = 0
    					,@AsamaId = -1
    					,@Operator = @Operator
    					,@baslangicZaman = @baslangicZaman
    					,@bitisZaman = @bitisZaman
    					,@KullaniciID = @KullaniciID
    					,@BelgeNo = @BelgeNo
    				fetch next from uretimCursor into @altUretim_ID, @altUretimMiktar
    			end
    			close uretimCursor
    			deallocate uretimCursor
    		END
    	END
    
    	EXECUTE  [dbo].[__UretimGirisCikisYap]
    				 @Uretim_ID = @uretim_ID
    				,@Miktar = @Miktar
    				,@Miktar2 = @Miktar2
    				,@Miktar3 = @Miktar3
    				,@AsamaId = @asamaId
    				,@Operator = @Operator
    				,@baslangicZaman = @baslangicZaman
    				,@bitisZaman = @bitisZaman
    				,@KullaniciID = @KullaniciID
    				,@BelgeNo = @BelgeNo
    
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__UretimGirisCikisYapAltUretimli.md`</small>

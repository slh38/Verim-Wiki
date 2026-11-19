# __NormalSiparisIcinTopluSevkiyatBarkod

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Sipariş / Teklif / Rezerv](../moduller/siparis.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Normal (takım olmayan) sipariş satırı için miktar ve koli adedine göre sevkiyat barkodlarını (__SevkiyatBarkodInsert) toplu üretir.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@siparisDT_FID` | int |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [BARKOD](../tablolar/BARKOD.md) — kolonlar: `BARKODU, StokKart_FID`
- [SIPARISDT](../tablolar/SIPARISDT.md) — kolonlar: `MIKTARI, Miktar2, Miktar3, SiparisDT_ID, Siparis_FID, StokKart_FID`
- [STOKKOLI](../tablolar/STOKKOLI.md) — kolonlar: `Aciklama, StokKart_FID`

## Çağırdığı prosedür / fonksiyonlar

[__SevkiyatBarkodInsert](../prosedurler/__SevkiyatBarkodInsert.md)

## Bu nesneyi kullananlar

[__SevkiyatOnayiVer](../prosedurler/__SevkiyatOnayiVer.md)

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

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 50be2b7e11)"

    ````sql
    CREATE PROCEDURE [dbo].[__NormalSiparisIcinTopluSevkiyatBarkod]
    	@siparisDT_FID int
    AS
    BEGIN
    	SET NOCOUNT ON;
    	declare @siparis_FID int, @stokKart_FID int
    	select @siparis_FID = Siparis_FID, @stokKart_FID = StokKart_FID from SIPARISDT with(nolock) where SiparisDT_ID=@siparisDT_FID
    
    	declare @barkodDizisi varchar(50)
    	set @barkodDizisi='-'
    	if exists(select * from BARKOD with(nolock) where StokKart_FID=@stokKart_FID)
    	BEGIN
    		select TOP 1 @barkodDizisi = BARKODU from BARKOD with(nolock) where StokKart_FID = @stokKart_FID
    	END
    
    	if exists(select * from SIPARISDT with(nolock) where SiparisDT_ID=@siparisDT_FID and (Miktar2 is not null or Miktar3 is not null))
    	BEGIN
    		--miktar2 - 3 var
    		declare @araMiktar2 decimal(18,6)
    		select @araMiktar2 = Miktar2 from SIPARISDT with(nolock) where SiparisDT_ID=@siparisDT_FID
    		while(@araMiktar2>0)
    		BEGIN
    			if exists(select Aciklama from STOKKOLI with(nolock) where StokKart_FID = @stokKart_FID)
    			BEGIN
    				declare @koliAciklama varchar(50)
    				declare cursorKoli cursor for select Aciklama from STOKKOLI with(nolock) where StokKart_FID = @stokKart_FID
    				open cursorKoli
    				fetch next from cursorKoli
    				into @koliAciklama
    				while @@FETCH_STATUS=0
    				begin
    					DECLARE	@SevkiyatBarkod_FID int
    
    					EXEC	[dbo].[__SevkiyatBarkodInsert]
    						@Siparis_FID = @siparis_FID,
    						@SiparisDT_FID = @siparisDT_FID,
    						@SiparisTakimDT_FID = null,
    						@StokKart_FID = @stokKart_FID,
    						@Aciklama = @koliAciklama,
    						@SevkBarkod = @barkodDizisi,
    						@SevkEdildi = 0,
    						@SECIM = 0,
    						@MiktarTipi = 1,
    						@SevkiyatBarkod_FID = @SevkiyatBarkod_FID OUTPUT
    					fetch next from cursorKoli into @koliAciklama
    				end
    				Close cursorKoli
    				deallocate cursorKoli
    			END
    			ELSE
    			BEGIN
    				DECLARE	@SevkiyatBarkod_FID2 int
    
    					EXEC	[dbo].[__SevkiyatBarkodInsert]
    						@Siparis_FID = @siparis_FID,
    						@SiparisDT_FID = @siparisDT_FID,
    						@SiparisTakimDT_FID = null,
    						@StokKart_FID = @stokKart_FID,
    						@Aciklama = null,
    						@SevkBarkod = @barkodDizisi,
    						@SevkEdildi = 0,
    						@SECIM = 0,
    						@MiktarTipi = 1,
    						@SevkiyatBarkod_FID = @SevkiyatBarkod_FID2 OUTPUT
    			END
    			set @araMiktar2=@araMiktar2-1
    		END
    
    		declare @araMiktar3 decimal(18,6)
    		select @araMiktar3 = Miktar3 from SIPARISDT with(nolock) where SiparisDT_ID=@siparisDT_FID
    		while(@araMiktar3>0)
    		BEGIN
    			if exists(select Aciklama from STOKKOLI with(nolock) where StokKart_FID = @stokKart_FID)
    			BEGIN
    				declare @koliAciklama2 varchar(50)
    				declare cursorKoli2 cursor for select Aciklama from STOKKOLI with(nolock) where StokKart_FID = @stokKart_FID
    				open cursorKoli2
    				fetch next from cursorKoli2
    				into @koliAciklama2
    				while @@FETCH_STATUS=0
    				begin
    					DECLARE	@SevkiyatBarkod_FID12 int
    
    					EXEC	[dbo].[__SevkiyatBarkodInsert]
    						@Siparis_FID = @siparis_FID,
    						@SiparisDT_FID = @siparisDT_FID,
    						@SiparisTakimDT_FID = null,
    						@StokKart_FID = @stokKart_FID,
    						@Aciklama = @koliAciklama,
    						@SevkBarkod = @barkodDizisi,
    						@SevkEdildi = 0,
    						@SECIM = 0,
    						@MiktarTipi = 2,
    						@SevkiyatBarkod_FID = @SevkiyatBarkod_FID12 OUTPUT
    					fetch next from cursorKoli2 into @koliAciklama2
    				end
    				Close cursorKoli2
    				deallocate cursorKoli2
    			END
    			ELSE
    			BEGIN
    				DECLARE	@SevkiyatBarkod_FID22 int
    
    					EXEC	[dbo].[__SevkiyatBarkodInsert]
    						@Siparis_FID = @siparis_FID,
    						@SiparisDT_FID = @siparisDT_FID,
    						@SiparisTakimDT_FID = null,
    						@StokKart_FID = @stokKart_FID,
    						@Aciklama = null,
    						@SevkBarkod = @barkodDizisi,
    						@SevkEdildi = 0,
    						@SECIM = 0,
    						@MiktarTipi = 2,
    						@SevkiyatBarkod_FID = @SevkiyatBarkod_FID22 OUTPUT
    			END
    			set @araMiktar3=@araMiktar3-1
    		END
    	END
    	ELSe
    	BEGIN
    		--miktar2 3 yok
    		declare @araMiktar decimal(18,6)
    		select @araMiktar = MIKTARI from SIPARISDT with(nolock) where SiparisDT_ID=@siparisDT_FID
    		while(@araMiktar>0)
    		BEGIN
    			if exists(select Aciklama from STOKKOLI with(nolock) where StokKart_FID = @stokKart_FID)
    			BEGIN
    				declare @koliAciklamaAna varchar(50)
    				declare cursorKoliAna cursor for select Aciklama from STOKKOLI with(nolock) where StokKart_FID = @stokKart_FID
    				open cursorKoliAna
    				fetch next from cursorKoliAna
    				into @koliAciklamaAna
    				while @@FETCH_STATUS=0
    				begin
    					DECLARE	@SevkiyatBarkod_FIDAna int
    
    					EXEC	[dbo].[__SevkiyatBarkodInsert]
    						@Siparis_FID = @siparis_FID,
    						@SiparisDT_FID = @siparisDT_FID,
    						@SiparisTakimDT_FID = null,
    						@StokKart_FID = @stokKart_FID,
    						@Aciklama = @koliAciklama,
    						@SevkBarkod = @barkodDizisi,
    						@SevkEdildi = 0,
    						@SECIM = 0,
    						@MiktarTipi = 0,
    						@SevkiyatBarkod_FID = @SevkiyatBarkod_FIDAna OUTPUT
    					fetch next from cursorKoliAna into @koliAciklamaAna
    				end
    				Close cursorKoliAna
    				deallocate cursorKoliAna
    			END
    			ELSE
    			BEGIN
    				DECLARE	@SevkiyatBarkod_FIDAna2 int
    
    					EXEC	[dbo].[__SevkiyatBarkodInsert]
    						@Siparis_FID = @siparis_FID,
    						@SiparisDT_FID = @siparisDT_FID,
    						@SiparisTakimDT_FID = null,
    						@StokKart_FID = @stokKart_FID,
    						@Aciklama = null,
    						@SevkBarkod = @barkodDizisi,
    						@SevkEdildi = 0,
    						@SECIM = 0,
    						@MiktarTipi = 0,
    						@SevkiyatBarkod_FID = @SevkiyatBarkod_FIDAna2 OUTPUT
    			END
    			set @araMiktar=@araMiktar-1
    		END
    	END
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__NormalSiparisIcinTopluSevkiyatBarkod.md`</small>

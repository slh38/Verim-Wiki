# __TakimIcinTopluSevkiyatBarkod

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Sevkiyat / Ürün Toplama / Kargo / Rota](../moduller/sevkiyat.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Takım ürün sipariş satırı için bileşen bazında sevkiyat barkodlarını toplu üretir.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@siparisDT_FID` | int |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [BARKOD](../tablolar/BARKOD.md) — kolonlar: `BARKODU, StokKart_FID`
- [SIPARISDT](../tablolar/SIPARISDT.md) — kolonlar: `SiparisDT_ID, Siparis_FID`
- [SIPARISTAKIMDT](../tablolar/SIPARISTAKIMDT.md) — kolonlar: `SiparisDT_FID, SiparisTakimDT_ID, StokKart_FID, ToplamMiktar`
- [STOKFISI](../tablolar/STOKFISI.md) — kolonlar: `ISLEMKODU, Irsaliye_FID, StokFisi_ID`
- [STOKFISIDT](../tablolar/STOKFISIDT.md) — kolonlar: `MIKTARI, SiparisDT_FID, StokFisi_FID, StokKart_FID`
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

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash a7c53d6144)"

    ````sql
    CREATE PROCEDURE [dbo].[__TakimIcinTopluSevkiyatBarkod]
    	@siparisDT_FID int
    AS
    BEGIN
    	SET NOCOUNT ON;
    	declare @siparis_FID int
    	select @siparis_FID = Siparis_FID from SIPARISDT with(nolock) where SiparisDT_ID=@siparisDT_FID
    
    	declare @takimId int, @stokKart_FID int, @takimMiktari decimal(18,6)
    	declare cursorTakim cursor for select SiparisTakimDT_ID, StokKart_FID, ToplamMiktar from SIPARISTAKIMDT with(nolock) where SiparisDT_FID = @siparisDT_FID
    	open cursorTakim
    	fetch next from cursorTakim
    	into @takimId, @stokKart_FID, @takimMiktari
    	while @@FETCH_STATUS=0
    	begin
    		declare @barkodDizisi varchar(50)
    		set @barkodDizisi='-'
    		if exists(select * from BARKOD with(nolock) where StokKart_FID=@stokKart_FID)
    		BEGIN
    			select TOP 1 @barkodDizisi = BARKODU from BARKOD with(nolock) where StokKart_FID = @stokKart_FID
    		END
    
    		declare @karsilananToplam decimal(18,6)
    		select @karsilananToplam = ISNULL(SUM(sfDt.MIKTARI),0) from STOKFISIDT as sfDt with(nolock) where sfDt.SiparisDT_FID=@siparisDT_FID and sfDt.StokKart_FID=@stokKart_FID and sfDt.StokFisi_FID in (select sf.StokFisi_ID from STOKFISI as sf with(nolock) where sf.Irsaliye_FID is not null and sf.ISLEMKODU='ST_UretimCikis')
    
    		declare @araMiktar decimal(18,6)
    		set @araMiktar=@takimMiktari-@karsilananToplam
    		while(@araMiktar>0)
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
    						@SiparisTakimDT_FID = @takimId,
    						@StokKart_FID = @stokKart_FID,
    						@Aciklama = @koliAciklama,
    						@SevkBarkod = @barkodDizisi,
    						@SevkEdildi = 0,
    						@SECIM = 0,
    						@MiktarTipi = 0,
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
    						@SiparisTakimDT_FID = @takimId,
    						@StokKart_FID = @stokKart_FID,
    						@Aciklama = null,
    						@SevkBarkod = @barkodDizisi,
    						@SevkEdildi = 0,
    						@SECIM = 0,
    						@MiktarTipi = 0,
    						@SevkiyatBarkod_FID = @SevkiyatBarkod_FID2 OUTPUT
    			END
    			set @araMiktar=@araMiktar-1
    		END
    
    		fetch next from cursorTakim into @takimId, @stokKart_FID, @takimMiktari
    	end
    	Close cursorTakim
    	deallocate cursorTakim
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__TakimIcinTopluSevkiyatBarkod.md`</small>

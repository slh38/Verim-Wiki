# __irsaliyeGirisCikislariniYap

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [İrsaliye](../moduller/irsaliye.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> İrsaliye kesildikten sonra sipariş tarafını kapatır — takım ürün varsa üretim giriş (ST_UretimGiris) ve çıkış (ST_UretimCikis) stok fişleri oluşturur, takım değilse __REZERVSTOK stoktan sevk miktarını düşüp sevk edilen miktarı artırır.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@irsaliye_ID` | int |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [__REZERVSTOK](../tablolar/__REZERVSTOK.md) — kolonlar: `SevkEdilenMiktar, StokSevkMiktari`

## Okuduğu tablolar / view'lar

- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `CIKANMIKTAR, FaturaDT_ID, Irsaliye_FID, SiparisDT_FID`
- [SIPARISDT](../tablolar/SIPARISDT.md) — kolonlar: `SiparisDT_ID, Siparis_FID, StokKart_FID, TakimUrun`
- [SPSEVKIYAT](../tablolar/SPSEVKIYAT.md) — kolonlar: `Irsaliye_FID`

## Çağırdığı prosedür / fonksiyonlar

[__GirisStokFisiDTKaydet](../prosedurler/__GirisStokFisiDTKaydet.md), [__irsaliyeCikisStokFisiDTKaydet](../prosedurler/__irsaliyeCikisStokFisiDTKaydet.md), [__irsaliyeCikisStokFisiKaydet](../prosedurler/__irsaliyeCikisStokFisiKaydet.md), [__irsaliyeGirisStokFisiKaydet](../prosedurler/__irsaliyeGirisStokFisiKaydet.md), [__TekliCikisStokFisiDTKaydet](../prosedurler/__TekliCikisStokFisiDTKaydet.md)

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
| Ürt·Brango | uretim | A | 2026-10-06 23:35:42 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 75ca5fb301)"

    ````sql
    CREATE PROCEDURE [dbo].[__irsaliyeGirisCikislariniYap]
    	@irsaliye_ID int
    AS
    BEGIN
    	SET NOCOUNT ON;
    	declare @takimVar bit
    	set @takimVar = 0
    	if exists(select TakimUrun from SIPARISDT with(nolock) where SiparisDT_ID in (select SiparisDT_FID from FATURADT with(nolock) where Irsaliye_FID=@irsaliye_ID) and TakimUrun is not null and TakimUrun != 0 group by TakimUrun)
    	begin
    		set @takimVar = 1
    	end
    	if(@takimVar=1)
    	BEGIN
    	declare @sevkiyatVar bit
    	if exists (select * from SPSEVKIYAT with(nolock) where Irsaliye_FID = @irsaliye_ID)
    	BEGIN
    		set @sevkiyatVar=1
    	END
    	ELSE
    	BEGIN
    		set @sevkiyatVar=0
    	END
    
    	DECLARE	@stokFisi_id2 int
    			EXEC	[dbo].[__irsaliyeCikisStokFisiKaydet]
    				@irsaliye_FID = @irsaliye_ID, @islemKodu = N'ST_UretimCikis',
    				@stokFisi_id2 = @stokFisi_id2 OUTPUT
    
    	declare @faturaDt_ID int
    	declare @siparisDT_FID int
    	declare @miktari decimal(18,6)
    	declare faturaDtCursor cursor for select fDt.FaturaDT_ID, fDt.SiparisDT_FID, fDt.CIKANMIKTAR from FATURADT as fDt with(nolock) where fDt.Irsaliye_FID = @irsaliye_ID
    	open faturaDtCursor
    	fetch next from faturaDtCursor
    	into @faturaDt_ID, @siparisDT_FID, @miktari
    	while @@FETCH_STATUS=0
    	begin
    		declare @takimUrun bit, @siparis_FID int, @stokKart int
    		select @takimUrun = ISNULL(TakimUrun, 0), @siparis_FID = sDt.Siparis_FID, @stokKart=StokKart_FID from SIPARISDT as sDt with(nolock) where sdt.SiparisDT_ID = @siparisDT_FID
    
    		if(@takimUrun=1)
    		BEGIN
    			--girişler
    			DECLARE	@stokFisi_id int
    			EXEC	[dbo].[__irsaliyeGirisStokFisiKaydet]
    				@siparis_FID = @siparis_FID, @siparisDT_FID = @siparisDT_FID,
    				@irsaliye_FID = @irsaliye_ID, @islemKodu = N'ST_UretimGiris',
    				@stokFisi_id = @stokFisi_id OUTPUT
    
    			EXEC	[dbo].[__GirisStokFisiDTKaydet]
    				@stokFisi_FID = @stokFisi_id,
    				@stokKart_FID = @stokKart,
    				@siparisDT_FID = @siparisDT_FID,
    				@miktar = @miktari
    			--cikislar
    			IF( @sevkiyatVar=0 )
    			BEGIN
    				EXEC	[dbo].[__TekliCikisStokFisiDTKaydet]
    					@fatura_FID = @irsaliye_ID,
    					@siparisDT_FIDsi = @siparisDT_FID,
    					@anaMiktar = @miktari,
    					@stokFisi_FID = @stokFisi_id2
    
    			END
    		END
    		ELSE
    		BEGIN
    			--takim değils
    			update __REZERVSTOK with (readpast) set StokSevkMiktari = StokSevkMiktari - @miktari, SevkEdilenMiktar = ISNULL(SevkEdilenMiktar, 0) + @miktari where SiparisDT_FID = @siparisDT_FID
    		END
    
    		fetch next from faturaDtCursor into @faturaDt_ID, @siparisDT_FID, @miktari
    	end
    	close faturaDtCursor
    	deallocate faturaDtCursor
    		IF( @sevkiyatVar=1 )
    			BEGIN
    		EXEC	[dbo].[__irsaliyeCikisStokFisiDTKaydet]
    			@irsaliye_FID = @irsaliye_ID,
    			@stokFisi_FID = @stokFisi_id2
    		END
    	END
    	ELSE
    	BEGIN
    		declare @faturaDt_ID2 int
    		declare @siparisDT_FID2 int
    		declare @miktari2 decimal(18,6)
    		declare faturaDtCursor2 cursor for select fDt.FaturaDT_ID, fDt.SiparisDT_FID, fDt.CIKANMIKTAR from FATURADT as fDt with(nolock) where fDt.Irsaliye_FID = @irsaliye_ID
    		open faturaDtCursor2
    		fetch next from faturaDtCursor2
    		into @faturaDt_ID2, @siparisDT_FID2, @miktari2
    		while @@FETCH_STATUS=0
    		begin
    
    			update __REZERVSTOK set StokSevkMiktari = StokSevkMiktari - @miktari2, SevkEdilenMiktar = ISNULL(SevkEdilenMiktar, 0) + @miktari2 where SiparisDT_FID = @siparisDT_FID2
    
    			fetch next from faturaDtCursor2 into @faturaDt_ID2, @siparisDT_FID2, @miktari2
    		end
    		close faturaDtCursor2
    		deallocate faturaDtCursor2
    	END
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__irsaliyeGirisCikislariniYap.md`</small>

# __faturaGirisCikislariniYap

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Fatura](../moduller/fatura.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Bir satış faturasındaki reçeteli ürünler için üretim çıkış ve üretim giriş stok fişlerini oluşturur (satış anında hammaddeyi düşüp mamulü üretir).

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@fatura_ID` | int |  |

## Açıklama

Parametre: `@fatura_ID`.

1. `__CikisStokFisiKaydet` → `ST_UretimCikis` fişi (hammadde çıkışı).
2. Faturanın her satırı için `__GirisStokFisiKaydet` → `ST_UretimGiris` fişi + `__GirisStokFisiDTKaydet` (mamul girişi), `__TekliCikisStokFisiDTKaydet` (reçete bileşenlerinin çıkışı).
3. Son olarak `__CikisStokFisiDTKaydet`.

Restoranda reçeteli ürünün (ör. döner porsiyonu) satışında hammadde stoğunun düşülmesini sağlar. Alış tarafındaki karşılığı: `__AlisFaturasiGirisCikislariniYap`.

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [__REZERVSTOK](../tablolar/__REZERVSTOK.md) — kolonlar: `StokSevkMiktari`

## Okuduğu tablolar / view'lar

- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `CIKANMIKTAR, FaturaDT_ID, Fatura_FID, SiparisDT_FID`
- [SIPARISDT](../tablolar/SIPARISDT.md) — kolonlar: `SiparisDT_ID, Siparis_FID, StokKart_FID, TakimUrun`
- [SPSEVKIYAT](../tablolar/SPSEVKIYAT.md) — kolonlar: `Fatura_FID`

## Çağırdığı prosedür / fonksiyonlar

[__CikisStokFisiDTKaydet](../prosedurler/__CikisStokFisiDTKaydet.md), [__CikisStokFisiKaydet](../prosedurler/__CikisStokFisiKaydet.md), [__GirisStokFisiDTKaydet](../prosedurler/__GirisStokFisiDTKaydet.md), [__GirisStokFisiKaydet](../prosedurler/__GirisStokFisiKaydet.md), [__TekliCikisStokFisiDTKaydet](../prosedurler/__TekliCikisStokFisiDTKaydet.md)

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

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 80994d82fb)"

    ````sql
    CREATE PROCEDURE [dbo].[__faturaGirisCikislariniYap]
    	@fatura_ID int
    AS
    BEGIN
    	SET NOCOUNT ON;
    	declare @takimVar bit
    	set @takimVar = 0
    	if exists(select TakimUrun from SIPARISDT with(nolock) where SiparisDT_ID in (select SiparisDT_FID from FATURADT with(nolock) where Fatura_FID=@fatura_ID) and TakimUrun is not null and TakimUrun != 0 group by TakimUrun)
    	begin
    		set @takimVar = 1
    	end
    	if(@takimVar=1)
    	BEGIN
    	declare @sevkiyatVar bit
    	if exists (select * from SPSEVKIYAT with(nolock) where Fatura_FID = @fatura_ID)
    	BEGIN
    		set @sevkiyatVar=1
    	END
    	ELSE
    	BEGIN
    		set @sevkiyatVar=0
    	END
    
    	DECLARE	@stokFisi_id2 int
    			EXEC	[dbo].[__CikisStokFisiKaydet]
    				@fatura_FID = @fatura_ID, @islemKodu = N'ST_UretimCikis',
    				@stokFisi_id2 = @stokFisi_id2 OUTPUT
    
    	declare @faturaDt_ID int
    	declare @siparisDT_FID int
    	declare @miktari decimal(18,6)
    	declare faturaDtCursor cursor for select fDt.FaturaDT_ID, fDt.SiparisDT_FID, fDt.CIKANMIKTAR from FATURADT as fDt with(nolock) where fDt.Fatura_FID = @fatura_ID
    	open faturaDtCursor
    	fetch next from faturaDtCursor
    	into @faturaDt_ID, @siparisDT_FID, @miktari
    	while @@FETCH_STATUS=0
    	begin
    		declare @takimUrun bit, @siparis_FID int, @stokKart int
    		select @takimUrun = ISNULL(TakimUrun, 0), @siparis_FID = sDt.Siparis_FID, @stokKart=StokKart_FID   from SIPARISDT as sDt with(nolock) where sdt.SiparisDT_ID = @siparisDT_FID
    
    		if(@takimUrun=1)
    		BEGIN
    			--girişler
    			DECLARE	@stokFisi_id int
    			EXEC	[dbo].[__GirisStokFisiKaydet]
    				@siparis_FID = @siparis_FID, @siparisDT_FID = @siparisDT_FID,
    				@fatura_FID = @fatura_ID, @islemKodu = N'ST_UretimGiris',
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
    					@fatura_FID = @fatura_ID,
    					@siparisDT_FIDsi = @siparisDT_FID,
    					@anaMiktar = @miktari,
    					@stokFisi_FID = @stokFisi_id2
    
    			END
    		END
    		ELSE
    		BEGIN
    			--takim değils
    			update __REZERVSTOK with (readpast) set StokSevkMiktari = StokSevkMiktari - @miktari where SiparisDT_FID = @siparisDT_FID
    		END
    
    		fetch next from faturaDtCursor into @faturaDt_ID, @siparisDT_FID, @miktari
    	end
    	close faturaDtCursor
    	deallocate faturaDtCursor
    		IF( @sevkiyatVar=1 )
    			BEGIN
    		EXEC	[dbo].[__CikisStokFisiDTKaydet]
    			@fatura_FID = @fatura_ID,
    			@stokFisi_FID = @stokFisi_id2
    		END
    	END
    	ELSE
    	BEGIN
    		declare @faturaDt_ID2 int
    		declare @siparisDT_FID2 int
    		declare @miktari2 decimal(18,6)
    		declare faturaDtCursor2 cursor for select fDt.FaturaDT_ID, fDt.SiparisDT_FID, fDt.CIKANMIKTAR from FATURADT as fDt with(nolock) where fDt.Fatura_FID = @fatura_ID
    		open faturaDtCursor2
    		fetch next from faturaDtCursor2
    		into @faturaDt_ID2, @siparisDT_FID2, @miktari2
    		while @@FETCH_STATUS=0
    		begin
    
    			update __REZERVSTOK set StokSevkMiktari = StokSevkMiktari - @miktari where SiparisDT_FID = @siparisDT_FID2
    
    			fetch next from faturaDtCursor2 into @faturaDt_ID2, @siparisDT_FID2, @miktari2
    		end
    		close faturaDtCursor2
    		deallocate faturaDtCursor2
    	END
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__faturaGirisCikislariniYap.md`</small>

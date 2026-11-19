# __SiparisHazirMiktarGuncelleSevkiyatBarkodare

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Sipariş / Teklif / Rezerv](../moduller/siparis.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Sipariş satırının HAZIRMIKTAR ve PaketAdedi değerlerini sevkiyat barkodlarından hesaplar (barkodun 13–19. karakterleri miktar olarak okunur).

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@siparisDT_FID` | int |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [SIPARISDT](../tablolar/SIPARISDT.md) — kolonlar: `HAZIRMIKTAR, PaketAdedi, SevkEdilenPaket`

## Okuduğu tablolar / view'lar

- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `MIKTARI, SiparisDT_FID`
- [SEVKIYATBARKOD](../tablolar/SEVKIYATBARKOD.md) — kolonlar: `SevkBarkod, SiparisDT_FID`
- [SIPARISTAKIMDT](../tablolar/SIPARISTAKIMDT.md) — kolonlar: `SiparisDT_FID, StokKart_FID, ToplamMiktar`
- [SPSEVKIYATDT](../tablolar/SPSEVKIYATDT.md) — kolonlar: `SiparisDT_FID`
- [STOKKOLI](../tablolar/STOKKOLI.md) — kolonlar: `StokKart_FID`
- [__SECENEKLER](../tablolar/__SECENEKLER.md) — kolonlar: `SevkiyatTuru`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:33 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:05 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:25 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:47 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:12 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:05 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:47 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:23 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:57 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:44 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 9b65106584)"

    ````sql
    CREATE PROCEDURE [dbo].[__SiparisHazirMiktarGuncelleSevkiyatBarkodare]
    	@siparisDT_FID int
    AS
    BEGIN
    	SET NOCOUNT ON;
    
    	declare @sevkiyatTuru varchar(20)
    	select  TOP 1 @sevkiyatTuru = _secenek.SevkiyatTuru from __SECENEKLER as _secenek with(nolock)
    	declare @takimUrun bit
    
    	select @takimUrun = ISNULL(SIPARISDT.TakimUrun, 0) from SIPARISDT where SIPARISDT.SiparisDT_ID = @siparisDT_FID
    
    	IF( @sevkiyatTuru ='Normal Sevkiyat')
    	BEGIN
    	declare @sevkEdilmemisBarkodSayisi int
    	select @sevkEdilmemisBarkodSayisi = COUNT(*) from SEVKIYATBARKOD as sBarkod with(nolock) where sBarkod.SiparisDT_FID=@siparisDT_FID
    
    	declare @koliSayisi int=0
    
    	if(@takimUrun = 1)
    	BEGIN
    		declare @anlikKoliSayisi int
    		declare @altMiktar int
    		declare @koliStok varchar(50), @toplamMiktar decimal(18,6)
    		declare cursorKoli cursor for select SIPARISTAKIMDT.StokKart_FID, SIPARISTAKIMDT.ToplamMiktar from SIPARISTAKIMDT where SIPARISTAKIMDT.SiparisDT_FID = @siparisDT_FID
    		open cursorKoli
    		fetch next from cursorKoli
    		into @koliStok, @toplamMiktar
    		while @@FETCH_STATUS=0
    		begin
    			select @anlikKoliSayisi = COUNT(*) from STOKKOLI as sBarkod with(nolock) where sBarkod.StokKart_FID = @koliStok
    			if(@anlikKoliSayisi=0)
    			BEGIN
    				set @anlikKoliSayisi=1
    			END
    
    			set @koliSayisi = @koliSayisi + (@anlikKoliSayisi * @toplamMiktar)
    
    			fetch next from cursorKoli into @koliStok, @toplamMiktar
    		end
    		Close cursorKoli
    		deallocate cursorKoli
    
    
    	END
    	ELSE
    	BEGIN
    	select @koliSayisi = COUNT(*) from STOKKOLI as sBarkod with(nolock) where sBarkod.StokKart_FID = (select SIPARISDT.StokKart_FID from SIPARISDT where SIPARISDT.SiparisDT_ID = @siparisDT_FID)
    	END
    
    	if(@koliSayisi=0)
    	BEGIN
    		set @koliSayisi=1
    	END
    
    	declare @faturaToplam decimal(18,6)
    	select @faturaToplam = SUM(MIKTARI) from FATURADT as fDT with(nolock) where fDT.SiparisDT_FID = @siparisDT_FID
    
    	declare @siparisMiktari decimal(18,6)
    	select @siparisMiktari = MIKTARI from SIPARISDT as sDT with(nolock) where sDT.SiparisDT_ID = @siparisDT_FID
    
    	declare @ortKoli decimal(18,6), @miktar decimal(18,6)
    
    	IF(@takimUrun=1)
    	BEGIN
        set @ortKoli = @koliSayisi / @siparisMiktari;
    	END
    	ELSE
    	BEGIN
    	set @ortKoli = @koliSayisi
    	END
    
    	if(@ortKoli>0)
    	BEGIN
    		set @miktar = FLOOR(@sevkEdilmemisBarkodSayisi / @ortKoli);
    	END
    	ELSE
    	BEGIN
    		set @miktar = 1;
    	END
    
    	if(@faturaToplam != null)
    	BEGIN
    		if ((@faturaToplam + @miktar) > @siparisMiktari)
    		BEGIN
    			set @miktar = @siparisMiktari - @faturaToplam;
    		END
    	END
    
    	update SIPARISDT with (readpast) set HAZIRMIKTAR = @miktar, PaketAdedi = (select Count(*) from SEVKIYATBARKOD as barkod with(nolock) where barkod.SiparisDT_FID = @SiparisDT_FID), SevkEdilenPaket = (select count(*) from SPSEVKIYATDT as sDT with(nolock) where sDT.SiparisDT_FID = @SiparisDT_FID) where SiparisDT_ID = @siparisDT_FID
    	END
    	ELSE
    	BEGIN
    
    		update SIPARISDT with (readpast) set HAZIRMIKTAR = (select SUM( CONVERT(float, SUBSTRING(SevkBarkod,13,7))) from SEVKIYATBARKOD where SEVKIYATBARKOD.SiparisDT_FID = SIPARISDT.SiparisDT_ID)
    
    	END
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__SiparisHazirMiktarGuncelleSevkiyatBarkodare.md`</small>

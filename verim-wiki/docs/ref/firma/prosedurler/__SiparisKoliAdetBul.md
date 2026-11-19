# __SiparisKoliAdetBul

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Sipariş / Teklif / Rezerv](../moduller/siparis.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Bir sipariş satırının kaç koli/paketten oluştuğunu (STOKKOLI) ve okutulan barkod sayısıyla tamamlanıp tamamlanmadığını bulur — GeraPOSWeb irsaliye oluştururken kullanır.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@SiparisDT_FID` | int |  |
| 2 | `@gelenBarkodSayisi` | int |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [BIRIMTANIMDT](../tablolar/BIRIMTANIMDT.md) — kolonlar: `BIRIM, BirimTanim_FID, CARPAN, StokKart_FID`
- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `MIKTARI, SiparisDT_FID`
- [SIPARISDT](../tablolar/SIPARISDT.md) — kolonlar: `CIKANMIKTAR, MIKTARI, REFCARP, SiparisDT_ID, StokKart_FID`
- [SIPARISTAKIMDT](../tablolar/SIPARISTAKIMDT.md) — kolonlar: `Birimi, SiparisDT_FID, StokKart_FID, ToplamMiktar`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `BirimTanim_FID, StokKart_ID, TakimUrun`
- [STOKKOLI](../tablolar/STOKKOLI.md) — kolonlar: `StokKart_FID`
- [__SECENEKLER](../tablolar/__SECENEKLER.md) — kolonlar: `LokasyonTakibiYap`
- [__SIPARISREZERVLOKASYON](../tablolar/__SIPARISREZERVLOKASYON.md) — kolonlar: `SiparisDT_FID`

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

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash cbb1b10540)"

    ````sql
    CREATE PROCEDURE [dbo].[__SiparisKoliAdetBul]
    	@SiparisDT_FID int,
    	@gelenBarkodSayisi int
    AS
    BEGIN
    	SET NOCOUNT ON;
    	declare @stokKart_FID int, @siparisMiktari decimal(18,6), @stokRefCarp decimal(18,6)
    	select @stokKart_FID = StokKart_FID, @siparisMiktari = MIKTARI, @stokRefCarp = ISNULL(REFCARP, 1) from SIPARISDT with(nolock) where SiparisDT_ID=@SiparisDT_FID
    	if (exists(Select * from __SIPARISREZERVLOKASYON where SiparisDT_FID = @SiparisDT_FID) and exists(Select Top 1 __SECENEKLER.LokasyonTakibiYap from __SECENEKLER where __SECENEKLER.LokasyonTakibiYap=1))
    	BEGIN
    	select @siparisMiktari = ISNULL(CIKANMIKTAR, MIKTARI), @stokRefCarp = 1 from SIPARISDT with(nolock) where SiparisDT_ID=@SiparisDT_FID
    	END
    	declare @faturaMiktar decimal(18,6)
    	set @faturaMiktar = ISNULL((select SUM(MIKTARI) from FATURADT with(nolock) where SiparisDT_FID = @SiparisDT_FID),0)
    
    	declare @sayac int
    	set @sayac=0
    
    if((select TakimUrun from STOKKART where StokKart_ID=@stokKart_FID)=1)
    BEGIN
    	declare @takimStokId int, @takimMiktar decimal(18,6), @birimTanim varchar(20)
    	declare takimCursor cursor for select t.StokKart_FID, t.ToplamMiktar, t.Birimi from SIPARISTAKIMDT as t with(nolock) where t.SiparisDT_FID=@SiparisDT_FID
    	open takimCursor
    	fetch next from takimCursor
    	into @takimStokId, @takimMiktar, @birimTanim
    	while @@FETCH_STATUS=0
    	BEGIN
    		declare @refCarp decimal(18,6)
    		if exists((select BIRIM from BIRIMTANIMDT with(nolock) where BirimTanim_FID = (select BirimTanim_FID from STOKKART with(nolock) where StokKart_ID =@takimStokId) and BIRIMTANIMDT.BIRIM = @birimTanim))
    		BEGIN
    			set @refCarp = (select CARPAN from BIRIMTANIMDT with(nolock) where BirimTanim_FID = (select BirimTanim_FID from STOKKART with(nolock) where StokKart_ID =@takimStokId) and BIRIMTANIMDT.BIRIM = @birimTanim)
    		END
    		ELSE
    		BEGIN
    			select @refCarp = ISNULL(CARPAN,1) from BIRIMTANIMDT with(nolock) where StokKart_FID = @takimStokId and BIRIMTANIMDT.BIRIM = @birimTanim
    		END
    
    		if((select Count(*) from STOKKOLI as sK where StokKart_FID=@takimStokId)=0)
    		BEGIN
    			set @sayac = @sayac + (@takimMiktar * @refCarp)
    		END
    		ELSE
    		BEGIN
    			set @sayac = @sayac + ((select Count(*) from STOKKOLI as sK with(nolock) where StokKart_FID=@takimStokId) * (@takimMiktar * @refCarp))
    		END
    
    		fetch next from takimCursor into @takimStokId, @takimMiktar, @birimTanim
    	END
    	close takimCursor
    	deallocate takimCursor
    
    	set @sayac = (Convert(decimal(18,6), @sayac) / Convert(decimal(18,6), @siparisMiktari))
    END
    ELSE
    BEGIN
    	if((select Count(*) from STOKKOLI as sK with(nolock) where StokKart_FID=@stokKart_FID)=0)
    	BEGIN
    		set @sayac = @sayac + @stokRefCarp
    	END
    	ELSE
    	BEGIN
    		set @sayac = @sayac + ((select Count(*) from STOKKOLI as sK with(nolock) where StokKart_FID=@stokKart_FID) * @stokRefCarp)
    	END
    END
    
    if(@sayac=0)
    BEGIN
    	set @sayac = 1
    END
    
    declare @miktar decimal(18,6)
    
    set @miktar = Convert(decimal(18,6), @gelenBarkodSayisi)%Convert(decimal(18,6), @sayac)
    if(@miktar=0)
    BEGIN
    	set @miktar =  CEILING(Convert(decimal(18,6), @gelenBarkodSayisi) / Convert(decimal(18,6), @sayac))
    
    	if((@miktar + @faturaMiktar)<=@siparisMiktari)
    	BEGIN
    		select Convert(int, CEILING(Convert(decimal(18,6), @gelenBarkodSayisi) / Convert(decimal(18,6), @sayac))) as Adet
    	END
    	ELSE
    	BEGIN
    		select Convert(int, (@siparisMiktari - @faturaMiktar)) as Adet
    	END
    END
    ELSE
    BEGIN
    	select -9999 as Adet
    END
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__SiparisKoliAdetBul.md`</small>

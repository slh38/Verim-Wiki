# __GirisStokFisiDTKaydet

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Stok Fişi (sayım, fire, üretim, transfer, devir fişleri)](../moduller/stokfisi.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Üretim giriş fişine sipariş satırının takım ürününü giriş satırı olarak yazar.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@stokFisi_FID` | int |  |
| 2 | `@stokKart_FID` | int |  |
| 3 | `@siparisDT_FID` | int |  |
| 4 | `@miktar` | decimal(18,6) |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [STOKFISIDT](../tablolar/STOKFISIDT.md) — kolonlar: `ACIKLAMA, ANABIRIMFIYAT, BIRIMFIYAT, BIRIMI, BIRIMMALIYET, DONEM, DVZBIRIMFIYAT, DVZBIRIMMALIYETI, DVZTOPLAMMALIYET, Depolar_FID, GC_Tipi, GIRENMIKTAR, IRSALIYETARIHI, IR_SATIR, ISLEMKODU, ISLEMTARIHI, ISLEMTIPI, IS_IRSALIYEDEN, KDVSIZTOPLAM, KDVTL, KODU, MIKTARI, PARABIRIMI, REFBIRIMI, REFCARP, STOKDOVIZEDERI, STOKDOVIZI, SiparisDT_FID, StokFisi_FID, StokKart_FID, TOPLAM, TOPLAMMALIYET, TURU`

## Okuduğu tablolar / view'lar

- [BIRIMTANIMDT](../tablolar/BIRIMTANIMDT.md) — kolonlar: `BIRIM, BirimTanimDT_ID, BirimTanim_FID, CARPAN, StokKart_FID`
- [SIPARISDT](../tablolar/SIPARISDT.md) — kolonlar: `ACIKLAMA, Depolar_FID, KODU, REFBIRIMI, REFCARP, SiparisDT_ID`
- [SIPARISTAKIMDT](../tablolar/SIPARISTAKIMDT.md) — kolonlar: `Birimi, SiparisDT_FID, StokKart_FID`
- [STOKFISI](../tablolar/STOKFISI.md) — kolonlar: `Depolar_FID, StokFisi_ID`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `BirimTanim_FID, KDV, STOKADI, STOKKODU, StokKart_ID, VarsayilanBirim, VarsayilanBirim_FID`
- [TAKIMURUN](../tablolar/TAKIMURUN.md) — kolonlar: `Birimi, StokKart2_FID, StokKart_FID`

## Çağırdığı prosedür / fonksiyonlar

[__maliyetAl](../prosedurler/__maliyetAl.md)

## Bu nesneyi kullananlar

[__faturaGirisCikislariniYap](../prosedurler/__faturaGirisCikislariniYap.md), [__FaturaIslemleri](../prosedurler/__FaturaIslemleri.md), [__irsaliyeGirisCikislariniYap](../prosedurler/__irsaliyeGirisCikislariniYap.md)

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
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:44 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:41 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash c7709ca511)"

    ````sql
    CREATE PROCEDURE [dbo].[__GirisStokFisiDTKaydet]
    	@stokFisi_FID int,
    	@stokKart_FID int,
    	@siparisDT_FID int,
    	@miktar decimal(18, 6)
    AS
    BEGIN
    	SET NOCOUNT ON;
    	set language turkish
    
    	declare @refCarp decimal(18,6)
    	 select @refCarp = Convert(decimal(18,6),ISNULL(REFCARP,1)) from SIPARISDT as sDt with(nolock) where sDt.SiparisDT_ID = @siparisDT_FID
    
    	declare @kdvOran decimal(18, 6)
    
    	select @kdvOran = (ISNULL(KDV,0) /100) from STOKKART with(nolock) where StokKart_ID = @stokKart_FID
    
    	declare @toplamBirimFiyat decimal(18,6)
    	set @toplamBirimFiyat=0
    
    
    IF( @siparisDT_FID is not null )
    BEGIN
    
    declare @takimStokId int
    	declare @takimBirim varchar(50)
    	declare cursorTakim cursor for select sTDt.StokKart_FID, sTDt.Birimi from SIPARISTAKIMDT as sTDt with(nolock) where sTDt.SiparisDT_FID = @siparisDT_FID
    	open cursorTakim
    	fetch next from cursorTakim
    	into @takimStokId, @takimBirim
    	while @@FETCH_STATUS=0
    	BEGIN
    		DECLARE	@birimFiyat varchar(50)
    		EXEC	[dbo].[__maliyetAl]
    			@stokKart_ID = @takimStokId,
    			@kdvDurum = N'Kdv_Haric',
    			@birimFiyat = @birimFiyat OUTPUT
    
    			declare @takimSiraCarpan decimal(18,6)
    			set @takimSiraCarpan=1
    
    			if exists(select * from BIRIMTANIMDT with(nolock) where StokKart_FID = @takimStokId and BIRIM=@takimBirim)
    			BEGIN
    				select @takimSiraCarpan = ISNULL(CARPAN, 1) from BIRIMTANIMDT with(nolock) where StokKart_FID = @takimStokId and BIRIM=@takimBirim
    			END
    			ELSE
    			BEGIN
    				declare @birimTanim int
    				declare @VarsayilanBirim_FID int
    				declare	@StokBirimCarpan decimal(18,6)
    				select @birimTanim = BirimTanim_FID, @VarsayilanBirim_FID = ISNULL(VarsayilanBirim_FID, -1) from STOKKART as s with(nolock) where s.StokKart_ID = 69
    
    				if(@VarsayilanBirim_FID = -1)
    				begin
    					  select TOP 1 @takimSiraCarpan = ISNULL(CARPAN, 1) from BIRIMTANIMDT with(nolock) where BirimTanim_FID = @birimTanim
    				end
    				else
    				begin
    					  select @takimSiraCarpan = ISNULL(CARPAN, 1) from BIRIMTANIMDT with(nolock) where BirimTanimDT_ID = @VarsayilanBirim_FID
    				end
    			END
    			set @toplamBirimFiyat = @toplamBirimFiyat + (@birimFiyat * @takimSiraCarpan)
    
    		fetch next from cursorTakim into @takimStokId, @takimBirim
    	END
    	close cursorTakim
    	deallocate cursorTakim
    
    	insert into STOKFISIDT
    			(StokFisi_FID
                ,StokKart_FID
                ,Depolar_FID
                ,ISLEMTARIHI
                ,DONEM
                ,TURU
                ,ACIKLAMA
                ,GIRENMIKTAR
                ,MIKTARI
                ,REFBIRIMI
                ,REFCARP
                ,BIRIMI
                ,PARABIRIMI
                ,BIRIMFIYAT
                ,KDVTL
                ,TOPLAM
    			,DVZBIRIMFIYAT
    			,STOKDOVIZEDERI
    			,ANABIRIMFIYAT
    			,BIRIMMALIYET
    			,TOPLAMMALIYET
    			,DVZBIRIMMALIYETI
    			,DVZTOPLAMMALIYET
    			,KDVSIZTOPLAM
    			,IRSALIYETARIHI
    			,KODU
    			,IR_SATIR
    			,STOKDOVIZI
    			,IS_IRSALIYEDEN
    			,ISLEMKODU
    			,GC_Tipi
    			,SiparisDT_FID
    			,ISLEMTIPI)
    			values
    			(@stokFisi_FID
    			,@stokKart_FID
    			,(select sF.Depolar_FID from SIPARISDT as sF with(nolock) where sF.SiparisDT_ID = @siparisDT_FID)
    			,CONVERT(date, getdate())
    			,(select DATENAME(MONTH, GETDATE()))
    			,'Stok'
    			,(select ACIKLAMA from SIPARISDT as sDt with(nolock) where sDt.SiparisDT_ID = @siparisDT_FID)
    			,@miktar * @refCarp
    			,@miktar
    			,(select REFBIRIMI from SIPARISDT as sDt with(nolock) where sDt.SiparisDT_ID = @siparisDT_FID)
    			,@refCarp
    			,(select REFBIRIMI from SIPARISDT as sDt with(nolock) where sDt.SiparisDT_ID = @siparisDT_FID)
    			,'TL'
    			,@toplamBirimFiyat--birimfiyat
    			,@toplamBirimFiyat * @kdvOran * @miktar * @refCarp--kdvtl
    			,@toplamBirimFiyat * @miktar * @refCarp--toplam
    			,@toplamBirimFiyat--birimfiyat
    			,@toplamBirimFiyat * @miktar * @refCarp--toplam
    			,@toplamBirimFiyat--birimfiyat
    			,@toplamBirimFiyat--birimfiyat
    			,@toplamBirimFiyat * @miktar * @refCarp--toplam
    			,@toplamBirimFiyat--birimfiyat
    			,@toplamBirimFiyat * @miktar * @refCarp--toplam
    			,@toplamBirimFiyat * @miktar * @refCarp--toplam
    			,CONVERT(date, getdate())
    			,(select KODU from SIPARISDT as sDt with(nolock) where sDt.SiparisDT_ID = @siparisDT_FID)
    			,'0-00001'
    			,'TL'
    			,1
    			,'ST_UretimGiris'
    			,1
    			,@siparisDT_FID
    			,'Üretim Giriş')
    
    END
    ELSE
    BEGIN
    
    
    	declare cursorTakim cursor for select sTDt.StokKart_FID, sTDt.Birimi from TAKIMURUN as sTDt with(nolock) where sTDt.StokKart2_FID = @stokKart_FID
    	open cursorTakim
    	fetch next from cursorTakim
    	into @takimStokId, @takimBirim
    	while @@FETCH_STATUS=0
    	BEGIN
    		EXEC	[dbo].[__maliyetAl]
    			@stokKart_ID = @takimStokId,
    			@kdvDurum = N'Kdv_Haric',
    			@birimFiyat = @birimFiyat OUTPUT
    
    			set @takimSiraCarpan=1
    
    			if exists(select * from BIRIMTANIMDT with(nolock) where StokKart_FID = @takimStokId and BIRIM=@takimBirim)
    			BEGIN
    				select @takimSiraCarpan = ISNULL(CARPAN, 1) from BIRIMTANIMDT with(nolock) where StokKart_FID = @takimStokId and BIRIM=@takimBirim
    			END
    			ELSE
    			BEGIN
    				select @birimTanim = BirimTanim_FID, @VarsayilanBirim_FID = ISNULL(VarsayilanBirim_FID, -1) from STOKKART as s with(nolock) where s.StokKart_ID = 69
    
    				if(@VarsayilanBirim_FID = -1)
    				begin
    					  select TOP 1 @takimSiraCarpan = ISNULL(CARPAN, 1) from BIRIMTANIMDT with(nolock) where BirimTanim_FID = @birimTanim
    				end
    				else
    				begin
    					  select @takimSiraCarpan = ISNULL(CARPAN, 1) from BIRIMTANIMDT with(nolock) where BirimTanimDT_ID = @VarsayilanBirim_FID
    				end
    			END
    			set @toplamBirimFiyat = @toplamBirimFiyat + (@birimFiyat * @takimSiraCarpan)
    
    		fetch next from cursorTakim into @takimStokId, @takimBirim
    	END
    	close cursorTakim
    	deallocate cursorTakim
    
    	insert into STOKFISIDT
    			(StokFisi_FID
                ,StokKart_FID
                ,Depolar_FID
                ,ISLEMTARIHI
                ,DONEM
                ,TURU
                ,ACIKLAMA
                ,GIRENMIKTAR
                ,MIKTARI
                ,REFBIRIMI
                ,REFCARP
                ,BIRIMI
                ,PARABIRIMI
                ,BIRIMFIYAT
                ,KDVTL
                ,TOPLAM
    			,DVZBIRIMFIYAT
    			,STOKDOVIZEDERI
    			,ANABIRIMFIYAT
    			,BIRIMMALIYET
    			,TOPLAMMALIYET
    			,DVZBIRIMMALIYETI
    			,DVZTOPLAMMALIYET
    			,KDVSIZTOPLAM
    			,IRSALIYETARIHI
    			,KODU
    			,IR_SATIR
    			,STOKDOVIZI
    			,IS_IRSALIYEDEN
    			,ISLEMKODU
    			,GC_Tipi
    			,SiparisDT_FID)
    			values
    			(@stokFisi_FID
    			,@stokKart_FID
    			,(select sF.Depolar_FID from STOKFISI as sF with(nolock) where sF.StokFisi_ID = @stokFisi_FID)
    			,CONVERT(date, getdate())
    			,(select DATENAME(MONTH, GETDATE()))
    			,'Stok'
    			,(select STOKADI from STOKKART as sDt with(nolock) where sDt.StokKart_ID = @stokKart_FID)
    			,@miktar * @refCarp
    			,@miktar
    			,(select VarsayilanBirim from STOKKART as sDt with(nolock) where sDt.StokKart_ID = @stokKart_FID)
    			,@refCarp
    			,(select VarsayilanBirim from STOKKART as sDt with(nolock) where sDt.StokKart_ID = @stokKart_FID)
    			,'TL'
    			,@toplamBirimFiyat--birimfiyat
    			,@toplamBirimFiyat * @kdvOran * @miktar * @refCarp--kdvtl
    			,@toplamBirimFiyat * @miktar * @refCarp--toplam
    			,@toplamBirimFiyat--birimfiyat
    			,@toplamBirimFiyat * @miktar * @refCarp--toplam
    			,@toplamBirimFiyat--birimfiyat
    			,@toplamBirimFiyat--birimfiyat
    			,@toplamBirimFiyat * @miktar * @refCarp--toplam
    			,@toplamBirimFiyat--birimfiyat
    			,@toplamBirimFiyat * @miktar * @refCarp--toplam
    			,@toplamBirimFiyat * @miktar * @refCarp--toplam
    			,CONVERT(date, getdate())
    			,(select STOKKODU from STOKKART as sDt with(nolock) where sDt.StokKart_ID = @stokKart_FID)
    			,'0-00001'
    			,'TL'
    			,1
    			,'ST_UretimGiris'
    			,1
    			,@siparisDT_FID
    			)
    
    END
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__GirisStokFisiDTKaydet.md`</small>

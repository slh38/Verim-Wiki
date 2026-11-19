# __TekliCikisStokFisiDTKaydet

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Stok Fişi (sayım, fire, üretim, transfer, devir fişleri)](../moduller/stokfisi.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Sevkiyatı olmayan takım ürün satırı için bileşenlerin çıkış satırlarını (TAKIMURUN oranlarıyla) yazar.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@fatura_FID` | int |  |
| 2 | `@siparisDT_FIDsi` | int |  |
| 3 | `@anaMiktar` | decimal(18,6) |  |
| 4 | `@stokFisi_FID` | int |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [STOKFISIDT](../tablolar/STOKFISIDT.md) — kolonlar: `ACIKLAMA, ANABIRIMFIYAT, BIRIMFIYAT, BIRIMI, BIRIMMALIYET, CIKANMIKTAR, DONEM, DVZBIRIMFIYAT, DVZBIRIMMALIYETI, DVZTOPLAMMALIYET, Depolar_FID, GC_Tipi, IRSALIYETARIHI, IR_SATIR, ISLEMKODU, ISLEMTARIHI, ISLEMTIPI, IS_IRSALIYEDEN, KDVSIZTOPLAM, KDVTL, KODU, LOKASYON, MIKTARI, PARABIRIMI, REFBIRIMI, REFCARP, STOKDOVIZEDERI, STOKDOVIZI, SiparisDT_FID, SiparisTakimDT_FID, StokFisi_FID, StokKart_FID, TOPLAM, TOPLAMMALIYET, TURU`

## Okuduğu tablolar / view'lar

- [BIRIMTANIMDT](../tablolar/BIRIMTANIMDT.md) — kolonlar: `BirimTanimDT_ID, CARPAN`
- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `FaturaDT_ID, StokKart_FID`
- [SIPARISDT](../tablolar/SIPARISDT.md) — kolonlar: `Depolar_FID, SiparisDT_ID`
- [SIPARISTAKIMDT](../tablolar/SIPARISTAKIMDT.md) — kolonlar: `Birimi, Miktar, REFCARP, SiparisDT_FID, SiparisTakimDT_ID, StokAdi, StokKart_FID, StokKodu`
- [STOKFISI](../tablolar/STOKFISI.md) — kolonlar: `Depolar_FID, StokFisi_ID`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `KDV, STOKADI, STOKKODU, StokKart_ID, VarsayilanBirim, VarsayilanBirimCarpan, VarsayilanBirim_FID`
- [TAKIMURUN](../tablolar/TAKIMURUN.md) — kolonlar: `Miktar, StokKart2_FID, StokKart_FID`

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
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:45 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:41 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 8a5c68d190)"

    ````sql
    CREATE PROCEDURE [dbo].[__TekliCikisStokFisiDTKaydet]
    	@fatura_FID int ,
    	@siparisDT_FIDsi int ,
    	@anaMiktar decimal(18,6),
    	@stokFisi_FID int
    	as
    BEGIN
    	SET NOCOUNT ON;
    	set language turkish
    
    
    IF( @siparisDT_FIDsi is not null )
    BEGIN
    
    	declare @siparisTakimDT_ID int
    	declare @miktar decimal(18,6)
    	declare @stokKart_FID int
    	declare cursorTakim cursor for select SiparisTakimDT_ID, Miktar, StokKart_FID from	SIPARISTAKIMDT as takimDt with(nolock) where takimDt.SiparisDT_FID = @siparisDT_FIDsi
    	open cursorTakim
    	fetch next from cursorTakim
    	into @siparisTakimDT_ID, @miktar, @stokKart_FID
    	while @@FETCH_STATUS=0
    	BEGIN
    
    	declare @refCarp decimal(18,6)
    	select @refCarp = ISNULL(CARPAN,1) from BIRIMTANIMDT with(nolock) where BirimTanimDT_ID = (select VarsayilanBirim_FID from STOKKART with(nolock) where StokKart_ID =@stokKart_FID )
    
    	declare @kdvOran decimal(18, 6)
    	select @kdvOran = (ISNULL(KDV,0) /100) from STOKKART with(nolock) where StokKart_ID = @stokKart_FID
    
    		DECLARE	@birimFiyat varchar(50)
    		EXEC	[dbo].[__maliyetAl]
    			@stokKart_ID = @stokKart_FID,
    			@kdvDurum = N'Kdv_Haric',
    			@birimFiyat = @birimFiyat OUTPUT
    
    
    	insert into STOKFISIDT
    			(StokFisi_FID
                ,StokKart_FID
                ,Depolar_FID
                ,ISLEMTARIHI
                ,DONEM
                ,TURU
                ,ACIKLAMA
                ,CIKANMIKTAR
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
    			,LOKASYON
    			,SiparisDT_FID
    			,SiparisTakimDT_FID
    			,ISLEMTIPI)
    			values
    			(@stokFisi_FID
    			,@stokKart_FID
    			,(select sF.Depolar_FID from SIPARISDT as sF with(nolock) where sF.SiparisDT_ID = @siparisDT_FIDsi)
    			,CONVERT(date, getdate())
    			,(select DATENAME(MONTH, GETDATE()))
    			,'Stok'
    			,(select StokAdi from SIPARISTAKIMDT as sDt with(nolock) where sDt.SiparisTakimDT_ID = @siparisTakimDT_ID)
    			,@miktar * @refCarp * @anaMiktar
    			,@miktar * @anaMiktar
    			,(select Birimi from SIPARISTAKIMDT as sDt with(nolock) where sDt.SiparisTakimDT_ID = @siparisTakimDT_ID)
    			,@refCarp
    			,(select Birimi from SIPARISTAKIMDT as sDt with(nolock) where sDt.SiparisTakimDT_ID = @siparisTakimDT_ID)
    			,'TL'
    			,@birimFiyat--birimfiyat
    			,@birimFiyat * @kdvOran * @miktar * @refCarp * @anaMiktar--kdvtl
    			,@birimFiyat * @miktar* @anaMiktar * @refCarp--toplam
    			,@birimFiyat--birimfiyat
    			,@birimFiyat * @miktar * @anaMiktar * @refCarp--toplam
    			,@birimFiyat--birimfiyat
    			,@birimFiyat--birimfiyat
    			,@birimFiyat * @miktar * @anaMiktar * @refCarp--toplam
    			,@birimFiyat--birimfiyat
    			,@birimFiyat * @miktar * @anaMiktar * @refCarp--toplam
    			,@birimFiyat * @miktar * @anaMiktar * @refCarp--toplam
    			,CONVERT(date, getdate())
    			,(select StokKodu from SIPARISTAKIMDT as sDt with(nolock) where sDt.SiparisTakimDT_ID = @siparisTakimDT_ID)
    			,'0-00001'
    			,'TL'
    			,1
    			,'ST_UretimCikis'
    			,1
    			,(select Convert(int, REFCARP) from SIPARISTAKIMDT as sDt with(nolock) where sDt.SiparisTakimDT_ID = @siparisTakimDT_ID)
    			,@siparisDT_FIDsi
    			,@siparisTakimDT_ID
    			,'Üretim Çıkış')
    
    			fetch next from cursorTakim into @siparisTakimDT_ID, @miktar, @stokKart_FID
    	END
    	close cursorTakim
    	deallocate cursorTakim
    
    END
    ELSE
    BEGIN
    
    	declare cursorTakim cursor for select Miktar, StokKart_FID from	TAKIMURUN as takimDt with(nolock) where takimDt.StokKart2_FID = (select FATURADT.StokKart_FID from FATURADT where FATURADT.FaturaDT_ID = @fatura_FID)
    	open cursorTakim
    	fetch next from cursorTakim
    	into @miktar, @stokKart_FID
    	while @@FETCH_STATUS=0
    	BEGIN
    
    	select @refCarp = ISNULL(CARPAN,1) from BIRIMTANIMDT with(nolock) where BirimTanimDT_ID = (select VarsayilanBirim_FID from STOKKART with(nolock) where StokKart_ID =@stokKart_FID )
    
    	select @kdvOran = (ISNULL(KDV,0) /100) from STOKKART with(nolock) where StokKart_ID = @stokKart_FID
    
    		EXEC	[dbo].[__maliyetAl]
    			@stokKart_ID = @stokKart_FID,
    			@kdvDurum = N'Kdv_Haric',
    			@birimFiyat = @birimFiyat OUTPUT
    
    
    	insert into STOKFISIDT
    			(StokFisi_FID
                ,StokKart_FID
                ,Depolar_FID
                ,ISLEMTARIHI
                ,DONEM
                ,TURU
                ,ACIKLAMA
                ,CIKANMIKTAR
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
    			,LOKASYON
    			,SiparisDT_FID
    			,SiparisTakimDT_FID
    			,ISLEMTIPI)
    			values
    			(@stokFisi_FID
    			,@stokKart_FID
    			,(select sF.Depolar_FID from STOKFISI as sF with(nolock) where sF.StokFisi_ID = @stokFisi_FID)
    			,CONVERT(date, getdate())
    			,(select DATENAME(MONTH, GETDATE()))
    			,'Stok'
    			,(select STOKADI from STOKKART as sDt with(nolock) where sDt.StokKart_ID = @stokKart_FID)
    			,@miktar * @refCarp * @anaMiktar
    			,@miktar * @anaMiktar
    			,(select VarsayilanBirim from STOKKART as sDt with(nolock) where sDt.StokKart_ID = @stokKart_FID)
    			,@refCarp
    			,(select VarsayilanBirim from STOKKART as sDt with(nolock) where sDt.StokKart_ID = @stokKart_FID)
    			,'TL'
    			,@birimFiyat--birimfiyat
    			,@birimFiyat * @kdvOran * @miktar * @refCarp * @anaMiktar--kdvtl
    			,@birimFiyat * @miktar* @anaMiktar * @refCarp--toplam
    			,@birimFiyat--birimfiyat
    			,@birimFiyat * @miktar * @anaMiktar * @refCarp--toplam
    			,@birimFiyat--birimfiyat
    			,@birimFiyat--birimfiyat
    			,@birimFiyat * @miktar * @anaMiktar * @refCarp--toplam
    			,@birimFiyat--birimfiyat
    			,@birimFiyat * @miktar * @anaMiktar * @refCarp--toplam
    			,@birimFiyat * @miktar * @anaMiktar * @refCarp--toplam
    			,CONVERT(date, getdate())
    			,(select STOKKODU from STOKKART as sDt with(nolock) where sDt.StokKart_ID = @stokKart_FID)
    			,'0-00001'
    			,'TL'
    			,1
    			,'ST_UretimCikis'
    			,1
    			,(select Convert(int, VarsayilanBirimCarpan) from STOKKART as sDt with(nolock) where sDt.StokKart_ID = @stokKart_FID)
    			,@siparisDT_FIDsi
    			,@siparisTakimDT_ID
    			,'Üretim Çıkış')
    
    			fetch next from cursorTakim into @miktar, @stokKart_FID
    	END
    	close cursorTakim
    	deallocate cursorTakim
    END
    
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__TekliCikisStokFisiDTKaydet.md`</small>

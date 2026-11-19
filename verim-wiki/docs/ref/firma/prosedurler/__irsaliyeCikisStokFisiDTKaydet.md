# __irsaliyeCikisStokFisiDTKaydet

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [İrsaliye](../moduller/irsaliye.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Sevkiyatı olan irsaliyede okutulan koli barkodlarından takım bileşenlerinin çıkış satırlarını (koli sayısı / STOKKOLI adedi) maliyetle yazar.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@irsaliye_FID` | int |  |
| 2 | `@stokFisi_FID` | int |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [STOKFISIDT](../tablolar/STOKFISIDT.md) — kolonlar: `ACIKLAMA, ANABIRIMFIYAT, BIRIMFIYAT, BIRIMI, BIRIMMALIYET, CIKANMIKTAR, DONEM, DVZBIRIMFIYAT, DVZBIRIMMALIYETI, DVZTOPLAMMALIYET, Depolar_FID, GC_Tipi, IRSALIYETARIHI, IR_SATIR, ISLEMKODU, ISLEMTARIHI, ISLEMTIPI, IS_IRSALIYEDEN, KDVSIZTOPLAM, KDVTL, KODU, LOKASYON, MIKTARI, PARABIRIMI, REFBIRIMI, REFCARP, STOKDOVIZEDERI, STOKDOVIZI, SiparisDT_FID, SiparisTakimDT_FID, StokFisi_FID, StokKart_FID, TOPLAM, TOPLAMMALIYET, TURU`
- [__REZERVSTOK](../tablolar/__REZERVSTOK.md) — kolonlar: `SevkEdilenMiktar, StokSevkMiktari`

## Okuduğu tablolar / view'lar

- [BIRIMTANIMDT](../tablolar/BIRIMTANIMDT.md) — kolonlar: `BirimTanim_FID, CARPAN`
- [SEVKIYATBARKOD](../tablolar/SEVKIYATBARKOD.md)
- [SIPARISDT](../tablolar/SIPARISDT.md) — kolonlar: `Depolar_FID, SiparisDT_ID`
- [SIPARISTAKIMDT](../tablolar/SIPARISTAKIMDT.md) — kolonlar: `Birimi, SiparisDT_FID, SiparisTakimDT_ID, StokAdi, StokKart_FID, StokKodu`
- [SPSEVKIYAT](../tablolar/SPSEVKIYAT.md)
- [SPSEVKIYATDT](../tablolar/SPSEVKIYATDT.md)
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `BirimTanim_FID, KDV, StokKart_ID`
- [STOKKOLI](../tablolar/STOKKOLI.md)
- [__TABLOSEVKBARKOD](../tablolar/__TABLOSEVKBARKOD.md)

## Çağırdığı prosedür / fonksiyonlar

[FN$StokBirimGetir](../fonksiyonlar/FN$StokBirimGetir.md), [__maliyetAl](../prosedurler/__maliyetAl.md)

## Bu nesneyi kullananlar

[__irsaliyeGirisCikislariniYap](../prosedurler/__irsaliyeGirisCikislariniYap.md)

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

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 053e89660b)"

    ````sql
    CREATE PROCEDURE [dbo].[__irsaliyeCikisStokFisiDTKaydet]
    	@irsaliye_FID int,
    	@stokFisi_FID int
    AS
    BEGIN
    	SET NOCOUNT ON;
    	set language turkish
    
    	create table #AA (SiparisTakimDT_ID int, LOKASYON varchar(50))
    	insert into #AA(SiparisTakimDT_ID, LOKASYON) select
    case
    when
    	spDt.SevkiyatBarkod_FID != -1
    		then
    			(
    			select SiparisTakimDT_FID from SEVKIYATBARKOD as sB with(nolock) where sB.SevkiyatBarkod_ID=spDt.SevkiyatBarkod_FID)
    else
    	(select tDT.SiparisTakimDT_ID from SIPARISTAKIMDT as tDT where tDT.SiparisDT_FID = spDt.SiparisDT_FID and tDT.StokKart_FID = spDt.StokKart_FID)
    end
    	as SiparisTakimDT_ID,
    (Select
    	__TABLOSEVKBARKOD.LOKASYON from __TABLOSEVKBARKOD where __TABLOSEVKBARKOD.SevkiyatBarkod_FID = spDt.SevkiyatBarkod_FID) as LOKASYON
    
    from SPSEVKIYATDT as spDt with(nolock) where SPSevkiyat_FID in (select SPSevkiyat_ID from SPSEVKIYAT with(nolock) where Irsaliye_FID=@irsaliye_FID)
    
    	declare @siparisTakimDT_ID int
    	declare @miktar decimal(18,6)
    	declare @Lokasyon varchar(50)
    	declare cursorTakim cursor for select SiparisTakimDT_ID, Count(a.SiparisTakimDT_ID) / ISNULL(NULLIF((select Count(*) from STOKKOLI as koli with(nolock) where koli.StokKart_FID = (select StokKart_FID from	SIPARISTAKIMDT as takimDt with(nolock) where takimDt.SiparisTakimDT_ID = a.SiparisTakimDT_ID)), 0),1) as Miktar, a.LOKASYON  from #AA as a  with(nolock) where a.SiparisTakimDT_ID is not null group by a.SiparisTakimDT_ID, a.LOKASYON order by a.SiparisTakimDT_ID
    	open cursorTakim
    	fetch next from cursorTakim
    	into @siparisTakimDT_ID, @miktar, @Lokasyon
    	while @@FETCH_STATUS=0
    	BEGIN
    
    	declare @stokKart_FID int, @siparisDT_FID int
    	select @stokKart_FID = StokKart_FID, @siparisDT_FID = SiparisDT_FID from SIPARISTAKIMDT with(nolock) where SiparisTakimDT_ID = @siparisTakimDT_ID
    
    	declare @refCarp decimal(18,6)
    	set @refCarp = ISNULL((select TOP 1 ISNULL(CARPAN,1) from BIRIMTANIMDT as bDT with(nolock) where BirimTanim_FID = (select STOKKART.BirimTanim_FID from STOKKART with(nolock) where StokKart_ID = @stokKart_FID)), 1)
    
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
    			,(select sF.Depolar_FID from SIPARISDT as sF with(nolock) where sF.SiparisDT_ID = @siparisDT_FID)
    			,CONVERT(date, getdate())
    			,(select DATENAME(MONTH, GETDATE()))
    			,'Stok'
    			,(select StokAdi from SIPARISTAKIMDT as sDt with(nolock) where sDt.SiparisTakimDT_ID = @siparisTakimDT_ID)
    			,@miktar * @refCarp
    			,@miktar
    			,(SELECT top 1 BIRIM FROM [dbo].[FN$StokBirimGetir] ((select StokKart_FID from SIPARISTAKIMDT as sDt with(nolock) where sDt.SiparisTakimDT_ID = @siparisTakimDT_ID)))
    			,@refCarp
    			,case when @Lokasyon=null then (select Birimi from SIPARISTAKIMDT as sDt with(nolock) where sDt.SiparisTakimDT_ID = @siparisTakimDT_ID) else (SELECT top 1 BIRIM FROM [dbo].[FN$StokBirimGetir] ((select StokKart_FID from SIPARISTAKIMDT as sDt with(nolock) where sDt.SiparisTakimDT_ID = @siparisTakimDT_ID)))end
    			,'TL'
    			,ROUND(@birimFiyat, 2)--birimfiyat
    			,ROUND(@birimFiyat * @kdvOran * @miktar * @refCarp, 2)--kdvtl
    			,ROUND(@birimFiyat * @miktar * @refCarp, 2)--toplam
    			,ROUND(@birimFiyat, 2)--birimfiyat
    			,ROUND(@birimFiyat * @miktar * @refCarp, 2)--toplam
    			,ROUND(@birimFiyat, 2)--birimfiyat
    			,ROUND(@birimFiyat, 2)--birimfiyat
    			,ROUND(@birimFiyat * @miktar * @refCarp, 2)--toplam
    			,ROUND(@birimFiyat, 2)--birimfiyat
    			,ROUND(@birimFiyat * @miktar * @refCarp, 2)--toplam
    			,ROUND(@birimFiyat * @miktar * @refCarp, 2)--toplam
    			,CONVERT(date, getdate())
    			,(select StokKodu from SIPARISTAKIMDT as sDt with(nolock) where sDt.SiparisTakimDT_ID = @siparisTakimDT_ID)
    			,'0-00001'
    			,'TL'
    			,1
    			,'ST_UretimCikis'
    			,1
    			,@Lokasyon
    			,@siparisDT_FID
    			,@siparisTakimDT_ID
    			,'Üretim Çıkış')
    
    			update __REZERVSTOK with (readpast) set StokSevkMiktari = StokSevkMiktari - (@miktar * @refCarp), SevkEdilenMiktar = ISNULL(SevkEdilenMiktar, 0) + (@miktar * @refCarp) where SiparisTakimDT_FID = @siparisTakimDT_ID
    
    			fetch next from cursorTakim into @siparisTakimDT_ID, @miktar, @Lokasyon
    	END
    	close cursorTakim
    	deallocate cursorTakim
    
    	drop table #AA
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__irsaliyeCikisStokFisiDTKaydet.md`</small>

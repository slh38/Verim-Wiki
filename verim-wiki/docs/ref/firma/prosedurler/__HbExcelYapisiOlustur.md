# __HbExcelYapisiOlustur

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Bir stok kartı için Hepsiburada toplu ürün yükleme Excel satırlarını üretir (varyant başına satır, barkod, marka, desi, KDV, garanti, 5 resim URL'si: @siteName + '/uploads/productsimages/…'). Global geçici tablo ##HbExcel kullanır → eşzamanlı çağrıda çakışır, hata olursa tablo kalır.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@sId` | int |  |
| 2 | `@siteName` | varchar(200) |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [ALTSTOKBOYUT1](../tablolar/ALTSTOKBOYUT1.md) — kolonlar: `AltStokBoyut1_ID, AltStokSablonu_FID, Tanim`
- [ALTSTOKBOYUT2](../tablolar/ALTSTOKBOYUT2.md) — kolonlar: `AltStokBoyut2_ID, AltStokSablonu_FID, Tanim`
- [BARKOD](../tablolar/BARKOD.md) — kolonlar: `BARKODU, BOYUT1_FID, BOYUT2_FID, StokKart_FID`
- [OZELLIST](../tablolar/OZELLIST.md)
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `AltStokSablonu_FID, StokKart_ID`
- [STOKRESIM](../tablolar/STOKRESIM.md)
- [__STOKKARTURUNDURUM](../tablolar/__STOKKARTURUNDURUM.md)

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:32 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:04 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:24 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:46 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:11 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:04 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:44 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:20 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:54 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:43 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash a864a0f14c)"

    ````sql
    CREATE proc [dbo].[__HbExcelYapisiOlustur](@sId int, @siteName varchar(200))
    as
    declare @altstoklu varchar(50)
    
    set @altstoklu = (select STOKKART.AltStokSablonu_FID from STOKKART where STOKKART.StokKart_ID = @sId)
    
    Create table ##HbExcel
    (
    StokKart_ID int NULL,
    UrunAdi varchar(500) NULL,
    Boyut1Adi varchar(50) NULL,
    Boyut2Adi varchar(50) NULL,
    SaticiStokKodu varchar(100) NULL,
    Barkod varchar(50) NULL,
    VaryantGrupId int NULL,
    Aciklama varchar(200) NULL,
    Marka varchar(100) NULL,
    Desi decimal(18,6) NULL,
    Kdv decimal(18,6) NULL,
    GarantiSuresi int NULL,
    Resim1 varchar(500) NULL,
    Resim2 varchar(500) NULL,
    Resim3 varchar(500) NULL,
    Resim4 varchar(500) NULL,
    Resim5 varchar(500) NULL
    )
    
    if(@altstoklu is not null)
    BEGIN
    
    DECLARE @boyut1Id int, @boyut1Adi varchar(50)
    DECLARE PersonelCursor CURSOR
    FOR
    SELECT AltStokBoyut1_ID, Tanim FROM ALTSTOKBOYUT1 where ALTSTOKBOYUT1.AltStokSablonu_FID = @altstoklu
    OPEN PersonelCursor
    FETCH NEXT FROM PersonelCursor INTO @boyut1Id, @boyut1Adi
    WHILE @@FETCH_STATUS = 0
      BEGIN
        --
    	DECLARE @boyut2Id int, @boyut2Adi varchar(50)
    	DECLARE PersonelCursor2 CURSOR
    	FOR
    	SELECT AltStokBoyut2_ID, Tanim FROM ALTSTOKBOYUT2 where ALTSTOKBOYUT2.AltStokSablonu_FID = @altstoklu
    	OPEN PersonelCursor2
    	FETCH NEXT FROM PersonelCursor2 INTO @boyut2Id, @boyut2Adi
    	WHILE @@FETCH_STATUS = 0
    		BEGIN
    		insert into ##HbExcel(StokKart_ID, UrunAdi, Aciklama, Kdv, Boyut1Adi, Boyut2Adi, VaryantGrupId)select STOKKART.StokKart_ID, STOKKART.STOKADI, STOKKART.ACIKLAMA, STOKKART.KDV, @boyut1Adi, @boyut2Adi, STOKKART.StokKart_ID from STOKKART where STOKKART.StokKart_ID = @sId
    
    		IF EXISTS( Select TOP 1 BARKOD.BARKODU from BARKOD where BARKOD.StokKart_FID = @sId and BARKOD.BOYUT1_FID = @boyut1Id and BARKOD.BOYUT2_FID = @boyut2Id)
    		BEGIN
    		update ##HbExcel set
    			SaticiStokKodu=(Select TOP 1 BARKOD.BARKODU from BARKOD where BARKOD.StokKart_FID = @sId and BARKOD.BOYUT1_FID = @boyut1Id and BARKOD.BOYUT2_FID = @boyut2Id),
    			Barkod = (Select TOP 1 BARKOD.BARKODU from BARKOD where BARKOD.StokKart_FID = @sId and BARKOD.BOYUT1_FID = @boyut1Id and BARKOD.BOYUT2_FID = @boyut2Id),
    			Marka = (select OZELLIST.OZELKOD from OZELLIST where OZELLIST.OzelList_ID = (select STOKKART.Markasi_FID  from STOKKART where STOKKART.StokKart_ID = @sId)),
    			Desi = (select __STOKKARTURUNDURUM.Desi from __STOKKARTURUNDURUM where __STOKKARTURUNDURUM.StokKart_FID = @sId),
    			GarantiSuresi = isnull((select STOKKART.GarantiSuresi  from STOKKART where STOKKART.StokKart_ID = @sId), 0),
    			Resim1 = ttt.Resim1,
    			Resim2 = ttt.Resim2,
    			Resim3 = ttt.Resim3,
    			Resim4 = ttt.Resim4,
    			Resim5 = ttt.Resim5 from (SELECT pvt.* FROM (SELECT 'Resim'+ Convert(varchar, ROW_NUMBER() over (order by StokResim_ID)) as Yil, (@siteName +'/uploads/productsimages/' + KlasorAdi + DosyaAdi) as DosyaAdi, STOKRESIM.StokKart_FID FROM dbo.   STOKRESIM	where StokKart_FID=@sId and BOYUT1_FID = @boyut1Id and BOYUT2_FID = @boyut2Id) AS src
    		PIVOT (MAX(DosyaAdi) FOR Yil IN  ([Resim1], [Resim2], [Resim3], [Resim4], [Resim5])) as pvt) as ttt where ##HbExcel.Boyut1Adi = @boyut1Adi and ##HbExcel.Boyut2Adi = @boyut2Adi
    		END
    
    		FETCH NEXT FROM PersonelCursor2 INTO @boyut2Id, @boyut2Adi
    		END
    	CLOSE PersonelCursor2
    	DEALLOCATE PersonelCursor2
    
      FETCH NEXT FROM PersonelCursor INTO @boyut1Id, @boyut1Adi
      END
    CLOSE PersonelCursor
    DEALLOCATE PersonelCursor
    
    select StokKart_ID as 'Stok Kart ID', UrunAdi as 'Ürün Adı', Boyut1Adi as 'Boyut 1 Adı', Boyut2Adi as 'Boyut 2 Adı', SaticiStokKodu as 'Satıcı Stok Kodu', Barkod as 'Barkod', VaryantGrupId as 'Varyant Grup Id', Aciklama as 'Ürün Açıklaması', Marka as 'Marka', Desi as 'Desi', Kdv as 'KDV', GarantiSuresi as 'Garanti Süresi (Ay)', Resim1, Resim2, Resim3, Resim4, Resim5 from ##HbExcel
    
    END
    ELSE
    BEGIN
    insert into ##HbExcel(StokKart_ID, UrunAdi, Aciklama, Kdv)select STOKKART.StokKart_ID, STOKKART.STOKADI, STOKKART.ACIKLAMA, STOKKART.KDV from STOKKART where STOKKART.StokKart_ID = @sId
    
    IF EXISTS( Select TOP 1 BARKOD.BARKODU from BARKOD where BARKOD.StokKart_FID = @sId )
    BEGIN
    update ##HbExcel set
    	SaticiStokKodu=(Select TOP 1 BARKOD.BARKODU from BARKOD where BARKOD.StokKart_FID = @sId),
    	Barkod = (Select TOP 1 BARKOD.BARKODU from BARKOD where BARKOD.StokKart_FID = @sId),
    	Marka = (select OZELLIST.OZELKOD from OZELLIST where OZELLIST.OzelList_ID = (select STOKKART.Markasi_FID  from STOKKART where STOKKART.StokKart_ID = @sId)),
    	Desi = (select __STOKKARTURUNDURUM.Desi from __STOKKARTURUNDURUM where __STOKKARTURUNDURUM.StokKart_FID = @sId),
    	GarantiSuresi = isnull((select STOKKART.GarantiSuresi  from STOKKART where STOKKART.StokKart_ID = @sId), 0),
    	Resim1 = ttt.Resim1,
    	Resim2 = ttt.Resim2,
    	Resim3 = ttt.Resim3,
    	Resim4 = ttt.Resim4,
    	Resim5 = ttt.Resim5 from (SELECT pvt.* FROM (SELECT 'Resim'+ Convert(varchar, ROW_NUMBER() over (order by StokResim_ID)) as Yil, (@siteName +'/uploads/productsimages/' + KlasorAdi + DosyaAdi) as DosyaAdi, STOKRESIM.StokKart_FID FROM dbo.STOKRESIM where StokKart_FID=@sId and Boyut1_FID is null) AS src
    PIVOT (MAX(DosyaAdi) FOR Yil IN  ([Resim1], [Resim2], [Resim3], [Resim4], [Resim5])) as pvt) as ttt
    END
    ELSE
    BEGIN
    	delete ##HbExcel
    END
    
    select StokKart_ID as 'Stok Kart ID', UrunAdi as 'Ürün Adı', SaticiStokKodu as 'Satıcı Stok Kodu', Barkod as 'Barkod', Aciklama as 'Ürün Açıklaması', Marka as 'Marka', Desi as 'Desi', Kdv as 'KDV', GarantiSuresi as 'Garanti Süresi (Ay)', Resim1, Resim2, Resim3, Resim4, Resim5 from ##HbExcel
    
    END
    
    drop table ##HbExcel
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__HbExcelYapisiOlustur.md`</small>

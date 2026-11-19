# __HbExcelYapisiOlustur

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Hepsiburada toplu ürün Excel'i satırı (stok adı, barkod, marka, desi, KDV, garanti, 5 resim URL'si; varyantlıysa boyut). STOKKART/BARKOD gibi firma tablolarını okuduğu için VerimSQL'de çalışamaz; yanlışlıkla buraya da oluşturulmuş, asıl kopyası firma DB'de (bkz. pazar yeri).

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@sId` | int |  |
| 2 | `@siteName` | varchar(200) |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | A | 2020-11-10 10:20:54 |
| SQL·test | sistem | **yok** | |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — SQL·tipis  (hash 0a71c268b9)"

    ````sql
    CREATE proc [dbo].[__HbExcelYapisiOlustur](@sId int, @siteName varchar(200))
    as
    declare @altstoklu varchar(50)
    
    set @altstoklu = (select STOKKART.AltStokSablonu_FID from STOKKART where STOKKART.StokKart_ID = @sId)
    
    if(@altstoklu is null)
    begin
    select @sId as 'Stok Kart ID',(select STOKKART.STOKADI  from STOKKART where STOKKART.StokKart_ID = @sId) as 'Ürün Adı',
    BARKOD.BARKODU as 'Satıcı Stok Kodu' ,BARKOD.BARKODU as 'Barkod',
      (select STOKKART.ACIKLAMA  from STOKKART where STOKKART.StokKart_ID = @sId) as 'Ürün Açıklaması',
        (select OZELLIST.OZELKOD from OZELLIST where OZELLIST.OzelList_ID = (select STOKKART.Markasi_FID  from STOKKART where STOKKART.StokKart_ID = @sId)) as 'Marka',
    	 (select __STOKKARTURUNDURUM.Desi from __STOKKARTURUNDURUM where __STOKKARTURUNDURUM.StokKart_FID = @sId) as 'Desi',
    	  (select STOKKART.KDV  from STOKKART where STOKKART.StokKart_ID = @sId) as 'KDV',
    	   isnull((select STOKKART.GarantiSuresi  from STOKKART where STOKKART.StokKart_ID = @sId), 0) as 'Garanti Süresi (Ay)',
    	   Resim1, Resim2, Resim3, Resim4, Resim5 from (SELECT pvt.* FROM (SELECT 'Resim'+ Convert(varchar, ROW_NUMBER() over (order by StokResim_ID)) as Yil, (@siteName +'/uploads/productsimages/' + KlasorAdi + DosyaAdi) as DosyaAdi, STOKRESIM.StokKart_FID FROM dbo.STOKRESIM where StokKart_FID=@sId and Boyut1_FID is null) AS src
    PIVOT (MAX(DosyaAdi) FOR Yil IN  ([Resim1], [Resim2], [Resim3], [Resim4], [Resim5])) as pvt) as ttt  INNER JOIN
                          dbo.BARKOD ON ttt.StokKart_FID = dbo.BARKOD.StokKart_FID where dbo.BARKOD.StokKart_FID = @sId
    end
    else
    begin
    select @sId as 'Stok Kart ID',(select STOKKART.STOKADI  from STOKKART where STOKKART.StokKart_ID = @sId) as 'Ürün Adı', (select ALTSTOKBOYUT1.Tanim from ALTSTOKBOYUT1 where ALTSTOKBOYUT1.AltStokBoyut1_ID = BARKOD.BOYUT1_FID) as 'Boyut 1 Adı', (select ALTSTOKBOYUT2.Tanim from ALTSTOKBOYUT2 where ALTSTOKBOYUT2.AltStokBoyut2_ID = BARKOD.BOYUT2_FID) as 'Boyut 2 Adı',
    BARKOD.BARKODU as 'Satıcı Stok Kodu' ,BARKOD.BARKODU as 'Barkod',
     @sId as 'Varyant Grup Id',
      (select STOKKART.ACIKLAMA  from STOKKART where STOKKART.StokKart_ID = @sId) as 'Ürün Açıklaması',
        (select OZELLIST.OZELKOD from OZELLIST where OZELLIST.OzelList_ID = (select STOKKART.Markasi_FID  from STOKKART where STOKKART.StokKart_ID = @sId)) as 'Marka',
    	 (select __STOKKARTURUNDURUM.Desi from __STOKKARTURUNDURUM where __STOKKARTURUNDURUM.StokKart_FID = @sId) as 'Desi',
    	  (select STOKKART.KDV  from STOKKART where STOKKART.StokKart_ID = @sId) as 'KDV',
    	   isnull((select STOKKART.GarantiSuresi  from STOKKART where STOKKART.StokKart_ID = @sId), 0) as 'Garanti Süresi (Ay)',
    	   Resim1, Resim2, Resim3, Resim4, Resim5 from (SELECT pvt.* FROM (SELECT 'Resim'+ Convert(varchar, ROW_NUMBER() over (order by StokResim_ID)) as Yil, (@siteName +'/uploads/productsimages/' + KlasorAdi + DosyaAdi) as DosyaAdi, STOKRESIM.StokKart_FID FROM dbo.STOKRESIM where StokKart_FID=@sId and Boyut1_FID is null) AS src
    PIVOT (MAX(DosyaAdi) FOR Yil IN  ([Resim1], [Resim2], [Resim3], [Resim4], [Resim5])) as pvt) as ttt  INNER JOIN
                          dbo.BARKOD ON ttt.StokKart_FID = dbo.BARKOD.StokKart_FID where dbo.BARKOD.StokKart_FID = @sId
    end
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/__HbExcelYapisiOlustur.md`</small>

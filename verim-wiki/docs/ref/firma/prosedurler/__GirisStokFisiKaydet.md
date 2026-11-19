# __GirisStokFisiKaydet

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Stok Fişi (sayım, fire, üretim, transfer, devir fişleri)](../moduller/stokfisi.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Fatura/irsaliyeye bağlı (takım ürün) üretim giriş stok fişi başlığı açar.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@siparis_FID` | int |  |
| 2 | `@siparisDT_FID` | int |  |
| 3 | `@fatura_FID` | int |  |
| 4 | `@irsaliye_FID` | int |  |
| 5 | `@islemKodu` | varchar(50) |  |
| 6 | `@stokFisi_id` | int | OUTPUT |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [STOKFISI](../tablolar/STOKFISI.md) — kolonlar: `ACIKLAMA, ACIKLAMA2, BELGENO, CARIDOVIZI, DONEM, DONEMNO, Depolar_FID, Fatura_FID, GC_Tipi, IRSALIYENO, ISLEMKODU, ISLEMTIPI, Irsaliye_FID, KdvDurumKodu, PARABIRIMI, SAAT, TARIH`

## Okuduğu tablolar / view'lar

- [DEPOLAR](../tablolar/DEPOLAR.md) — kolonlar: `ADRES2, Depolar_ID`
- [FATURA](../tablolar/FATURA.md) — kolonlar: `FATURANO, Fatura_ID, HESAPADI`
- [IRSALIYE](../tablolar/IRSALIYE.md) — kolonlar: `HESAPADI, IRSALIYENO, Irsaliye_ID`
- [SIPARIS](../tablolar/SIPARIS.md) — kolonlar: `HESAPADI, Siparis_ID`
- [SIPARISDT](../tablolar/SIPARISDT.md) — kolonlar: `SIPARISNO, SiparisDT_ID`

## Çağırdığı prosedür / fonksiyonlar

[SP$GetLastSeriNo](../prosedurler/SP$GetLastSeriNo.md)

## Bu nesneyi kullananlar

[__AlisFaturasiGirisCikislariniYap](../prosedurler/__AlisFaturasiGirisCikislariniYap.md), [__AlisIrsaliyesiGirisCikislariniYap](../prosedurler/__AlisIrsaliyesiGirisCikislariniYap.md), [__faturaGirisCikislariniYap](../prosedurler/__faturaGirisCikislariniYap.md), [__FaturaIslemleri](../prosedurler/__FaturaIslemleri.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:33 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:05 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:25 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:47 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:12 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:05 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:46 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:23 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:57 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:43 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 543b7124d9)"

    ````sql
    CREATE PROCEDURE [dbo].[__GirisStokFisiKaydet]
    	@siparis_FID int,
    	@siparisDT_FID int,
    	@fatura_FID int,
    	@irsaliye_FID int = NULL,
    	@islemKodu varchar(50),
    	@stokFisi_id int output
    AS
    BEGIN
    	SET NOCOUNT ON;
    set language turkish
    
    	declare @aciklama varchar(200), @aciklama2 varchar(200)
    	if(@siparisDT_FID is not null and @siparis_FID is not null)
    	BEGIN
    		set @aciklama = 'Sipariş ID: ' + CONVERT(varchar(20), @siparis_FID) + ' - Sipariş DT ID:' + CONVERT(varchar(20), @siparisDT_FID)
    		select @aciklama2 = SUBSTRING(s.HESAPADI,0,50) from SIPARIS as s with(nolock) where s.Siparis_ID = @siparis_FID
    	END
    	else
    	BEGIN
    		if(@fatura_FID is not null)
    		BEGIN
    			select @aciklama = FATURA.HESAPADI, @aciklama2= Convert(varchar,FATURA.FATURANO) + ' / ' + Convert(varchar,@fatura_FID) from FATURA where FATURA.Fatura_ID = @fatura_FID
    		END
    		else if(@irsaliye_FID is not null)
    		BEGIN
    			select @aciklama = IRSALIYE.HESAPADI, @aciklama2= Convert(varchar, IRSALIYE.IRSALIYENO) + ' / ' + Convert(varchar, Irsaliye_ID) from IRSALIYE where IRSALIYE.Irsaliye_ID = @irsaliye_FID
    		END
    	END
    
    
    
    	DECLARE	@sonSeriNo nvarchar(30)
    	EXEC [dbo].[SP$GetLastSeriNo] @tabloAdi = N'STOKFISI',@alanAdi = N'IRSALIYENO', @firstChar = NULL, @IslemKodu = @islemKodu,
    								  @sonSeriNo = @sonSeriNo OUTPUT
    
    	INSERT INTO [dbo].[STOKFISI]
    				(ACIKLAMA
    				,Fatura_FID
    				,Irsaliye_FID
    				,IRSALIYENO
    				,BELGENO
    				,TARIH
    				,DONEM
    				,PARABIRIMI
    				,CARIDOVIZI
    				,SAAT
    				,ACIKLAMA2
    				,Depolar_FID
    				,ISLEMKODU
    				,DONEMNO
    				,KdvDurumKodu
    				,GC_Tipi
    				,ISLEMTIPI)
    				values
    				(@aciklama
    				,@fatura_FID
    				,@irsaliye_FID
    				,@sonSeriNo
    				,(select sDt.SIPARISNO from SIPARISDT as sDt with(nolock) where sDt.SiparisDT_ID = @siparisDT_FID)
    				,CONVERT(date, getdate())
    				,(select DATENAME(MONTH, GETDATE()))
    				,'TL'
    				,'TL'
    				,(select CONVERT(varchar(10), GETDATE(),108))
    				,@aciklama2
    				,ISNULL((select  TOP 1 Depolar_ID from DEPOLAR where ADRES2 = 'Varsayılan'), (select  TOP 1 Depolar_ID from DEPOLAR))
    				,@islemKodu
    				,(select RIGHT('0' + RTRIM(DATEPART(YEAR, GETDATE())),4) + '_' +  (RIGHT('0' + RTRIM(DATEPART(m, GETDATE())),2)))
    				,'Kdv_Haric'
    				,1
    				,'Üretim Giriş')
    
    	set @stokFisi_id = SCOPE_IDENTITY();
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__GirisStokFisiKaydet.md`</small>

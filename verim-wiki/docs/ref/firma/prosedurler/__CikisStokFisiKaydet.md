# __CikisStokFisiKaydet

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Stok Fişi (sayım, fire, üretim, transfer, devir fişleri)](../moduller/stokfisi.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Fatura/irsaliyeye bağlı üretim çıkış stok fişi başlığı açar.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@fatura_FID` | int |  |
| 2 | `@irsaliye_FID` | int |  |
| 3 | `@islemKodu` | varchar(50) |  |
| 4 | `@stokFisi_id2` | int | OUTPUT |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [STOKFISI](../tablolar/STOKFISI.md) — kolonlar: `ACIKLAMA, ACIKLAMA2, CARIDOVIZI, DONEM, DONEMNO, Depolar_FID, Fatura_FID, GC_Tipi, IRSALIYENO, ISLEMKODU, ISLEMTIPI, Irsaliye_FID, KdvDurumKodu, PARABIRIMI, SAAT, TARIH`

## Okuduğu tablolar / view'lar

- [DEPOLAR](../tablolar/DEPOLAR.md) — kolonlar: `Depolar_ID`
- [FATURA](../tablolar/FATURA.md) — kolonlar: `FATURANO, Fatura_ID, HESAPADI`
- [IRSALIYE](../tablolar/IRSALIYE.md) — kolonlar: `HESAPADI, IRSALIYENO, Irsaliye_ID`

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
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:56 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:43 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 2c69926918)"

    ````sql
    CREATE PROCEDURE [dbo].[__CikisStokFisiKaydet]
    	@fatura_FID int,
    	@irsaliye_FID int = NULL,
    	@islemKodu varchar(50),
    	@stokFisi_id2 int output
    AS
    BEGIN
    	SET NOCOUNT ON;
    set language turkish
    
    	declare @aciklama1 varchar(200), @aciklama2 varchar(200)
    	if(@fatura_FID is not null)
    	BEGIN
    		select @aciklama1 = FATURA.HESAPADI, @aciklama2= Convert(varchar, FATURA.FATURANO) + ' / ' + Convert(varchar,@fatura_FID) from FATURA where FATURA.Fatura_ID = @fatura_FID
    	END
    	else if(@irsaliye_FID is not null)
    	BEGIN
    		select @aciklama1 = IRSALIYE.HESAPADI, @aciklama2= Convert(varchar,IRSALIYE.IRSALIYENO) + ' / ' + Convert(varchar, Irsaliye_ID) from IRSALIYE where IRSALIYE.Irsaliye_ID = @irsaliye_FID
    	END
    
    	DECLARE	@sonSeriNo nvarchar(30)
    	EXEC [dbo].[SP$GetLastSeriNo] @tabloAdi = N'STOKFISI',@alanAdi = N'IRSALIYENO', @firstChar = NULL, @IslemKodu = @islemKodu,
    								  @sonSeriNo = @sonSeriNo OUTPUT
    
    	INSERT INTO [dbo].[STOKFISI]
    				(ACIKLAMA
    				,ACIKLAMA2
    				,Fatura_FID
    				,Irsaliye_FID
    				,IRSALIYENO
    				,TARIH
    				,DONEM
    				,PARABIRIMI
    				,CARIDOVIZI
    				,SAAT
    				,ISLEMKODU
    				,DONEMNO
    				,KdvDurumKodu
    				,GC_Tipi
    				,Depolar_FID
    				,ISLEMTIPI)
    				values
    				(@aciklama1
    				,@aciklama2
    				,@fatura_FID
    				,@irsaliye_FID
    				,@sonSeriNo
    				,CONVERT(date, getdate())
    				,(select DATENAME(MONTH, GETDATE()))
    				,'TL'
    				,'TL'
    				,(select CONVERT(varchar(10), GETDATE(),108))
    				,@islemKodu
    				,(select RIGHT('0' + RTRIM(DATEPART(YEAR, GETDATE())),4) + '_' +  (RIGHT('0' + RTRIM(DATEPART(m, GETDATE())),2)))
    				,'Kdv_Haric'
    				,1
    				,(select  TOP 1 Depolar_ID from DEPOLAR)
    				,'Üretim Çıkış')
    
    	set @stokFisi_id2 = SCOPE_IDENTITY();
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__CikisStokFisiKaydet.md`</small>

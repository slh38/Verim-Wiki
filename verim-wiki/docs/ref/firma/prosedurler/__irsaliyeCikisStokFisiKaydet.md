# __irsaliyeCikisStokFisiKaydet

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [İrsaliye](../moduller/irsaliye.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> İrsaliyeye bağlı üretim çıkış stok fişi başlığı açar.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@irsaliye_FID` | int |  |
| 2 | `@islemKodu` | varchar(50) |  |
| 3 | `@stokFisi_id2` | int | OUTPUT |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [STOKFISI](../tablolar/STOKFISI.md) — kolonlar: `ACIKLAMA, CARIDOVIZI, DONEM, DONEMNO, Depolar_FID, GC_Tipi, IRSALIYENO, ISLEMKODU, ISLEMTIPI, Irsaliye_FID, KdvDurumKodu, ONAY, PARABIRIMI, SAAT, TARIH`

## Okuduğu tablolar / view'lar

- [DEPOLAR](../tablolar/DEPOLAR.md) — kolonlar: `Depolar_ID`

## Çağırdığı prosedür / fonksiyonlar

[SP$GetLastSeriNo](../prosedurler/SP$GetLastSeriNo.md)

## Bu nesneyi kullananlar

[__irsaliyeGirisCikislariniYap](../prosedurler/__irsaliyeGirisCikislariniYap.md)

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
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:55 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:43 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash e6d2afe7ae)"

    ````sql
    CREATE PROCEDURE [dbo].[__irsaliyeCikisStokFisiKaydet]
    	@irsaliye_FID int,
    	@islemKodu varchar(50),
    	@stokFisi_id2 int output
    AS
    BEGIN
    	SET NOCOUNT ON;
    set language turkish
    
    	declare @aciklama varchar(200)
    	set @aciklama = CONVERT(varchar(20), @irsaliye_FID) + ' id li irsaliye için çıkış fişleri';
    
    	DECLARE	@sonSeriNo nvarchar(30)
    	EXEC [dbo].[SP$GetLastSeriNo] @tabloAdi = N'STOKFISI',@alanAdi = N'IRSALIYENO', @firstChar = NULL, @IslemKodu = @islemKodu,
    								  @sonSeriNo = @sonSeriNo OUTPUT
    
    	INSERT INTO [dbo].[STOKFISI]
    				(ACIKLAMA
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
    				,GC_Tipi,Depolar_FID
    				,ISLEMTIPI
    				,ONAY)
    				values
    				(@aciklama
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
    				,'Üretim Çıkış'
    				,'+')
    
    	set @stokFisi_id2 = SCOPE_IDENTITY();
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__irsaliyeCikisStokFisiKaydet.md`</small>

# __irsaliyeGirisStokFisiKaydet

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [İrsaliye](../moduller/irsaliye.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> İrsaliyeye bağlı üretim giriş stok fişi başlığı açar ('Sipariş ID … - Sipariş DT ID …'); depo olarak DEPOLAR'ın ilk kaydını alır.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@siparis_FID` | int |  |
| 2 | `@siparisDT_FID` | int |  |
| 3 | `@irsaliye_FID` | int |  |
| 4 | `@islemKodu` | varchar(50) |  |
| 5 | `@stokFisi_id` | int | OUTPUT |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [STOKFISI](../tablolar/STOKFISI.md) — kolonlar: `ACIKLAMA, ACIKLAMA2, BELGENO, CARIDOVIZI, DONEM, DONEMNO, Depolar_FID, GC_Tipi, IRSALIYENO, ISLEMKODU, ISLEMTIPI, Irsaliye_FID, KdvDurumKodu, ONAY, PARABIRIMI, SAAT, TARIH`

## Okuduğu tablolar / view'lar

- [DEPOLAR](../tablolar/DEPOLAR.md) — kolonlar: `Depolar_ID`
- [SIPARIS](../tablolar/SIPARIS.md) — kolonlar: `HESAPADI, Siparis_ID`
- [SIPARISDT](../tablolar/SIPARISDT.md) — kolonlar: `SIPARISNO, SiparisDT_ID`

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

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash bc61f0d54a)"

    ````sql
    CREATE PROCEDURE [dbo].[__irsaliyeGirisStokFisiKaydet]
    	@siparis_FID int,
    	@siparisDT_FID int,
    	@irsaliye_FID int,
    	@islemKodu varchar(50),
    	@stokFisi_id int output
    AS
    BEGIN
    	SET NOCOUNT ON;
    set language turkish
    
    	declare @aciklama varchar(200)
    	if(@siparisDT_FID is not null and @siparis_FID is not null)
    	BEGIN
    		set @aciklama = 'Sipariş ID: ' + CONVERT(varchar(20), @siparis_FID) + ' - Sipariş DT ID:' + CONVERT(varchar(20), @siparisDT_FID)
    	END
    
    	DECLARE	@sonSeriNo nvarchar(30)
    	EXEC [dbo].[SP$GetLastSeriNo] @tabloAdi = N'STOKFISI',@alanAdi = N'IRSALIYENO', @firstChar = NULL, @IslemKodu = @islemKodu,
    								  @sonSeriNo = @sonSeriNo OUTPUT
    
    	INSERT INTO [dbo].[STOKFISI]
    				(ACIKLAMA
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
    				,ISLEMTIPI
    				,ONAY)
    				values
    				(@aciklama
    				,@irsaliye_FID
    				,@sonSeriNo
    				,(select sDt.SIPARISNO from SIPARISDT as sDt with(nolock) where sDt.SiparisDT_ID = @siparisDT_FID)
    				,CONVERT(date, getdate())
    				,(select DATENAME(MONTH, GETDATE()))
    				,'TL'
    				,'TL'
    				,(select CONVERT(varchar(10), GETDATE(),108))
    				,(select SUBSTRING(s.HESAPADI,0,50) from SIPARIS as s with(nolock) where s.Siparis_ID = @siparis_FID)
    				,(select  TOP 1 Depolar_ID from DEPOLAR)
    				,@islemKodu
    				,(select RIGHT('0' + RTRIM(DATEPART(YEAR, GETDATE())),4) + '_' +  (RIGHT('0' + RTRIM(DATEPART(m, GETDATE())),2)))
    				,'Kdv_Haric'
    				,1
    				,'Üretim Giriş'
    				,'+')
    
    	set @stokFisi_id = SCOPE_IDENTITY();
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__irsaliyeGirisStokFisiKaydet.md`</small>

# __Hayvan_StokFisiGiris

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Mezbaha / Hayvan](../moduller/mezbaha.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Kesim giriş fişi başlığı (eski/küçükbaş yolu): bugünün tarihiyle STOKFISI 'ST_UretimGiris'; IRSALIYENO = kulak no, Fatura_FID = kulak numaralı ilk müstahsil satırının faturası, Fason_FID parametreden, ACIKLAMA2 faturadan. ID döndürür. GeraPOSWeb'de çağrısı yok.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@kulakNo` | varchar(20) |  |
| 2 | `@fason_fid` | int |  |
| 3 | `@depolar_FID` | int |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [STOKFISI](../tablolar/STOKFISI.md) — kolonlar: `ACIKLAMA, ACIKLAMA2, Depolar_FID, Fason_FID, Fatura_FID, GC_Tipi, IRSALIYENO, ISLEMKODU, ISLEMTIPI, KdvDurumKodu, PARABIRIMI, SAAT, TARIH`

## Okuduğu tablolar / view'lar

- [FATURA](../tablolar/FATURA.md) — kolonlar: `ACIKLAMA2, Fatura_ID`
- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `Fatura_FID, ISLEMKODU, LOKASYON`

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

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 41ada376bd)"

    ````sql
    CREATE PROCEDURE [dbo].[__Hayvan_StokFisiGiris]
    
    	@kulakNo varchar(20),
    	@fason_fid int,
    	@depolar_FID int
    AS
    BEGIN
    
    
    	SET NOCOUNT ON;
    	set language turkish
    
    	declare @fatura_fid int
    	, @tarih datetime
    	, @aciklama varchar(50) = ''
    	, @parabirimi varchar (30) = 'TL'
    	, @islemtipi varchar(20) = 'Üretim Giriş'
    	, @saat time = (select CONVERT(varchar(10), GETDATE(),108))
    	, @islemkodu varchar(20) = 'ST_UretimGiris'
    	, @KdvDurumKodu varchar(20) = 'Kdv_Haric'
    	, @gc_Tipi int = 1
    
    
    	set @tarih = (select convert (date, getdate()))
    
    	set @fatura_fid = (select top 1 FATURADT.Fatura_FID from FATURADT with (NOLOCK) where FATURADT.LOKASYON = @kulakNo and FATURADT.ISLEMKODU = 'FT_Mustahsil')
    	declare @aciklama2 varchar(50) = (select ACIKLAMA2 from FATURA with (NOLOCK) where FATURA.Fatura_ID = @fatura_fid);
    
    	INSERT INTO [dbo].[STOKFISI]
               ([Fatura_FID]--+
               ,[Fason_FID]--+
               ,[IRSALIYENO]--+
               ,[TARIH]--+
               ,[ACIKLAMA]--+
               ,[PARABIRIMI]--+
               ,[ISLEMTIPI]--+
               ,[SAAT]--+
               ,[ACIKLAMA2]--+
               ,[Depolar_FID]--+
               ,[ISLEMKODU]--+
               ,[KdvDurumKodu]--+
               ,[GC_Tipi]) --+
         VALUES
    	 (		@fatura_fid
               ,@fason_fid
               ,@kulakNo
               ,@tarih
               ,@aciklama
               ,@parabirimi
               ,@islemtipi
               ,@saat
    		   ,@aciklama2
               ,@depolar_FID
               ,@islemkodu
               ,@KdvDurumKodu
               ,@gc_Tipi)
    
    	select SCOPE_IDENTITY() as ID
    
    END
    
    
    
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__Hayvan_StokFisiGiris.md`</small>

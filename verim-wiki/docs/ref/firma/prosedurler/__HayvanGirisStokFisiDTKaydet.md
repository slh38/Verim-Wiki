# __HayvanGirisStokFisiDTKaydet

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Mezbaha / Hayvan](../moduller/mezbaha.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Kesim giriş fişine 0 miktarlı bir parça satırı ekler (KG, LOKASYON = kulak no, FATURA_FID/FFFaturaDT_FID = müstahsil satırı); ağırlık sonra __Hayvan_Kucukbas_DetaylariGuncelle ile yazılır. Hata: KODU'na stok kodu yerine stok ID'si yazılıyor. ID döndürür. GeraPOSWeb'de çağrısı yok.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@stokFisiGirisID` | int |  |
| 2 | `@stokID` | int |  |
| 3 | `@DepoID` | int |  |
| 4 | `@Aciklama` | varchar(100) |  |
| 5 | `@Lokasyon` | varchar(20) |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [STOKFISIDT](../tablolar/STOKFISIDT.md) — kolonlar: `ACIKLAMA, BIRIMI, CIKANMIKTAR, Depolar_FID, FFFaturaDT_FID, Fatura_FID, GC_Tipi, GIRENMIKTAR, ISLEMKODU, ISLEMTARIHI, IS_IRSALIYEDEN, KODU, LOKASYON, MIKTARI, Miktar2, Miktar3, PARABIRIMI, REFBIRIMI, REFCARP, STOKDOVIZI, StokFisi_FID, StokKart_FID, TEVKIFAT, TURU`

## Okuduğu tablolar / view'lar

- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `FaturaDT_ID, Fatura_FID, LOKASYON`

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
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:19 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:51 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:43 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 8f86cd0c0e)"

    ````sql
    CREATE PROCEDURE [dbo].[__HayvanGirisStokFisiDTKaydet]
    	@stokFisiGirisID int,
    	@stokID int,
    	@DepoID int,
    	@Aciklama varchar(100),
    	@Lokasyon varchar(20)
    
    AS
    BEGIN
    
    
    	SET NOCOUNT ON;
    	set language turkish
    
    	declare @miktar decimal(18,6)
    
    
    	declare  @fatura_FID int, @IslemTarihi datetime, @lokSirasi int = 1, @Turu varchar(10),  @GirenMik decimal(18,6), @CikanMik decimal(18,6), @RefBirimi varchar(10), @RefCarp decimal(18,6), @Birimi varchar(10), @ParaBirimi varchar(5), @Kodu varchar(30), @Tevkifat bit, @StokDvz varchar(10), @Is_Irs bit, @IslemKodu varchar(25), @gcTipi smallint, @Miktar2 decimal(18, 6), @Miktar3 decimal(18, 6), @FFFaturaDT_FID int
    
    	set @fatura_FID = (select FATURADT.Fatura_FID from FATURADT with (NOLOCK) where LOKASYON like @Lokasyon)
    
    
    		set @IslemTarihi =  (select convert (date, getdate()))
    		set	@Turu = 'Stok'
    		set @GirenMik = 0
    		set @CikanMik = 0
    		set @miktar = 0
    		set @Miktar2 = 0
    		set @Miktar3 = 0
    		set @RefBirimi = 'KG'
    		set @RefCarp = 1
    		set @Birimi = 'KG'
    		set @Kodu = @stokID--(select STOKKODU from STOKKART with (nolock) where STOKKART.StokKart_ID = @stokID)
    		set @Tevkifat = 0
    		set @StokDvz = 'TL'
    		set @Is_Irs = 1
    		set @IslemKodu = 'ST_UretimGiris'
    		set @gcTipi = 1
    		set @FFFaturaDT_FID = (select FaturaDT_ID from FATURADT with (NOLOCK) where LOKASYON = @Lokasyon)
    		set @ParaBirimi = 'TL'
    
    
    	INSERT INTO STOKFISIDT (StokFisi_FID, StokKart_FID, Depolar_FID, ISLEMTARIHI, TURU, ACIKLAMA, GIRENMIKTAR, CIKANMIKTAR, MIKTARI, REFBIRIMI, REFCARP, BIRIMI, PARABIRIMI, KODU, TEVKIFAT, LOKASYON, STOKDOVIZI, IS_IRSALIYEDEN, ISLEMKODU, GC_Tipi, Miktar2, Miktar3, Fatura_FID, FFFaturaDT_FID) VALUES (
    	@stokFisiGirisID,  --+
    	@stokID,  --+
    	@DepoID, --+
    	@IslemTarihi,
    	@Turu,
    	@Aciklama,
    	@GirenMik,
    	@CikanMik,
    	@Miktar,
    	@RefBirimi,
    	@RefCarp,
    	@Birimi,
    	@ParaBirimi,
    	@Kodu,
    	@Tevkifat,
    	@Lokasyon,
    	@StokDvz,
    	@Is_Irs,
    	@IslemKodu,
    	@gcTipi,
    	@Miktar2,
    	@Miktar3,
    	@Fatura_FID, --Parameter from outside X cancelled - > parameter from function
    	@FFFaturaDT_FID)
    
    	select SCOPE_IDENTITY() as ID
    
    	end
    
    
    
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__HayvanGirisStokFisiDTKaydet.md`</small>

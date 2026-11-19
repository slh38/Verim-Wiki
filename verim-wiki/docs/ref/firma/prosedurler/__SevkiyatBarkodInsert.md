# __SevkiyatBarkodInsert

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Sevkiyat / Ürün Toplama / Kargo / Rota](../moduller/sevkiyat.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Sipariş satırı için bir sevkiyat (koli) barkodu kaydı oluşturur (sipariş, satır, takım satırı, stok, açıklama, barkod, miktar tipi, paket sıra no).

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@Siparis_FID` | int |  |
| 2 | `@SiparisDT_FID` | int |  |
| 3 | `@SiparisTakimDT_FID` | int |  |
| 4 | `@StokKart_FID` | int |  |
| 5 | `@Aciklama` | varchar(25) |  |
| 6 | `@SevkBarkod` | varchar(30) |  |
| 7 | `@SevkEdildi` | bit |  |
| 8 | `@SECIM` | bit |  |
| 9 | `@MiktarTipi` | int |  |
| 10 | `@PaketSiraNo` | int |  |
| 11 | `@Adet` | int |  |
| 12 | `@Depolar_FID` | int |  |
| 13 | `@SevkiyatBarkod_FID` | int | OUTPUT |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [SEVKIYATBARKOD](../tablolar/SEVKIYATBARKOD.md) — kolonlar: `Aciklama, Depolar_FID, EKALAN1, MiktarTipi, PaketSiraNo, PaketlemeAdedi, SECIM, SevkBarkod, SevkEdildi, SiparisDT_FID, SiparisTakimDT_FID, Siparis_FID, StokKart_FID`

## Okuduğu tablolar / view'lar

- [SIPARISDT](../tablolar/SIPARISDT.md) — kolonlar: `MIKTARI, SiparisDT_ID, StokKart_FID`
- [SIPARISTAKIMDT](../tablolar/SIPARISTAKIMDT.md) — kolonlar: `SiparisDT_FID, StokKart_FID, ToplamMiktar`
- [STOKKOLI](../tablolar/STOKKOLI.md) — kolonlar: `StokKart_FID`
- [__SECENEKLER](../tablolar/__SECENEKLER.md) — kolonlar: `SevkiyatTuru`

## Çağırdığı prosedür / fonksiyonlar

—

## Bu nesneyi kullananlar

[__NormalSiparisIcinTopluSevkiyatBarkod](../prosedurler/__NormalSiparisIcinTopluSevkiyatBarkod.md), [__TakimIcinTopluSevkiyatBarkod](../prosedurler/__TakimIcinTopluSevkiyatBarkod.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:33 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:05 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:25 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:47 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:12 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:05 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:47 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:23 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:57 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:44 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 15812399f8)"

    ````sql
    CREATE PROCEDURE [dbo].[__SevkiyatBarkodInsert]
    	@Siparis_FID int,
    	@SiparisDT_FID int,
    	@SiparisTakimDT_FID int = null,
    	@StokKart_FID int,
    	@Aciklama varchar(25),
    	@SevkBarkod varchar(30),
    	@SevkEdildi bit,
    	@SECIM bit,
    	@MiktarTipi int,
    	@PaketSiraNo int,
    	@Adet int = null,
    	@Depolar_FID int,
    	@SevkiyatBarkod_FID int OUTPUT
    AS
    BEGIN
    	SET NOCOUNT ON;
    
    	DECLARE @koliAdet int=1;
    
    	declare @sevkiyatTuru varchar(20)
    	select  TOP 1 @sevkiyatTuru = _secenek.SevkiyatTuru from __SECENEKLER as _secenek with(nolock)
    
    	IF( @sevkiyatTuru ='Normal Sevkiyat')
    	BEGIN
    		IF( @SiparisTakimDT_FID is not null )
    		BEGIN
    			set @koliAdet = (select SUM(tt.Miktar) as KoliSayisi from (select ToplamMiktar * (CASE(select Count(*) from STOKKOLI as k with(nolock) where k.StokKart_FID = dt.StokKart_FID) when 0 then 1 else (select Count(*) from	STOKKOLI as k with(nolock) where k.StokKart_FID = dt.StokKart_FID) end) as Miktar from SIPARISTAKIMDT as dt with(nolock) where SiparisDT_FID = @SiparisDT_FID) as tt)
    		END
    		ELSE
    		BEGIN
    			set @koliAdet = (select SUM(tt.Miktar) as KoliSayisi from (select MIKTARI * (CASE (select Count(*) from STOKKOLI as k with(nolock) where k.StokKart_FID = dt.StokKart_FID) when 0 then 1 else (select Count(*) from STOKKOLI as k with(nolock) where k.StokKart_FID = dt.StokKart_FID) end) as Miktar from SIPARISDT as dt with(nolock) where SiparisDT_ID=@SiparisDT_FID) as tt)
    		END
    	END
    
    	set @PaketSiraNo = (select Count(*) from SEVKIYATBARKOD with(nolock) where SiparisDT_FID = @SiparisDT_FID)
    	set @PaketSiraNo = @PaketSiraNo + 1
    
    
    	INSERT INTO [dbo].[SEVKIYATBARKOD]
               ([Siparis_FID]
               ,[SiparisDT_FID]
               ,[SiparisTakimDT_FID]
               ,[StokKart_FID]
               ,[Aciklama]
               ,[SevkBarkod]
               ,[SevkEdildi]
               ,[SECIM]
               ,[MiktarTipi]
    		   ,[PaketSiraNo]
    		   ,PaketlemeAdedi
    		   ,EKALAN1
    		   ,Depolar_FID)
         VALUES
               (@Siparis_FID
               ,@SiparisDT_FID
               ,@SiparisTakimDT_FID
               ,@StokKart_FID
               ,@Aciklama
               ,@SevkBarkod
               ,@SevkEdildi
               ,@SECIM
               ,@MiktarTipi
    		   ,@PaketSiraNo
    		   ,@koliAdet
    		   ,@Adet
    		   ,@Depolar_FID)
    
         set @SevkiyatBarkod_FID = SCOPE_IDENTITY();
    
         return @SevkiyatBarkod_FID
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__SevkiyatBarkodInsert.md`</small>

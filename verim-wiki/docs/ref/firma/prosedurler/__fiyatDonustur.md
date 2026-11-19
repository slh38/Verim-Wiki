# __fiyatDonustur

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Bir fiyatı stoğun dövizine ve istenen KDV durumuna (dahil/hariç) çevirir (KURTBL kuru ile).

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@stok_id` | int |  |
| 2 | `@fiyat_id` | int |  |
| 3 | `@kdvDurumKod` | varchar(15) |  |
| 4 | `@donenFiyat` | decimal(18,6) | OUTPUT |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [FIYAT](../tablolar/FIYAT.md) — kolonlar: `BirimFiyati, Fiyat_ID, KdvDurumKodu, ParaBirimi`
- [KURTBL](../tablolar/KURTBL.md) — kolonlar: `DOVIZTURU, SERBESTKURU, TARIH`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `DOVIZTURU, KDV, StokKart_ID`

## Çağırdığı prosedür / fonksiyonlar

—

## Bu nesneyi kullananlar

[__maliyetAl](../prosedurler/__maliyetAl.md)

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

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash cb112fd1a9)"

    ````sql
    CREATE PROCEDURE [dbo].[__fiyatDonustur]
    	@stok_id int,
    	@fiyat_id int,
    	@kdvDurumKod varchar(15),
    	@donenFiyat decimal(18,6) output
    AS
    BEGIN
    	SET NOCOUNT ON;
    	declare @stokDovizi varchar(5), @kurOraniGelenFiyatiTlye decimal(18,6), @kurOraniGideniKendiParaBirimine decimal(18,6), @kurOrani decimal(18,6)
    	declare @fiyatParaBirimi varchar(5), @kdvDurum varchar(15)
    
    	select @stokDovizi = DOVIZTURU from STOKKART with(nolock) where StokKart_ID= @stok_id
    	select @fiyatParaBirimi = ParaBirimi, @kdvDurum=KdvDurumKodu from FIYAT with(nolock) where Fiyat_ID = @fiyat_id
    
    	set @kurOraniGelenFiyatiTlye=1
    	set @kurOraniGideniKendiParaBirimine=1
    	set @kurOrani=1
    
    	if(@stokDovizi!=@fiyatParaBirimi)
    	BEGIN
    		if(@stokDovizi != 'TL')
    		BEGIN
    			select @kurOraniGideniKendiParaBirimine=SERBESTKURU from KURTBL with(nolock) where TARIH=CONVERT(date, getdate()) and DOVIZTURU=@stokDovizi
    		END
    
    		if(@fiyatParaBirimi != 'TL')
    		BEGIN
    			select @kurOraniGelenFiyatiTlye=SERBESTKURU from KURTBL with(nolock) where TARIH=CONVERT(date, getdate()) and DOVIZTURU=@fiyatParaBirimi
    		END
    
    		set @kurOrani = @kurOraniGelenFiyatiTlye / @kurOraniGideniKendiParaBirimine
    	END
    
    	if(@kdvDurumKod=@kdvDurum)
    	BEGIN
    		select @donenFiyat = BirimFiyati from FIYAT with(nolock) where Fiyat_ID = @fiyat_id
    	END
    	ELSE
    	BEGIN
    		declare @kdvOran decimal(18, 6)
    
    		select @kdvOran = Convert(decimal(18,6), ISNULL(KDV,0))/100 from STOKKART with(nolock) where StokKart_ID = @stok_id
    
    		select @donenFiyat = BirimFiyati from FIYAT with(nolock) where Fiyat_ID = @fiyat_id
    
    		if(@kdvDurumKod='Kdv_Haric')
    		BEGIN
    			set @donenFiyat = @donenFiyat / (1 + @kdvOran)
    		END
    		ELSE
    		BEGIN
    			set @donenFiyat = @donenFiyat * (1 + @kdvOran)
    		END
    	END
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__fiyatDonustur.md`</small>

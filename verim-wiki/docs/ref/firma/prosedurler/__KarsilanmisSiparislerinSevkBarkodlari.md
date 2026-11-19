# __KarsilanmisSiparislerinSevkBarkodlari

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Sipariş / Teklif / Rezerv](../moduller/siparis.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Karşılanmış/iptal siparişlerin sevk edilmemiş sevkiyat barkodlarını siler ya da siparişten ayırır (barkod havuzunu temizler).

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@kullaniciId` | int |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [SEVKIYATBARKOD](../tablolar/SEVKIYATBARKOD.md) — kolonlar: `SiparisDT_FID, SiparisTakimDT_FID, Siparis_FID`

## Okuduğu tablolar / view'lar

- [SIPARISDT](../tablolar/SIPARISDT.md) — kolonlar: `DURUMKODU, SiparisDT_ID`
- [__SECENEKLER](../tablolar/__SECENEKLER.md) — kolonlar: `Kullanici_FID, SevkiyatTuru`

## Çağırdığı prosedür / fonksiyonlar

—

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

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 90a6553463)"

    ````sql
    CREATE PROCEDURE [dbo].[__KarsilanmisSiparislerinSevkBarkodlari]
      @kullaniciId int
    AS
    BEGIN
    	SET NOCOUNT ON;
    	declare @sevkiyatTuru varchar(20)
    	select Top 1 @sevkiyatTuru = ISNULL(SevkiyatTuru, 'Normal Sevkiyat') from __SECENEKLER where Kullanici_FID = @kullaniciId
    	if(@sevkiyatTuru='Ürün Bazlı Sevkiyat')
    	BEGIN
    		delete SEVKIYATBARKOD with (readpast) where SiparisDT_FID in (select sDt.SiparisDT_ID from SIPARISDT as sDt with(nolock) where sDt.DURUMKODU='SP_Karsilandi' or sDt.DURUMKODU='SP_Tamamlandi') and SevkEdildi=0
    	END
    	ELSE IF(@sevkiyatTuru='Normal Sevkiyat')
    	BEGIN
    		declare @barkodId int
    		declare barkodCursor cursor for select sB.SevkiyatBarkod_ID from SEVKIYATBARKOD as sB with(nolock) where sB.SiparisDT_FID in (select sDt.SiparisDT_ID from SIPARISDT as sDt with(nolock) where sDt.DURUMKODU='SP_Karsilandi' or sDt.DURUMKODU='SP_Tamamlandi')  and SevkEdildi=0
    		open barkodCursor
    		fetch next from barkodCursor
    		into @barkodId
    		while @@FETCH_STATUS=0
    		begin
    			update SEVKIYATBARKOD with (readpast) set Siparis_FID=null, SiparisDT_FID=null, SiparisTakimDT_FID=null where SevkiyatBarkod_ID=@barkodId
    			fetch next from barkodCursor into @barkodId
    		end
    		close barkodCursor
    		deallocate barkodCursor
    	END
    	ELSE
    	BEGIN
    		declare @barkodId2 int
    		declare barkodCursor2 cursor for select sB.SevkiyatBarkod_ID from SEVKIYATBARKOD as sB with(nolock) where sB.SiparisDT_FID in (select sDt.SiparisDT_ID from SIPARISDT as sDt with(nolock) where sDt.DURUMKODU='SP_Karsilandi' or sDt.DURUMKODU='SP_Tamamlandi')
    		open barkodCursor2
    		fetch next from barkodCursor2
    		into @barkodId2
    		while @@FETCH_STATUS=0
    		begin
    			update SEVKIYATBARKOD with (readpast) set Siparis_FID=null, SiparisDT_FID=null, SiparisTakimDT_FID=null where SevkiyatBarkod_ID=@barkodId2 and SevkEdildi=0
    			fetch next from barkodCursor2 into @barkodId2
    		end
    		close barkodCursor2
    		deallocate barkodCursor2
    	END
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__KarsilanmisSiparislerinSevkBarkodlari.md`</small>

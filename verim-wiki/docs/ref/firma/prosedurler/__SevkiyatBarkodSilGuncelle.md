# __SevkiyatBarkodSilGuncelle

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Sevkiyat / Ürün Toplama / Kargo / Rota](../moduller/sevkiyat.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Sevkiyat barkodlarını siler/siparişten ayırır.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@siparisDT_ID` | int |  |
| 2 | `@kullaniciId` | int |  |
| 3 | `@barkodlariBosalt` | bit |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [SEVKIYATBARKOD](../tablolar/SEVKIYATBARKOD.md) — kolonlar: `SECIM, SiparisDT_FID, SiparisTakimDT_FID, Siparis_FID`
- [SIPARISDT](../tablolar/SIPARISDT.md) — kolonlar: `DURUMKODU, DURUMU, URETICIKODU`

## Okuduğu tablolar / view'lar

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
| eTic·Adım | eticaret | A | 2026-10-31 10:03:47 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:23 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:57 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:44 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 58370fd82c)"

    ````sql
    CREATE PROCEDURE [dbo].[__SevkiyatBarkodSilGuncelle]
    	@siparisDT_ID int,
    	@kullaniciId int,
    	@barkodlariBosalt bit
    AS
    BEGIN
    
    
    	SET NOCOUNT ON;
    
    	IF(@barkodlariBosalt=1)
    	BEGIN
    	declare @sevkiyatTuru varchar(20)
    	select Top 1 @sevkiyatTuru = ISNULL(SevkiyatTuru, 'Normal Sevkiyat') from __SECENEKLER where Kullanici_FID = @kullaniciId
    	if(@sevkiyatTuru='Ürün Bazlı Sevkiyat')
    	BEGIN
    		delete SEVKIYATBARKOD with (readpast) where SiparisDT_FID = @siparisDT_ID
    	END
    	ELSE
    	BEGIN
    		declare @sevkBarkodId int
    		declare cursorBarkod cursor for select SevkiyatBarkod_ID from SEVKIYATBARKOD with(nolock) where SiparisDT_FID = @siparisDT_ID
    		open cursorBarkod
    		fetch next from cursorBarkod into @sevkBarkodId
    		while @@FETCH_STATUS=0
    		BEGIN
    			update SEVKIYATBARKOD with (readpast) set Siparis_FID = null, SiparisDT_FID = null, SiparisTakimDT_FID = null, SECIM = null  where SevkiyatBarkod_ID = @sevkBarkodId
    			fetch next from cursorBarkod into @sevkBarkodId
    		END
    		Close cursorBarkod
    		deallocate cursorBarkod
    	END
    	END
    	update SIPARISDT with (readpast) set URETICIKODU=null, DURUMKODU = 'SP_Hazir', DURUMU = 'Hazır' where SiparisDT_ID = @siparisDT_ID
    
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__SevkiyatBarkodSilGuncelle.md`</small>

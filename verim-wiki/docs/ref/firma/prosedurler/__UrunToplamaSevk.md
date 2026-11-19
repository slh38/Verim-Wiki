# __UrunToplamaSevk

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Sevkiyat / Ürün Toplama / Kargo / Rota](../moduller/sevkiyat.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Toplanan barkod listesinden (TVP __IDList) cariye SPSEVKIYAT + SPSEVKIYATDT kaydı oluşturur ('Urun Toplamadan Oluşturuldu').

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@cariKart_FID` | int |  |
| 2 | `@kullanici_FID` | int |  |
| 3 | `@IdList` | __IDList |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [SPSEVKIYAT](../tablolar/SPSEVKIYAT.md) — kolonlar: `Aciklama, CariKart_FID, Tarih`
- [SPSEVKIYATDT](../tablolar/SPSEVKIYATDT.md) — kolonlar: `Kullanici_ID, SPSevkiyat_FID, SevkBarkod, SevkiyatBarkod_FID, SiparisDT_FID, StokKart_FID, Tarih`

## Okuduğu tablolar / view'lar

- [SEVKIYATBARKOD](../tablolar/SEVKIYATBARKOD.md) — kolonlar: `SevkBarkod, SevkEdildi, SevkiyatBarkod_ID, SiparisDT_FID, StokKart_FID`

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
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:56 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:43 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 68067c9ca5)"

    ````sql
    CREATE PROCEDURE [dbo].[__UrunToplamaSevk]
    	@cariKart_FID int,
    	@kullanici_FID int,
    	@IdList as __IDList readonly
    AS
    BEGIN
    	insert into SPSEVKIYAT(Tarih, Aciklama, CariKart_FID)values((CONVERT(VARCHAR(26), getdate(), 23)),'Urun Toplamadan Oluşturuldu', @cariKart_FID);
    	declare @sevkiyat_ID int
    	set @sevkiyat_ID = SCOPE_IDENTITY();
    
    	DECLARE @SevkiyatBarkod_ID int
    	DECLARE crs_Barkod CURSOR FOR
    	(select SEVKIYATBARKOD.SevkiyatBarkod_ID from SEVKIYATBARKOD with(nolock) where SEVKIYATBARKOD.SiparisDT_FID in (SELECT ID FROM @IdList) and SevkEdildi=0)
    	OPEN crs_Barkod
    	FETCH NEXT FROM crs_Barkod INTO @SevkiyatBarkod_ID
    	WHILE @@FETCH_STATUS =0
    		BEGIN
    			insert into SPSEVKIYATDT(SPSevkiyat_FID, SevkiyatBarkod_FID, SiparisDT_FID, StokKart_FID, Kullanici_ID, SevkBarkod, Tarih)
    	(select @sevkiyat_ID, SEVKIYATBARKOD.SevkiyatBarkod_ID, SEVKIYATBARKOD.SiparisDT_FID, SEVKIYATBARKOD.StokKart_FID, @kullanici_FID, SEVKIYATBARKOD.SevkBarkod,(CONVERT(VARCHAR(26), getdate(), 23))  from SEVKIYATBARKOD with(nolock) where SEVKIYATBARKOD.SiparisDT_FID in (SELECT ID FROM @IdList) and SevkEdildi=0 and SevkiyatBarkod_ID = @SevkiyatBarkod_ID)
    
    			FETCH NEXT FROM crs_Barkod INTO @SevkiyatBarkod_ID
    		END
    	CLOSE crs_Barkod
    	DEALLOCATE crs_Barkod
    
    	select @sevkiyat_ID as Sevkiyat_ID
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__UrunToplamaSevk.md`</small>

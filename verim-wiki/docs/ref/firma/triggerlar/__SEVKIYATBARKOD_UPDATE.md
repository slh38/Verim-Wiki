# __SEVKIYATBARKOD_UPDATE

**Tür:** Trigger · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Sevkiyat / Ürün Toplama / Kargo / Rota](../moduller/sevkiyat.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Sevkiyat barkodu güncellenince bağlı kayıtları eşitler.

## Trigger bilgisi

- **Tablo:** [SEVKIYATBARKOD](../tablolar/SEVKIYATBARKOD.md)
- **Olaylar:** UPDATE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [SIPARISDT](../tablolar/SIPARISDT.md) — kolonlar: `PaketAdedi, SevkEdilenPaket`

## Okuduğu tablolar / view'lar

- [SEVKIYATBARKOD](../tablolar/SEVKIYATBARKOD.md) — kolonlar: `SevkEdildi, SiparisDT_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:33 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:05 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:26 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:48 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:12 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:05 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:49 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:24 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:58 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:44 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 27b4b5fa41)"

    ````sql
    
    CREATE TRIGGER __SEVKIYATBARKOD_UPDATE
       ON  SEVKIYATBARKOD
       AFTER update
    AS
    BEGIN
    SET NOCOUNT ON;
    	declare @SiparisDT_FID int
    	if((select TOP 1 SiparisDT_FID from inserted with(nolock)) is not null)
    	BEGIN
    		select TOP 1 @SiparisDT_FID = SiparisDT_FID from inserted with(nolock)
    	END
    	else
    	BEGIN
    		select TOP 1 @SiparisDT_FID = SiparisDT_FID from deleted with(nolock)
    	END
    	update SIPARISDT with (readpast) set PaketAdedi= (select COUNT(*) from SEVKIYATBARKOD as barkod with(nolock) where barkod.SiparisDT_FID = @SiparisDT_FID),
    	SevkEdilenPaket = (select COUNT(*) from SEVKIYATBARKOD as barkod with(nolock) where barkod.SiparisDT_FID = @SiparisDT_FID and barkod.SevkEdildi=1)
    	 where SiparisDT_ID = @SiparisDT_FID
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__SEVKIYATBARKOD_UPDATE.md`</small>

# __TGR_URETIMRCTDT_InsteadOf_Delete

**Tür:** Trigger · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Reçete satırı silmesi; alt stok reçetesi ve alt satırları da siler.

## Trigger bilgisi

- **Tablo:** [__URETIMRCTDT](../tablolar/__URETIMRCTDT.md)
- **Olaylar:** DELETE
- **Tür:** INSTEAD OF

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [ALTSTOKRECETE](../tablolar/ALTSTOKRECETE.md)
- [__URETIMRCTDT](../tablolar/__URETIMRCTDT.md)
- [__URETIMRCTDTDT](../tablolar/__URETIMRCTDTDT.md)

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:09:27 |
| Rest·Altın | restoran | A | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | A | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | A | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | A | 2026-03-13 14:43:38 |
| eTic·Adım | eticaret | A | 2026-01-06 00:01:45 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:58:53 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:10:45 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-01-05 10:46:37 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash c9aef2b90e)"

    ````sql
    
    	/****** Object:  Trigger [dbo].[__TGR_URETIMRCTDT_InsteadOf_Delete]    Script Date: 16.02.2017 11:58:01 ******/
    	CREATE TRIGGER [dbo].[__TGR_URETIMRCTDT_InsteadOf_Delete]
    	   ON  [dbo].[__URETIMRCTDT]
    	   INSTEAD OF DELETE
    	AS
    	BEGIN
    	DECLARE @xID INT
    	DECLARE SILINENLER_RCTDT CURSOR FOR SELECT UretimRctDT_ID FROM DELETED  with(nolock)
    	OPEN SILINENLER_RCTDT
    	FETCH NEXT FROM SILINENLER_RCTDT INTO @xID
    	WHILE @@FETCH_STATUS <> -1
    	BEGIN
    		DELETE FROM ALTSTOKRECETE with (readpast) WHERE UretimRctDT_FID = @xID;
    		DELETE FROM	__URETIMRCTDTDT with (readpast) WHERE UretimRctDT_FID = @xID;
    		DELETE FROM	__URETIMRCTDT with (readpast) WHERE UretimRctDT_ID = @xID;
    		FETCH NEXT FROM SILINENLER_RCTDT INTO  @xID;
    	END
    	CLOSE SILINENLER_RCTDT
    	DEALLOCATE SILINENLER_RCTDT
    		-- SET NOCOUNT ON added to prevent extra result sets from
    		-- interfering with SELECT statements.
    		SET NOCOUNT ON;
    	END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__TGR_URETIMRCTDT_InsteadOf_Delete.md`</small>

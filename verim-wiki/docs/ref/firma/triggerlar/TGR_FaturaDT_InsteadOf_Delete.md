# TGR_FaturaDT_InsteadOf_Delete

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Fatura](../moduller/fatura.md) · **Belge durumu:** ✏️ taslak

> Fatura satırı silinmeden önce ona bağlı alt stok, seri, lot, e-fatura vergi, ihracat ve muhasebe kayıtlarını siler; sonra satırı siler.

## Trigger bilgisi

- **Tablo:** [FATURADT](../tablolar/FATURADT.md)
- **Olaylar:** DELETE
- **Tür:** INSTEAD OF

## Açıklama

Cursor ile **her silinen satır için** sırayla siler:

`ALTSTOK` → `SERIHRKT` → `FATURASTOKDETAY` → (TakimUrun=1 ise) `STOKFISI` → `LOTHAREKET` → `EFATURAVERGI` → `IHRACATSTOK` → **`FATURADT`** → `MUHHAREKET` (IslemKodu FT_%, BelgeDT_FID).

Çok satırlı DELETE'i doğru işler (cursor). Asıl silme bu trigger içinde yapıldığı için after-delete trigger'ları (`TGR_FaturaDT_After_Delete`, `FaturaDTAfterDelete`, `__J_FATURADT_DELETE`) her satır için ayrı tetiklenir.

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [ALTSTOK](../tablolar/ALTSTOK.md)
- [EFATURAVERGI](../tablolar/EFATURAVERGI.md)
- [FATURADT](../tablolar/FATURADT.md)
- [FATURASTOKDETAY](../tablolar/FATURASTOKDETAY.md)
- [IHRACATSTOK](../tablolar/IHRACATSTOK.md)
- [LOTHAREKET](../tablolar/LOTHAREKET.md)
- [MUHHAREKET](../tablolar/MUHHAREKET.md)
- [SERIHRKT](../tablolar/SERIHRKT.md)
- [STOKFISI](../tablolar/STOKFISI.md)

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:19 |
| Rest·Altın | restoran | A | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | A | 2026-09-14 13:49:08 |
| Rest·V2 | restoran | A | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | A | 2024-11-04 13:53:15 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:42 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:49 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:22 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:13 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:25 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash d70671c018)"

    ````sql
    -- Batch submitted through debugger: SQLQuery21.sql|7|0|C:\Users\Levent\AppData\Local\Temp\~vsDE1.sql
    
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER [dbo].[TGR_FaturaDT_InsteadOf_Delete]
       ON  dbo.FATURADT
       INSTEAD OF DELETE
    AS
    BEGIN
    SET NOCOUNT ON;
    
    DECLARE @xID					int;
    DECLARE @deletedTakimUrun_Bit	int;
    
    DECLARE SILINENLER_FATURADT CURSOR FOR SELECT FaturaDT_ID, TakimUrun FROM DELETED
    OPEN SILINENLER_FATURADT
    FETCH NEXT FROM SILINENLER_FATURADT INTO @xID, @deletedTakimUrun_Bit
    WHILE @@FETCH_STATUS <> -1
    BEGIN
    
    	DELETE FROM ALTSTOK WHERE FaturaDT_FID = @xID;
    	DELETE FROM SERIHRKT WHERE FaturaDT_FID = @xID;
    	DELETE FROM FATURASTOKDETAY WHERE FaturaDT_FID = @xID;
    
    	if @deletedTakimUrun_Bit = 1
    	DELETE FROM STOKFISI WHERE FaturaDT_FID = @xID;
    
    	DELETE FROM LOTHAREKET WHERE FaturaDT_FID = @xID;
    	DELETE FROM EFATURAVERGI WHERE FaturaDT_FID = @xID;
    	DELETE FROM IHRACATSTOK WHERE FaturaDT_FID = @xID;
    
    	DELETE FROM FATURADT WHERE FaturaDT_ID = @xID;
    	DELETE FROM MUHHAREKET WHERE IslemKodu Like 'FT_%' and BelgeDT_FID = @xID;
    
    	FETCH NEXT FROM SILINENLER_FATURADT INTO  @xID, @deletedTakimUrun_Bit
    END
    CLOSE SILINENLER_FATURADT
    DEALLOCATE SILINENLER_FATURADT
    
    	-- SET NOCOUNT ON added to prevent extra result sets from
    	-- interfering with SELECT statements.
    
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_FaturaDT_InsteadOf_Delete.md`</small>

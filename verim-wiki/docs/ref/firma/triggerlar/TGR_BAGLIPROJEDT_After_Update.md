# TGR_BAGLIPROJEDT_After_Update

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Proje](../moduller/proje.md) · **Belge durumu:** ✏️ taslak

> Proje dağılımı değişince PROJE toplamını düzeltir.

## Trigger bilgisi

- **Tablo:** [BAGLIPROJEDT](../tablolar/BAGLIPROJEDT.md)
- **Olaylar:** UPDATE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [PROJE](../tablolar/PROJE.md) — kolonlar: `ToplamAlacak, ToplamBorc`

## Okuduğu tablolar / view'lar

- [BAGLIPROJEDT](../tablolar/BAGLIPROJEDT.md) — kolonlar: `Proje_FID, TLAlacak, TLBorc`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:17 |
| Rest·Altın | restoran | A | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | A | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | A | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:40 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:47 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:21 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash e3503c7b40)"

    ````sql
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER [TGR_BAGLIPROJEDT_After_Update]
       ON  [dbo].[BAGLIPROJEDT]
       AFTER UPDATE
    AS
    BEGIN
    
    SET NOCOUNT ON;
    
    
    DECLARE @insertedBagliProjeDT_ID	int,
    		@insertedProje_FID			int,
    		@toplamBorc					decimal(18,6),
    		@toplamAlacak				decimal(18,6);
    
    
    SELECT  @insertedBagliProjeDT_ID  = BagliProjeDT_ID,
    	    @insertedProje_FID		  = Proje_FID
    	FROM inserted;
    
    
    SELECT  @toplamBorc		= SUM(TLBorc),
    		@toplamAlacak	= SUM(TLAlacak)
    		FROM BAGLIPROJEDT
    	WHERE Proje_FID = @insertedProje_FID;
    
    UPDATE PROJE SET ToplamBorc = @toplamBorc, ToplamAlacak = @toplamAlacak WHERE PROJE.Proje_ID = @insertedProje_FID;
    
    
    ------------------------------------------------------------------------------------------------------------------------
    	-- SET NOCOUNT ON added to prevent extra result sets from
    	-- interfering with SELECT statements.
    
    	SET NOCOUNT On;
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_BAGLIPROJEDT_After_Update.md`</small>

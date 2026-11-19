# TGR_FATURASTOKDETAY_After_Insert

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Fatura](../moduller/fatura.md) · **Belge durumu:** ✏️ taslak

> FATURASTOKDETAY'a FaturaDT_FID'siz eklenen kayıtları FaturaDT_UUID üzerinden ilgili fatura satırına bağlar.

## Trigger bilgisi

- **Tablo:** [FATURASTOKDETAY](../tablolar/FATURASTOKDETAY.md)
- **Olaylar:** INSERT
- **Tür:** AFTER

## Açıklama

Eklenen kayıtta `FaturaDT_FID` NULL ise `FATURADT.FaturaDT_UUID = FATURASTOKDETAY.FaturaDT_UUID` eşleşmesiyle `FaturaDT_FID` ve `Fatura_FID`'yi doldurur. Satır ID'si henüz bilinmeden (UUID ile) detay yazılabilmesini sağlar. Çok satırlı INSERT'i doğru işler.

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [FATURASTOKDETAY](../tablolar/FATURASTOKDETAY.md) — kolonlar: `FaturaDT_FID, Fatura_FID`

## Okuduğu tablolar / view'lar

- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `FaturaDT_ID, FaturaDT_UUID, Fatura_FID, TMP_Serino`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:34:52 |
| Rest·Altın | restoran | A | 2026-08-07 17:33:35 |
| Sip·V1 | siparis | A | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | A | 2026-08-08 15:35:35 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | A | 2026-08-08 15:37:50 |
| eTic·Adım | eticaret | A | 2026-09-11 16:50:42 |
| eTic·DBMob | eticaret | A | 2026-08-24 14:51:38 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:04:40 |
| Ürt·Zelmira | uretim | B | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | A | 2026-10-06 23:33:05 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 5a42eae759)"

    ````sql
    
    
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER [dbo].[TGR_FATURASTOKDETAY_After_Insert]
       ON  [dbo].[FATURASTOKDETAY]
       AFTER INSERT
    AS
    BEGIN
    	SET NOCOUNT ON;
    
    IF exists (select 1 from inserted where FaturaDT_FID is null)
    BEGIN
    
    UPDATE f
    SET FaturaDT_FID = FD.FaturaDT_ID,
        Fatura_FID   = FD.Fatura_FID
    FROM FATURASTOKDETAY f
    INNER JOIN inserted i
    	ON i.FaturaStokDetay_ID = F.FaturaStokDetay_ID
    INNER JOIN FATURADT fd
        ON fd.FaturaDT_UUID = f.FaturaDT_UUID;
    
    END;
    
    	-- SET NOCOUNT ON added to prevent extra result sets from
    	-- interfering with SELECT statements.
    
    END
    ````

??? note "Sürüm B — Ürt·Zelmira  (hash e32cecae81)"

    ````sql
    
    
    
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER [TGR_FATURASTOKDETAY_After_Insert]
       ON  [dbo].[FATURASTOKDETAY]
       AFTER INSERT
    AS
    BEGIN
    	SET NOCOUNT ON;
    
    DECLARE @inserted_FaturaDT_FID	int,
    		@real_FaturaDT_ID		int,
    		@real_Fatura_FID		int;
    
    SELECT  @inserted_FaturaDT_FID	= FaturaDT_FID
    		FROM inserted;
    
    IF @inserted_FaturaDT_FID < 0
    BEGIN
    	SELECT  @real_FaturaDT_ID = FaturaDT_ID,
    			@real_Fatura_FID  = Fatura_FID
    		FROM FATURADT
    		WHERE TMP_Serino  = @inserted_FaturaDT_FID;
    
    	UPDATE FATURASTOKDETAY SET FaturaDT_FID = @real_FaturaDT_ID,
    								Fatura_FID   = @real_Fatura_FID
    					WHERE FaturaDT_FID = @inserted_FaturaDT_FID;
    
    END;
    
    	-- SET NOCOUNT ON added to prevent extra result sets from
    	-- interfering with SELECT statements.
    
    END
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_FATURASTOKDETAY_After_Insert.md`</small>

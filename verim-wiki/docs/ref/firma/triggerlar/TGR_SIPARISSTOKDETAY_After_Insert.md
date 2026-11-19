# TGR_SIPARISSTOKDETAY_After_Insert

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sipariş / Teklif / Rezerv](../moduller/siparis.md) · **Belge durumu:** ✏️ taslak

> SIPARISSTOKDETAY kaydını UUID üzerinden sipariş/satır ID'lerine bağlar.

## Trigger bilgisi

- **Tablo:** [SIPARISSTOKDETAY](../tablolar/SIPARISSTOKDETAY.md)
- **Olaylar:** INSERT
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [SIPARISSTOKDETAY](../tablolar/SIPARISSTOKDETAY.md) — kolonlar: `SiparisDT_FID, Siparis_FID`

## Okuduğu tablolar / view'lar

- [SIPARISDT](../tablolar/SIPARISDT.md) — kolonlar: `SiparisDT_ID, Siparis_FID, TMP_Serino`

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
| Ürt·Zelmira | uretim | B | 2026-01-05 11:06:11 |
| Ürt·Brango | uretim | A | 2026-10-06 23:33:05 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 9f4d271bd3)"

    ````sql
    
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER [dbo].[TGR_SIPARISSTOKDETAY_After_Insert]
       ON  [dbo].[SIPARISSTOKDETAY]
       AFTER INSERT
    AS
    BEGIN
    	SET NOCOUNT ON;
    
    IF exists (select 1 from inserted where SiparisDT_FID is null)
    BEGIN
    
    UPDATE S
    SET S.SiparisDT_FID = i.SiparisDT_FID,
        S.Siparis_FID   = i.Siparis_FID
    FROM SIPARISSTOKDETAY S
    INNER JOIN inserted i
        ON i.SiparisDT_UUID = S.SiparisDT_UUID;
    
    END;
    
    	-- SET NOCOUNT ON added to prevent extra result sets from
    	-- interfering with SELECT statements.
    
    END
    ````

??? note "Sürüm B — Ürt·Zelmira  (hash 7899bfe567)"

    ````sql
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER [TGR_SIPARISSTOKDETAY_After_Insert]
       ON  dbo.SIPARISSTOKDETAY
       AFTER INSERT
    AS
    BEGIN
    	SET NOCOUNT ON;
    
    DECLARE @inserted_SiparisDT_FID	int,
    		@real_SiparisDT_ID		int,
    		@real_Siparis_FID		int;
    
    SELECT  @inserted_SiparisDT_FID	= SiparisDT_FID
    		FROM inserted;
    
    IF @inserted_SiparisDT_FID < 0
    BEGIN
    	SELECT  @real_SiparisDT_ID = SiparisDT_ID,
    			@real_Siparis_FID  = Siparis_FID
    		FROM SIPARISDT
    		WHERE TMP_Serino  = @inserted_SiparisDT_FID;
    
    	UPDATE SIPARISSTOKDETAY SET SiparisDT_FID = @real_SiparisDT_ID,
    								Siparis_FID   = @real_Siparis_FID
    					WHERE SiparisDT_FID = @inserted_SiparisDT_FID;
    
    END;
    
    	-- SET NOCOUNT ON added to prevent extra result sets from
    	-- interfering with SELECT statements.
    
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_SIPARISSTOKDETAY_After_Insert.md`</small>

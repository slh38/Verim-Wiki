# TGR_SIPARISTAKIMDT_After_Insert

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sipariş / Teklif / Rezerv](../moduller/siparis.md) · **Belge durumu:** ✏️ taslak

> Takım bileşen satırını UUID/geçici ID üzerinden sipariş satırına bağlar.

## Trigger bilgisi

- **Tablo:** [SIPARISTAKIMDT](../tablolar/SIPARISTAKIMDT.md)
- **Olaylar:** INSERT
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [SIPARISTAKIMDT](../tablolar/SIPARISTAKIMDT.md) — kolonlar: `SiparisDT_FID, Siparis_FID`

## Okuduğu tablolar / view'lar

- [SIPARISDT](../tablolar/SIPARISDT.md) — kolonlar: `SiparisDT_ID, Siparis_FID, TMP_Serino`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:13 |
| Rest·Altın | restoran | A | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | A | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | A | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:38 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:45 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:20 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:11 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash b315740cc4)"

    ````sql
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER [TGR_SIPARISTAKIMDT_After_Insert]
       ON  dbo.SIPARISTAKIMDT
       AFTER INSERT
    AS
    BEGIN
    	SET NOCOUNT ON;
    
    DECLARE @inserted_SiparisDT_FID		int,
    		@inserted_Siparis_FID		int,
    		@real_SiparisDT_ID			int,
    		@real_Siparis_FID			int;
    
    SELECT  @inserted_SiparisDT_FID	= SiparisDT_FID
    		FROM inserted;
    
    IF @inserted_SiparisDT_FID < 0
    BEGIN
    	SELECT  @real_SiparisDT_ID	= SiparisDT_ID,
    			@real_Siparis_FID	= Siparis_FID
    		FROM SIPARISDT
    		WHERE TMP_Serino  = @inserted_SiparisDT_FID;
    
    	UPDATE SIPARISTAKIMDT SET SiparisDT_FID = @real_SiparisDT_ID,
    								Siparis_FID = @real_Siparis_FID
    					WHERE SiparisDT_FID = @inserted_SiparisDT_FID;
    
    END;
    
    	-- SET NOCOUNT ON added to prevent extra result sets from
    	-- interfering with SELECT statements.
    
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_SIPARISTAKIMDT_After_Insert.md`</small>

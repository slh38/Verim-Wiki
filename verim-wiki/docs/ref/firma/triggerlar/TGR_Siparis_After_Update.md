# TGR_Siparis_After_Update

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sipariş / Teklif / Rezerv](../moduller/siparis.md) · **Belge durumu:** ✏️ taslak

> Upt_Flg yönetimi; satırlar uygun değilse iptal/karşılandı durumuna geçişi geri alır.

## Trigger bilgisi

- **Tablo:** [SIPARIS](../tablolar/SIPARIS.md)
- **Olaylar:** UPDATE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [SIPARIS](../tablolar/SIPARIS.md) — kolonlar: `DURUMKODU, Upt_Flg`

## Okuduğu tablolar / view'lar

- [SIPARISDT](../tablolar/SIPARISDT.md) — kolonlar: `DURUMKODU, KALAN, Siparis_FID, TURU`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:34:52 |
| Rest·Altın | restoran | **yok** | |
| Sip·V1 | siparis | A | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | A | 2026-08-08 15:35:35 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | A | 2026-08-08 15:37:51 |
| eTic·Adım | eticaret | A | 2026-09-11 16:50:43 |
| eTic·DBMob | eticaret | **yok** | |
| Ürt·Elitra | uretim | **yok** | |
| Ürt·Zelmira | uretim | B | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | A | 2026-10-06 23:33:05 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, Ürt·Brango  (hash 84867b7fb0)"

    ````sql
    CREATE TRIGGER [dbo].[TGR_Siparis_After_Update]
       ON  dbo.SIPARIS
       AFTER UPDATE
    AS
    BEGIN
    
    DECLARE @Cinfo VARBINARY(128)
    SELECT @Cinfo = Context_Info()
    IF (@Cinfo <> 0x55555) or (@Cinfo is null)
    BEGIN
    
    	SET NOCOUNT ON;
    
    	DECLARE @insertedSiparis_ID INT,
    			@rowCount			INT,
    			@insertedUpt_Flg	SMALLINT,
    			@deletedUpt_Flg		SMALLINT,
    			@insertedDurumKodu	VARCHAR(25),
    			@deletedDurumKodu	VARCHAR(25);
    
    	SELECT  @insertedUpt_Flg	= Upt_Flg,
    			@insertedSiparis_ID = Siparis_ID,
    			@insertedDurumKodu	= DURUMKODU,
    			@insertedUpt_Flg	= Upt_Flg
    			FROM inserted;
    
    	SELECT  @deletedUpt_Flg		= Upt_Flg,
    			@deletedDurumKodu	= DURUMKODU
    			FROM deleted;
    
    	if (@deletedUpt_Flg = 1) AND (@insertedUpt_Flg = 2)
    	begin
    		SET Context_Info 0x55555; UPDATE SIPARIS SET Upt_Flg = 1 WHERE (Siparis_ID = @insertedSiparis_ID); SET Context_Info 0x44444;
    	end
    	else if (@deletedUpt_Flg <> 1) AND ((@insertedUpt_Flg <> 0) OR (@deletedUpt_Flg = 0))
    	begin
    		SET Context_Info 0x55555; UPDATE SIPARIS SET Upt_Flg = 2 WHERE (Siparis_ID = @insertedSiparis_ID); SET Context_Info 0x44444;
    	end
    
    
    	-- MSSQL hayatımın en garip cümlesini kurmuş oldum :) ama nobel ödüllük bir cümle :)))
    	select @rowCount = count(*) from (
    										SELECT DISTINCT * FROM
    											(SELECT * FROM inserted
    												UNION ALL
    												SELECT * FROM deleted ) insertedArtideleted
    									  ) RowSayisi
    
    	if @insertedDurumKodu = 'SP_IptalEdildi' AND @rowCount = 2
    	BEGIN
    		IF EXISTS (SELECT * FROM SIPARISDT WHERE (SIPARISDT.Siparis_FID = @insertedSiparis_ID and TURU = 'Stok')
    												  AND KALAN <= 0 )
    			UPDATE SIPARIS SET Upt_Flg = 2, DURUMKODU = @deletedDurumKodu
    				WHERE SIPARIS.Siparis_ID = @insertedSiparis_ID;
    	END
    
    	ELSE IF (@insertedDurumKodu = 'SP_Karsilandi') AND @rowCount = 2
    	BEGIN
    		IF EXISTS (SELECT * FROM SIPARISDT WHERE (SIPARISDT.Siparis_FID = @insertedSiparis_ID and TURU = 'Stok')
    												  AND KALAN > 0 and DURUMKODU <> 'SP_Tamamlandi' and DURUMKODU <> 'SP_IptalEdildi')
    			UPDATE SIPARIS SET Upt_Flg = 2, DURUMKODU = @deletedDurumKodu
    				WHERE SIPARIS.Siparis_ID = @insertedSiparis_ID;
    	END
    	ELSE
    	IF (COALESCE(@deletedUpt_Flg, 0) <> 2) AND @rowCount = 1
    			UPDATE SIPARIS SET Upt_Flg = 2 WHERE Siparis_ID = @insertedSiparis_ID;
    
    	SET NOCOUNT OFF;
    
    	-- SET NOCOUNT ON added to prevent extra result sets from
    	-- interfering with SELECT statements.
    	END
    END
    ````

??? note "Sürüm B — Ürt·Zelmira  (hash 992ba41c4c)"

    ````sql
    CREATE TRIGGER [TGR_Siparis_After_Update]
       ON  dbo.SIPARIS
       AFTER UPDATE
    AS
    BEGIN
    
    DECLARE @Cinfo VARBINARY(128)
    SELECT @Cinfo = Context_Info()
    IF (@Cinfo <> 0x55555) or (@Cinfo is null)
    BEGIN
    
    	SET NOCOUNT ON;
    
    	DECLARE @insertedSiparis_ID INT,
    			@rowCount			INT,
    			@insertedUpt_Flg	SMALLINT,
    			@deletedUpt_Flg		SMALLINT,
    			@insertedDurumKodu	VARCHAR(25),
    			@deletedDurumKodu	VARCHAR(25);
    
    	SELECT  @insertedUpt_Flg	= Upt_Flg,
    			@insertedSiparis_ID = Siparis_ID,
    			@insertedDurumKodu	= DURUMKODU,
    			@insertedUpt_Flg	= Upt_Flg
    			FROM inserted;
    
    	SELECT  @deletedUpt_Flg		= Upt_Flg,
    			@deletedDurumKodu	= DURUMKODU
    			FROM deleted;
    
    	if (@deletedUpt_Flg = 1) AND (@insertedUpt_Flg = 2)
    	begin
    		SET Context_Info 0x55555; UPDATE SIPARIS SET Upt_Flg = 1 WHERE (Siparis_ID = @insertedSiparis_ID); SET Context_Info 0x44444;
    	end
    	else if (@deletedUpt_Flg <> 1) AND ((@insertedUpt_Flg <> 0) OR (@deletedUpt_Flg = 0))
    	begin
    		SET Context_Info 0x55555; UPDATE SIPARIS SET Upt_Flg = 2 WHERE (Siparis_ID = @insertedSiparis_ID); SET Context_Info 0x44444;
    	end
    
    
    	-- MSSQL hayatımın en garip cümlesini kurmuş oldum :) ama nobel ödüllük bir cümle :)))
    	select @rowCount = count(*) from (
    										SELECT DISTINCT * FROM
    											(SELECT * FROM inserted
    												UNION ALL
    												SELECT * FROM deleted ) insertedArtideleted
    									  ) RowSayisi
    
    	if @insertedDurumKodu = 'SP_IptalEdildi' AND @rowCount = 2
    	BEGIN
    		IF EXISTS (SELECT * FROM SIPARISDT WHERE (SIPARISDT.Siparis_FID = @insertedSiparis_ID and TURU = 'Stok')
    												  AND KALAN <= 0 )
    			UPDATE SIPARIS SET Upt_Flg = 2, DURUMKODU = @deletedDurumKodu
    				WHERE SIPARIS.Siparis_ID = @insertedSiparis_ID;
    	END
    
    	ELSE IF (@insertedDurumKodu = 'SP_Karsilandi') AND @rowCount = 2
    	BEGIN
    		IF EXISTS (SELECT * FROM SIPARISDT WHERE (SIPARISDT.Siparis_FID = @insertedSiparis_ID and TURU = 'Stok')
    												  AND KALAN > 0 )
    			UPDATE SIPARIS SET Upt_Flg = 2, DURUMKODU = @deletedDurumKodu
    				WHERE SIPARIS.Siparis_ID = @insertedSiparis_ID;
    	END
    	ELSE
    	IF (COALESCE(@deletedUpt_Flg, 0) <> 2) AND @rowCount = 1
    			UPDATE SIPARIS SET Upt_Flg = 2 WHERE Siparis_ID = @insertedSiparis_ID;
    
    	SET NOCOUNT OFF;
    
    	-- SET NOCOUNT ON added to prevent extra result sets from
    	-- interfering with SELECT statements.
    	END
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_Siparis_After_Update.md`</small>

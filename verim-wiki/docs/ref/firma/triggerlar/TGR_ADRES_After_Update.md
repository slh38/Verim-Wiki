# TGR_ADRES_After_Update

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Cari Hesap / Adres / Plasiyer / Risk](../moduller/cari.md) · **Belge durumu:** ✏️ taslak

> ADRES güncellenince Upt_Flg aktarım bayrağını yönetir (1→2 geçişinde 1'e döndürür, aksi halde 2 yapar).

## Trigger bilgisi

- **Tablo:** [ADRES](../tablolar/ADRES.md)
- **Olaylar:** UPDATE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [ADRES](../tablolar/ADRES.md) — kolonlar: `Upt_Flg`

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:15 |
| Rest·Altın | restoran | A | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | A | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | A | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:15 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:39 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:46 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:20 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 42a41928b8)"

    ````sql
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER [TGR_ADRES_After_Update]
       ON  dbo.ADRES
       after UPDATE
    AS
    BEGIN
    
    DECLARE @Cinfo VARBINARY(128)
    SELECT @Cinfo = Context_Info()
    IF (@Cinfo <> 0x55555) or (@Cinfo is null)
    BEGIN
    
    	SET NOCOUNT ON;
    
    	DECLARE @insertedAdres_ID		int,
    			@insertedUpt_Flg		int,
    			@deletedUpt_Flg			int;
    
    	SELECT  @insertedUpt_Flg		= Upt_Flg,
    			@insertedAdres_ID		= Adres_ID
    		FROM inserted
    
    	SELECT  @deletedUpt_Flg		= Upt_Flg
    		FROM deleted
    
    
    	if (@deletedUpt_Flg = 1) AND (@insertedUpt_Flg = 2)
    	begin
    		SET Context_Info 0x55555; UPDATE ADRES SET Upt_Flg = 1 WHERE (Adres_ID = @insertedAdres_ID); SET Context_Info 0x44444;
    	end
    	else if (@deletedUpt_Flg <> 1) AND ((@insertedUpt_Flg <> 0) OR (@deletedUpt_Flg = 0))
    	begin
    		SET Context_Info 0x55555; UPDATE ADRES SET Upt_Flg = 2 WHERE (Adres_ID = @insertedAdres_ID); SET Context_Info 0x44444;
    	end
    END
    
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_ADRES_After_Update.md`</small>

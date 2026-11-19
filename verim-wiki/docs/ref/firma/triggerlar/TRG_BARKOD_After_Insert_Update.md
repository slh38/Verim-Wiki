# TRG_BARKOD_After_Insert_Update

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Barkod değerindeki TAB/CR/LF karakterlerini kırpar (okuyucudan gelen kirli veri temizliği).

## Trigger bilgisi

- **Tablo:** [BARKOD](../tablolar/BARKOD.md)
- **Olaylar:** INSERT,UPDATE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [BARKOD](../tablolar/BARKOD.md) — kolonlar: `BARKODU`

## Okuduğu tablolar / view'lar

—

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
| eTic·DBMob | eticaret | A | 2026-06-25 12:05:50 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:04:40 |
| Ürt·Zelmira | uretim | B | 2026-03-30 09:30:18 |
| Ürt·Brango | uretim | A | 2026-10-06 23:33:05 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 0851d62195)"

    ````sql
    CREATE TRIGGER [dbo].[TRG_BARKOD_After_Insert_Update]
    ON [dbo].[BARKOD]
    AFTER INSERT, UPDATE
    AS
    BEGIN
        SET NOCOUNT ON;
    
    DECLARE @Cinfo VARBINARY(128)
    SELECT @Cinfo = Context_Info()
    IF (@Cinfo <> 0x55555) or (@Cinfo is null)
    begin
    
    if EXISTS (Select 1 from BARKOD WHERE (BARKODU LIKE '%' + CHAR(13) + '%') or (BARKODU LIKE '%' + CHAR(10) + '%') or (BARKODU LIKE '%' + CHAR(9) + '%'))
    	begin
    	SET Context_Info 0x55555;
    	UPDATE BARKOD
    	SET BARKODU = LEFT(BARKODU,PATINDEX('%[' + CHAR(9) + CHAR(10) + CHAR(13) + ' ]%', BARKODU + ' ') - 1)
    	WHERE (BARKODU LIKE '%' + CHAR(13) + '%') or (BARKODU LIKE '%' + CHAR(10) + '%') or (BARKODU LIKE '%' + CHAR(9) + '%')
    
    	SET Context_Info 0x;
    	end;
    
    
    end;
    
    END;
    ````

??? note "Sürüm B — Ürt·Zelmira  (hash b777680176)"

    ````sql
    CREATE TRIGGER [dbo].[TRG_BARKOD_After_Insert_Update]
    ON [dbo].[BARKOD]
    AFTER INSERT, UPDATE
    AS
    BEGIN
        SET NOCOUNT ON;
    
    DECLARE @Cinfo VARBINARY(128)
    SELECT @Cinfo = Context_Info()
    IF (@Cinfo <> 0x55555) or (@Cinfo is null)
    begin
    
    SET Context_Info 0x55555;
    UPDATE BARKOD
    SET BARKODU = LTRIM(RTRIM(BARKODU))
    WHERE BARKODU LIKE ' %'
       OR BARKODU LIKE '% '
    
    SET Context_Info 0x;
    end;
    
    END;
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TRG_BARKOD_After_Insert_Update.md`</small>

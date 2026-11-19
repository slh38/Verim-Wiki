# TGR_DEKONTISL_After_Update

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

> Upt_Flg yönetimi; cari değiştiyse eskisinden düşüp yenisine ekler, değişmediyse farkı yazar (NULL↔değer geçişinde eski cari düşülmez).

## Trigger bilgisi

- **Tablo:** [DEKONTISL](../tablolar/DEKONTISL.md)
- **Olaylar:** UPDATE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [BAGLIPROJEDT](../tablolar/BAGLIPROJEDT.md) — kolonlar: `Alacak, Borc, TLAlacak, TLBorc, Tutar`
- [CARIKART](../tablolar/CARIKART.md) — kolonlar: `ALACAK, BORC, TLALACAK, TLBORC`
- [DEKONTISL](../tablolar/DEKONTISL.md) — kolonlar: `Upt_Flg`

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:12 |
| Rest·Altın | restoran | A | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | A | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | A | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:15 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:38 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:44 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:19 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:11 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:23 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash b2ce50e180)"

    ````sql
    
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER [TGR_DEKONTISL_After_Update]
       ON  [dbo].[DEKONTISL]
       after UPDATE
    AS
    BEGIN
    
    SET NOCOUNT ON;
    
    DECLARE @Cinfo VARBINARY(128)
    SELECT @Cinfo = Context_Info()
    IF (@Cinfo <> 0x55555) or (@Cinfo is null)
    BEGIN
    
    	DECLARE @insertedDovizAlacak	DECIMAL(18,6),
    			@insertedDovizBorc		DECIMAL(18,6),
    			@deletedDovizAlacak		DECIMAL(18,6),
    			@deletedDovizBorc		DECIMAL(18,6),
    			@insertedTLAlacak		DECIMAL(18,6),
    			@insertedTLBorc			DECIMAL(18,6),
    			@deletedTLAlacak		DECIMAL(18,6),
    			@deletedTLBorc			DECIMAL(18,6),
    			@insertedCariKart_FID	int,
    			@deletedCariKart_FID	int,
    			@insertedDekontIsl_ID	int,
    			@insertedUpt_Flg		int,
    			@deletedUpt_Flg			int;
    
    	SELECT  @insertedUpt_Flg		= Upt_Flg,
    			@insertedCariKart_FID	= CariKart_FID,
    			@insertedDovizBorc		= coalesce(DOVIZBORC,0),
    			@insertedDovizAlacak	= coalesce(DOVIZALACAK,0),
    			@insertedTLBorc			= coalesce(TLBORC,0),
    			@insertedTLAlacak		= coalesce(TLALACAK,0),
    			@insertedDekontIsl_ID	= DekontIsl_ID
    		FROM inserted
    
    	SELECT	@deletedUpt_Flg			= Upt_Flg,
    			@deletedCariKart_FID	= CariKart_FID,
    			@deletedDovizBorc		= coalesce(DOVIZBORC,0),
    			@deletedDovizAlacak		= coalesce(DOVIZALACAK,0),
    			@deletedTLBorc			= coalesce(TLBORC,0),
    			@deletedTLAlacak		= coalesce(TLALACAK,0)
    		FROM deleted
    
    	if (@deletedUpt_Flg = 1) AND (@insertedUpt_Flg = 2)
    	begin
    		SET Context_Info 0x55555; UPDATE DEKONTISL SET Upt_Flg = 1 WHERE (DekontIsl_ID = @insertedDekontIsl_ID); SET Context_Info 0x44444;
    	end
    	else if (@deletedUpt_Flg <> 1) AND ((@insertedUpt_Flg <> 0) OR (@deletedUpt_Flg = 0))
    	begin
    		SET Context_Info 0x55555; UPDATE DEKONTISL SET Upt_Flg = 2 WHERE (DekontIsl_ID = @insertedDekontIsl_ID); SET Context_Info 0x44444;
    	end
    
    
    
    
    	IF @insertedCariKart_FID <> @deletedCariKart_FID
    	BEGIN
    		UPDATE CARIKART SET BORC	= coalesce(BORC, 0)		- coalesce(@deletedDovizBorc, 0),
    							ALACAK	= coalesce(ALACAK, 0)	- coalesce(@deletedDovizAlacak, 0),
    							TLBORC	= coalesce(TLBORC, 0)		- coalesce(@deletedTLBorc, 0),
    							TLALACAK	= coalesce(TLALACAK, 0)	- coalesce(@deletedTLAlacak, 0)
    			WHERE CARIKART.CariKart_ID = @deletedCariKart_FID
    
    		UPDATE CARIKART SET BORC	= coalesce(BORC, 0)		+ coalesce(@insertedDovizBorc, 0),
    							ALACAK	= coalesce(ALACAK, 0)	+ coalesce(@insertedDovizAlacak, 0),
    							TLBORC	= coalesce(TLBORC, 0)		+ coalesce(@insertedTLBorc, 0),
    							TLALACAK	= coalesce(TLALACAK, 0)	+ coalesce(@insertedTLAlacak, 0)
    			WHERE CARIKART.CariKart_ID = @insertedCariKart_FID
    	END
    	ELSE -- IF (@insertedDovizAlacak <> @deletedDovizAlacak) or (@insertedDovizBorc <> @deletedDovizBorc)
    	BEGIN
    		UPDATE CARIKART SET BORC	= coalesce(BORC, 0)		+ coalesce(@insertedDovizBorc, 0) - coalesce(@deletedDovizBorc, 0),
    							ALACAK	= coalesce(ALACAK, 0)	+ coalesce(@insertedDovizAlacak, 0)	- coalesce(@deletedDovizAlacak, 0),
    							TLBORC	= coalesce(TLBORC, 0)		+ coalesce(@insertedTLBorc, 0) - coalesce(@deletedTLBorc, 0),
    							TLALACAK	= coalesce(TLALACAK, 0)	+ coalesce(@insertedTLAlacak, 0)	- coalesce(@deletedTLAlacak, 0)
    			WHERE CARIKART.CariKart_ID = @insertedCariKart_FID
    	END
    END
    
    	if (@insertedTLBorc <> @deletedTLBorc) or (@deletedTLAlacak <> @insertedTLAlacak)
    	if EXISTS(Select * from BAGLIPROJEDT Where IslemKodu like 'CR_%' and Belge_FID = @insertedDekontIsl_ID)
    		begin
    		Update BAGLIPROJEDT
    		Set Tutar = (coalesce(inserted.BORC,0) + coalesce(inserted.ALACAK,0)) / 100 * Coalesce(Oran,0),
    		Borc = coalesce(inserted.BORC,0) / 100 * Coalesce(Oran,0), Alacak = coalesce(inserted.ALACAK,0) / 100 * Coalesce(Oran,0),
    		TLBorc = coalesce(inserted.TLBORC,0) / 100 * Coalesce(Oran,0), TLAlacak = coalesce(inserted.TLALACAK,0) / 100 * Coalesce(Oran,0)
    		From BAGLIPROJEDT
    		left join inserted on @insertedDekontIsl_ID = Belge_FID
    		Where Belge_FID = @insertedDekontIsl_ID and BAGLIPROJEDT.IslemKodu like 'CR_%'
    		END
    
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_DEKONTISL_After_Update.md`</small>

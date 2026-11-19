# TGR_DekontIsl_After_Insert

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

> Dekont satırının borç/alacağını cariye aynı yönde ekler.

## Trigger bilgisi

- **Tablo:** [DEKONTISL](../tablolar/DEKONTISL.md)
- **Olaylar:** INSERT
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [CARIKART](../tablolar/CARIKART.md) — kolonlar: `ALACAK, BORC, TLALACAK, TLBORC`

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

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 113c3d06bf)"

    ````sql
    
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER [TGR_DekontIsl_After_Insert]
       ON  [dbo].[DEKONTISL]
       AFTER INSERT
    AS
    BEGIN
    
    DECLARE @insertedDovizBorc	  DECIMAL(18,6),
    		@insertedDovizAlacak  DECIMAL(18,6),
    		@insertedTLBorc	  DECIMAL(18,6),
    		@insertedTLAlacak  DECIMAL(18,6),
    		@insertedCariKart_FID int
    
    
    SELECT	@insertedCariKart_FID	= CariKart_FID,
    		@insertedDovizBorc		= coalesce(DOVIZBORC,0),
    		@insertedDovizAlacak	= coalesce(DOVIZALACAK,0),
    		@insertedTLBorc		= coalesce(TLBORC,0),
    		@insertedTLAlacak	= coalesce(TLALACAK,0)
    	FROM inserted
    
    
    if @insertedCariKart_FID IS NOT NULL
    BEGIN
    	UPDATE CARIKART SET BORC	= coalesce(BORC, 0)		+ coalesce(@insertedDovizBorc, 0),
    						ALACAK	= coalesce(ALACAK, 0)	+ coalesce(@insertedDovizAlacak, 0),
    						TLBORC	= coalesce(TLBORC, 0)		+ coalesce(@insertedTLBorc, 0),
    						TLALACAK	= coalesce(TLALACAK, 0)	+ coalesce(@insertedTLAlacak, 0)
    		WHERE CARIKART.CariKart_ID = @insertedCariKart_FID
    END
    	-- SET NOCOUNT ON added to prevent extra result sets from
    	-- interfering with SELECT statements.
    	SET NOCOUNT ON;
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_DekontIsl_After_Insert.md`</small>

# TGR_Uretim_After_Insert

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

> Çekirdek URETIM eklenince sipariş satırının üretimdeki miktarını (SP$StokUretimdekiMiktarToplami) ve satırları günceller. Tablo boş.

## Trigger bilgisi

- **Tablo:** [URETIM](../tablolar/URETIM.md)
- **Olaylar:** INSERT
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [SIPARISDT](../tablolar/SIPARISDT.md) — kolonlar: `URETIMMIKTARI, Uretim_FID`
- [URETIMDT](../tablolar/URETIMDT.md) — kolonlar: `YariMamulUretim_FID`

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

[SP$StokUretimdekiMiktarToplami](../prosedurler/SP$StokUretimdekiMiktarToplami.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:16 |
| Rest·Altın | restoran | A | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | A | 2026-09-14 13:49:08 |
| Rest·V2 | restoran | A | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:15 |
| Topt·V8 | toptan | A | 2024-11-04 13:53:15 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:40 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:47 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:21 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash e57c23064e)"

    ````sql
    -- =============================================
    -- Author:		<Author,,Levent>
    -- Create date: <Create Date,,28.05.2011:20:23>
    -- Description:	<Description,,FATURA tablosu silindiğinde  irsaliyeden (FATURADT.IS_IRSALIYEDEN) gelmemiş FATURADT satırlarını siler>
    -- =============================================
    CREATE TRIGGER [dbo].[TGR_Uretim_After_Insert]
       ON  [dbo].[URETIM]
       after INSERT
    AS
    BEGIN
    
    SET NOCOUNT ON;
    
    DECLARE @insertedUretim_ID int,
    		@insertedUretimMiktari decimal(18,6),
    		@insertedSiparisDT_FID int,
    		@girisStokFisi_FID int,
    		@cikisStokFisi_FID int,
    		@insertedStokKart_FID int,
    		@insertedYariMamulUretimDT_FID int;
    
    SELECT	@insertedUretim_ID		= Uretim_ID,
    		@insertedSiparisDT_FID	= COALESCE(SiparisDT_FID, 0),
    		@insertedUretimMiktari	= URETIMMIKTARI,
    		@insertedStokKart_FID	= StokKart_FID,
    		@insertedYariMamulUretimDT_FID = YariMamulUretimDT_FID
    	 FROM INSERTED;
    
    if @insertedSiparisDT_FID > 0
    	UPDATE SIPARISDT set Uretim_FID = @insertedUretim_ID, URETIMMIKTARI = @insertedUretimMiktari
    		Where SiparisDT_ID = @insertedSiparisDT_FID;
    
    if @insertedYariMamulUretimDT_FID > 0
    	UPDATE URETIMDT SET YariMamulUretim_FID = @insertedUretim_ID WHERE UretimDT_ID = @insertedYariMamulUretimDT_FID
    
    EXEC DBO.SP$StokUretimdekiMiktarToplami @insertedStokKart_FID;
    
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_Uretim_After_Insert.md`</small>

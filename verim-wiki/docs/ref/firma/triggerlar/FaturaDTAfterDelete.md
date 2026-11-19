# FaturaDTAfterDelete

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Fatura](../moduller/fatura.md) · **Belge durumu:** ✏️ taslak

> Silinen fatura satırını DEGISENSATIR kuyruğuna yazar (sonradan toplu stok yeniden hesaplama için).

## Trigger bilgisi

- **Tablo:** [FATURADT](../tablolar/FATURADT.md)
- **Olaylar:** DELETE
- **Tür:** AFTER

## Açıklama

Silinen satırın kimlik bilgilerini (`FaturaDT_FID, Fatura_FID, Irsaliye_FID, SiparisDT_FID, SiparisDT_FID2, IS_IRSALIYEDEN, StokKart_FID`) `DEGISENSATIR`'a ekler. Kuyruğu `SP$DegisenFaturaStokToplamlari` işler.

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [DEGISENSATIR](../tablolar/DEGISENSATIR.md) — kolonlar: `FaturaDT_FID, FaturaDT_Is_Irsaliyeden, Fatura_FID, Irsaliye_FID, SiparisDT_FID, SiparisDT_FID2, StokKart_FID`

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A (devre dışı) | 2026-06-02 08:47:12 |
| Rest·Altın | restoran | A | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | A (devre dışı) | 2026-09-17 13:03:11 |
| Rest·V2 | restoran | A | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | A (devre dışı) | 2026-03-13 15:13:29 |
| eTic·Adım | eticaret | A (devre dışı) | 2026-04-17 10:40:37 |
| eTic·DBMob | eticaret | A | 2026-06-25 12:19:50 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:13:16 |
| Ürt·Zelmira | uretim | A (devre dışı) | 2026-01-05 13:45:03 |
| Ürt·Brango | uretim | A (devre dışı) | 2026-01-05 11:23:57 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash d78ad0a36a)"

    ````sql
    
    -- =============================================
    -- Author:		<Author,,Name>
    -- ALTER date: <ALTER Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER [dbo].[FaturaDTAfterDelete]
       ON  [dbo].[FATURADT]
       AFTER DELETE
    AS
    BEGIN
    	SET NOCOUNT ON;
    
    DECLARE
    		@deleted_FaturaDT_ID				int,
    		@deleted_Fatura_FID					int,
    		@deleted_Irsaliye_FID				int,
    		@deleted_SiparisDT_FID				int,
    		@deleted_SiparisDT_FID2				int,
    		@deleted_FaturaDT_Is_Irsaliyeden	bit,
    		@deletedStokKart_FID				int;
    
    SELECT	@deleted_FaturaDT_ID				= FaturaDT_ID,
    		@deleted_Irsaliye_FID				= Irsaliye_FID,
    		@deleted_Fatura_FID					= Fatura_FID,
    		@deleted_SiparisDT_FID				= SiparisDT_FID,
    		@deleted_SiparisDT_FID2				= SiparisDT_FID2,
    		@deleted_FaturaDT_Is_Irsaliyeden	= IS_IRSALIYEDEN,
    		@deletedStokKart_FID				= StokKart_FID
    		FROM deleted
    
    INSERT INTO DEGISENSATIR (FaturaDT_FID, Fatura_FID, Irsaliye_FID, SiparisDT_FID, SiparisDT_FID2, FaturaDT_Is_Irsaliyeden, StokKart_FID)
    	SELECT @deleted_FaturaDT_ID, @deleted_Fatura_FID, @deleted_Irsaliye_FID, @deleted_SiparisDT_FID, @deleted_SiparisDT_FID2, @deleted_FaturaDT_Is_Irsaliyeden, @deletedStokKart_FID;
    
    	SET NOCOUNT OFF;
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FaturaDTAfterDelete.md`</small>

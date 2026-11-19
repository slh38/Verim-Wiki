# FaturaDTAfterUpdate

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Fatura](../moduller/fatura.md) · **Belge durumu:** ✏️ taslak

> Fatura satırında stok kartı veya sipariş satırı değişince satırı DEGISENSATIR kuyruğuna yazar (sonradan toplu stok yeniden hesaplama için).

## Trigger bilgisi

- **Tablo:** [FATURADT](../tablolar/FATURADT.md)
- **Olaylar:** UPDATE
- **Tür:** AFTER

## Açıklama

Eski ve yeni `SiparisDT_FID` ya da `StokKart_FID` farklıysa `DEGISENSATIR`'a (FaturaDT_FID, Fatura_FID, Irsaliye_FID, SiparisDT_FID, SiparisDT_FID2, FaturaDT_Is_Irsaliyeden, StokKart_FID) ekler. Kuyruğu `SP$DegisenFaturaStokToplamlari` işleyip temizler.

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

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 6f47812e19)"

    ````sql
    
    -- =============================================
    -- Author:		<Author,,Name>
    -- ALTER date: <ALTER Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER [dbo].[FaturaDTAfterUpdate]
       ON  [dbo].[FATURADT]
       AFTER UPDATE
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
    		@deleted_StokKart_FID				int,
    		@Inserted_FaturaDT_ID				int,
    		@Inserted_Fatura_FID				int,
    		@Inserted_Irsaliye_FID				int,
    		@Inserted_SiparisDT_FID				int,
    		@Inserted_SiparisDT_FID2			int,
    		@Inserted_FaturaDT_Is_Irsaliyeden	bit,
    		@Inserted_StokKart_FID				int;
    
    SELECT	@deleted_FaturaDT_ID				= FaturaDT_ID,
    		@deleted_Irsaliye_FID				= Irsaliye_FID,
    		@deleted_Fatura_FID					= Fatura_FID,
    		@deleted_SiparisDT_FID				= SiparisDT_FID,
    		@deleted_SiparisDT_FID2				= SiparisDT_FID2,
    		@deleted_FaturaDT_Is_Irsaliyeden	= IS_IRSALIYEDEN,
    		@deleted_StokKart_FID				= StokKart_FID
    		FROM deleted
    
    SELECT	@Inserted_FaturaDT_ID				= FaturaDT_ID,
    		@Inserted_Irsaliye_FID				= Irsaliye_FID,
    		@Inserted_Fatura_FID				= Fatura_FID,
    		@Inserted_SiparisDT_FID				= SiparisDT_FID,
    		@Inserted_SiparisDT_FID2			= SiparisDT_FID2,
    		@Inserted_FaturaDT_Is_Irsaliyeden	= IS_IRSALIYEDEN,
    		@Inserted_StokKart_FID				= StokKart_FID
    		FROM Inserted
    
    if @deleted_StokKart_FID = @Inserted_StokKart_FID
    set @deleted_StokKart_FID = null
    
    if (@deleted_SiparisDT_FID <> @Inserted_SiparisDT_FID) OR (@deleted_StokKart_FID <> @Inserted_StokKart_FID)
    INSERT INTO DEGISENSATIR (FaturaDT_FID, Fatura_FID, Irsaliye_FID, SiparisDT_FID, SiparisDT_FID2, FaturaDT_Is_Irsaliyeden, StokKart_FID)
    	SELECT @deleted_FaturaDT_ID, @deleted_Fatura_FID, @deleted_Irsaliye_FID, @deleted_SiparisDT_FID, @deleted_SiparisDT_FID2, @deleted_FaturaDT_Is_Irsaliyeden, @deleted_StokKart_FID;
    
    	SET NOCOUNT OFF;
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FaturaDTAfterUpdate.md`</small>

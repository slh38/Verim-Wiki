# TGR_SevkKontrol_After_Insert

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sevkiyat / Ürün Toplama / Kargo / Rota](../moduller/sevkiyat.md) · **Belge durumu:** ✏️ taslak

> Sevk kontrol kaydı eklenince fatura miktarının tamamı sevk edildiyse FATURA.SevkDurumu=1 yapar.

## Trigger bilgisi

- **Tablo:** [SEVKKONTROL](../tablolar/SEVKKONTROL.md)
- **Olaylar:** INSERT
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [FATURA](../tablolar/FATURA.md) — kolonlar: `SevkDurumu`

## Okuduğu tablolar / view'lar

- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `Fatura_FID, MIKTARI`
- [SEVKKONTROL](../tablolar/SEVKKONTROL.md) — kolonlar: `Fatura_FID, Miktar`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:16 |
| Rest·Altın | restoran | A | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | A | 2026-09-14 13:49:08 |
| Rest·V2 | restoran | A | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | A | 2024-11-04 13:53:15 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:40 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:46 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:21 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash bb4752e8dc)"

    ````sql
    
    
    
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER [dbo].[TGR_SevkKontrol_After_Insert]
       ON  [dbo].[SEVKKONTROL]
       AFTER INSERT
    AS
    BEGIN
    	-- SET NOCOUNT ON added to prevent extra result sets from
    	-- interfering with SELECT statements.
    	SET NOCOUNT ON;
    
        -- Insert statements for trigger here
        DECLARE @deleteFatura_FID		int,
    			@SevkEdilen		decimal(18,6),
    			@faturamiktari decimal(18,6);
    
    	set @deleteFatura_FID = (Select Fatura_FID from inserted)
    	set @SevkEdilen = (Select SUM(Miktar) From SEVKKONTROL Where Fatura_FID=@deleteFatura_FID)
    	set @faturamiktari = (Select sum(MIKTARI) From FATURADT Where Fatura_FID = @deleteFatura_FID)
    
    	if @SevkEdilen >= @faturamiktari
    	update FATURA set SevkDurumu = 1 where Fatura_ID = @deleteFatura_FID
    	else update FATURA set SevkDurumu = 0 where Fatura_ID = @deleteFatura_FID
    
    SET NOCOUNT OFF;
    END
    
    
    
    
    
    
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_SevkKontrol_After_Insert.md`</small>

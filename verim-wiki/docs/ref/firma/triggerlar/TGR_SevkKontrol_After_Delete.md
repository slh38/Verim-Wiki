# TGR_SevkKontrol_After_Delete

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sevkiyat / Ürün Toplama / Kargo / Rota](../moduller/sevkiyat.md) · **Belge durumu:** ✏️ taslak

> Sevk kontrol kaydı silinince FATURA.SevkDurumu'nu yeniden hesaplar.

## Trigger bilgisi

- **Tablo:** [SEVKKONTROL](../tablolar/SEVKKONTROL.md)
- **Olaylar:** DELETE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [FATURA](../tablolar/FATURA.md) — kolonlar: `SevkDurumu`
- [IRSALIYE](../tablolar/IRSALIYE.md) — kolonlar: `SevkDurumu`

## Okuduğu tablolar / view'lar

- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `Fatura_FID, Irsaliye_FID, MIKTARI`
- [SEVKKONTROL](../tablolar/SEVKKONTROL.md) — kolonlar: `Fatura_FID, Irsaliye_FID, Miktar`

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
| Topt·V8 | toptan | A | 2025-09-24 10:01:02 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:40 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:46 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:21 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 850353b5dd)"

    ````sql
    
    
    -- =============================================
    -- Author:		<Author,,Name>
    -- Create date: <Create Date,,>
    -- Description:	<Description,,>
    -- =============================================
    CREATE TRIGGER [dbo].[TGR_SevkKontrol_After_Delete]
       ON  [dbo].[SEVKKONTROL]
       AFTER DELETE
    AS
    BEGIN
    	-- SET NOCOUNT ON added to prevent extra result sets from
    	-- interfering with SELECT statements.
    	SET NOCOUNT ON;
    
        -- Insert statements for trigger here
        DECLARE @deleteFatura_FID		int,
    			@SevkEdilen		decimal(18,6),
    			@faturamiktari decimal(18,6);
    
    	set @deleteFatura_FID = (Select top(1) Fatura_FID from deleted)
    
    	if Coalesce(@deleteFatura_FID,0) > 0
    	begin
    		set @SevkEdilen = (Select SUM(Miktar) From SEVKKONTROL Where Fatura_FID= @deleteFatura_FID)
    		set @faturamiktari = (Select sum(MIKTARI) From FATURADT Where Fatura_FID = @deleteFatura_FID)
    
    		if @SevkEdilen >= @faturamiktari
    		update FATURA set SevkDurumu = 1 where Fatura_ID = @deleteFatura_FID
    		else update FATURA set SevkDurumu = 0 where Fatura_ID = @deleteFatura_FID
    
    	end else begin
    
    	set @deleteFatura_FID = (Select top(1) Irsaliye_FID from deleted)
    
    		set @SevkEdilen = (Select SUM(Miktar) From SEVKKONTROL Where Irsaliye_FID= @deleteFatura_FID)
    		set @faturamiktari = (Select sum(MIKTARI) From FATURADT Where Irsaliye_FID = @deleteFatura_FID)
    
    		if @SevkEdilen >= @faturamiktari
    		update IRSALIYE set SevkDurumu = 1 where Irsaliye_ID = @deleteFatura_FID
    		else update IRSALIYE set SevkDurumu = 0 where Irsaliye_ID = @deleteFatura_FID
    	end
    
    SET NOCOUNT OFF;
    END
    
    
    
    
    
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_SevkKontrol_After_Delete.md`</small>

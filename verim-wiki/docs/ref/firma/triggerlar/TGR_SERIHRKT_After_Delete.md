# TGR_SERIHRKT_After_Delete

**Tür:** Trigger · **Köken:** 🟦 Verim çekirdek · **Modül:** [Depo / Lokasyon / Sayım / Transfer / Lot / Seri](../moduller/depo.md) · **Belge durumu:** ✏️ taslak

> Seri hareketi silinince SERILER'i önceki hareketin durumuna döndürür.

## Trigger bilgisi

- **Tablo:** [SERIHRKT](../tablolar/SERIHRKT.md)
- **Olaylar:** DELETE
- **Tür:** AFTER

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [SERIHRKT](../tablolar/SERIHRKT.md) — kolonlar: `MUDAHALE`
- [SERILER](../tablolar/SERILER.md) — kolonlar: `DURUM, Depolar_FID, SonSeriHareket_FID`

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
| Mezb·V3 | mezbaha | A | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | A | 2025-12-02 12:02:02 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:39 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:46 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:20 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash ad51391a6c)"

    ````sql
    -- =============================================
    -- Author:		<Author,,Levent>
    -- Create date: <Create Date,,28.05.2011:20:23>
    -- Description:	<Description,,
    -- =============================================
    CREATE TRIGGER [TGR_SERIHRKT_After_Delete]
       ON  dbo.SERIHRKT
       After DELETE
    AS
    BEGIN
    	SET NOCOUNT ON;
    
    DECLARE @DeletedSeriHareket_ID	int,
    		@DeletedSeriler_FID		int,
    		@OcekiKayidinDURUMU		varchar(5),
    		@OcekiKayidinSeriHareket_ID	int,
    		@OcekiKayidinDepolar_FID int
    
    SELECT  @DeletedSeriHareket_ID	= deleted.SeriHareket_ID,
    		@DeletedSeriler_FID		= deleted.Seriler_FID
    	FROM deleted
    
    SELECT @OcekiKayidinSeriHareket_ID = MAX(SeriHareket_ID), @OcekiKayidinDURUMU = DURUMU, @OcekiKayidinDepolar_FID = Depolar_FID
    	FROM dbo.SERIHRKT
    	WHERE Seriler_FID = @DeletedSeriler_FID
    	GROUP BY SeriHareket_ID, DURUMU, Depolar_FID
    
    UPDATE SERILER
    	SET DURUM				= @OcekiKayidinDURUMU,
    		SonSeriHareket_FID	= @OcekiKayidinSeriHareket_ID,
    		Depolar_FID			= @OcekiKayidinDepolar_FID
    	WHERE Seriler_ID = @DeletedSeriler_FID
    
    --UPDATE dbo.SERIHRKT SET MUDAHALE = NULL
    --	WHERE SeriHareket_ID IN (SELECT MAX(SeriHareket_ID) FROM dbo.SERIHRKT
    --									WHERE Seriler_FID = @DeletedSeriler_FID)
    
    DECLARE @tmp_int int
    
    SELECT @tmp_int = MAX(SeriHareket_ID)
    	FROM dbo.SERIHRKT
    	WHERE Seriler_FID = @DeletedSeriler_FID
    
    IF COALESCE(@tmp_int, 0) = 0
    	DELETE FROM dbo.SERILER
    		WHERE Seriler_ID = @DeletedSeriler_FID
    ELSE
    	UPDATE dbo.SERIHRKT SET MUDAHALE = NULL
    		WHERE SeriHareket_ID = @tmp_int
    
    	SET NOCOUNT OFF;
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TGR_SERIHRKT_After_Delete.md`</small>

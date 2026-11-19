# SP$TedarikMiktarlariniAyarla_SiparisSatirinaGore

**Tür:** Stored Procedure · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sipariş / Teklif / Rezerv](../moduller/siparis.md) · **Belge durumu:** ✏️ taslak

> Tedarik talebi satırı ile ona bağlı verilen sipariş satırının tedarik miktarlarını eşitler.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@siparisDT_ID` | int |  |
| 2 | `@siparisDT_FID` | int |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [SIPARISDT](../tablolar/SIPARISDT.md) — kolonlar: `KarsilananTedarikMiktari, SiparislenenTedarikMiktari`

## Okuduğu tablolar / view'lar

- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `CIKANMIKTAR, GIRENMIKTAR, SiparisDT_FID2`

## Çağırdığı prosedür / fonksiyonlar

—

## Bu nesneyi kullananlar

[SP$FaturaAfterInsertTriggerYerine](../prosedurler/SP$FaturaAfterInsertTriggerYerine.md), [TGR_FaturaDT_After_Delete](../triggerlar/TGR_FaturaDT_After_Delete.md), [TGR_FaturaDT_After_Update](../triggerlar/TGR_FaturaDT_After_Update.md), [TGR_SiparisDT_After_Delete](../triggerlar/TGR_SiparisDT_After_Delete.md), [TGR_SiparisDT_After_Insert](../triggerlar/TGR_SiparisDT_After_Insert.md), [TGR_SiparisDT_After_Update](../triggerlar/TGR_SiparisDT_After_Update.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:12 |
| Rest·Altın | restoran | A | 2020-08-21 13:36:21 |
| Sip·V1 | siparis | A | 2025-03-10 13:40:36 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:03 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:33 |
| Topt·V8 | toptan | A | 2025-09-24 10:01:02 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:37 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:44 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:19 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:11 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:23 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash f2697fbbf0)"

    ````sql
    
    
    CREATE PROC [dbo].[SP$TedarikMiktarlariniAyarla_SiparisSatirinaGore]
    (
    	@siparisDT_ID int,
    	@siparisDT_FID int
    )
    AS
    BEGIN
    
    DECLARE @toplamSiparislenenTedarikMiktari	DECIMAL(18,6),
    		@toplamKarsilananTedarikMiktari		DECIMAL(18,6);
    
    if @toplamKarsilananTedarikMiktari >= 0
    	SET @toplamKarsilananTedarikMiktari = 0;
    
    if @toplamSiparislenenTedarikMiktari >= 0
    	SET @toplamSiparislenenTedarikMiktari = 0;
    
    SELECT  @toplamSiparislenenTedarikMiktari = SUM(COALESCE(GIRENMIKTAR, 0) + COALESCE(CIKANMIKTAR, 0) )
    	FROM SIPARISDT WHERE (SiparisDT_FID = @siparisDT_FID) AND (ISLEMKODU = 'SP_VerilenSiparis');
    
    SELECT  @toplamKarsilananTedarikMiktari = SUM(COALESCE(GIRENMIKTAR, 0) + COALESCE(CIKANMIKTAR, 0) )
    	FROM FATURADT WHERE (SiparisDT_FID2 = @siparisDT_FID);
    
    
    UPDATE SIPARISDT SET SIPARISDT.SiparislenenTedarikMiktari = @toplamSiparislenenTedarikMiktari / COALESCE(REFCARP,1),
    					 SIPARISDT.KarsilananTedarikMiktari   = @toplamKarsilananTedarikMiktari / COALESCE(REFCARP,1)
    				WHERE (SiparisDT_ID = @siparisDT_FID); -- AND (ISLEMKODU = 'SP_MalHizmetTalebi');
    
    -- SELECT @toplamSiparislenenTedarikMiktari, @toplamKarsilananTedarikMiktari;
    
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SP$TedarikMiktarlariniAyarla_SiparisSatirinaGore.md`</small>

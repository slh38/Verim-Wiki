# SP$SiparisDurumuAyarla_SiparisSatirinaGore

**Tür:** Stored Procedure · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sipariş / Teklif / Rezerv](../moduller/siparis.md) · **Belge durumu:** ✏️ taslak

> Tek sipariş satırının KARSILANAN miktarını faturalanmış FATURADT satırlarından hesaplar (tedarik talebi bağlantısı dahil) — FATURADT trigger'larından çağrılır.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@siparisDT_ID` | int |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [SIPARISDT](../tablolar/SIPARISDT.md) — kolonlar: `KARSILANAN, KalanMiktar2, KalanMiktar3`

## Okuduğu tablolar / view'lar

- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `CIKANMIKTAR, GIRENMIKTAR, Miktar2, Miktar3, SiparisDT_FID, SiparisDT_FID2`

## Çağırdığı prosedür / fonksiyonlar

—

## Bu nesneyi kullananlar

[SP$FaturaAfterInsertTriggerYerine](../prosedurler/SP$FaturaAfterInsertTriggerYerine.md), [TGR_FaturaDT_After_Delete](../triggerlar/TGR_FaturaDT_After_Delete.md), [TGR_FaturaDT_After_Update](../triggerlar/TGR_FaturaDT_After_Update.md), [TGR_SiparisDT_After_Delete](../triggerlar/TGR_SiparisDT_After_Delete.md), [TGR_SiparisDT_After_Insert](../triggerlar/TGR_SiparisDT_After_Insert.md), [TGR_SiparisDT_After_Update](../triggerlar/TGR_SiparisDT_After_Update.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:12 |
| Rest·Altın | restoran | A | 2023-01-07 17:17:08 |
| Sip·V1 | siparis | A | 2025-01-04 15:11:10 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:03 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:33 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:37 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:44 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:19 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:11 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:23 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash fb6a4e16da)"

    ````sql
    
    CREATE PROC [SP$SiparisDurumuAyarla_SiparisSatirinaGore]
    (
    	@siparisDT_ID int
    )
    AS
    BEGIN
    
    DECLARE @toplamKarsilananMiktar DECIMAL(18,6),
    		@miktar2				DECIMAL(18,6),
    		@miktar3				DECIMAL(18,6),
    		@siparisDT_ID2			int;
    
    if @toplamKarsilananMiktar >= 0
    	SET @toplamKarsilananMiktar = 0;
    
    if @miktar2 <= 0
    	SET @miktar2 = 0;
    
    if @miktar3 <= 0
    	SET @miktar3 = 0;
    
    select	@siparisDT_ID2 = SiparisDT_FID from SIPARISDT Where SiparisDT_ID = @siparisDT_ID
    
    SELECT  @toplamKarsilananMiktar = SUM(COALESCE(GIRENMIKTAR,0) + COALESCE(CIKANMIKTAR,0) ),
    		@miktar2 = SUM( COALESCE(miktar2, 0) ),
    		@miktar3 = SUM( COALESCE(miktar3, 0) )
    	FROM FATURADT WHERE SiparisDT_FID = @siparisDT_ID;
    
    UPDATE SIPARISDT SET SIPARISDT.KARSILANAN	  = @toplamKarsilananMiktar / COALESCE(REFCARP,1),
    					 SIPARISDT.KalanMiktar2	  = COALESCE(SIPARISDT.Miktar2, 0) - COALESCE(@miktar2, 0),
    					 SIPARISDT.KalanMiktar3	  = COALESCE(SIPARISDT.Miktar3, 0) - COALESCE(@miktar3, 0)
    				WHERE SiparisDT_ID = @siparisDT_ID;
    
    	if Coalesce(@siparisDT_ID2,0) > 0
    	begin
    
    	SELECT  @toplamKarsilananMiktar = SUM(COALESCE(GIRENMIKTAR,0) + COALESCE(CIKANMIKTAR,0) ),
    		@miktar2 = SUM( COALESCE(miktar2, 0) ),
    		@miktar3 = SUM( COALESCE(miktar3, 0) )
    	FROM FATURADT WHERE SiparisDT_FID2 = @siparisDT_ID2
    
    	UPDATE SIPARISDT SET SIPARISDT.KARSILANAN	  = @toplamKarsilananMiktar / COALESCE(REFCARP,1),
    					 SIPARISDT.KalanMiktar2	  = COALESCE(SIPARISDT.Miktar2, 0) - COALESCE(@miktar2, 0),
    					 SIPARISDT.KalanMiktar3	  = COALESCE(SIPARISDT.Miktar3, 0) - COALESCE(@miktar3, 0)
    				WHERE SiparisDT_ID = @siparisDT_ID2 and ISLEMKODU = 'SP_Tedarik';
    	end
    
    
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SP$SiparisDurumuAyarla_SiparisSatirinaGore.md`</small>

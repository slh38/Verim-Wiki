# SP$BakimCariKartToplamlariTEK

**Tür:** Stored Procedure · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sistem / Ayar / Yetki / Bakım SP'leri / Genel Araçlar](../moduller/sistem.md) · **Belge durumu:** ✏️ taslak

> SP$BakimCariKartToplamlari'nın tek cari hâli (@cariKart_ID); TGR_SECENEK_After_Update ve bazı yerel prosedürler çağırır.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@cariKart_ID` | int |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [CARIKART](../tablolar/CARIKART.md) — kolonlar: `ALACAK, BORC, KREDIALACAK, KREDIBORC`

## Okuduğu tablolar / view'lar

- [CARIEXTR](../viewler/CARIEXTR.md) — kolonlar: `CariKart_FID, DOVIZALACAK, DOVIZBORC`
- [TAKSITPLANI](../tablolar/TAKSITPLANI.md) — kolonlar: `CariKart_FID, DEVREDENODEME, DEVREDENTAHSIL, ISLEMKODU, TOPLAMODENEN, TOPLAMTAHSILAT, TOPLAMTUTAR`

## Çağırdığı prosedür / fonksiyonlar

—

## Bu nesneyi kullananlar

[TGR_CARIKART_After_Update](../triggerlar/TGR_CARIKART_After_Update.md), [TGR_SECENEK_After_Update](../triggerlar/TGR_SECENEK_After_Update.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:12 |
| Rest·Altın | restoran | A | 2020-08-21 14:02:50 |
| Sip·V1 | siparis | A | 2025-01-04 15:11:10 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:38 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:33 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:37 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:44 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:19 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:11 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:23 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 2c1d240c33)"

    ````sql
    
    
    
    CREATE PROC [SP$BakimCariKartToplamlariTEK]
    (
    	@cariKart_ID int
    )
    AS
    
    BEGIN
    
    DECLARE @toplamBorc			DECIMAL(18,6),
    		@toplamAlacak		DECIMAL(18,6),
    		@toplamKrediBorc	DECIMAL(18,6),
    		@toplamKrediAlacak	DECIMAL(18,6),
    		@toplamTahsilat		DECIMAL(18,6),
    		@toplamOdenen		DECIMAL(18,6);
    
    	SELECT	@toplamBorc		= SUM(DOVIZBORC),
    			@toplamAlacak	= SUM(DOVIZALACAK)
    		FROM CARIEXTR WHERE CariKart_FID = @cariKart_ID
    
    	SELECT	@toplamKrediBorc	= COALESCE(SUM( (COALESCE(TOPLAMTUTAR, 0) ) ), 0),
    			@toplamTahsilat		= COALESCE(SUM(COALESCE(TOPLAMTAHSILAT, 0)+COALESCE(DEVREDENTAHSIL, 0) ), 0)
    		FROM TAKSITPLANI WHERE (ISLEMKODU = 'TK_TaksitliSatis') and (CariKart_FID = @cariKart_ID)
    
    	SELECT	@toplamKrediAlacak	= COALESCE(SUM( (COALESCE(TOPLAMTUTAR, 0) ) ), 0),
    			@toplamOdenen		= COALESCE(SUM(COALESCE(TOPLAMODENEN, 0)+COALESCE(DEVREDENODEME, 0) ), 0)
    		FROM TAKSITPLANI WHERE (ISLEMKODU = 'TK_TaksitliAlis') and (CariKart_FID = @cariKart_ID)
    
    	UPDATE CARIKART SET BORC		= @toplamBorc,
    						ALACAK		= @toplamAlacak,
    						KREDIBORC	= @toplamKrediBorc + @toplamOdenen, -- CASE WHEN COALESCE(@toplamKrediBorc - COALESCE(@toplamTahsilat, 0) + COALESCE(@toplamOdenen, 0), 2) > 0 THEN COALESCE(@toplamKrediBorc - COALESCE(@toplamTahsilat, 0) + COALESCE(@toplamOdenen, 0), 2) ELSE NULL END,
    						KREDIALACAK	= @toplamKrediAlacak + @toplamTahsilat --CASE WHEN  @toplamKrediAlacak - COALESCE(@toplamOdenen, 0) + COALESCE(@toplamTahsilat, 0) > 0.00 then @toplamKrediAlacak - COALESCE(@toplamOdenen, 0) + COALESCE(@toplamTahsilat, 0) else NULL END
    			WHERE CariKart_ID = @cariKart_ID;
    END
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SP$BakimCariKartToplamlariTEK.md`</small>

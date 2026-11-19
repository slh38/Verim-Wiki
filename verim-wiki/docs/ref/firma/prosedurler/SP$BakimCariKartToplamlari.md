# SP$BakimCariKartToplamlari

**Tür:** Stored Procedure · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sistem / Ayar / Yetki / Bakım SP'leri / Genel Araçlar](../moduller/sistem.md) · **Belge durumu:** ✏️ taslak

> Her cari için (imleçle) BORC/ALACAK/TLBORC/TLALACAK'ı FN$CariHesapExtreOzeti'nden, KREDIBORC/KREDIALACAK'ı taksit planlarından yeniden hesaplar. Artımlı trigger toplamları bozulduğunda kullanılan bakım aracı.

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [CARIKART](../tablolar/CARIKART.md) — kolonlar: `ALACAK, BORC, KREDIALACAK, KREDIBORC, TLALACAK, TLBORC`

## Okuduğu tablolar / view'lar

- [TAKSITPLANI](../tablolar/TAKSITPLANI.md) — kolonlar: `CariKart_FID, DEVREDENODEME, DEVREDENTAHSIL, ISLEMKODU, TOPLAMODENEN, TOPLAMTAHSILAT, TOPLAMTUTAR`

## Çağırdığı prosedür / fonksiyonlar

[FN$CariHesapExtreOzeti](../fonksiyonlar/FN$CariHesapExtreOzeti.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:12 |
| Rest·Altın | restoran | A | 2023-01-07 17:17:08 |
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

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 1fbed3f80d)"

    ````sql
    
    
    CREATE PROC [SP$BakimCariKartToplamlari]
    AS
    
    BEGIN
    
    DECLARE @toplamBorc			DECIMAL(18,6),
    		@toplamAlacak		DECIMAL(18,6),
    		@toplamTLBorc			DECIMAL(18,6),
    		@toplamTLAlacak		DECIMAL(18,6),
    		@toplamKrediBorc	DECIMAL(18,6),
    		@toplamKrediAlacak	DECIMAL(18,6),
    		@toplamTahsilat		DECIMAL(18,6),
    		@toplamOdenen		DECIMAL(18,6),
    		@cariKart_ID		int
    
    DECLARE CARIKARTLAR CURSOR FOR SELECT dbo.CARIKART.CariKart_ID FROM dbo.CARIKART
    OPEN CARIKARTLAR
    FETCH NEXT FROM CARIKARTLAR INTO @cariKart_ID
    WHILE @@FETCH_STATUS <> -1
    BEGIN
    
    	SELECT	@toplamBorc		= SUM(DOVIZBORC),
    			@toplamAlacak	= SUM(DOVIZALACAK),
    			@toplamTLBorc		= SUM(TLBORC),
    			@toplamTLAlacak	= SUM(TLALACAK)
    			FROM FN$CariHesapExtreOzeti(@cariKart_ID)
    		--FROM CARIEXTR WHERE CariKart_FID = @cariKart_ID
    
    	SELECT	@toplamKrediBorc	= COALESCE(SUM( (COALESCE(TOPLAMTUTAR, 0) ) ), 0),
    			@toplamTahsilat		= COALESCE(SUM(COALESCE(TOPLAMTAHSILAT, 0)+COALESCE(DEVREDENTAHSIL, 0) ), 0)
    		FROM TAKSITPLANI WHERE (ISLEMKODU = 'TK_TaksitliSatis') and (CariKart_FID = @cariKart_ID)
    
    	SELECT	@toplamKrediAlacak	= COALESCE(SUM( (COALESCE(TOPLAMTUTAR, 0) ) ), 0),
    			@toplamOdenen		= COALESCE(SUM(COALESCE(TOPLAMODENEN, 0)+COALESCE(DEVREDENODEME, 0) ), 0)
    		FROM TAKSITPLANI WHERE (ISLEMKODU = 'TK_TaksitliAlis') and (CariKart_FID = @cariKart_ID)
    
    
    	UPDATE CARIKART SET BORC		= @toplamBorc,
    						ALACAK		= @toplamAlacak,
    						TLBORC		= @toplamTLBorc,
    						TLALACAK	= @toplamTLAlacak,
    						KREDIBORC	= @toplamKrediBorc + @toplamOdenen, --CASE WHEN (COALESCE(@toplamKrediBorc, 0) - COALESCE(@toplamTahsilat, 0) + COALESCE(@toplamOdenen, 0)) > 0.00 THEN COALESCE(@toplamKrediBorc, 0) - COALESCE(@toplamTahsilat, 0) + COALESCE(@toplamOdenen, 0) ELSE NULL END,
    						KREDIALACAK	= @toplamKrediAlacak + @toplamTahsilat --CASE WHEN (COALESCE(@toplamKrediAlacak, 0) - COALESCE(@toplamOdenen, 0) + COALESCE(@toplamTahsilat, 0)) > 0.00 THEN COALESCE(@toplamKrediAlacak, 0) - COALESCE(@toplamOdenen, 0) + COALESCE(@toplamTahsilat, 0) else NULL END
    			WHERE CariKart_ID = @cariKart_ID;
    
    	FETCH NEXT FROM CARIKARTLAR INTO @cariKart_ID
    END
    CLOSE CARIKARTLAR
    DEALLOCATE CARIKARTLAR
    
    END
    
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SP$BakimCariKartToplamlari.md`</small>

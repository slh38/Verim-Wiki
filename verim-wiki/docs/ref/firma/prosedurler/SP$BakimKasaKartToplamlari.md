# SP$BakimKasaKartToplamlari

**Tür:** Stored Procedure · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sistem / Ayar / Yetki / Bakım SP'leri / Genel Araçlar](../moduller/sistem.md) · **Belge durumu:** ✏️ taslak

> Tüm KASAKART giren/çıkan toplamlarını KASAISLEM'den yeniden hesaplar.

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [KASAKART](../tablolar/KASAKART.md) — kolonlar: `CIKAN, GIREN`

## Okuduğu tablolar / view'lar

- [KASAISLEM](../tablolar/KASAISLEM.md) — kolonlar: `ALACAK, BORC, KasaKart_FID, PARABIRIMI`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:17 |
| Rest·Altın | restoran | A | 2020-08-21 13:36:21 |
| Sip·V1 | siparis | A | 2025-03-10 13:40:38 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:04 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:35 |
| Topt·V8 | toptan | A | 2025-09-24 10:01:02 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:40 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:47 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:21 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash c64af65c6f)"

    ````sql
    
    CREATE PROC dbo.[SP$BakimKasaKartToplamlari]
    AS
    
    BEGIN
    
    DECLARE @toplamBorc				DECIMAL(18,6),
    		@toplamAlacak			DECIMAL(18,6),
    		@KasaKart_ID			INT,
    		@ilgiliKasaParaBirimi	VARCHAR(5)
    
    
    DECLARE KASAKARTLARI CURSOR FOR SELECT dbo.KASAKART.KasaKart_ID FROM KASAKART
    OPEN KASAKARTLARI
    FETCH NEXT FROM KASAKARTLARI INTO @KasaKart_ID
    WHILE @@FETCH_STATUS <> -1
    BEGIN
    	SELECT  @ilgiliKasaParaBirimi = KASAKART.PARABIRIMI
    		FROM KASAKART
    		WHERE KasaKart_ID = @KasaKart_ID
    
    	SELECT	@toplamBorc		= SUM(BORC),
    			@toplamAlacak	= SUM(ALACAK)
    		FROM KASAISLEM WHERE (KasaKart_FID = @KasaKart_ID) AND (PARABIRIMI = @ilgiliKasaParaBirimi)
    
    	UPDATE KASAKART SET GIREN = @toplamBorc,
    						CIKAN = @toplamAlacak
    			WHERE KasaKart_ID = @KasaKart_ID
    
    	FETCH NEXT FROM KASAKARTLARI INTO @KasaKart_ID
    END
    CLOSE KASAKARTLARI
    DEALLOCATE KASAKARTLARI
    
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SP$BakimKasaKartToplamlari.md`</small>

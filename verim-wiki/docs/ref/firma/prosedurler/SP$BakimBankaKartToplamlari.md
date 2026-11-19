# SP$BakimBankaKartToplamlari

**Tür:** Stored Procedure · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sistem / Ayar / Yetki / Bakım SP'leri / Genel Araçlar](../moduller/sistem.md) · **Belge durumu:** ✏️ taslak

> Tüm BANKAKART borç/alacak toplamlarını BANKAISLEM'den yeniden hesaplar.

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [BANKAKART](../tablolar/BANKAKART.md) — kolonlar: `ALACAK, BORC`

## Okuduğu tablolar / view'lar

- [BANKAISLEM](../tablolar/BANKAISLEM.md) — kolonlar: `ALACAK, BORC, BankaKart_FID, MASRAF`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:15 |
| Rest·Altın | restoran | A | 2020-08-21 13:36:20 |
| Sip·V1 | siparis | A | 2025-03-10 13:40:37 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:04 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:34 |
| Topt·V8 | toptan | A | 2025-09-24 10:01:02 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:39 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:46 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:21 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 52b5f6891a)"

    ````sql
    
    
    CREATE PROC dbo.[SP$BakimBankaKartToplamlari]
    AS
    
    BEGIN
    
    DECLARE @toplamBorc		DECIMAL(18,6),
    		@toplamAlacak	DECIMAL(18,6),
    		@toplamMasraf	DECIMAL(18,6),
    		@BankaKart_ID	int
    
    DECLARE BANKAKARTLARI CURSOR FOR SELECT BankaKart_ID FROM BANKAKART
    OPEN BANKAKARTLARI
    FETCH NEXT FROM BANKAKARTLARI INTO @BankaKart_ID
    WHILE @@FETCH_STATUS <> -1
    BEGIN
    	SELECT	@toplamBorc		= COALESCE(SUM(BORC), 0),
    			@toplamAlacak	= COALESCE(SUM(ALACAK), 0),
    			@toplamMasraf	= COALESCE(SUM(MASRAF), 0)
    		FROM BANKAISLEM WHERE BankaKart_FID = @BankaKart_ID
    
    	UPDATE BANKAKART SET BORC	= @toplamBorc,
    						 ALACAK	= @toplamAlacak + @toplamMasraf
    			WHERE BankaKart_ID = @BankaKart_ID
    
    	FETCH NEXT FROM BANKAKARTLARI INTO @BankaKart_ID
    END
    CLOSE BANKAKARTLARI
    DEALLOCATE BANKAKARTLARI
    
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SP$BakimBankaKartToplamlari.md`</small>

# SP$BakimAltStokSiparisToplamlari

**Tür:** Stored Procedure · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sistem / Ayar / Yetki / Bakım SP'leri / Genel Araçlar](../moduller/sistem.md) · **Belge durumu:** ✏️ taslak

> ALTSTOKSIPARIS toplamlarını sipariş satırlarından yeniden hesaplar.

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [ALTSTOKSIPARIS](../tablolar/ALTSTOKSIPARIS.md) — kolonlar: `KARSILANAN`

## Okuduğu tablolar / view'lar

- [ALTSTOK](../tablolar/ALTSTOK.md) — kolonlar: `AltStokSiparis_FID, BOYUT1_FID, BOYUT2_FID, MIKTARI, REFCARP`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:15 |
| Rest·Altın | restoran | A | 2020-08-21 14:02:50 |
| Sip·V1 | siparis | A | 2025-01-04 15:11:11 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:38 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:34 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:55 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:39 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:46 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:21 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 6eebc93cdb)"

    ````sql
    CREATE PROC [SP$BakimAltStokSiparisToplamlari]
    AS
    BEGIN
    
    SET NOCOUNT ON;
    
    DECLARE @AltStokSiparis_FID		int;
    DECLARE @Miktari		decimal(18, 6);
    DECLARE @RefCarp		decimal(18, 6);
    DECLARE @Boyut1_FID		int;
    DECLARE @Boyut2_FID		int;
    
    DECLARE LOOP1 CURSOR FOR SELECT AltStokSiparis_FID, MIKTARI, RefCarp, Boyut1_FID, Boyut2_FID FROM ALTSTOK
    OPEN LOOP1
    FETCH NEXT FROM LOOP1 INTO @AltStokSiparis_FID, @Miktari, @RefCarp, @Boyut1_FID, @Boyut2_FID
    WHILE @@FETCH_STATUS <> -1
    BEGIN
    
    	IF COALESCE(@AltStokSiparis_FID,0) <> 0
    		UPDATE dbo.ALTSTOKSIPARIS SET KARSILANAN = ((COALESCE(KARSILANAN,0) * COALESCE(REFCARP,0)) + (@Miktari * @RefCarp)) / COALESCE(REFCARP,0)
    			WHERE (AltStokSiparis_ID = @AltStokSiparis_FID)
    			  AND (Boyut1_FID = @Boyut1_FID)
    			  AND (Boyut2_FID = @Boyut2_FID);
    
    	FETCH NEXT FROM LOOP1 INTO @AltStokSiparis_FID, @Miktari, @RefCarp, @Boyut1_FID, @Boyut2_FID
    END
    CLOSE LOOP1
    DEALLOCATE LOOP1
    
    RETURN
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SP$BakimAltStokSiparisToplamlari.md`</small>

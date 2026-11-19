# SP$BakimStokResimToplamlari

**Tür:** Stored Procedure · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sistem / Ayar / Yetki / Bakım SP'leri / Genel Araçlar](../moduller/sistem.md) · **Belge durumu:** ✏️ taslak

> STOKKART'taki resim sayısı/işaretini STOKRESIM'den yeniden yazar.

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `ResimSayisi`

## Okuduğu tablolar / view'lar

- [STOKRESIM](../tablolar/STOKRESIM.md) — kolonlar: `StokKart_FID, StokResim_ID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:14 |
| Rest·Altın | restoran | A | 2020-08-21 13:36:19 |
| Sip·V1 | siparis | A | 2025-03-10 13:40:36 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:03 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:34 |
| Topt·V8 | toptan | A | 2025-09-24 10:01:02 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:38 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:45 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:20 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash d022f08494)"

    ````sql
    
    
    CREATE PROC dbo.[SP$BakimStokResimToplamlari]
    AS
    BEGIN
    	DECLARE @resimSayisi integer;
    
    
    	DECLARE @xID INT
    	DECLARE STOKRESIMLERI CURSOR FOR SELECT StokResim_ID FROM STOKRESIM WHERE COALESCE(StokKart_FID, 0) > 0
    	OPEN STOKRESIMLERI
    	FETCH NEXT FROM STOKRESIMLERI INTO @xID
    	WHILE @@FETCH_STATUS <> -1
    	BEGIN
    
    	SELECT @resimSayisi = COUNT(StokResim_ID) FROM dbo.STOKRESIM WHERE StokKart_FID = @xID;
    
    	UPDATE dbo.STOKKART SET ResimSayisi = @resimSayisi WHERE StokKart_ID = @xID;
    
    		FETCH NEXT FROM STOKRESIMLERI INTO  @xID
    	END
    	CLOSE STOKRESIMLERI
    	DEALLOCATE STOKRESIMLERI
    
    END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SP$BakimStokResimToplamlari.md`</small>

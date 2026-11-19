# FN$TakimUrunFiyatHesapla

**Tür:** Skaler Fonksiyon · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Takım ürünün bileşen fiyatları × miktarlarından toplam fiyatını hesaplar.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 0 | `(dönüş)` | decimal(18,6) | OUTPUT |
| 1 | `@gelenStokKart_ID` | int |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `KDV, StokKart_ID`
- [TAKIMURUN](../tablolar/TAKIMURUN.md) — kolonlar: `KdvDurumKodu, StokKart2_FID, StokKart_FID, ToplamFiyat`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:18 |
| Rest·Altın | restoran | A | 2026-11-14 17:28:43 |
| Sip·V1 | siparis | A | 2025-01-04 15:11:09 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:37 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:35 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | A | 2026-11-17 17:47:40 |
| eTic·DBMob | eticaret | A | 2026-11-17 17:47:54 |
| Ürt·Elitra | uretim | A | 2026-11-17 17:47:47 |
| Ürt·Zelmira | uretim | A | 2026-11-17 17:47:49 |
| Ürt·Brango | uretim | A | 2026-10-08 10:59:41 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash a59d389027)"

    ````sql
    
    CREATE FUNCTION [FN$TakimUrunFiyatHesapla]
    (
    	@gelenStokKart_ID int
    )
    RETURNS decimal(18,6) AS
    
    BEGIN
    DECLARE @xID			INT,
    		@stokKart2_FID	INT,
    		@toplamFiyat	decimal(18, 6),
    		@fiyat			decimal(18, 6),
    		@miktari		decimal(18, 6),
    		@kdv			decimal(18, 6);
    
    SET @toplamFiyat = 0;
    DECLARE update_Memtable CURSOR FOR SELECT StokKart_FID FROM dbo.TAKIMURUN WHERE StokKart2_FID = @gelenStokKart_ID
    OPEN update_Memtable
    FETCH NEXT FROM update_Memtable INTO @xID
    WHILE @@FETCH_STATUS <> -1
    BEGIN
    
    	SET @toplamFiyat = COALESCE(@toplamFiyat, 0) + (SELECT (CASE WHEN KdvDurumKodu = 'Kdv_Dahil' THEN  (COALESCE(CAST(TAKIMURUN.ToplamFiyat AS MONEY), 0) / ((SELECT 1 + (COALESCE(KDV, 1)/100.0) FROM STOKKART WHERE StokKart_ID = @xID))) * ((SELECT 1 + (COALESCE(KDV, 1)/100.0) FROM STOKKART WHERE StokKart_ID = @gelenStokKart_ID)) ELSE COALESCE(CAST(TAKIMURUN.ToplamFiyat AS MONEY), 0) END)
    														FROM TAKIMURUN
    														WHERE (TAKIMURUN.StokKart_FID = @xID) AND (TAKIMURUN.StokKart2_FID = @gelenStokKart_ID));
    
    	FETCH NEXT FROM update_Memtable INTO @xID
    END
    CLOSE update_Memtable
    DEALLOCATE update_Memtable
    
    
    
    
    RETURN @toplamFiyat
    
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FN$TakimUrunFiyatHesapla.md`</small>

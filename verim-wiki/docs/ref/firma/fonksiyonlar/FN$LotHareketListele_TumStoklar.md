# FN$LotHareketListele_TumStoklar

**Tür:** Tablo Fonksiyonu · **Köken:** 🟦 Verim çekirdek · **Modül:** [Depo / Lokasyon / Sayım / Transfer / Lot / Seri](../moduller/depo.md) · **Belge durumu:** ✏️ taslak

> Tüm stoklar için FN$LotHareketListele.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `LotHareket_ID` | int | ✓ |  |
| 2 | `KarsiLotHareket_FID` | int | ✓ |  |
| 3 | `Lot_FID` | int | ✓ |  |
| 4 | `Lot` | varchar(50) | ✓ |  |
| 5 | `StokKart_FID` | int | ✓ |  |
| 6 | `STOKKODU` | varchar(30) | ✓ |  |
| 7 | `STOKADI` | varchar(100) | ✓ |  |
| 8 | `Giren` | decimal(18,6) | ✓ |  |
| 9 | `Cikan` | decimal(18,6) | ✓ |  |
| 10 | `Mevcut` | decimal(18,6) | ✓ |  |
| 11 | `Olcusu` | decimal(18,6) | ✓ |  |
| 12 | `ISLEMKODU` | varchar(25) | ✓ |  |
| 13 | `Kalite` | varchar(30) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `LotTakibi, MEVCUT, StokKart_ID`

## Çağırdığı prosedür / fonksiyonlar

[FN$LotHareketListele](../fonksiyonlar/FN$LotHareketListele.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:20 |
| Rest·Altın | restoran | A | 2020-08-21 14:02:49 |
| Sip·V1 | siparis | A | 2025-01-04 15:11:10 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:37 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:35 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:42 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:49 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:22 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:13 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:25 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash c8bc5067a3)"

    ````sql
    
    CREATE FUNCTION [FN$LotHareketListele_TumStoklar]
    (
    
    )
    RETURNS @table_variable2 TABLE (
    	LotHareket_ID INT,
    	KarsiLotHareket_FID INT,
    	Lot_FID int NULL,
    	Lot varchar(50) NULL,
    	StokKart_FID int NULL,
    	STOKKODU varchar(30) NULL,
    	STOKADI varchar(100) NULL,
    	Giren decimal(18, 6) NULL,
    	Cikan decimal(18, 6) NULL,
    	Mevcut decimal(18, 6) NULL,
    	Olcusu decimal(18, 6) NULL,
    	ISLEMKODU varchar(25) NULL,
    	Kalite varchar(30) NULL
    	)
    
    AS
    BEGIN
    DECLARE @xID					int;
    
    DECLARE SILINENLER_FATURADT CURSOR FOR SELECT StokKart_ID FROM STOKKART WHERE (COALESCE(MEVCUT , 0) > 0) AND (COALESCE(LotTakibi, 0) = 1)
    OPEN SILINENLER_FATURADT
    FETCH NEXT FROM SILINENLER_FATURADT INTO @xID
    WHILE @@FETCH_STATUS <> -1
    BEGIN
    	INSERT INTO @table_variable2
    		SELECT null, null, Lot_FID, Lot, StokKart_FID, STOKKODU, STOKADI, Giren, Cikan, Mevcut, Olcusu, ISLEMKODU, Kalite FROM FN$LotHareketListele(@xID);
    
    	FETCH NEXT FROM SILINENLER_FATURADT INTO  @xID
    END
    CLOSE SILINENLER_FATURADT
    DEALLOCATE SILINENLER_FATURADT
    
    RETURN
    END;
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FN$LotHareketListele_TumStoklar.md`</small>

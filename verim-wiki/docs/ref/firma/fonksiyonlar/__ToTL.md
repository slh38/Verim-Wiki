# __ToTL

**Tür:** Skaler Fonksiyon · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Döviz tutarını KURTBL kuruyla TL'ye çevirir.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 0 | `(dönüş)` | decimal(18,6) | OUTPUT |
| 1 | `@DovizSimgesi` | varchar(5) |  |
| 2 | `@Tutar` | decimal(18,6) |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [KURTBL](../tablolar/KURTBL.md) — kolonlar: `DOVIZTURU, SERBESTKURU, TARIH`

## Çağırdığı prosedür / fonksiyonlar

—

## Bu nesneyi kullananlar

[__GeraPOSStokGetir](../prosedurler/__GeraPOSStokGetir.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:32 |
| Rest·Altın | restoran | A | 2026-11-14 17:28:43 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:22 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:45 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:10 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:02 |
| eTic·Adım | eticaret | A | 2026-11-17 17:47:40 |
| eTic·DBMob | eticaret | A | 2026-11-17 17:47:54 |
| Ürt·Elitra | uretim | A | 2026-11-17 17:47:47 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-08 10:59:41 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash aa61fe24e0)"

    ````sql
    
    	CREATE FUNCTION [dbo].[__ToTL]
    	(
    		@DovizSimgesi VARCHAR(5),
    		@Tutar DECIMAL(18, 6)
    	)
    	RETURNS DECIMAL(18, 6)
    	AS
    	BEGIN
    		DECLARE @DovizEderi DECIMAL(18, 6)
    
    		DECLARE @Kur DECIMAL(18, 6) = 1
    
    		IF((SELECT COUNT(SERBESTKURU) FROM KURTBL WHERE DOVIZTURU = @DovizSimgesi AND
    						(TARIH BETWEEN CONVERT(varchar, (DATEADD(DAY, -7, GETDATE())), 23) AND CONVERT(varchar, GETDATE(), 23))) > 0)
    		BEGIN
    			SET @Kur = (SELECT ISNULL((SELECT TOP 1 SERBESTKURU FROM KURTBL WHERE DOVIZTURU = @DovizSimgesi AND (TARIH BETWEEN CONVERT(varchar, (DATEADD(DAY, -7, GETDATE())), 23) AND CONVERT(varchar, GETDATE(), 23)) ORDER BY TARIH DESC), 1))
    		END
    
    		SET @DovizEderi = @Tutar / @Kur
    
    		RETURN ROUND(@DovizEderi, 2)
    	END
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__ToTL.md`</small>

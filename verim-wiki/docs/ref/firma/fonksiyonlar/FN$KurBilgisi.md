# FN$KurBilgisi

**Tür:** Skaler Fonksiyon · **Köken:** 🟦 Verim çekirdek · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

> Verilen tarih ve döviz için KURTBL.SERBESTKURU. Yalnız tam tarih eşleşmesi — o gün kur yoksa NULL döner.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 0 | `(dönüş)` | float | OUTPUT |
| 1 | `@Tarih` | date |  |
| 2 | `@DovizTuru` | nvarchar(5) |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [KURTBL](../tablolar/KURTBL.md) — kolonlar: `DOVIZTURU, SERBESTKURU, TARIH`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:11 |
| Rest·Altın | restoran | A | 2026-11-14 17:28:43 |
| Sip·V1 | siparis | A | 2025-03-10 13:40:36 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:03 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:33 |
| Topt·V8 | toptan | A | 2025-09-24 10:01:02 |
| eTic·Adım | eticaret | A | 2026-11-17 17:47:40 |
| eTic·DBMob | eticaret | A | 2026-11-17 17:47:54 |
| Ürt·Elitra | uretim | A | 2026-11-17 17:47:47 |
| Ürt·Zelmira | uretim | A | 2026-11-17 17:47:49 |
| Ürt·Brango | uretim | A | 2026-10-08 10:59:41 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 3bbdaa6da5)"

    ````sql
    
    
    
    CREATE FUNCTION dbo.[FN$KurBilgisi]
    (
    	@Tarih Date,
    	@DovizTuru nvarchar(5)
    )
    RETURNS float AS
    
    BEGIN
    	DECLARE @Kur DECIMAL(18,6), @SqlString nvarchar(500)
    
    SELECT  @Kur = SERBESTKURU FROM KURTBL WHERE TARIH = @Tarih AND DOVIZTURU = @DovizTuru
    
    RETURN @Kur
    
    END
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FN$KurBilgisi.md`</small>

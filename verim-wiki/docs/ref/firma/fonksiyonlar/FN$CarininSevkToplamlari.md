# FN$CarininSevkToplamlari

**Tür:** Inline Tablo Fonksiyonu · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sevkiyat / Ürün Toplama / Kargo / Rota](../moduller/sevkiyat.md) · **Belge durumu:** ✏️ taslak

> Bir carinin sevk edilen miktar toplamları.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@cariid` | int |  |

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `Fatura_FID` | int | ✓ |  |
| 2 | `StokKart_FID` | int | ✓ |  |
| 3 | `ToplamSevk` | int | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [FATURA](../tablolar/FATURA.md) — kolonlar: `CariKart_FID, Fatura_ID`
- [SEVKKONTROL](../tablolar/SEVKKONTROL.md) — kolonlar: `Fatura_FID, Miktar, StokKart_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:20 |
| Rest·Altın | restoran | A | 2026-11-14 17:28:43 |
| Sip·V1 | siparis | A | 2025-01-04 15:11:10 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:37 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:35 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-11-17 17:47:40 |
| eTic·DBMob | eticaret | A | 2026-11-17 17:47:54 |
| Ürt·Elitra | uretim | A | 2026-11-17 17:47:47 |
| Ürt·Zelmira | uretim | A | 2026-11-17 17:47:49 |
| Ürt·Brango | uretim | A | 2026-10-08 10:59:41 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 3cf79337b1)"

    ````sql
    
    
    
    create FUNCTION [FN$CarininSevkToplamlari](@cariid INT)
    RETURNS TABLE
    AS
    RETURN
    
    Select Fatura_FID,StokKart_FID,SUM(Miktar)ToplamSevk
    From SEVKKONTROL
    Where Fatura_FID in (Select Fatura_ID From FATURA where CariKart_FID = @cariid)
    Group By Fatura_FID,StokKart_FID
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FN$CarininSevkToplamlari.md`</small>

# FN$CarininIrsaliyeSevkToplami

**Tür:** Inline Tablo Fonksiyonu · **Köken:** 🟦 Verim çekirdek · **Modül:** [İrsaliye](../moduller/irsaliye.md) · **Belge durumu:** ✏️ taslak

> Bir carinin irsaliyelerinin sevk kontrol (SEVKKONTROL) toplamları.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@cariid` | int |  |

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `Irsaliye_FID` | int | ✓ |  |
| 2 | `StokKart_FID` | int | ✓ |  |
| 3 | `ToplamSevk` | int | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [IRSALIYE](../tablolar/IRSALIYE.md) — kolonlar: `CariKart_FID, Irsaliye_ID`
- [SEVKKONTROL](../tablolar/SEVKKONTROL.md) — kolonlar: `Irsaliye_FID, Miktar, StokKart_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:15 |
| Rest·Altın | restoran | A | 2026-11-14 17:28:43 |
| Sip·V1 | siparis | A | 2026-10-13 12:28:43 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:04 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:34 |
| Topt·V8 | toptan | A | 2026-10-13 12:32:16 |
| eTic·Adım | eticaret | A | 2026-11-17 17:47:40 |
| eTic·DBMob | eticaret | A | 2026-11-17 17:47:54 |
| Ürt·Elitra | uretim | A | 2026-11-17 17:47:47 |
| Ürt·Zelmira | uretim | A | 2026-11-17 17:47:49 |
| Ürt·Brango | uretim | A | 2026-10-08 10:59:41 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 715b4054d0)"

    ````sql
    
    
    
    
    create FUNCTION [dbo].[FN$CarininIrsaliyeSevkToplami](@cariid INT)
    RETURNS TABLE
    AS
    RETURN
    
    Select Irsaliye_FID,StokKart_FID,SUM(Miktar)ToplamSevk
    From SEVKKONTROL
    Where Irsaliye_FID in (Select Irsaliye_ID From IRSALIYE where CariKart_FID = @cariid)
    Group By Irsaliye_FID,StokKart_FID
    
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FN$CarininIrsaliyeSevkToplami.md`</small>

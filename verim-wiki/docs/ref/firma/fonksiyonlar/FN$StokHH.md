# FN$StokHH

**Tür:** Inline Tablo Fonksiyonu · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Bir depodaki tüm stokların mevcudu (View_STOKOZET'ten).

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@depoid` | int |  |

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `StokKart_FID` | int | ✓ |  |
| 2 | `DEPOMEVCUDU` | decimal(38,6) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [View_STOKOZET](../viewler/View_STOKOZET.md) — kolonlar: `CIKANMIKTAR, Depolar_FID, GIRENMIKTAR, StokKart_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:19 |
| Rest·Altın | restoran | A | 2026-11-14 17:28:43 |
| Sip·V1 | siparis | A | 2025-03-10 13:40:38 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:04 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:35 |
| Topt·V8 | toptan | A | 2025-09-24 10:01:02 |
| eTic·Adım | eticaret | A | 2026-11-17 17:47:40 |
| eTic·DBMob | eticaret | A | 2026-11-17 17:47:54 |
| Ürt·Elitra | uretim | A | 2026-11-17 17:47:47 |
| Ürt·Zelmira | uretim | A | 2026-11-17 17:47:49 |
| Ürt·Brango | uretim | A | 2026-10-08 10:59:41 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 4f2cbd6567)"

    ````sql
    
    
    CREATE FUNCTION dbo.[FN$StokHH](@depoid INT)
    RETURNS TABLE
    AS
    RETURN
    
    Select StokKart_FID,Coalesce(SUM(View_STOKOZET.GIRENMIKTAR),0)-Coalesce(SUM(View_STOKOZET.CIKANMIKTAR),0) AS DEPOMEVCUDU
    From View_STOKOZET
    Where Depolar_FID=@depoid
    Group By StokKart_FID
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FN$StokHH.md`</small>

# FN$StokSonHareket

**Tür:** Inline Tablo Fonksiyonu · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Bir stoğun alış/giriş hareketleri ve birim maliyetleri (son hareket bulmak için).

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@stokid` | int |  |

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `FaturaDT_ID` | int |  |  |
| 2 | `ISLEMTARIHI` | datetime | ✓ |  |
| 3 | `DVZBIRIMMALIYETI` | decimal(18,6) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `DVZBIRIMMALIYETI, FaturaDT_ID, ISLEMKODU, ISLEMTARIHI, StokKart_FID`
- [STOKFISIDT](../tablolar/STOKFISIDT.md) — kolonlar: `DVZBIRIMMALIYETI, ISLEMKODU, ISLEMTARIHI, StokFisiDT_ID, StokKart_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Bu nesneyi kullananlar

[TGR_STOKFISIDT_After_Delete](../triggerlar/TGR_STOKFISIDT_After_Delete.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:11 |
| Rest·Altın | restoran | A | 2026-11-14 17:28:43 |
| Sip·V1 | siparis | A | 2025-01-04 15:11:10 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:38 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:33 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-11-17 17:47:40 |
| eTic·DBMob | eticaret | A | 2026-11-17 17:47:54 |
| Ürt·Elitra | uretim | A | 2026-11-17 17:47:47 |
| Ürt·Zelmira | uretim | A | 2026-11-17 17:47:49 |
| Ürt·Brango | uretim | A | 2026-10-08 10:59:41 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 923d467baa)"

    ````sql
    
    CREATE FUNCTION [FN$StokSonHareket](@stokid INT)
    RETURNS TABLE
    AS
    RETURN
    
    SELECT     FaturaDT_ID,ISLEMTARIHI, DVZBIRIMMALIYETI
    FROM         FATURADT
    Where (StokKart_FID=@stokid) and ((ISLEMKODU = 'FT_Alis') OR (ISLEMKODU = 'FT_Mustahsil'))
    UNION
    SELECT     StokFisiDT_ID,ISLEMTARIHI, DVZBIRIMMALIYETI
    FROM         STOKFISIDT
    Where (StokKart_FID=@stokid) and ((ISLEMKODU = 'ST_Devir') OR (ISLEMKODU = 'ST_MalSayimi') OR (ISLEMKODU = 'ST_UretimGiris'))
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FN$StokSonHareket.md`</small>

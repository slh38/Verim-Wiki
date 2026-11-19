# FN$DepoStokEderleri

**Tür:** Inline Tablo Fonksiyonu · **Köken:** 🟦 Verim çekirdek · **Modül:** [Depo / Lokasyon / Sayım / Transfer / Lot / Seri](../moduller/depo.md) · **Belge durumu:** ✏️ taslak

> Bir deponun stok mevcutları × STOKKART.ALISFIYATI (FN$DepoStokMevcutlari üzerine maliyet).

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@depoid` | int |  |

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `StokKart_FID` | int | ✓ |  |
| 2 | `TOPLAMGIREN` | decimal(38,6) | ✓ |  |
| 3 | `TOPLAMCIKAN` | decimal(38,6) | ✓ |  |
| 4 | `MEVCUT` | decimal(38,6) | ✓ |  |
| 5 | `STOKKODU` | varchar(30) | ✓ |  |
| 6 | `STOKADI` | varchar(100) | ✓ |  |
| 7 | `BIRIMI` | varchar(10) | ✓ |  |
| 8 | `BIRIMMALIYET` | decimal(18,6) | ✓ |  |
| 9 | `TOPLAMMALIYET` | decimal(38,6) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `ALISFIYATI, BIRIMA, STOKADI, STOKKODU, StokKart_ID`

## Çağırdığı prosedür / fonksiyonlar

[FN$DepoStokMevcutlari](../fonksiyonlar/FN$DepoStokMevcutlari.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:16 |
| Rest·Altın | restoran | A | 2026-11-14 17:28:43 |
| Sip·V1 | siparis | A | 2025-01-04 15:11:11 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:38 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:34 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:55 |
| eTic·Adım | eticaret | A | 2026-11-17 17:47:40 |
| eTic·DBMob | eticaret | A | 2026-11-17 17:47:54 |
| Ürt·Elitra | uretim | A | 2026-11-17 17:47:47 |
| Ürt·Zelmira | uretim | A | 2026-11-17 17:47:49 |
| Ürt·Brango | uretim | A | 2026-10-08 10:59:41 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 02b1ac8709)"

    ````sql
    
    CREATE FUNCTION [FN$DepoStokEderleri](@depoid INT)
    RETURNS TABLE
    AS
    RETURN
    
    Select FN$DepoStokMevcutlari.*,
    STOK.STOKKODU,STOK.STOKADI,STOK.BIRIMA as BIRIMI,STOK.ALISFIYATI as BIRIMMALIYET,
    (STOK.ALISFIYATI * FN$DepoStokMevcutlari.MEVCUT) as TOPLAMMALIYET
    		from FN$DepoStokMevcutlari (@depoid)
    LEFT JOIN STOKKART STOK
    ON StokKart_ID = StokKart_FID
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FN$DepoStokEderleri.md`</small>

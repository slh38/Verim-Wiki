# FN$TarihliStokGenelMevcudu

**Tür:** Inline Tablo Fonksiyonu · **Köken:** 🟦 Verim çekirdek · **Modül:** [Diğer / Sınıflandırılmamış](../moduller/diger.md) · **Belge durumu:** ✏️ taslak

> Bir stokun tarihe kadar giren/çıkan toplamı: FATURADT ve STOKFISIDT toplamlarını iki satır olarak döner. Hatalı: UNION ALL yerine UNION kullanıyor; iki kaynağın toplamları eşitse satırlardan biri düşer ve mevcut eksik hesaplanır. Çağıran iki satırı toplamalı.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@stokid` | int |  |
| 2 | `@tarih` | datetime |  |

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `GIREN` | decimal(38,6) | ✓ |  |
| 2 | `CIKAN` | decimal(38,6) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `CIKANMIKTAR, GIRENMIKTAR, IRSALIYETARIHI, StokKart_FID`
- [STOKFISIDT](../tablolar/STOKFISIDT.md) — kolonlar: `CIKANMIKTAR, GIRENMIKTAR, IRSALIYETARIHI, StokKart_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:17 |
| Rest·Altın | restoran | A | 2026-11-14 17:28:43 |
| Sip·V1 | siparis | A | 2026-10-13 12:28:43 |
| Rest·V2 | restoran | A | 2026-10-13 12:29:50 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:35 |
| Topt·V8 | toptan | A | 2026-10-13 12:32:16 |
| eTic·Adım | eticaret | A | 2026-11-17 17:47:40 |
| eTic·DBMob | eticaret | A | 2026-11-17 17:47:54 |
| Ürt·Elitra | uretim | A | 2026-11-17 17:47:47 |
| Ürt·Zelmira | uretim | A | 2026-11-17 17:47:49 |
| Ürt·Brango | uretim | A | 2026-10-08 10:59:41 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 7a719aa1e6)"

    ````sql
    
    Create FUNCTION [dbo].[FN$TarihliStokGenelMevcudu](@stokid INT, @tarih DateTime)
    RETURNS TABLE
    AS
    RETURN
       SELECT SUM(GIRENMIKTAR)GIREN,
    		SUM(CIKANMIKTAR)CIKAN FROM FATURADT
    		WHERE StokKart_FID=@stokid and IRSALIYETARIHI<=@tarih
       UNION
       SELECT SUM(GIRENMIKTAR)GIREN,
    		SUM(CIKANMIKTAR)CIKAN FROM STOKFISIDT
    		WHERE StokKart_FID=@stokid and IRSALIYETARIHI<=@tarih
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FN$TarihliStokGenelMevcudu.md`</small>

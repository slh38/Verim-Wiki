# FN$TarihliStokDepoMevcudu

**Tür:** Inline Tablo Fonksiyonu · **Köken:** 🟦 Verim çekirdek · **Modül:** [Depo / Lokasyon / Sayım / Transfer / Lot / Seri](../moduller/depo.md) · **Belge durumu:** ✏️ taslak

> FN$StokDepoMevcudu'nun tarih sınırlı hâli (IRSALIYETARIHI <= @tarih); aynı UNION sorunu.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@stokid` | int |  |
| 2 | `@depoid` | int |  |
| 3 | `@lok` | varchar(20) |  |
| 4 | `@tarih` | datetime |  |

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `GIREN` | decimal(38,6) | ✓ |  |
| 2 | `CIKAN` | decimal(38,6) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `CIKANMIKTAR, Depolar_FID, GIRENMIKTAR, IRSALIYETARIHI, LOKASYON, StokKart_FID`
- [STOKFISIDT](../tablolar/STOKFISIDT.md) — kolonlar: `CIKANMIKTAR, Depolar_FID, GIRENMIKTAR, IRSALIYETARIHI, LOKASYON, StokKart_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:17 |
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

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 0afb9479d5)"

    ````sql
    
    
    CREATE FUNCTION [dbo].[FN$TarihliStokDepoMevcudu](@stokid INT, @depoid INT, @lok varchar(20), @tarih DateTime)
    RETURNS TABLE
    AS
    RETURN
       SELECT SUM(GIRENMIKTAR)GIREN,
    		SUM(CIKANMIKTAR)CIKAN FROM FATURADT
    		WHERE StokKart_FID=@stokid and Depolar_FID=@depoid and Coalesce(LOKASYON,'')=@lok and IRSALIYETARIHI<=@tarih
       UNION
       SELECT SUM(GIRENMIKTAR)GIREN,
    		SUM(CIKANMIKTAR)CIKAN FROM STOKFISIDT
    		WHERE StokKart_FID=@stokid and Depolar_FID=@depoid and Coalesce(LOKASYON,'')=@lok and IRSALIYETARIHI<=@tarih
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FN$TarihliStokDepoMevcudu.md`</small>

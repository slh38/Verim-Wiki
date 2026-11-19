# FN$DepoyaGoreStoklar

**Tür:** Inline Tablo Fonksiyonu · **Köken:** 🟦 Verim çekirdek · **Modül:** [Depo / Lokasyon / Sayım / Transfer / Lot / Seri](../moduller/depo.md) · **Belge durumu:** ✏️ taslak

> Bir carinin bekleyen siparişlerindeki stokların verilen depodaki mevcudu (View_STOKOZET).

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@depoid` | int |  |
| 2 | `@cariid` | int |  |

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `StokKart_FID` | int | ✓ |  |
| 2 | `MEVCUT` | decimal(38,6) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [SIPARISDT](../tablolar/SIPARISDT.md) — kolonlar: `CariKart_FID, DURUMKODU, StokKart_FID`
- [View_STOKOZET](../viewler/View_STOKOZET.md) — kolonlar: `CIKANMIKTAR, Depolar_FID, GIRENMIKTAR, StokKart_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:15 |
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

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 5b91e9a2cc)"

    ````sql
    
    
    
    CREATE FUNCTION [FN$DepoyaGoreStoklar](@depoid INT,@cariid INT)
    RETURNS TABLE
    AS
    RETURN
    
    Select StokKart_FID,Coalesce(SUM(GIRENMIKTAR),0)-Coalesce(SUM(CIKANMIKTAR),0)MEVCUT From View_STOKOZET
    where StokKart_FID in(
    Select StokKart_FID From SIPARISDT
    Where CariKart_FID = @cariid and (DURUMKODU = 'SP_Bekliyor' or DURUMKODU = 'SP_OnayBekliyor'))
    and Depolar_FID = @depoid
    Group By StokKart_FID
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FN$DepoyaGoreStoklar.md`</small>

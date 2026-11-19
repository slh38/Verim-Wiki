# View_DepoMevcutlari

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Depo / Lokasyon / Sayım / Transfer / Lot / Seri](../moduller/depo.md) · **Belge durumu:** ✏️ taslak

> Stok × depo giren/çıkan/mevcut (View_STOKHAREKETLERI_KISA üzerinden FATURADT + STOKFISIDT). Transfer ayna satırları dahil olduğundan depo bazında doğru. 🟧 __GeraPOSStokGetir okur (POS depo stoğu).

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `GIREN` | decimal(38,6) | ✓ |  |
| 2 | `CIKAN` | decimal(38,6) | ✓ |  |
| 3 | `MEVCUT` | decimal(38,6) | ✓ |  |
| 4 | `Depolar_FID` | int | ✓ |  |
| 5 | `StokKart_FID` | int | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [View_STOKHAREKETLERI_KISA](../viewler/View_STOKHAREKETLERI_KISA.md) — kolonlar: `CIKANMIKTAR, Depolar_FID, GIRENMIKTAR, StokKart_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Bu nesneyi kullananlar

[__GeraPOSStokGetir](../prosedurler/__GeraPOSStokGetir.md), [__GeraPOSStokGetirAlisFiyati](../prosedurler/__GeraPOSStokGetirAlisFiyati.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:19 |
| Rest·Altın | restoran | A | 2020-08-21 14:02:50 |
| Sip·V1 | siparis | A | 2025-01-04 15:11:11 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:38 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:35 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:42 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:49 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:22 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:13 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:25 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash a5e4482617)"

    ````sql
    
    
    
    CREATE VIEW [View_DepoMevcutlari]
    AS
    SELECT  SUM(GIRENMIKTAR)GIREN,
    		SUM(CIKANMIKTAR)CIKAN,
    		CASE (Coalesce(SUM(GIRENMIKTAR),0)- Coalesce(SUM(CIKANMIKTAR),0)) WHEN 0 THEN NULL ELSE
    		(Coalesce(SUM(GIRENMIKTAR),0)- Coalesce(SUM(CIKANMIKTAR),0)) END AS MEVCUT,
    		Depolar_FID,
    		StokKart_FID
    FROM   dbo.View_STOKHAREKETLERI_KISA
    Group by Depolar_FID,StokKart_FID
    
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_DepoMevcutlari.md`</small>

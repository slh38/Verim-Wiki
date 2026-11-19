# FN$LokasyonStokMevcudu

**Tür:** Inline Tablo Fonksiyonu · **Köken:** 🟦 Verim çekirdek · **Modül:** [Depo / Lokasyon / Sayım / Transfer / Lot / Seri](../moduller/depo.md) · **Belge durumu:** ✏️ taslak

> Bir stoğun bir depodaki lokasyon bazında mevcudu (boş lokasyon hariç).

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@stokid` | int |  |
| 2 | `@depolarid` | int |  |

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `LOKASYON` | varchar(20) | ✓ |  |
| 2 | `TOPLAMGIRENMIKTAR` | decimal(38,6) | ✓ |  |
| 3 | `TOPLAMCIKANMIKTAR` | decimal(38,6) | ✓ |  |
| 4 | `MEVCUT` | decimal(38,6) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `CIKANMIKTAR, Depolar_FID, GIRENMIKTAR, LOKASYON, StokKart_FID`
- [STOKFISIDT](../tablolar/STOKFISIDT.md) — kolonlar: `CIKANMIKTAR, Depolar_FID, GIRENMIKTAR, LOKASYON, StokKart_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:19 |
| Rest·Altın | restoran | A | 2026-11-14 17:28:43 |
| Sip·V1 | siparis | A | 2026-10-13 12:28:43 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:04 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:35 |
| Topt·V8 | toptan | A | 2026-10-13 12:32:16 |
| eTic·Adım | eticaret | A | 2026-11-17 17:47:40 |
| eTic·DBMob | eticaret | A | 2026-11-17 17:47:54 |
| Ürt·Elitra | uretim | A | 2026-11-17 17:47:47 |
| Ürt·Zelmira | uretim | A | 2026-11-17 17:47:49 |
| Ürt·Brango | uretim | A | 2026-10-08 10:59:41 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash db4c80d96e)"

    ````sql
    
    
    create FUNCTION [dbo].[FN$LokasyonStokMevcudu](@stokid INT,@depolarid INT)
    RETURNS TABLE
    AS
    RETURN
    
    SELECT LOKASYON,sum(TOPLAMGIRENMIKTAR)TOPLAMGIRENMIKTAR,sum(TOPLAMCIKANMIKTAR)TOPLAMCIKANMIKTAR,(Coalesce(sum(TOPLAMGIRENMIKTAR),0)-Coalesce(sum(TOPLAMCIKANMIKTAR),0))MEVCUT
    FROM
    (
    	(
    	Select LOKASYON,
    	SUM(GIRENMIKTAR)TOPLAMGIRENMIKTAR
    	,SUM(CIKANMIKTAR)TOPLAMCIKANMIKTAR
    	From FATURADT
    	Where Coalesce(LOKASYON,'') <> '' and StokKart_FID =@stokid and Depolar_FID = @depolarid
    	Group By LOKASYON
    	)
    	UNION ALL
    	(
    	Select LOKASYON,
    	SUM(GIRENMIKTAR)TOPLAMGIRENMIKTAR
    	,SUM(CIKANMIKTAR)TOPLAMCIKANMIKTAR
    	From STOKFISIDT
    	Where Coalesce(LOKASYON,'') <> '' and StokKart_FID =@stokid and Depolar_FID = @depolarid
    	Group By LOKASYON
    	)
    )	T
    
    Group By LOKASYON;
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FN$LokasyonStokMevcudu.md`</small>

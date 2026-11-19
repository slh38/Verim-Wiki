# FN$DepolarinStokMevcudu

**Tür:** Inline Tablo Fonksiyonu · **Köken:** 🟦 Verim çekirdek · **Modül:** [Depo / Lokasyon / Sayım / Transfer / Lot / Seri](../moduller/depo.md) · **Belge durumu:** ✏️ taslak

> Bir stoğun (@stokid) depo depo giren/çıkan/mevcudu (FATURADT + STOKFISIDT, UNION ALL). Doğru ve sade; API için önerilen.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@stokid` | int |  |

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `Depolar_FID` | int | ✓ |  |
| 2 | `DEPOKODU` | varchar(10) | ✓ |  |
| 3 | `DEPOADI` | varchar(20) | ✓ |  |
| 4 | `TOPLAMGIRENMIKTAR` | decimal(38,6) | ✓ |  |
| 5 | `TOPLAMCIKANMIKTAR` | decimal(38,6) | ✓ |  |
| 6 | `MEVCUT` | decimal(38,6) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [DEPOLAR](../tablolar/DEPOLAR.md) — kolonlar: `DEPOADI, DEPOKODU, Depolar_ID`
- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `CIKANMIKTAR, Depolar_FID, GIRENMIKTAR, StokKart_FID`
- [STOKFISIDT](../tablolar/STOKFISIDT.md) — kolonlar: `CIKANMIKTAR, Depolar_FID, GIRENMIKTAR, StokKart_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:18 |
| Rest·Altın | restoran | A | 2026-11-14 17:28:43 |
| Sip·V1 | siparis | A | 2025-01-04 15:11:10 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:38 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:35 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-11-17 17:47:40 |
| eTic·DBMob | eticaret | A | 2026-11-17 17:47:54 |
| Ürt·Elitra | uretim | A | 2026-11-17 17:47:47 |
| Ürt·Zelmira | uretim | A | 2026-11-17 17:47:49 |
| Ürt·Brango | uretim | A | 2026-10-08 10:59:41 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash f39e8ea079)"

    ````sql
    
    
    CREATE FUNCTION [FN$DepolarinStokMevcudu](@stokid INT)
    RETURNS TABLE
    AS
    RETURN
    
    SELECT Depolar_FID,D.DEPOKODU,D.DEPOADI,sum(TOPLAMGIRENMIKTAR)TOPLAMGIRENMIKTAR,sum(TOPLAMCIKANMIKTAR)TOPLAMCIKANMIKTAR,(Coalesce(sum(TOPLAMGIRENMIKTAR),0)-Coalesce(sum(TOPLAMCIKANMIKTAR),0))MEVCUT
    FROM
    (
    	(
    	Select Depolar_FID,
    	SUM(GIRENMIKTAR)TOPLAMGIRENMIKTAR
    	,SUM(CIKANMIKTAR)TOPLAMCIKANMIKTAR
    	From FATURADT
    	Where StokKart_FID =@stokid
    	Group By Depolar_FID
    	)
    	UNION ALL
    	(
    	Select Depolar_FID,
    	SUM(GIRENMIKTAR)TOPLAMGIRENMIKTAR
    	,SUM(CIKANMIKTAR)TOPLAMCIKANMIKTAR
    	From STOKFISIDT
    	Where StokKart_FID =@stokid
    	Group By Depolar_FID
    	)
    )	T
    
    LEFT JOIN DEPOLAR D ON Depolar_FID = Depolar_ID
    Group By Depolar_FID,D.DEPOKODU,D.DEPOADI;
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FN$DepolarinStokMevcudu.md`</small>

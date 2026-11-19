# View_AktifDepoToplamlari

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Depo / Lokasyon / Sayım / Transfer / Lot / Seri](../moduller/depo.md) · **Belge durumu:** ✏️ taslak

> Stok başına 'satılabilir' mevcut: MevcudaEkleme=0 depolardaki FATURADT + STOKFISIDT hareketleri. UNION'da satır ID'si var ama FaturaDT_ID ile StokFisiDT_ID aynı sayı olabilir; aynı stok/depo/miktarla çakışırsa tek sayılır (seyrek).

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `StokKart_FID` | int | ✓ |  |
| 2 | `TOPLAMGIREN` | decimal(38,6) | ✓ |  |
| 3 | `TOPLAMCIKAN` | decimal(38,6) | ✓ |  |
| 4 | `Satilabilir` | decimal(38,6) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [DEPOLAR](../tablolar/DEPOLAR.md) — kolonlar: `Depolar_ID, MevcudaEkleme`
- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `CIKANMIKTAR, Depolar_FID, FaturaDT_ID, GIRENMIKTAR, StokKart_FID`
- [STOKFISIDT](../tablolar/STOKFISIDT.md) — kolonlar: `CIKANMIKTAR, Depolar_FID, GIRENMIKTAR, StokFisiDT_ID, StokKart_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:20 |
| Rest·Altın | restoran | A | 2025-12-20 16:12:23 |
| Sip·V1 | siparis | A | 2025-08-16 15:38:03 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:05 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:35 |
| Topt·V8 | toptan | A | 2025-09-24 10:01:02 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:42 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:50 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:22 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:14 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:25 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash ad2818ed64)"

    ````sql
    
    
    
    CREATE VIEW [dbo].[View_AktifDepoToplamlari]
    AS
    
    with hareket as (
    	SELECT StokKart_FID,Depolar_FID,GIRENMIKTAR as Giren,CIKANMIKTAR as Cikan,FaturaDT_ID as Belge_ID
    	From FATURADT
    	where StokKart_FID > 0 and Depolar_FID in(Select Depolar_ID From DEPOLAR where Coalesce(MevcudaEkleme,0) = 0)
    	UNION
    	SELECT StokKart_FID,Depolar_FID,GIRENMIKTAR,CIKANMIKTAR,StokFisiDT_ID
    	From STOKFISIDT
    	where StokKart_FID > 0 and Depolar_FID in(Select Depolar_ID From DEPOLAR where Coalesce(MevcudaEkleme,0) = 0)
    	)
    
    Select StokKart_FID,
    	SUM(Giren)TOPLAMGIREN,
    	SUM(Cikan)TOPLAMCIKAN,
    	Coalesce(SUM(Giren),0)-Coalesce(SUM(Cikan),0)Satilabilir
    	From hareket
    Group By StokKart_FID
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_AktifDepoToplamlari.md`</small>

# View_KONSINYETOPLA

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Depo / Lokasyon / Sayım / Transfer / Lot / Seri](../moduller/depo.md) · **Belge durumu:** ✏️ taslak

> Konsinye giriş/çıkış toplamı (stok bazında).

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `CariKart_FID` | int | ✓ |  |
| 2 | `StokKart_FID` | int | ✓ |  |
| 3 | `KalanEmanetG` | decimal(38,6) | ✓ |  |
| 4 | `KalanEmanetC` | decimal(38,6) | ✓ |  |
| 5 | `ToplamKalite` | decimal(38,6) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `CIKANMIKTAR, CariKart_FID, GIRENMIKTAR, ISLEMKODU, Kalite, MIKTARI, REFCARP, StokKart_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:18 |
| Rest·Altın | restoran | A | 2025-12-20 16:12:22 |
| Sip·V1 | siparis | A | 2025-03-10 13:40:38 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:04 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:35 |
| Topt·V8 | toptan | A | 2025-09-24 10:01:02 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:41 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:48 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:22 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:13 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:25 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash a48126daac)"

    ````sql
    
    
    CREATE VIEW [dbo].[View_KONSINYETOPLA]
    AS
    SELECT     CariKart_FID, StokKart_FID,
    SUM(GIRENMIKTAR)KalanEmanetG, SUM(CIKANMIKTAR)KalanEmanetC,
    SUM(MIKTARI * REFCARP * Coalesce(Kalite,0))ToplamKalite
    FROM         dbo.FATURADT
    WHERE ISLEMKODU in('IR_EmanetGiris','IR_EmanetCikis','IR_KonsinyeGiris','IR_KonsinyeCikis')
    Group by CariKart_FID, StokKart_FID
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_KONSINYETOPLA.md`</small>

# View_AltStokToplamlari

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Diğer / Sınıflandırılmamış](../moduller/diger.md) · **Belge durumu:** ✏️ taslak

> Alt stok (beden/renk) kombinasyonlarının toplamları (ALTSTOK + boyut adları).

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `Var_Tanim_A` | varchar(20) / varchar(30) | ✓ |  |
| 2 | `Var_Tanim_B` | varchar(20) / varchar(30) | ✓ |  |
| 3 | `BOYUT1_FID` | int | ✓ |  |
| 4 | `BOYUT2_FID` | int | ✓ |  |
| 5 | `StokKart_FID` | int | ✓ |  |
| 6 | `Mevcut` | decimal(38,6) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [ALTSTOK](../tablolar/ALTSTOK.md) — kolonlar: `BOYUT1_FID, BOYUT2_FID, CIKANMIKTAR, GIRENMIKTAR, StokKart_FID`
- [ALTSTOKBOYUT1](../tablolar/ALTSTOKBOYUT1.md) — kolonlar: `AltStokBoyut1_ID, Tanim`
- [ALTSTOKBOYUT2](../tablolar/ALTSTOKBOYUT2.md) — kolonlar: `AltStokBoyut2_ID, Tanim`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:19 |
| Rest·Altın | restoran | A | 2023-01-07 17:17:08 |
| Sip·V1 | siparis | A | 2025-01-04 15:11:11 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:38 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:35 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:55 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:41 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:49 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:22 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:13 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:25 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 6724a277e4)"

    ````sql
    
    
    CREATE VIEW [View_AltStokToplamlari]
    AS
    Select B1.Tanim Var_Tanim_A,B2.Tanim Var_Tanim_B,BOYUT1_FID,BOYUT2_FID,StokKart_FID,Coalesce(sum(GIRENMIKTAR),0) - Coalesce(sum(CIKANMIKTAR),0)Mevcut from ALTSTOK
    Left join ALTSTOKBOYUT1 B1 on B1.AltStokBoyut1_ID = BOYUT1_FID
    Left join ALTSTOKBOYUT2 B2 on B2.AltStokBoyut2_ID = BOYUT2_FID
    Group By B1.Tanim,B2.Tanim,BOYUT1_FID,BOYUT2_FID,StokKart_FID
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_AltStokToplamlari.md`</small>

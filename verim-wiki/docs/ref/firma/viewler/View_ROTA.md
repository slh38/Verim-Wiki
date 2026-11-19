# View_ROTA

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sevkiyat / Ürün Toplama / Kargo / Rota](../moduller/sevkiyat.md) · **Belge durumu:** ✏️ taslak

> Rota listesi.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `RotaKodu` | varchar(20) | ✓ |  |
| 1 | `RotaKartKodu` | varchar(20) | ✓ |  |
| 2 | `RotaKart_FID` | int | ✓ |  |
| 3 | `BaslangicKm` | int | ✓ |  |
| 4 | `Plasiyer_FID` | int | ✓ |  |
| 5 | `BaslangicSaati` | time | ✓ |  |
| 6 | `BaslangicTarihi` | datetime | ✓ |  |
| 7 | `PlasiyerAdi` | varchar(30) | ✓ |  |
| 8 | `BitisKm` | int | ✓ |  |
| 9 | `BitisSaati` | time | ✓ |  |
| 10 | `BitisTarihi` | datetime | ✓ |  |
| 11 | `RotaAdi` | varchar(30) / varchar(50) | ✓ |  |
| 12 | `Rota_ID` | int |  |  |
| 13 | `ZiyaretSayisi` | int | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [PLASIYER](../tablolar/PLASIYER.md) — kolonlar: `KISAADI, Plasiyer_ID`
- [ROTA](../tablolar/ROTA.md) — kolonlar: `BaslangicKm, BaslangicSaati, BaslangicTarihi, BitisKm, BitisSaati, BitisTarihi, Plasiyer_FID, RotaAdi, RotaKartKodu, RotaKart_FID, Rota_ID`
- [ROTADTKA](../tablolar/ROTADTKA.md) — kolonlar: `CariKart_FID, RotaKart_FID`
- [ROTAKART](../tablolar/ROTAKART.md) — kolonlar: `RotaAdi, RotaKart_ID, RotaKodu`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:34:52 |
| Rest·Altın | restoran | A | 2026-08-07 17:33:35 |
| Sip·V1 | siparis | A | 2026-07-15 14:38:31 |
| Rest·V2 | restoran | A | 2026-08-08 15:35:35 |
| Mezb·V3 | mezbaha | A | 2026-08-01 18:52:18 |
| Topt·V8 | toptan | A | 2026-08-08 15:37:50 |
| eTic·Adım | eticaret | A | 2026-09-11 16:50:42 |
| eTic·DBMob | eticaret | A | 2026-08-24 14:51:38 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:04:40 |
| Ürt·Zelmira | uretim | B | 2026-01-05 11:06:10 |
| Ürt·Brango | uretim | A | 2026-10-06 23:33:05 |

## SQL tanımı { data-search-exclude }

??? note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash f9e30944d7)"

    ````sql
    CREATE VIEW [dbo].[View_ROTA]
    AS
    SELECT     dbo.ROTAKART.RotaKodu,ROTA.RotaKart_FID,ROTA.BaslangicKm,ROTA.Plasiyer_FID,ROTA.BaslangicSaati,ROTA.BaslangicTarihi,PLASIYER.KISAADI as PlasiyerAdi,
    ROTa.BitisKm,ROTA.BitisSaati,ROTa.BitisTarihi,ROTAKART.RotaAdi,ROTa.Rota_ID,(Select COUNT(CariKart_FID) from ROTADTKA Where ROTADTKA.RotaKart_FID=ROTA.RotaKart_FID)ZiyaretSayisi
    FROM         dbo.ROTA
    LEFT JOIN PLASIYER ON (PLASIYER.Plasiyer_ID=ROTA.Plasiyer_FID)
    LEFT JOIN ROTAKART ON (ROTAKART.RotaKart_ID=ROTA.RotaKart_FID)
    ````

??? note "Sürüm B — Ürt·Zelmira  (hash 751432260b)"

    ````sql
    
    CREATE VIEW [View_ROTA]
    AS
    SELECT     dbo.ROTA.RotaKartKodu,ROTA.RotaKart_FID,ROTA.BaslangicKm,ROTA.Plasiyer_FID,ROTA.BaslangicSaati,ROTA.BaslangicTarihi,PLASIYER.KISAADI as PlasiyerAdi,
    ROTa.BitisKm,ROTA.BitisSaati,ROTa.BitisTarihi,ROTa.RotaAdi,ROTa.Rota_ID,(Select COUNT(CariKart_FID) from ROTADTKA Where ROTADTKA.RotaKart_FID=ROTA.RotaKart_FID)ZiyaretSayisi
    FROM         dbo.ROTA
    INNER JOIN PLASIYER ON (PLASIYER.Plasiyer_ID=ROTA.Plasiyer_FID)
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_ROTA.md`</small>

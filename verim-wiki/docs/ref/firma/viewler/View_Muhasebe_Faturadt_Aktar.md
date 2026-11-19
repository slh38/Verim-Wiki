# View_Muhasebe_Faturadt_Aktar

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Fatura](../moduller/fatura.md) · **Belge durumu:** ✏️ taslak

> Muhasebe fişi satırlarını kaynak fatura satırlarıyla eşleştirir (KDV'siz tutar, KDV oranı, stok kodu/adı, tevkifat kodu, borç/alacak miktarı) — muhasebe programına aktarım için.

## Açıklama

`MUHFISIDT` (BelgeIslemKodu LIKE 'FT_%') → `MUHFISI` → `FATURADT` (BelgeDT_FID) → `FATURA`. Türkçe kolon takma adları ('KDVSIZ TUTAR', 'KDV ORANI', 'STOK KODU', 'TEVKIFAT TUR KODU', 'BORC MIKTAR', 'ALACAK MIKTAR') döner.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `MuhFisi_ID` | int | ✓ |  |
| 2 | `MuhFisiDT_ID` | int |  |  |
| 3 | `KDVSIZ TUTAR` | decimal(18,6) | ✓ |  |
| 4 | `KDV ORANI` | decimal(18,6) | ✓ |  |
| 5 | `STOK KODU` | varchar(30) | ✓ |  |
| 6 | `STOK ADI` | varchar(100) | ✓ |  |
| 7 | `STOK BIRIMI` | varchar(10) | ✓ |  |
| 8 | `TEVKIFAT TUR KODU` | varchar(10) | ✓ |  |
| 9 | `BORC MIKTAR` | decimal(18,6) | ✓ |  |
| 10 | `ALACAK MIKTAR` | decimal(18,6) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [FATURA](../tablolar/FATURA.md) — kolonlar: `Fatura_ID, TevkifatKodu`
- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `ACIKLAMA, BIRIMI, CIKANMIKTAR, FaturaDT_ID, Fatura_FID, GIRENMIKTAR, KDV, KODU, SatirEderiTL`
- [MUHFISI](../tablolar/MUHFISI.md) — kolonlar: `MuhFisi_ID`
- [MUHFISIDT](../tablolar/MUHFISIDT.md) — kolonlar: `BelgeDT_FID, BelgeIslemKodu, MuhFisiDT_ID, MuhFisi_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Bu nesneyi kullananlar

[View_GMSS_Aktar](../viewler/View_GMSS_Aktar.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:12 |
| Rest·Altın | restoran | A | 2023-01-07 17:17:08 |
| Sip·V1 | siparis | A | 2025-01-04 15:11:10 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:38 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:33 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:37 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:44 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:19 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:11 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:23 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 7779a7b95c)"

    ````sql
    
    
    
    CREATE VIEW [View_Muhasebe_Faturadt_Aktar]
    AS
    Select M.MuhFisi_ID,D.MuhFisiDT_ID,FD.SatirEderiTL as 'KDVSIZ TUTAR', FD.KDV as 'KDV ORANI', FD.KODU as 'STOK KODU', FD.ACIKLAMA as 'STOK ADI', FD.BIRIMI as 'STOK BIRIMI',F.TevkifatKodu as 'TEVKIFAT TUR KODU',
    FD.GIRENMIKTAR as 'BORC MIKTAR', FD.CIKANMIKTAR as 'ALACAK MIKTAR'
    from MUHFISIDT D
    left Join MUHFISI M on D.MuhFisi_FID = M.MuhFisi_ID
    left Join FATURADT FD on FD.FaturaDT_ID = D.BelgeDT_FID
    left join FATURA F on F.Fatura_ID = FD.Fatura_FID
    Where D.BelgeIslemKodu like 'FT_%'
    
    
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_Muhasebe_Faturadt_Aktar.md`</small>

# View_STOKHAREKETLERI_KISA

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Stok hareketlerinin hafif sürümü (FATURADT ∪ STOKFISIDT; stok, depo, işlem kodu, giren/çıkan).

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `FisDT_ID` | int |  |  |
| 2 | `StokKart_FID` | int | ✓ |  |
| 3 | `ISLEMKODU` | varchar(25) | ✓ |  |
| 4 | `Depolar_FID` | int | ✓ |  |
| 5 | `Depolar_FID2` | int | ✓ |  |
| 6 | `GIRENMIKTAR` | decimal(18,6) | ✓ |  |
| 7 | `CIKANMIKTAR` | decimal(18,6) | ✓ |  |
| 8 | `MIKTARI` | decimal(18,6) | ✓ |  |
| 9 | `REFBIRIMI` | varchar(10) | ✓ |  |
| 10 | `REFCARP` | decimal(18,6) | ✓ |  |
| 11 | `BIRIMI` | varchar(10) | ✓ |  |
| 12 | `DVZBIRIMFIYAT` | decimal(18,6) | ✓ |  |
| 13 | `STOKDOVIZEDERI` | decimal(18,6) | ✓ |  |
| 14 | `BIRIMMALIYET` | decimal(18,6) | ✓ |  |
| 15 | `TOPLAMMALIYET` | decimal(18,6) | ✓ |  |
| 16 | `ISLEMTARIHI` | datetime | ✓ |  |
| 17 | `KODU` | varchar(30) | ✓ |  |
| 18 | `KALAN` | decimal(18,6) | ✓ |  |
| 19 | `DVZBIRIMMALIYETI` | decimal(18,6) | ✓ |  |
| 20 | `DVZTOPLAMMALIYET` | decimal(18,6) | ✓ |  |
| 21 | `Kalite` | decimal(18,6) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `BIRIMI, BIRIMMALIYET, CIKANMIKTAR, DVZBIRIMFIYAT, DVZBIRIMMALIYETI, DVZTOPLAMMALIYET, Depolar_FID, Depolar_FID2, FaturaDT_ID, GIRENMIKTAR, ISLEMKODU, ISLEMTARIHI, KALAN, KODU, Kalite, MIKTARI, REFBIRIMI, REFCARP, STOKDOVIZEDERI, StokKart_FID, TOPLAMMALIYET`
- [STOKFISIDT](../tablolar/STOKFISIDT.md) — kolonlar: `BIRIMI, BIRIMMALIYET, CIKANMIKTAR, DVZBIRIMFIYAT, DVZBIRIMMALIYETI, DVZTOPLAMMALIYET, Depolar_FID, Depolar_FID2, GIRENMIKTAR, ISLEMKODU, ISLEMTARIHI, KALAN, KODU, MIKTARI, REFBIRIMI, REFCARP, STOKDOVIZEDERI, StokFisiDT_ID, StokKart_FID, TOPLAMMALIYET`

## Çağırdığı prosedür / fonksiyonlar

—

## Bu nesneyi kullananlar

[FN$GurubunaGoreHareketGoren](../fonksiyonlar/FN$GurubunaGoreHareketGoren.md), [SP$BakimStokKartToplamlari](../prosedurler/SP$BakimStokKartToplamlari.md), [SP$BakimStokKartToplamlariTek](../prosedurler/SP$BakimStokKartToplamlariTek.md), [TGR_STOKFISIDT_After_Insert](../triggerlar/TGR_STOKFISIDT_After_Insert.md), [TGR_STOKFISIDT_After_Update](../triggerlar/TGR_STOKFISIDT_After_Update.md), [View_DepoMevcutlari](../viewler/View_DepoMevcutlari.md), [View_StokBakim](../viewler/View_StokBakim.md), [View_StokToplamlari](../viewler/View_StokToplamlari.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:12 |
| Rest·Altın | restoran | A | 2020-08-21 14:02:50 |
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

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 37c2126132)"

    ````sql
    CREATE VIEW View_STOKHAREKETLERI_KISA
    AS
    SELECT     FaturaDT_ID AS FisDT_ID, StokKart_FID, FATURADT.ISLEMKODU, FATURADT.Depolar_FID, FATURADT.Depolar_FID2, GIRENMIKTAR, CIKANMIKTAR, MIKTARI, REFBIRIMI, REFCARP, BIRIMI,
                          DVZBIRIMFIYAT, STOKDOVIZEDERI, BIRIMMALIYET, TOPLAMMALIYET, ISLEMTARIHI, KODU, KALAN, DVZBIRIMMALIYETI, DVZTOPLAMMALIYET, Kalite
    FROM         FATURADT
    UNION
    SELECT     StokFisiDT_ID AS DisDT_ID, StokKart_FID, STOKFISIDT.ISLEMKODU, STOKFISIDT.Depolar_FID, STOKFISIDT.Depolar_FID2, GIRENMIKTAR, CIKANMIKTAR, MIKTARI, REFBIRIMI, REFCARP, BIRIMI,
                          DVZBIRIMFIYAT, STOKDOVIZEDERI, BIRIMMALIYET, TOPLAMMALIYET, ISLEMTARIHI, KODU, KALAN, DVZBIRIMMALIYETI, DVZTOPLAMMALIYET, NULL
    FROM         STOKFISIDT
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_STOKHAREKETLERI_KISA.md`</small>

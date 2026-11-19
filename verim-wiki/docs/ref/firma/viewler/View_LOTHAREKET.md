# View_LOTHAREKET

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Depo / Lokasyon / Sayım / Transfer / Lot / Seri](../moduller/depo.md) · **Belge durumu:** ✏️ taslak

> Lot hareketi listesi (belge bilgisiyle).

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `LotHareket_ID` | int |  |  |
| 2 | `Lot_FID` | int | ✓ |  |
| 3 | `StokKart_FID` | int | ✓ |  |
| 4 | `Lot` | varchar(50) | ✓ |  |
| 5 | `FaturaDT_FID` | int | ✓ |  |
| 6 | `StokFisiDT_FID` | int | ✓ |  |
| 7 | `Fatura_FID` | int | ✓ |  |
| 8 | `Irsaliye_FID` | int | ✓ |  |
| 9 | `StokFisi_FID` | int | ✓ |  |
| 10 | `Adedi` | decimal(18,6) / int | ✓ |  |
| 11 | `Olcusu` | decimal(18,6) | ✓ |  |
| 12 | `ISLEMKODU` | varchar(25) | ✓ |  |
| 13 | `Depolar_FID` | int | ✓ |  |
| 14 | `LOKASYON` | varchar(25) | ✓ |  |
| 15 | `GirenAdet` | decimal(18,6) | ✓ |  |
| 16 | `CikanAdet` | decimal(18,6) | ✓ |  |
| 17 | `Uretim_FID` | int | ✓ |  |
| 18 | `UretimDT_FID` | int | ✓ |  |
| 19 | `UretimMamul_FID` | int | ✓ |  |
| 20 | `UretimLotHareket_FID` | int | ✓ |  |
| 21 | `SprLotHareket_FID` | int | ✓ |  |
| 22 | `Seviye` | tinyint | ✓ |  |
| 23 | `KarsiLotHareket_FID` | int | ✓ |  |
| 24 | `Kalite` | varchar(30) | ✓ |  |
| 25 | `Turu` | varchar(20) | ✓ |  |
| 26 | `Kimlik` | varchar(50) | ✓ |  |
| 27 | `IslemTarihi` | datetime | ✓ |  |
| 28 | `SonKullanmaTarihi` | datetime | ✓ |  |
| 29 | `KRS_KONSINYE` | decimal(18,6) | ✓ |  |
| 30 | `KonsinyeFaturaDT_FID` | int | ✓ |  |
| 31 | `Uts_Gitti` | bit | ✓ |  |
| 31 | `CARIKODU` | varchar(20) | ✓ |  |
| 32 | `MPA` | varchar(50) | ✓ |  |
| 32 | `CARIADI` | varchar(75) | ✓ |  |
| 33 | `REFCARP` | decimal(18,6) | ✓ |  |
| 34 | `UretimTarihi` | datetime | ✓ |  |
| 35 | `LotHareket_FID` | int | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `CARIADI, CARIKODU, FaturaDT_ID`
- [LOTHAREKET](../tablolar/LOTHAREKET.md) — kolonlar: `Adedi, CikanAdet, Depolar_FID, FaturaDT_FID, Fatura_FID, GirenAdet, ISLEMKODU, Irsaliye_FID, IslemTarihi, KRS_KONSINYE, Kalite, KarsiLotHareket_FID, Kimlik, KonsinyeFaturaDT_FID, LOKASYON, Lot, LotHareket_FID, LotHareket_ID, Lot_FID, MPA, Olcusu, REFCARP, Seviye, SonKullanmaTarihi, SprLotHareket_FID, StokFisiDT_FID, StokFisi_FID, StokKart_FID, Turu, UretimDT_FID, UretimLotHareket_FID, UretimMamul_FID, UretimTarihi, Uretim_FID, Uts_Gitti`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:18 |
| Rest·Altın | restoran | A | 2021-02-26 11:46:36 |
| Sip·V1 | siparis | A | 2025-01-04 15:11:10 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:38 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:35 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:41 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:48 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:22 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:13 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:25 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash a3e5c98b7f)"

    ````sql
    
    CREATE VIEW [View_LOTHAREKET]
    AS
    SELECT LH.*,F.CARIKODU,F.CARIADI
    FROM  dbo.LOTHAREKET LH
    LEFT JOIN FATURADT F on F.FaturaDT_ID = LH.FaturaDT_FID
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_LOTHAREKET.md`</small>

# View_URETIMRCT

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

> Çekirdek reçete listesi.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `UretimRct_ID` 🔑 identity | int |  |  |
| 2 | `RCTKODU` | varchar(30) | ✓ |  |
| 3 | `RCTADI` | varchar(100) / varchar(75) | ✓ |  |
| 4 | `StokKart_FID` | int | ✓ |  |
| 5 | `ANAMAMULKODU` | varchar(30) | ✓ |  |
| 6 | `MAMULBARKODU` | varchar(30) | ✓ |  |
| 7 | `ANAMAMULADI` | varchar(100) | ✓ |  |
| 8 | `OZELKOD` | varchar(40) / varchar(50) | ✓ |  |
| 9 | `ACIKLAMA` | varchar(100) | ✓ |  |
| 10 | `MIKTAR` | decimal(18,6) | ✓ |  |
| 11 | `BIRIMI` | varchar(10) | ✓ |  |
| 12 | `KDVDAHIL` | varchar(10) | ✓ |  |
| 13 | `TOPLAM` | decimal(18,6) | ✓ |  |
| 14 | `KDV` | decimal(18,6) | ✓ |  |
| 15 | `NETTUTAR` | decimal(18,6) | ✓ |  |
| 16 | `TOPLAMMIKTAR` | decimal(18,6) | ✓ |  |
| 17 | `MASRAF` | decimal(18,6) | ✓ |  |
| 18 | `Depolar_FID` | int | ✓ |  |
| 19 | `FIREMIKTARI` | decimal(18,6) | ✓ |  |
| 20 | `CARPANFIRESI` | decimal(18,6) | ✓ |  |
| 21 | `FIREYUVARLA` | bit | ✓ |  |
| 22 | `EN` | decimal(18,6) | ✓ |  |
| 23 | `BOY` | decimal(18,6) | ✓ |  |
| 24 | `YUKSEKLIK` | decimal(18,6) | ✓ |  |
| 25 | `AGIRLIK` | decimal(18,6) | ✓ |  |
| 26 | `N_MAMUL` | bit | ✓ |  |
| 27 | `PARABIRIMI` | varchar(5) | ✓ |  |
| 28 | `KdvDurumKodu` | varchar(20) | ✓ |  |
| 29 | `OzelKod_FID` | int | ✓ |  |
| 30 | `ONAY` | varchar(1) | ✓ |  |
| 31 | `UretimSureci_FID` | int | ✓ |  |
| 32 | `ISLEMKODU` | varchar(25) | ✓ |  |
| 33 | `DurumKodu` | varchar(25) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [OZELLIST](../tablolar/OZELLIST.md) — kolonlar: `OZELKOD, OzelList_ID`
- [URETIMRCT](../tablolar/URETIMRCT.md) — kolonlar: `ACIKLAMA, AGIRLIK, ANAMAMULADI, ANAMAMULKODU, BIRIMI, BOY, CARPANFIRESI, Depolar_FID, DurumKodu, EN, FIREMIKTARI, FIREYUVARLA, ISLEMKODU, KDV, KDVDAHIL, KdvDurumKodu, MAMULBARKODU, MASRAF, MIKTAR, NETTUTAR, N_MAMUL, ONAY, OzelKod_FID, PARABIRIMI, RCTADI, RCTKODU, StokKart_FID, TOPLAM, TOPLAMMIKTAR, UretimRct_ID, UretimSureci_FID, YUKSEKLIK`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:13 |
| Rest·Altın | restoran | A | 2023-06-09 10:10:16 |
| Sip·V1 | siparis | A | 2025-01-04 15:11:09 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:37 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:34 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:38 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:45 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:20 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:11 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 3098f76342)"

    ````sql
    CREATE VIEW View_URETIMRCT
    AS
    SELECT        UretimRct_ID, RCTKODU, RCTADI, StokKart_FID, ANAMAMULKODU, MAMULBARKODU, ANAMAMULADI,
                                 (SELECT        OZELKOD
                                   FROM            dbo.OZELLIST
                                   WHERE        (OzelList_ID = dbo.URETIMRCT.OzelKod_FID)) AS OZELKOD, ACIKLAMA, MIKTAR, BIRIMI, KDVDAHIL, TOPLAM, KDV, NETTUTAR, TOPLAMMIKTAR, MASRAF, Depolar_FID, FIREMIKTARI,
                             CARPANFIRESI, FIREYUVARLA, EN, BOY, YUKSEKLIK, AGIRLIK, N_MAMUL, PARABIRIMI, KdvDurumKodu, OzelKod_FID, ONAY, UretimSureci_FID, ISLEMKODU, DurumKodu
    FROM            dbo.URETIMRCT
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_URETIMRCT.md`</small>

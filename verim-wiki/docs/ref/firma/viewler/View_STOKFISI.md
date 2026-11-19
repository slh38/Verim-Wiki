# View_STOKFISI

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Fişi (sayım, fire, üretim, transfer, devir fişleri)](../moduller/stokfisi.md) · **Belge durumu:** ✏️ taslak

> Stok fişi listesi — STOKFISI + özel kod, işlem açıklaması, üretim.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `StokFisi_ID` | int |  |  |
| 2 | `Fatura_FID` | int | ✓ |  |
| 3 | `CariKart_FID` | int | ✓ |  |
| 4 | `Plasiyer_FID` | int | ✓ |  |
| 5 | `Fason_FID` | int | ✓ |  |
| 6 | `SevkAdres_FID` | smallint | ✓ |  |
| 7 | `DONEM` | varchar(10) | ✓ |  |
| 8 | `TARIH` | datetime | ✓ |  |
| 9 | `IRSALIYENO` | varchar(20) | ✓ |  |
| 10 | `HESAPKODU` | varchar(20) | ✓ |  |
| 11 | `BELGENO` | varchar(20) | ✓ |  |
| 12 | `KDV` | decimal(18,6) | ✓ |  |
| 13 | `MASRAF` | decimal(18,6) | ✓ |  |
| 14 | `ACIKLAMA` | varchar(100) | ✓ |  |
| 15 | `INDIRIM` | decimal(18,6) | ✓ |  |
| 16 | `TOPLAM` | decimal(18,6) | ✓ |  |
| 17 | `NETBORC` | decimal(18,6) | ✓ |  |
| 18 | `NETALACAK` | decimal(18,6) | ✓ |  |
| 19 | `ISLEMKURU` | decimal(18,6) | ✓ |  |
| 20 | `PARABIRIMI` | varchar(5) | ✓ |  |
| 21 | `CARIKURU` | decimal(18,6) | ✓ |  |
| 22 | `TLBORC` | decimal(18,6) | ✓ |  |
| 23 | `TLALACAK` | decimal(18,6) | ✓ |  |
| 24 | `DOVIZALACAK` | decimal(18,6) | ✓ |  |
| 25 | `DOVIZBORC` | decimal(18,6) | ✓ |  |
| 26 | `CARIDOVIZI` | varchar(5) | ✓ |  |
| 27 | `DRM` | varchar(2) | ✓ |  |
| 28 | `SAAT` | time | ✓ |  |
| 29 | `SATICI` | varchar(30) | ✓ |  |
| 30 | `OTV` | decimal(18,6) | ✓ |  |
| 31 | `SEVKTARIHI` | datetime | ✓ |  |
| 32 | `Depolar_FID` | int | ✓ |  |
| 33 | `HAREKETTURU` | smallint | ✓ |  |
| 34 | `ISLEMKODU` | varchar(25) | ✓ |  |
| 35 | `DONEMNO` | varchar(10) | ✓ |  |
| 36 | `ONAY` | varchar(1) | ✓ |  |
| 37 | `Depolar_FID2` | int | ✓ |  |
| 38 | `KdvDurumKodu` | varchar(20) | ✓ |  |
| 39 | `OzelKod_FID` | int | ✓ |  |
| 40 | `ToplamMiktar` | decimal(18,6) | ✓ |  |
| 41 | `ToplamReferansMiktar` | decimal(18,6) | ✓ |  |
| 42 | `GC_Tipi` | smallint | ✓ |  |
| 43 | `Muhasebe` | varchar(2) | ✓ |  |
| 44 | `ISLEMTIPI` | varchar(30) | ✓ |  |
| 45 | `OZELKOD` | varchar(50) | ✓ |  |
| 46 | `URETIMPARTINO` | varchar(20) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [OZELLIST](../tablolar/OZELLIST.md) — kolonlar: `OZELKOD, OzelList_ID`
- [STOKFISI](../tablolar/STOKFISI.md) — kolonlar: `ACIKLAMA, BELGENO, CARIDOVIZI, CARIKURU, CariKart_FID, DONEM, DONEMNO, DOVIZALACAK, DOVIZBORC, DRM, Depolar_FID, Depolar_FID2, Fason_FID, Fatura_FID, GC_Tipi, HAREKETTURU, HESAPKODU, INDIRIM, IRSALIYENO, ISLEMKODU, ISLEMKURU, KDV, KdvDurumKodu, MASRAF, Muhasebe, NETALACAK, NETBORC, ONAY, OTV, OzelKod_FID, PARABIRIMI, Plasiyer_FID, SAAT, SATICI, SEVKTARIHI, SevkAdres_FID, StokFisi_ID, TARIH, TLALACAK, TLBORC` …
- [URETIM](../tablolar/URETIM.md) — kolonlar: `CikisStokFisi_FID, GirisStokFisi_FID, PARTINO`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:11 |
| Rest·Altın | restoran | A | 2025-12-20 16:12:21 |
| Sip·V1 | siparis | A | 2025-03-10 13:40:36 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:03 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:33 |
| Topt·V8 | toptan | A | 2025-09-24 10:01:02 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:37 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:43 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:19 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:10 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:23 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 5f83e8d667)"

    ````sql
    
    
    CREATE VIEW [dbo].[View_STOKFISI]
    AS
    SELECT     StokFisi_ID, Fatura_FID, CariKart_FID, Plasiyer_FID, Fason_FID, S.SevkAdres_FID, DONEM, TARIH, IRSALIYENO, HESAPKODU, BELGENO, S.KDV, S.MASRAF, S.ACIKLAMA,
                          INDIRIM, S.TOPLAM, NETBORC, NETALACAK, ISLEMKURU, S.PARABIRIMI, CARIKURU, TLBORC, TLALACAK, DOVIZALACAK, DOVIZBORC, CARIDOVIZI, DRM,
                          SAAT, SATICI, OTV, SEVKTARIHI, S.Depolar_FID, HAREKETTURU, S.ISLEMKODU, DONEMNO, S.ONAY, Depolar_FID2, S.KdvDurumKodu, S.OzelKod_FID, ToplamMiktar,
    					  ToplamReferansMiktar, GC_Tipi, S.Muhasebe, IK.Aciklama as ISLEMTIPI,O.OZELKOD as OZELKOD, PARTINO as URETIMPARTINO
    FROM         dbo.STOKFISI S
    LEFT JOIN OZELLIST O on O.OzelList_ID = OzelKod_FID
    LEFT JOIN VerimSQL.dbo.ISLEMKODU IK on IK.ReferansAdi = S.ISLEMKODU
    LEFT JOIN URETIM U on GirisStokFisi_FID = StokFisi_ID or CikisStokFisi_FID = StokFisi_ID
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_STOKFISI.md`</small>

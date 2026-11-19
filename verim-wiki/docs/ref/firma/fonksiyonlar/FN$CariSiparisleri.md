# FN$CariSiparisleri

**Tür:** Inline Tablo Fonksiyonu · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sipariş / Teklif / Rezerv](../moduller/siparis.md) · **Belge durumu:** ✏️ taslak

> Bir carinin siparişleri ve satırları.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@cari_id` | int |  |

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `Siparis_ID` | int |  |  |
| 2 | `SevkAdres_FID` | int | ✓ |  |
| 3 | `Plasiyer_FID` | int | ✓ |  |
| 4 | `CariKart_FID` | int | ✓ |  |
| 5 | `SIPARISNO` | varchar(20) | ✓ |  |
| 6 | `ISLEMTIPI` | varchar(20) | ✓ |  |
| 7 | `TARIH` | datetime | ✓ |  |
| 8 | `DONEM` | varchar(10) | ✓ |  |
| 9 | `HESAPKODU` | varchar(20) | ✓ |  |
| 10 | `HESAPADI` | varchar(75) | ✓ |  |
| 11 | `BELGENO` | varchar(20) | ✓ |  |
| 12 | `OZELKOD` | varchar(20) | ✓ |  |
| 13 | `ACIKLAMA` | varchar(100) | ✓ |  |
| 14 | `INDIRIM` | decimal(18,6) | ✓ |  |
| 15 | `TOPLAM` | decimal(18,6) | ✓ |  |
| 16 | `NETBORC` | decimal(18,6) | ✓ |  |
| 17 | `NETALACAK` | decimal(18,6) | ✓ |  |
| 18 | `PARABIRIMI` | varchar(5) | ✓ |  |
| 19 | `ISLEMKURU` | decimal(18,6) | ✓ |  |
| 20 | `CARIKURU` | decimal(18,6) | ✓ |  |
| 21 | `TLBORC` | decimal(18,6) | ✓ |  |
| 22 | `TLALACAK` | decimal(18,6) | ✓ |  |
| 23 | `DOVIZBORC` | decimal(18,6) | ✓ |  |
| 24 | `DOVIZALACAK` | decimal(18,6) | ✓ |  |
| 25 | `CARIDOVIZI` | varchar(5) | ✓ |  |
| 26 | `KDV` | decimal(18,6) | ✓ |  |
| 27 | `KDVDAHIL` | varchar(5) | ✓ |  |
| 28 | `TESLIMTARIHI` | datetime | ✓ |  |
| 29 | `DURUMU` | varchar(15) | ✓ |  |
| 30 | `ACIKLAMA2` | varchar(100) | ✓ |  |
| 31 | `ACIKLAMA3` | varchar(100) | ✓ |  |
| 32 | `SATICIADI` | varchar(30) | ✓ |  |
| 33 | `OTV` | decimal(18,6) | ✓ |  |
| 34 | `MASRAF` | decimal(18,6) | ✓ |  |
| 35 | `TEVKIFAT_KDVSI` | decimal(18,6) | ✓ |  |
| 36 | `TEVKIFAT` | bit | ✓ |  |
| 37 | `SAAT` | time | ✓ |  |
| 38 | `OZELKOD2` | varchar(20) | ✓ |  |
| 39 | `OZELKOD3` | varchar(20) | ✓ |  |
| 40 | `VADESI` | datetime | ✓ |  |
| 41 | `ISLEMKODU` | varchar(25) | ✓ |  |
| 42 | `DONEMNO` | varchar(10) | ✓ |  |
| 43 | `URTGRUBU` | varchar(20) | ✓ |  |
| 44 | `URTOZELKODU` | varchar(20) | ✓ |  |
| 45 | `ONAY` | varchar(1) | ✓ |  |
| 46 | `DURUMKODU` | varchar(25) | ✓ |  |
| 47 | `KdvDurumKodu` | varchar(20) | ✓ |  |
| 48 | `OzelKod_FID` | int | ✓ |  |
| 49 | `OzelKod2_FID` | int | ✓ |  |
| 50 | `OzelKod3_FID` | int | ✓ |  |
| 51 | `ToplamMiktar` | decimal(18,6) | ✓ |  |
| 52 | `ToplamReferansMiktar` | decimal(18,6) | ✓ |  |
| 53 | `WebSiparis_ID` | int | ✓ |  |
| 54 | `GC_Tipi` | smallint | ✓ |  |
| 55 | `FaturaAdres_FID` | int | ✓ |  |
| 56 | `Fatura_FID` | int | ✓ |  |
| 57 | `Upt_Flg` | smallint | ✓ |  |
| 58 | `ASAMADURUMU` | varchar(30) | ✓ |  |
| 59 | `Siparis_FID` | int | ✓ |  |
| 60 | `TeklifDurumu` | bit | ✓ |  |
| 61 | `TeslimGun` | smallint | ✓ |  |
| 62 | `TedarikNo` | varchar(20) | ✓ |  |
| 63 | `Sube_FID` | int | ✓ |  |
| 64 | `BankaIslem_FID` | int | ✓ |  |
| 65 | `SabitKur` | bit | ✓ |  |
| 66 | `WebTeklif_ID` | int | ✓ |  |
| 67 | `DipIsktOrani` | decimal(18,6) | ✓ |  |
| 68 | `Tevk_Payi` | decimal(18,6) | ✓ |  |
| 69 | `Tevk_Paydasi` | decimal(18,6) | ✓ |  |
| 70 | `ARATOPLAM` | decimal(18,6) | ✓ |  |
| 71 | `WebSiparisNo` | varchar(20) | ✓ |  |
| 72 | `EkVergiler` | decimal(18,6) | ✓ |  |
| 73 | `Borc` | decimal(18,6) | ✓ |  |
| 74 | `Alacak` | decimal(18,6) | ✓ |  |
| 75 | `Rota` | varchar(30) / varchar(36) | ✓ |  |
| 76 | `Adresler_FID` | int | ✓ |  |
| 77 | `TevkifatKodu` | varchar(10) | ✓ |  |
| 78 | `Depolar_FID` | int | ✓ |  |
| 79 | `SiparisOnayi` | bit | ✓ |  |
| 79 | `Kargo_FID` | int | ✓ |  |
| 80 | `Siparis_UUID` | varchar(36) | ✓ |  |
| 81 | `MagazaMaili` | varchar(50) | ✓ |  |
| 82 | `SiparisDT_Sayisi` | int | ✓ |  |
| 83 | `SevkEdilebilir` | bit | ✓ |  |
| 84 | `SECIM` | bit | ✓ |  |
| 85 | `IadeIrsaliye_FID` | int | ✓ |  |
| 86 | `MFIndirim` | decimal(18,6) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [SIPARIS](../tablolar/SIPARIS.md) — kolonlar: `ACIKLAMA, ACIKLAMA2, ACIKLAMA3, ARATOPLAM, ASAMADURUMU, Adresler_FID, Alacak, BELGENO, BankaIslem_FID, Borc, CARIDOVIZI, CARIKURU, CariKart_FID, DONEM, DONEMNO, DOVIZALACAK, DOVIZBORC, DURUMKODU, DURUMU, Depolar_FID, DipIsktOrani, EkVergiler, FaturaAdres_FID, Fatura_FID, GC_Tipi, HESAPADI, HESAPKODU, INDIRIM, ISLEMKODU, ISLEMKURU, ISLEMTIPI, IadeIrsaliye_FID, KDV, KDVDAHIL, Kargo_FID, KdvDurumKodu, MASRAF, MFIndirim, MagazaMaili, NETALACAK` …

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-04-06 23:29:19 |
| Rest·Altın | restoran | A | 2026-11-14 17:28:43 |
| Sip·V1 | siparis | A | 2026-02-24 11:10:22 |
| Rest·V2 | restoran | A | 2026-04-04 15:52:14 |
| Mezb·V3 | mezbaha | A | 2026-02-24 23:07:52 |
| Topt·V8 | toptan | A | 2026-03-12 14:45:39 |
| eTic·Adım | eticaret | A | 2026-11-17 17:47:40 |
| eTic·DBMob | eticaret | A | 2026-11-17 17:47:54 |
| Ürt·Elitra | uretim | A | 2026-11-17 17:47:47 |
| Ürt·Zelmira | uretim | A | 2026-11-17 17:47:49 |
| Ürt·Brango | uretim | A | 2026-10-08 10:59:41 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 3f3fe7fd71)"

    ````sql
    
    
    CREATE FUNCTION [dbo].[FN$CariSiparisleri](@cari_id INT)
    RETURNS TABLE
    AS
    RETURN
    
    SELECT * FROM SIPARIS
    Where CariKart_FID=@cari_id
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FN$CariSiparisleri.md`</small>

# FN$StokLotHareketi

**Tür:** Inline Tablo Fonksiyonu · **Köken:** 🟦 Verim çekirdek · **Modül:** [Depo / Lokasyon / Sayım / Transfer / Lot / Seri](../moduller/depo.md) · **Belge durumu:** ✏️ taslak

> Bir stoğun lot hareketleri.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@gelenStokKart_ID` | int |  |

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `Lot_FID` | int | ✓ |  |
| 2 | `StokKart_FID` | int | ✓ |  |
| 3 | `Lot` | varchar(50) | ✓ |  |
| 4 | `FaturaDT_FID` | int | ✓ |  |
| 5 | `StokFisiDT_FID` | int | ✓ |  |
| 6 | `Fatura_FID` | int | ✓ |  |
| 7 | `Irsaliye_FID` | int | ✓ |  |
| 8 | `StokFisi_FID` | int | ✓ |  |
| 9 | `Adedi` | decimal(18,6) / int | ✓ |  |
| 10 | `Olcusu` | decimal(18,6) | ✓ |  |
| 11 | `ISLEMKODU` | varchar(25) | ✓ |  |
| 12 | `Depolar_FID` | int | ✓ |  |
| 13 | `LOKASYON` | varchar(25) | ✓ |  |
| 14 | `GirenAdet` | decimal(18,6) | ✓ |  |
| 15 | `CikanAdet` | decimal(18,6) | ✓ |  |
| 16 | `Uretim_FID` | int | ✓ |  |
| 17 | `UretimDT_FID` | int | ✓ |  |
| 18 | `UretimMamul_FID` | int | ✓ |  |
| 19 | `UretimLotHareket_FID` | int | ✓ |  |
| 20 | `SprLotHareket_FID` | int | ✓ |  |
| 21 | `Seviye` | tinyint | ✓ |  |
| 22 | `KarsiLotHareket_FID` | int | ✓ |  |
| 23 | `Kalite` | varchar(30) | ✓ |  |
| 24 | `Turu` | varchar(20) | ✓ |  |
| 25 | `Kimlik` | varchar(50) | ✓ |  |
| 26 | `IslemTarihi` | datetime | ✓ |  |
| 27 | `SonKullanmaTarihi` | datetime | ✓ |  |
| 28 | `KRS_KONSINYE` | decimal(18,6) | ✓ |  |
| 29 | `KonsinyeFaturaDT_FID` | int | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [LOTHAREKET](../tablolar/LOTHAREKET.md) — kolonlar: `Adedi, CikanAdet, Depolar_FID, FaturaDT_FID, Fatura_FID, GirenAdet, ISLEMKODU, Irsaliye_FID, IslemTarihi, KRS_KONSINYE, Kalite, KarsiLotHareket_FID, Kimlik, KonsinyeFaturaDT_FID, LOKASYON, Lot, Lot_FID, Olcusu, Seviye, SonKullanmaTarihi, SprLotHareket_FID, StokFisiDT_FID, StokFisi_FID, StokKart_FID, Turu, UretimDT_FID, UretimLotHareket_FID, UretimMamul_FID, Uretim_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:13 |
| Rest·Altın | restoran | A | 2026-11-14 17:28:43 |
| Sip·V1 | siparis | A | 2025-01-04 15:11:09 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:37 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:34 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | A | 2026-11-17 17:47:40 |
| eTic·DBMob | eticaret | A | 2026-11-17 17:47:54 |
| Ürt·Elitra | uretim | A | 2026-11-17 17:47:47 |
| Ürt·Zelmira | uretim | A | 2026-11-17 17:47:49 |
| Ürt·Brango | uretim | A | 2026-10-08 10:59:41 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash fc3fc325bb)"

    ````sql
    
    Create FUNCTION [FN$StokLotHareketi] (@gelenStokKart_ID INT)
    RETURNS TABLE
    AS
    RETURN
    
    SELECT      [Lot_FID]
               ,[StokKart_FID]
               ,[Lot]
               ,[FaturaDT_FID]
               ,[StokFisiDT_FID]
               ,[Fatura_FID]
               ,[Irsaliye_FID]
               ,[StokFisi_FID]
               ,[Adedi]
               ,[Olcusu]
               ,[ISLEMKODU]
               ,[Depolar_FID]
               ,[LOKASYON]
               ,[GirenAdet]
               ,[CikanAdet]
               ,[Uretim_FID]
               ,[UretimDT_FID]
               ,[UretimMamul_FID]
               ,[UretimLotHareket_FID]
               ,[SprLotHareket_FID]
               ,[Seviye]
               ,[KarsiLotHareket_FID]
               ,[Kalite]
               ,[Turu]
               ,[Kimlik]
               ,[IslemTarihi]
               ,[SonKullanmaTarihi]
               ,[KRS_KONSINYE]
               ,[KonsinyeFaturaDT_FID]
    
    FROM        dbo.LOTHAREKET
    
    Where StokKart_FID=@gelenStokKart_ID
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FN$StokLotHareketi.md`</small>

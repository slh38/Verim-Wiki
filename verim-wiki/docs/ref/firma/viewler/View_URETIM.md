# View_URETIM

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

> Çekirdek URETIM listesi (özel kod, sipariş, bant). Çekirdek tablo boş olduğu için boş döner.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `Uretim_ID` | int |  |  |
| 2 | `PARTINO` | varchar(20) | ✓ |  |
| 3 | `URETIMTARIHI` | datetime | ✓ |  |
| 4 | `ACIKLAMA` | varchar(100) | ✓ |  |
| 5 | `MAMULADI` | varchar(100) | ✓ |  |
| 6 | `StokKart_FID` | int | ✓ |  |
| 7 | `URETIMMIKTARI` | decimal(18,6) | ✓ |  |
| 8 | `BIRIMFIYATI` | decimal(18,6) | ✓ |  |
| 9 | `TOPLAM` | decimal(18,6) | ✓ |  |
| 10 | `MASRAF` | decimal(18,6) | ✓ |  |
| 11 | `KDV` | decimal(18,6) | ✓ |  |
| 12 | `NETTUTAR` | decimal(18,6) | ✓ |  |
| 13 | `RezerveStokFisi_FID` | int | ✓ |  |
| 14 | `GirisStokFisi_FID` | int | ✓ |  |
| 15 | `CikisStokFisi_FID` | int | ✓ |  |
| 16 | `KDVDAHIL` | varchar(5) | ✓ |  |
| 17 | `Depolar_FID` | smallint | ✓ |  |
| 18 | `TOPLAMMIKTAR` | decimal(18,6) | ✓ |  |
| 19 | `REFCARPAN` | decimal(18,6) | ✓ |  |
| 20 | `SiparisDT_FID` | int | ✓ |  |
| 21 | `Siparis_FID` | int | ✓ |  |
| 22 | `MAMULBARKODU` | varchar(30) | ✓ |  |
| 23 | `MAMULKODU` | varchar(30) | ✓ |  |
| 24 | `PlanNo` | varchar(50) | ✓ |  |
| 25 | `FIREMIKTARI` | decimal(18,6) | ✓ |  |
| 26 | `CARPANFIRESI` | decimal(18,6) | ✓ |  |
| 27 | `URETIMREFERANSI` | decimal(18,6) | ✓ |  |
| 28 | `BIRIMI` | varchar(10) | ✓ |  |
| 29 | `RCTKODU` | varchar(30) | ✓ |  |
| 30 | `RCTADI` | varchar(100) | ✓ |  |
| 31 | `SONASAMA` | smallint | ✓ |  |
| 32 | `BIRIMFIRE` | decimal(18,6) | ✓ |  |
| 33 | `FIREYUVARLA` | bit | ✓ |  |
| 34 | `EN` | decimal(18,6) | ✓ |  |
| 35 | `BOY` | decimal(18,6) | ✓ |  |
| 36 | `YUKSEKLIK` | decimal(18,6) | ✓ |  |
| 37 | `AGIRLIK` | decimal(18,6) | ✓ |  |
| 38 | `SECIM` | bit | ✓ |  |
| 39 | `HESAPADI` | varchar(75) | ✓ |  |
| 40 | `SIPARISNO` | varchar(20) | ✓ |  |
| 41 | `ISLEMKODU` | varchar(25) | ✓ |  |
| 42 | `TESLIMTARIHI` | datetime | ✓ |  |
| 43 | `ASAMADURUMU` | varchar(30) | ✓ |  |
| 44 | `SevkAdres_FID` | int | ✓ |  |
| 45 | `N_MAMUL` | bit | ✓ |  |
| 46 | `PARABIRIMI` | varchar(5) | ✓ |  |
| 47 | `ONAY` | varchar(1) | ✓ |  |
| 48 | `KdvDurumKodu` | varchar(20) | ✓ |  |
| 49 | `RCTCARPANI` | decimal(18,6) | ✓ |  |
| 50 | `BekleyenUretim` | decimal(19,6) | ✓ |  |
| 51 | `ONGORULENURT` | decimal(18,6) | ✓ |  |
| 52 | `URETIMFARKI` | decimal(18,6) | ✓ |  |
| 53 | `RCTMIKTARI` | decimal(18,6) | ✓ |  |
| 54 | `UretimSureci_FID` | int | ✓ |  |
| 55 | `UretimBandi_FID` | int | ✓ |  |
| 56 | `DurumKodu` | varchar(25) | ✓ |  |
| 57 | `GERCEKLESENURT` | decimal(18,6) | ✓ |  |
| 58 | `DONEM` | nvarchar(30) | ✓ |  |
| 59 | `OzelKod_FID` | int | ✓ |  |
| 60 | `PlanTarihi` | datetime | ✓ |  |
| 61 | `OZELKOD` | varchar(50) | ✓ |  |
| 62 | `UretimBandi` | varchar(50) | ✓ |  |
| 63 | `SiparisMiktari` | decimal(18,6) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [OZELLIST](../tablolar/OZELLIST.md) — kolonlar: `OZELKOD, OzelList_ID`
- [SIPARISDT](../tablolar/SIPARISDT.md) — kolonlar: `MIKTARI, SiparisDT_ID`
- [URETIM](../tablolar/URETIM.md) — kolonlar: `ACIKLAMA, AGIRLIK, ASAMADURUMU, BIRIMFIRE, BIRIMFIYATI, BIRIMI, BOY, BekleyenUretim, CARPANFIRESI, CikisStokFisi_FID, Depolar_FID, DurumKodu, EN, FIREMIKTARI, FIREYUVARLA, GERCEKLESENURT, GirisStokFisi_FID, HESAPADI, ISLEMKODU, KDV, KDVDAHIL, KdvDurumKodu, MAMULADI, MAMULBARKODU, MAMULKODU, MASRAF, NETTUTAR, N_MAMUL, ONAY, ONGORULENURT, OzelKod_FID, PARABIRIMI, PARTINO, PlanNo, PlanTarihi, RCTADI, RCTCARPANI, RCTKODU, RCTMIKTARI, REFCARPAN` …
- [URETIMBANDI](../tablolar/URETIMBANDI.md) — kolonlar: `UretimBandiAdi, UretimBandi_ID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:10 |
| Rest·Altın | restoran | A | 2025-12-20 16:12:21 |
| Sip·V1 | siparis | A | 2025-08-16 15:38:02 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:03 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:33 |
| Topt·V8 | toptan | A | 2025-09-24 10:01:02 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:37 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:43 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:19 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:10 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:23 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 71bd6c8789)"

    ````sql
    
    
    
    CREATE VIEW [dbo].[View_URETIM]
    AS
    SELECT Uretim_ID, PARTINO, URETIMTARIHI, URETIM.ACIKLAMA, MAMULADI, URETIM.StokKart_FID, URETIM.URETIMMIKTARI, BIRIMFIYATI, URETIM.TOPLAM, URETIM.MASRAF, URETIM.KDV, NETTUTAR,RezerveStokFisi_FID,
           GirisStokFisi_FID, CikisStokFisi_FID, KDVDAHIL, URETIM.Depolar_FID, TOPLAMMIKTAR, REFCARPAN, URETIM.SiparisDT_FID, URETIM.Siparis_FID, MAMULBARKODU, MAMULKODU,PlanNo,
           FIREMIKTARI, CARPANFIRESI, URETIMREFERANSI, URETIM.BIRIMI, RCTKODU, RCTADI, SONASAMA, BIRIMFIRE, FIREYUVARLA, URETIM.EN, URETIM.BOY, URETIM.YUKSEKLIK, URETIM.AGIRLIK, URETIM.SECIM,
           HESAPADI, URETIM.SIPARISNO, URETIM.ISLEMKODU, URETIM.TESLIMTARIHI, URETIM.ASAMADURUMU, SevkAdres_FID, N_MAMUL, URETIM.PARABIRIMI, ONAY, KdvDurumKodu, RCTCARPANI, BekleyenUretim,
           ONGORULENURT, URETIMFARKI, RCTMIKTARI, UretimSureci_FID,UretimBandi_FID,URETIM.DurumKodu,GERCEKLESENURT,datename(month,URETIMTARIHI) as DONEM,URETIM.OzelKod_FID,PlanTarihi,
    	   O1.OZELKOD,UretimBandiAdi as UretimBandi, Sp.MIKTARI as SiparisMiktari
    
    FROM  dbo.URETIM
    LEFT JOIN dbo.OZELLIST O1 on OzelList_ID = dbo.URETIM.OzelKod_FID
    LEFT JOIN dbo.URETIMBANDI on UretimBandi_ID = dbo.URETIM.UretimBandi_FID
    LEFT JOIN dbo.SIPARISDT Sp on SiparisDT_ID = dbo.URETIM.SiparisDT_FID
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_URETIM.md`</small>

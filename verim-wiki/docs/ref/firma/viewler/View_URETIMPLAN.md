# View_URETIMPLAN

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

> Çekirdek üretim planı listesi (boş).

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `UretimPlan_ID` 🔑 identity | int |  |  |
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
| 13 | `UretimRezerve_FID` | int | ✓ |  |
| 14 | `KDVDAHIL` | varchar(5) | ✓ |  |
| 15 | `Depolar_FID` | smallint | ✓ |  |
| 16 | `TOPLAMMIKTAR` | decimal(18,6) | ✓ |  |
| 17 | `REFCARPAN` | decimal(18,6) | ✓ |  |
| 18 | `SiparisDT_FID` | int | ✓ |  |
| 19 | `Siparis_FID` | int | ✓ |  |
| 20 | `MAMULBARKODU` | varchar(30) | ✓ |  |
| 21 | `MAMULKODU` | varchar(30) | ✓ |  |
| 22 | `FIREMIKTARI` | decimal(18,6) | ✓ |  |
| 23 | `CARPANFIRESI` | decimal(18,6) | ✓ |  |
| 24 | `URETIMREFERANSI` | decimal(18,6) | ✓ |  |
| 25 | `BIRIMI` | varchar(10) | ✓ |  |
| 26 | `RCTKODU` | varchar(30) | ✓ |  |
| 27 | `RCTADI` | varchar(100) | ✓ |  |
| 28 | `SONASAMA` | smallint | ✓ |  |
| 29 | `BIRIMFIRE` | decimal(18,6) | ✓ |  |
| 30 | `FIREYUVARLA` | bit | ✓ |  |
| 31 | `EN` | decimal(18,6) | ✓ |  |
| 32 | `BOY` | decimal(18,6) | ✓ |  |
| 33 | `YUKSEKLIK` | decimal(18,6) | ✓ |  |
| 34 | `AGIRLIK` | decimal(18,6) | ✓ |  |
| 35 | `SECIM` | bit | ✓ |  |
| 36 | `HESAPADI` | varchar(75) | ✓ |  |
| 37 | `SIPARISNO` | varchar(20) | ✓ |  |
| 38 | `ISLEMKODU` | varchar(25) | ✓ |  |
| 39 | `TESLIMTARIHI` | datetime | ✓ |  |
| 40 | `ASAMADURUMU` | varchar(30) | ✓ |  |
| 41 | `SevkAdres_FID` | int | ✓ |  |
| 42 | `N_MAMUL` | bit | ✓ |  |
| 43 | `PARABIRIMI` | varchar(5) | ✓ |  |
| 44 | `ONAY` | varchar(1) | ✓ |  |
| 45 | `KdvDurumKodu` | varchar(20) | ✓ |  |
| 46 | `RCTCARPANI` | decimal(18,6) | ✓ |  |
| 47 | `ONGORULENURT` | decimal(18,6) | ✓ |  |
| 48 | `URETIMFARKI` | decimal(18,6) | ✓ |  |
| 49 | `RCTMIKTARI` | decimal(18,6) | ✓ |  |
| 50 | `UretimSureci_FID` | int | ✓ |  |
| 51 | `UretimBandi_FID` | int | ✓ |  |
| 52 | `DurumKodu` | varchar(25) | ✓ |  |
| 53 | `GERCEKLESENURT` | decimal(18,6) | ✓ |  |
| 54 | `DONEM` | nvarchar(30) | ✓ |  |
| 55 | `OzelKod_FID` | int | ✓ |  |
| 56 | `UretimRct_FID` | int | ✓ |  |
| 57 | `Kalite` | varchar(30) | ✓ |  |
| 58 | `BaslamaSaati` | time | ✓ |  |
| 59 | `BitisTarihi` | nchar(1) | ✓ |  |
| 60 | `BitisSaati` | time | ✓ |  |
| 61 | `OngorulenSure` | varchar(20) | ✓ |  |
| 62 | `OZELKOD` | varchar(50) | ✓ |  |
| 63 | `UretimBandi` | varchar(50) | ✓ |  |
| 64 | `SiparisMiktari` | decimal(18,6) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [OZELLIST](../tablolar/OZELLIST.md) — kolonlar: `OZELKOD, OzelList_ID`
- [SIPARISDT](../tablolar/SIPARISDT.md) — kolonlar: `MIKTARI, SiparisDT_ID`
- [URETIMBANDI](../tablolar/URETIMBANDI.md) — kolonlar: `UretimBandiAdi, UretimBandi_ID`
- [URETIMPLAN](../tablolar/URETIMPLAN.md) — kolonlar: `ACIKLAMA, AGIRLIK, ASAMADURUMU, BIRIMFIRE, BIRIMFIYATI, BIRIMI, BOY, BaslamaSaati, BitisSaati, BitisTarihi, CARPANFIRESI, Depolar_FID, DurumKodu, EN, FIREMIKTARI, FIREYUVARLA, GERCEKLESENURT, HESAPADI, ISLEMKODU, KDV, KDVDAHIL, Kalite, KdvDurumKodu, MAMULADI, MAMULBARKODU, MAMULKODU, MASRAF, NETTUTAR, N_MAMUL, ONAY, ONGORULENURT, OngorulenSure, OzelKod_FID, PARABIRIMI, PARTINO, RCTADI, RCTCARPANI, RCTKODU, RCTMIKTARI, REFCARPAN` …

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:13 |
| Rest·Altın | restoran | A | 2025-12-20 16:12:22 |
| Sip·V1 | siparis | A | 2025-08-16 15:38:02 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:03 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:34 |
| Topt·V8 | toptan | A | 2025-09-24 10:01:02 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:38 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:45 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:20 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:11 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 147d421516)"

    ````sql
    
    
    
    CREATE VIEW [dbo].[View_URETIMPLAN]
    AS
    SELECT     UretimPlan_ID, PARTINO, URETIMTARIHI, URETIMPLAN.ACIKLAMA, MAMULADI, URETIMPLAN.StokKart_FID, URETIMPLAN.URETIMMIKTARI, BIRIMFIYATI, URETIMPLAN.TOPLAM, URETIMPLAN.MASRAF, URETIMPLAN.KDV, NETTUTAR,
                          UretimRezerve_FID, KDVDAHIL, URETIMPLAN.Depolar_FID, TOPLAMMIKTAR, REFCARPAN, URETIMPLAN.SiparisDT_FID, URETIMPLAN.Siparis_FID, MAMULBARKODU, MAMULKODU,
                          FIREMIKTARI, CARPANFIRESI, URETIMREFERANSI, URETIMPLAN.BIRIMI, RCTKODU, RCTADI, SONASAMA, BIRIMFIRE, FIREYUVARLA, URETIMPLAN.EN, URETIMPLAN.BOY, URETIMPLAN.YUKSEKLIK, URETIMPLAN.AGIRLIK, URETIMPLAN.SECIM,
                          HESAPADI, URETIMPLAN.SIPARISNO, URETIMPLAN.ISLEMKODU, URETIMPLAN.TESLIMTARIHI, URETIMPLAN.ASAMADURUMU, SevkAdres_FID, N_MAMUL, URETIMPLAN.PARABIRIMI, ONAY, KdvDurumKodu, RCTCARPANI,
                          ONGORULENURT, URETIMFARKI, RCTMIKTARI, UretimSureci_FID,UretimBandi_FID,URETIMPLAN.DurumKodu, GERCEKLESENURT, datename(month,URETIMTARIHI) as DONEM, OzelKod_FID, UretimRct_FID,
    					  Kalite,BaslamaSaati,BitisTarihi,BitisSaati,OngorulenSure,
                          (SELECT     OZELKOD
                           FROM          dbo.OZELLIST
                           WHERE      (OzelList_ID = dbo.URETIMPLAN.OzelKod_FID)) AS OZELKOD,
                          (SELECT     UretimBandiAdi
                           FROM          dbo.URETIMBANDI
                           WHERE      (UretimBandi_ID = dbo.URETIMPLAN.UretimBandi_FID)) AS UretimBandi,
    					   (SELECT     MIKTARI
                           FROM          dbo.SIPARISDT
                           WHERE      (SIPARISDT.SiparisDT_ID = dbo.URETIMPLAN.SiparisDT_FID)) AS SiparisMiktari
    FROM  dbo.URETIMPLAN
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_URETIMPLAN.md`</small>

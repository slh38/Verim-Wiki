# View_DEKONTISL

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

> Dekont satırları listesi.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `DekontIsl_ID` | int |  |  |
| 2 | `HESAPKODU` | varchar(20) | ✓ |  |
| 3 | `BELGENO` | varchar(10) | ✓ |  |
| 4 | `TARIH` | datetime | ✓ |  |
| 5 | `ACIKLAMA` | varchar(100) | ✓ |  |
| 6 | `BORC` | decimal(18,6) | ✓ |  |
| 7 | `ALACAK` | decimal(18,6) | ✓ |  |
| 8 | `TLALACAK` | decimal(18,6) | ✓ |  |
| 9 | `TLBORC` | decimal(18,6) | ✓ |  |
| 10 | `DOVIZBORC` | decimal(18,6) | ✓ |  |
| 11 | `DOVIZALACAK` | decimal(18,6) | ✓ |  |
| 12 | `PARABIRIMI` | varchar(5) | ✓ |  |
| 13 | `ISLEMKURU` | decimal(18,6) | ✓ |  |
| 14 | `CARIKURU` | decimal(18,6) | ✓ |  |
| 15 | `Sube_FID` | int | ✓ |  |
| 16 | `Muhasebe` | varchar(2) |  |  |
| 17 | `CARIDOVIZI` | varchar(5) | ✓ |  |
| 18 | `DekontFisi_FID` | int | ✓ |  |
| 19 | `VADESI` | datetime | ✓ |  |
| 20 | `SERINO` | varchar(20) | ✓ |  |
| 21 | `MIKTAR` | decimal(18,6) | ✓ |  |
| 22 | `BIRIMFIYAT` | decimal(18,6) | ✓ |  |
| 23 | `HESAPADI` | varchar(75) | ✓ |  |
| 24 | `FasonDT_FID` | int | ✓ |  |
| 25 | `SAAT` | time | ✓ |  |
| 26 | `MasrafKasaIslem_FID` | int | ✓ |  |
| 27 | `ISLEMKODU` | varchar(25) | ✓ |  |
| 28 | `DONEMNO` | varchar(10) | ✓ |  |
| 29 | `Plasiyer_FID` | int | ✓ |  |
| 30 | `SATICIHRKTNO` | varchar(10) | ✓ |  |
| 31 | `ONAY` | varchar(1) |  |  |
| 32 | `CariKart_FID` | int | ✓ |  |
| 33 | `OzelKod_FID` | int | ✓ |  |
| 34 | `BakiyeBorc` | decimal(18,6) | ✓ |  |
| 35 | `BakiyeAlacak` | decimal(18,6) | ✓ |  |
| 36 | `Aktarim` | varchar(1) |  |  |
| 37 | `ISLEMTIPI` | varchar(30) | ✓ |  |
| 38 | `OZELKOD` | varchar(50) | ✓ |  |
| 39 | `SATICIADI` | varchar(30) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [DEKONTISL](../tablolar/DEKONTISL.md) — kolonlar: `ACIKLAMA, ALACAK, Aktarim, BELGENO, BIRIMFIYAT, BORC, BakiyeAlacak, BakiyeBorc, CARIDOVIZI, CARIKURU, CariKart_FID, DONEMNO, DOVIZALACAK, DOVIZBORC, DekontFisi_FID, DekontIsl_ID, FasonDT_FID, HESAPADI, HESAPKODU, ISLEMKODU, ISLEMKURU, MIKTAR, MasrafKasaIslem_FID, Muhasebe, ONAY, OzelKod_FID, PARABIRIMI, Plasiyer_FID, SAAT, SATICIHRKTNO, SERINO, Sube_FID, TARIH, TLALACAK, TLBORC, VADESI`
- [OZELLIST](../tablolar/OZELLIST.md) — kolonlar: `OZELKOD, OzelList_ID`
- [PLASIYER](../tablolar/PLASIYER.md) — kolonlar: `KISAADI, Plasiyer_ID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:15 |
| Rest·Altın | restoran | A | 2025-12-20 16:12:22 |
| Sip·V1 | siparis | A | 2025-03-10 13:40:37 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:04 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:34 |
| Topt·V8 | toptan | A | 2025-09-24 10:01:02 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:39 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:46 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:21 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash f554375522)"

    ````sql
    
    
    
    
    
    
    
    CREATE VIEW [dbo].[View_DEKONTISL]
    AS
    SELECT     DekontIsl_ID, HESAPKODU, BELGENO, TARIH, DEKONTISL.ACIKLAMA, BORC, ALACAK, TLALACAK, TLBORC, DOVIZBORC, DOVIZALACAK, PARABIRIMI, ISLEMKURU, CARIKURU, Sube_FID,
    		   ISNULL(DEKONTISL.Muhasebe,'')Muhasebe, CARIDOVIZI, DekontFisi_FID, VADESI, SERINO, MIKTAR, BIRIMFIYAT, HESAPADI, FasonDT_FID, SAAT, MasrafKasaIslem_FID, DEKONTISL.ISLEMKODU,
    		   DONEMNO, Plasiyer_FID, SATICIHRKTNO, ISNULL(ONAY,'')ONAY, DEKONTISL.CariKart_FID, DEKONTISL.OzelKod_FID,BakiyeBorc,BakiyeAlacak,(CASE Aktarim WHEN 1 THEN '+' ELSE '' END) AS Aktarim,
    		   ISL.Aciklama AS ISLEMTIPI,OZELLIST.OZELKOD,PLASIYER.KISAADI as SATICIADI
    FROM         dbo.DEKONTISL
    LEFT JOIN PLASIYER ON (PLASIYER.Plasiyer_ID=DEKONTISL.Plasiyer_FID)
    LEFT JOIN VerimSQL.Dbo.ISLEMKODU ISL ON (ISL.ReferansAdi=DEKONTISL.ISLEMKODU)
    LEFT JOIN OZELLIST ON (OZELLIST.OZellist_ID=DEKONTISL.Ozelkod_FID)
    
    
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_DEKONTISL.md`</small>

# View_CEKBORDRO

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

> Çek bordroları listesi.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `CekBordro_ID` | int |  |  |
| 2 | `SERINO` | varchar(20) | ✓ |  |
| 3 | `CariKart_FID` | int | ✓ |  |
| 4 | `TARIHI` | datetime | ✓ |  |
| 5 | `OZELKOD` | varchar(20) | ✓ |  |
| 6 | `BELGENO` | varchar(20) | ✓ |  |
| 7 | `CARIDOVIZI` | varchar(5) | ✓ |  |
| 8 | `CARIKURU` | decimal(18,6) | ✓ |  |
| 9 | `TOPLAMTUTAR` | decimal(18,6) | ✓ |  |
| 10 | `KAYITSAYISI` | smallint | ✓ |  |
| 11 | `ORTALAMAVADE` | datetime | ✓ |  |
| 12 | `BORC` | decimal(18,6) | ✓ |  |
| 13 | `ALACAK` | decimal(18,6) | ✓ |  |
| 14 | `DOVIZBORC` | decimal(18,6) | ✓ |  |
| 15 | `DOVIZALACAK` | decimal(18,6) | ✓ |  |
| 16 | `TLBORC` | decimal(18,6) | ✓ |  |
| 17 | `TLALACAK` | decimal(18,6) | ✓ |  |
| 18 | `PARABIRIMI` | varchar(5) | ✓ |  |
| 19 | `ACIKLAMA` | varchar(100) | ✓ |  |
| 20 | `ISLEMKURU` | decimal(18,6) | ✓ |  |
| 21 | `ISLEMKODU` | varchar(25) | ✓ |  |
| 22 | `DONEMNO` | varchar(10) | ✓ |  |
| 23 | `Plasiyer_FID` | int | ✓ |  |
| 24 | `Muhasebe` | varchar(2) |  |  |
| 25 | `ONAY` | varchar(1) |  |  |
| 26 | `KasaKart_FID` | int | ✓ |  |
| 27 | `BankaKart_FID` | int | ✓ |  |
| 28 | `OzelKod_FID` | int | ✓ |  |
| 29 | `HESAPKODU` | varchar(50) | ✓ |  |
| 30 | `HESAPADI` | varchar(75) | ✓ |  |
| 31 | `BakiyeAlacak` | decimal(18,6) | ✓ |  |
| 32 | `BakiyeBorc` | decimal(18,6) | ✓ |  |
| 33 | `Aktarim` | varchar(1) |  |  |
| 34 | `BANKA_HESAPNO` | varchar(20) | ✓ |  |
| 35 | `BANKA_ADI` | varchar(30) | ✓ |  |
| 36 | `BANKA_HESAPADI` | varchar(50) | ✓ |  |
| 37 | `SATICIADI` | varchar(30) | ✓ |  |
| 38 | `ISLEMTIPI` | varchar(30) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [BANKAKART](../tablolar/BANKAKART.md) — kolonlar: `BANKA, BankaKart_ID, HESAPADI, HESAPNO`
- [CEKBORDRO](../tablolar/CEKBORDRO.md) — kolonlar: `ACIKLAMA, ALACAK, Aktarim, BELGENO, BORC, BakiyeAlacak, BakiyeBorc, BankaKart_FID, CARIDOVIZI, CARIKURU, CariKart_FID, CekBordro_ID, DONEMNO, DOVIZALACAK, DOVIZBORC, HESAPADI, HESAPKODU, ISLEMKODU, ISLEMKURU, KAYITSAYISI, KasaKart_FID, Muhasebe, ONAY, ORTALAMAVADE, OZELKOD, OzelKod_FID, PARABIRIMI, Plasiyer_FID, SERINO, TARIHI, TLALACAK, TLBORC, TOPLAMTUTAR`
- [PLASIYER](../tablolar/PLASIYER.md) — kolonlar: `KISAADI, Plasiyer_ID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:12 |
| Rest·Altın | restoran | A | 2021-02-26 11:46:36 |
| Sip·V1 | siparis | A | 2025-01-04 15:11:09 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:37 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:34 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:38 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:44 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:20 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:11 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:23 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 88b01ffff5)"

    ````sql
    
    
    CREATE VIEW [View_CEKBORDRO]
    AS
    SELECT     C.CekBordro_ID, C.SERINO, C.CariKart_FID, C.TARIHI, C.OZELKOD, C.BELGENO, C.CARIDOVIZI, C.CARIKURU, C.TOPLAMTUTAR,
               C.KAYITSAYISI, C.ORTALAMAVADE, C.BORC, C.ALACAK, C.DOVIZBORC, C.DOVIZALACAK, C.TLBORC, C.TLALACAK, C.PARABIRIMI, C.ACIKLAMA,
               C.ISLEMKURU, C.ISLEMKODU, C.DONEMNO, C.Plasiyer_FID, ISNULL(C.Muhasebe,'')Muhasebe, ISNULL(C.ONAY,'')ONAY, C.KasaKart_FID, C.BankaKart_FID, C.OzelKod_FID,
    		   C.HESAPKODU, C.HESAPADI,C.BakiyeAlacak,C.BakiyeBorc,(CASE Aktarim WHEN 1 THEN '+' ELSE '' END) AS Aktarim,
    		   B.HESAPNO AS BANKA_HESAPNO, B.BANKA AS BANKA_ADI, B.HESAPADI AS BANKA_HESAPADI,
               (SELECT KISAADI FROM PLASIYER Where Plasiyer_ID=C.Plasiyer_FID) SATICIADI,
    		   (SELECT     Aciklama FROM VerimSQL.dbo.ISLEMKODU WHERE VerimSQL.dbo.ISLEMKODU.ReferansAdi = C.ISLEMKODU) AS ISLEMTIPI
    FROM        dbo.CEKBORDRO C
    LEFT OUTER JOIN dbo.BANKAKART B ON C.BankaKart_FID = B.BankaKart_ID
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_CEKBORDRO.md`</small>

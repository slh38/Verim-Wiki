# View_CEKKART

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

> Çek kartları listesi (durum, devir hesabı).

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `CekKart_ID` 🔑 identity | int |  |  |
| 2 | `DURUMKODU` | varchar(25) | ✓ |  |
| 3 | `DURUMU` | varchar(30) | ✓ |  |
| 4 | `ISLEMNO` | int | ✓ |  |
| 5 | `TARIH` | datetime | ✓ |  |
| 6 | `CEKNO` | varchar(10) | ✓ |  |
| 7 | `ACIKLAMA` | varchar(100) | ✓ |  |
| 8 | `BORC` | decimal(18,6) | ✓ |  |
| 9 | `ALACAK` | decimal(18,6) | ✓ |  |
| 10 | `DOVIZBORC` | decimal(18,6) | ✓ |  |
| 11 | `DOVIZALACAK` | decimal(18,6) | ✓ |  |
| 12 | `TLBORC` | decimal(18,6) | ✓ |  |
| 13 | `TLALACAK` | decimal(18,6) | ✓ |  |
| 14 | `TANZIMTARIHI` | datetime | ✓ |  |
| 15 | `DEVIRTARIHI` | datetime | ✓ |  |
| 16 | `DEVIRHESAPKODU` | varchar(20) | ✓ |  |
| 17 | `DEVIRHESAPADI` | varchar(75) | ✓ |  |
| 18 | `BORCLUADI` | varchar(75) | ✓ |  |
| 19 | `SUBESI` | varchar(50) | ✓ |  |
| 20 | `ODEMEYERI` | varchar(50) | ✓ |  |
| 21 | `BANKAADI` | varchar(50) | ✓ |  |
| 22 | `PARABIRIMI` | varchar(5) | ✓ |  |
| 23 | `ISLEMKURU` | decimal(18,6) | ✓ |  |
| 24 | `CARIKURU` | decimal(18,6) | ✓ |  |
| 25 | `CARIDOVIZI` | varchar(5) | ✓ |  |
| 26 | `FATURANO` | int | ✓ |  |
| 27 | `SERINO` | varchar(20) | ✓ |  |
| 28 | `PROVIZYON` | decimal(18,6) | ✓ |  |
| 29 | `BankaKart_FID` | int | ✓ |  |
| 30 | `DONEMI` | varchar(11) | ✓ |  |
| 31 | `HESAPADI` | varchar(75) | ✓ |  |
| 32 | `HESAPKODU` | varchar(30) | ✓ |  |
| 33 | `DEVIR` | bit | ✓ |  |
| 34 | `BANKAHESAPNO` | varchar(50) | ✓ |  |
| 35 | `DONEMNO` | varchar(10) | ✓ |  |
| 36 | `CariKart_FID` | int | ✓ |  |
| 37 | `DEVIRHESAPNO` | int | ✓ |  |
| 38 | `ISLEMKODU` | varchar(25) | ✓ |  |
| 39 | `OzelKod_FID` | int | ✓ |  |
| 40 | `TURKODU` | varchar(25) | ✓ |  |
| 41 | `TURU` | varchar(30) | ✓ |  |
| 42 | `ISLEMTIPI` | varchar(30) | ✓ |  |
| 43 | `OZELKOD` | varchar(30) / varchar(40) / varchar(50) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [CEKKART](../tablolar/CEKKART.md) — kolonlar: `ACIKLAMA, ALACAK, BANKAADI, BANKAHESAPNO, BORC, BORCLUADI, BankaKart_FID, CARIDOVIZI, CARIKURU, CEKNO, CariKart_FID, CekKart_ID, DEVIR, DEVIRHESAPADI, DEVIRHESAPKODU, DEVIRHESAPNO, DEVIRTARIHI, DONEMI, DONEMNO, DOVIZALACAK, DOVIZBORC, DURUMKODU, FATURANO, HESAPADI, HESAPKODU, ISLEMKODU, ISLEMKURU, ISLEMNO, ODEMEYERI, OzelKod_FID, PARABIRIMI, PROVIZYON, SERINO, SUBESI, TANZIMTARIHI, TARIH, TLALACAK, TLBORC, TURKODU`
- [OZELLIST](../tablolar/OZELLIST.md) — kolonlar: `OZELKOD, OzelList_ID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:12 |
| Rest·Altın | restoran | A | 2020-08-21 13:36:18 |
| Sip·V1 | siparis | A | 2025-01-04 15:11:09 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:37 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:33 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:38 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:44 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:19 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:11 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:23 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 61a0a68a0e)"

    ````sql
    CREATE VIEW dbo.View_CEKKART
    AS
    SELECT     CekKart_ID, DURUMKODU,
                              (SELECT     Aciklama
                                FROM          VerimSQL.dbo.ISLEMKODU
                                WHERE      (ReferansAdi = dbo.CEKKART.DURUMKODU)) AS DURUMU, ISLEMNO, TARIH, CEKNO, ACIKLAMA, BORC, ALACAK, DOVIZBORC,
                          DOVIZALACAK, TLBORC, TLALACAK, TANZIMTARIHI, DEVIRTARIHI, DEVIRHESAPKODU, DEVIRHESAPADI, BORCLUADI, SUBESI, ODEMEYERI,
                          BANKAADI, PARABIRIMI, ISLEMKURU, CARIKURU, CARIDOVIZI, FATURANO, SERINO, PROVIZYON, BankaKart_FID, DONEMI, HESAPADI, HESAPKODU,
                          DEVIR, BANKAHESAPNO, DONEMNO, CariKart_FID, DEVIRHESAPNO, ISLEMKODU, OzelKod_FID, TURKODU,
                              (SELECT     Aciklama
                                FROM          VerimSQL.dbo.ISLEMKODU AS ISLEMKODU_1
                                WHERE      (ReferansAdi = dbo.CEKKART.TURKODU)) AS TURU,
                              (SELECT     Aciklama
                                FROM          VerimSQL.dbo.ISLEMKODU AS ISLEMKODU_2
                                WHERE      (ReferansAdi = dbo.CEKKART.ISLEMKODU)) AS ISLEMTIPI,
                              (SELECT     OZELKOD
                                FROM          dbo.OZELLIST
                                WHERE      (OzelList_ID = dbo.CEKKART.OzelKod_FID)) AS OZELKOD
    FROM         dbo.CEKKART
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_CEKKART.md`</small>

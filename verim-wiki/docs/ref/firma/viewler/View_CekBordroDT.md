# View_CekBordroDT

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

> Bordro satırları listesi.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `CekBordroDT_ID` | int |  |  |
| 2 | `CekBordro_FID` | int | ✓ |  |
| 3 | `ISLEMTARIHI` | datetime | ✓ |  |
| 4 | `TARIH` | datetime | ✓ |  |
| 5 | `OZELKOD` | varchar(20) | ✓ |  |
| 6 | `DURUMKODU` | varchar(25) | ✓ |  |
| 7 | `DURUMU` | varchar(20) | ✓ |  |
| 8 | `HESAPADI` | varchar(75) | ✓ |  |
| 9 | `ODEMEYERI` | varchar(20) | ✓ |  |
| 10 | `TUTARI` | decimal(18,6) | ✓ |  |
| 11 | `PARABIRIMI` | varchar(5) | ✓ |  |
| 12 | `FISNO` | varchar(20) | ✓ |  |
| 13 | `FISTURU` | varchar(30) | ✓ |  |
| 14 | `DVRHESAPKODU` | varchar(20) | ✓ |  |
| 15 | `DVRHESAPADI` | varchar(75) | ✓ |  |
| 16 | `DEVIRYERI` | varchar(30) | ✓ |  |
| 17 | `CekKart_FID` | int | ✓ |  |
| 18 | `CEKHRKNO` | int | ✓ |  |
| 19 | `DevirCariKart_FID` | int | ✓ |  |
| 20 | `DevirBankaKart_FID` | int | ✓ |  |
| 21 | `DevirKasaKart_FID` | int | ✓ |  |
| 22 | `CanDelete` | bit | ✓ |  |
| 23 | `DevirKart_FID` | int | ✓ |  |
| 24 | `IslemKodu` | varchar(25) | ✓ |  |
| 25 | `BANKAADI` | varchar(50) | ✓ |  |
| 26 | `SERINO` | varchar(20) | ✓ |  |
| 27 | `CEKNO` | varchar(10) | ✓ |  |
| 28 | `BORCLUADI` | varchar(75) | ✓ |  |
| 29 | `HESAPKODU` | varchar(30) | ✓ |  |
| 30 | `TLBORC` | decimal(18,6) | ✓ |  |
| 31 | `TLALACAK` | decimal(18,6) | ✓ |  |
| 32 | `ALACAK` | decimal(18,6) | ✓ |  |
| 33 | `BORC` | decimal(18,6) | ✓ |  |
| 34 | `CariKart_FID` | int | ✓ |  |
| 35 | `BANKAHESAPNO` | varchar(50) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [CEKBORDRODT](../tablolar/CEKBORDRODT.md) — kolonlar: `CEKHRKNO, CanDelete, CekBordroDT_ID, CekBordro_FID, CekKart_FID, DEVIRYERI, DURUMKODU, DURUMU, DVRHESAPADI, DVRHESAPKODU, DevirBankaKart_FID, DevirCariKart_FID, DevirKart_FID, DevirKasaKart_FID, FISNO, ISLEMTARIHI, IslemKodu, ODEMEYERI, OZELKOD, PARABIRIMI, TARIH, TUTARI`
- [CEKKART](../tablolar/CEKKART.md) — kolonlar: `ALACAK, BANKAADI, BANKAHESAPNO, BORC, BORCLUADI, CEKNO, CariKart_FID, CekKart_ID, HESAPADI, HESAPKODU, SERINO, TLALACAK, TLBORC`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:15 |
| Rest·Altın | restoran | A | 2020-08-21 13:36:20 |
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

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash bbb4997dd3)"

    ````sql
    
    
    
    
    CREATE VIEW dbo.[View_CekBordroDT]
    AS
    SELECT     dbo.CEKBORDRODT.CekBordroDT_ID, dbo.CEKBORDRODT.CekBordro_FID, dbo.CEKBORDRODT.ISLEMTARIHI, dbo.CEKBORDRODT.TARIH,
                          dbo.CEKBORDRODT.OZELKOD, dbo.CEKBORDRODT.DURUMKODU, dbo.CEKBORDRODT.DURUMU, dbo.CEKKART.HESAPADI,
                          dbo.CEKBORDRODT.ODEMEYERI, dbo.CEKBORDRODT.TUTARI, dbo.CEKBORDRODT.PARABIRIMI, dbo.CEKBORDRODT.FISNO, (SELECT     [VerimSQL].[dbo].[ISLEMKODU].[Aciklama]
                                FROM          [VerimSQL].[dbo].[ISLEMKODU]
                                WHERE      [VerimSQL].[dbo].[ISLEMKODU].[ReferansAdi] = [dbo].[CEKBORDRODT].[ISLEMKODU]) AS FISTURU,
                          dbo.CEKBORDRODT.DVRHESAPKODU, dbo.CEKBORDRODT.DVRHESAPADI, dbo.CEKBORDRODT.DEVIRYERI, dbo.CEKBORDRODT.CekKart_FID,
                          dbo.CEKBORDRODT.CEKHRKNO, dbo.CEKBORDRODT.DevirCariKart_FID, dbo.CEKBORDRODT.DevirBankaKart_FID, dbo.CEKBORDRODT.DevirKasaKart_FID,
                          dbo.CEKBORDRODT.CanDelete, dbo.CEKBORDRODT.DevirKart_FID, dbo.CEKBORDRODT.IslemKodu, dbo.CEKKART.BANKAADI, dbo.CEKKART.SERINO,
                          dbo.CEKKART.CEKNO, dbo.CEKKART.BORCLUADI, dbo.CEKKART.HESAPKODU, dbo.CEKKART.TLBORC, dbo.CEKKART.TLALACAK, dbo.CEKKART.ALACAK,
                          dbo.CEKKART.BORC, dbo.CEKKART.CariKart_FID,dbo.CEKKART.BANKAHESAPNO
    FROM         dbo.CEKBORDRODT INNER JOIN
                          dbo.CEKKART ON dbo.CEKBORDRODT.CekKart_FID = dbo.CEKKART.CekKart_ID
    
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_CekBordroDT.md`</small>

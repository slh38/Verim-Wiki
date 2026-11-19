# View_BANKAISLEM

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

> Banka işlemleri listesi (kart, cari, işlem türü açıklamasıyla).

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `BankaIslem_ID` 🔑 identity | int |  |  |
| 2 | `BankaKart_FID` | int | ✓ |  |
| 3 | `Fatura_FID` | int | ✓ |  |
| 4 | `KasaKart_FID` | int | ✓ |  |
| 5 | `KarsiBankaKart_FID` | int | ✓ |  |
| 6 | `KarsiBankaIslem_FID` | int | ✓ |  |
| 7 | `CariKart_FID` | int | ✓ |  |
| 8 | `Plasiyer_FID` | int | ✓ |  |
| 9 | `KasaIslem_FID` | int | ✓ |  |
| 10 | `CekKart_FID` | int | ✓ |  |
| 11 | `IslemAltKodu` | varchar(25) | ✓ |  |
| 12 | `BANKAHESAPNO` | varchar(20) | ✓ |  |
| 13 | `BANKAHESAPADI` | varchar(50) | ✓ |  |
| 14 | `CARIHESAPNO` | varchar(20) | ✓ |  |
| 15 | `TARIH` | datetime | ✓ |  |
| 16 | `SAAT` | time | ✓ |  |
| 17 | `BELGENO` | varchar(20) | ✓ |  |
| 18 | `ACIKLAMA` | varchar(100) | ✓ |  |
| 19 | `Sube_FID` | int | ✓ |  |
| 20 | `BORC` | decimal(18,6) | ✓ |  |
| 21 | `ALACAK` | decimal(18,6) | ✓ |  |
| 22 | `TLBORC` | decimal(18,6) | ✓ |  |
| 23 | `TLALACAK` | decimal(18,6) | ✓ |  |
| 24 | `DOVIZBORC` | decimal(18,6) | ✓ |  |
| 25 | `DOVIZALACAK` | decimal(18,6) | ✓ |  |
| 26 | `BankaIslem_FID` | int | ✓ |  |
| 27 | `MASRAF` | decimal(18,6) | ✓ |  |
| 28 | `IslemKodu` | varchar(25) | ✓ |  |
| 29 | `CARIKURU` | decimal(18,6) | ✓ |  |
| 30 | `CARIDOVIZI` | varchar(5) | ✓ |  |
| 31 | `ISLEMKURU` | decimal(18,6) | ✓ |  |
| 32 | `PARABIRIMI` | varchar(5) | ✓ |  |
| 33 | `SERINO` | varchar(20) | ✓ |  |
| 34 | `POSORANI` | decimal(18,6) | ✓ |  |
| 35 | `CARIHESAPADI` | varchar(75) | ✓ |  |
| 36 | `DONEMNO` | varchar(10) | ✓ |  |
| 37 | `ONAY` | varchar(1) |  |  |
| 38 | `Muhasebe` | varchar(2) |  |  |
| 39 | `CekBordro_FID` | int | ✓ |  |
| 40 | `BankaFisi_FID` | int | ✓ |  |
| 41 | `BankaKredi_FID` | int | ✓ |  |
| 42 | `BankaKrediDT_FID` | int | ✓ |  |
| 43 | `Aktarim` | varchar(1) |  |  |
| 44 | `DONEM` | nvarchar(30) | ✓ |  |
| 45 | `SATICIADI` | varchar(30) | ✓ |  |
| 46 | `OzelKod_FID` | int | ✓ |  |
| 47 | `CekBordroDT_FID` | int | ✓ |  |
| 48 | `TMP_Virman` | int | ✓ |  |
| 49 | `OZELKOD` | varchar(50) | ✓ |  |
| 50 | `ISLEMTIPI` | varchar(30) | ✓ |  |
| 51 | `BakiyeAlacak` | decimal(18,6) | ✓ |  |
| 52 | `BakiyeBorc` | decimal(18,6) | ✓ |  |
| 53 | `WebOdeme_FID` | int | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [BANKAISLEM](../tablolar/BANKAISLEM.md) — kolonlar: `ACIKLAMA, ALACAK, Aktarim, BANKAHESAPADI, BANKAHESAPNO, BELGENO, BORC, BakiyeAlacak, BakiyeBorc, BankaFisi_FID, BankaIslem_FID, BankaIslem_ID, BankaKart_FID, BankaKrediDT_FID, BankaKredi_FID, CARIDOVIZI, CARIHESAPADI, CARIHESAPNO, CARIKURU, CariKart_FID, CekBordroDT_FID, CekBordro_FID, CekKart_FID, DONEMNO, DOVIZALACAK, DOVIZBORC, Fatura_FID, ISLEMKURU, IslemAltKodu, IslemKodu, KarsiBankaIslem_FID, KarsiBankaKart_FID, KasaIslem_FID, KasaKart_FID, MASRAF, Muhasebe, ONAY, OzelKod_FID, PARABIRIMI, POSORANI` …
- [OZELLIST](../tablolar/OZELLIST.md) — kolonlar: `OZELKOD, OzelList_ID`
- [PLASIYER](../tablolar/PLASIYER.md) — kolonlar: `KISAADI, Plasiyer_ID`

## Çağırdığı prosedür / fonksiyonlar

—

## Bu nesneyi kullananlar

[View_TABLODEGKISI](../viewler/View_TABLODEGKISI.md)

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

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash a5106b908b)"

    ````sql
    
    
    
    
    
    CREATE VIEW [dbo].[View_BANKAISLEM]
    AS
    SELECT     BankaIslem_ID, BankaKart_FID, Fatura_FID, KasaKart_FID, KarsiBankaKart_FID, KarsiBankaIslem_FID, CariKart_FID, Plasiyer_FID, KasaIslem_FID, CekKart_FID,IslemAltKodu,
                          BANKAHESAPNO, BANKAHESAPADI, CARIHESAPNO, TARIH, SAAT, BELGENO, ACIKLAMA, Sube_FID, BORC, ALACAK, TLBORC, TLALACAK, DOVIZBORC, DOVIZALACAK,BankaIslem_FID,
                          MASRAF, IslemKodu, CARIKURU, CARIDOVIZI, ISLEMKURU, PARABIRIMI, SERINO, POSORANI, CARIHESAPADI, DONEMNO, ISNULL(ONAY,'')ONAY, ISNULL(Muhasebe,'')Muhasebe,
    					  CekBordro_FID,BankaFisi_FID, BankaKredi_FID,BankaKrediDT_FID, (CASE Aktarim WHEN 1 THEN '+' ELSE '' END) AS Aktarim,datename(MONTH,TARIH)DONEM,
                              (SELECT     KISAADI
                                FROM          dbo.PLASIYER
                                WHERE      (Plasiyer_ID = dbo.BANKAISLEM.Plasiyer_FID)) AS SATICIADI, OzelKod_FID, CekBordroDT_FID, TMP_Virman,
                              (SELECT     OZELKOD
                                FROM          dbo.OZELLIST AS OZELLIST
                                WHERE      (OzelList_ID = dbo.BANKAISLEM.OzelKod_FID)) AS OZELKOD,
                              (SELECT     Aciklama
                                FROM          VerimSQL.dbo.ISLEMKODU
                                WHERE      (ReferansAdi = dbo.BANKAISLEM.IslemKodu)) AS ISLEMTIPI, BakiyeAlacak, BakiyeBorc, WebOdeme_FID
    FROM         dbo.BANKAISLEM
    
    
    
    
    
    
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_BANKAISLEM.md`</small>

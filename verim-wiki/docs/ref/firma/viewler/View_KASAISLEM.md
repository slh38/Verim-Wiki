# View_KASAISLEM

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

> Kasa işlemleri listesi.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `KasaIslem_ID` | int |  |  |
| 2 | `KasaKart_FID` | int |  |  |
| 3 | `KarsiKasaIslem_FID` | int | ✓ |  |
| 4 | `KarsiKasaKart_FID` | int | ✓ |  |
| 5 | `HESAPKODU` | varchar(20) | ✓ |  |
| 6 | `HESAPADI` | varchar(75) | ✓ |  |
| 7 | `TARIH` | datetime |  |  |
| 8 | `BORC` | decimal(18,6) | ✓ |  |
| 9 | `ALACAK` | decimal(18,6) | ✓ |  |
| 10 | `BankaKart_FID` | int | ✓ |  |
| 11 | `Fatura_FID` | int | ✓ |  |
| 12 | `TaksitPlaniDT_FID` | int | ✓ |  |
| 13 | `TaksitPlani_FID` | int | ✓ |  |
| 14 | `MasrafCariKart_FID` | int | ✓ |  |
| 15 | `MasrafDekontIsl_FID` | int | ✓ |  |
| 16 | `Plasiyer_FID` | int | ✓ |  |
| 17 | `BankaIslem_FID` | int | ✓ |  |
| 18 | `CariKart_FID` | int | ✓ |  |
| 19 | `KrediCariKart_FID` | int | ✓ |  |
| 20 | `CekKart_FID` | int | ✓ |  |
| 21 | `SAAT` | time |  |  |
| 22 | `BELGENO` | varchar(10) | ✓ |  |
| 23 | `ACIKLAMA` | varchar(100) | ✓ |  |
| 24 | `TLBORC` | decimal(18,6) | ✓ |  |
| 25 | `TLALACAK` | decimal(18,6) | ✓ |  |
| 26 | `DOVIZBORC` | decimal(18,6) | ✓ |  |
| 27 | `DOVIZALACAK` | decimal(18,6) | ✓ |  |
| 28 | `PARABIRIMI` | varchar(5) | ✓ |  |
| 29 | `ISLEMKURU` | decimal(18,6) | ✓ |  |
| 30 | `CARIKURU` | decimal(18,6) | ✓ |  |
| 31 | `CARIDOVIZI` | varchar(5) | ✓ |  |
| 32 | `Muhasebe` | varchar(2) |  |  |
| 33 | `SERINO` | varchar(20) | ✓ |  |
| 34 | `KasaFisi_FID` | int | ✓ |  |
| 35 | `MASRAFCARIKODU` | varchar(30) | ✓ |  |
| 36 | `MASRAFCARIADI` | varchar(75) | ✓ |  |
| 37 | `TAHSILTUTARI` | decimal(18,6) | ✓ |  |
| 38 | `IslemKodu` | varchar(25) |  |  |
| 39 | `DONEMNO` | varchar(10) | ✓ |  |
| 40 | `SATICIADI` | varchar(30) | ✓ |  |
| 41 | `ONAY` | varchar(1) |  |  |
| 42 | `TMP_Virman` | int | ✓ |  |
| 43 | `Sube_FID` | int | ✓ |  |
| 44 | `CekBordroDT_FID` | int | ✓ |  |
| 45 | `OzelKod_FID` | int | ✓ |  |
| 46 | `BakiyeBorc` | decimal(18,6) | ✓ |  |
| 47 | `BakiyeAlacak` | decimal(18,6) | ✓ |  |
| 48 | `Cekbordro_FID` | int | ✓ |  |
| 49 | `IslemHesapPlani_FID` | int | ✓ |  |
| 50 | `Aktarim` | varchar(1) |  |  |
| 51 | `DONEM` | nvarchar(30) | ✓ |  |
| 52 | `ISLEMTIPI` | varchar(30) | ✓ |  |
| 53 | `OZELKOD` | varchar(50) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [KASAISLEM](../tablolar/KASAISLEM.md) — kolonlar: `ACIKLAMA, ALACAK, Aktarim, BELGENO, BORC, BakiyeAlacak, BakiyeBorc, BankaIslem_FID, BankaKart_FID, CARIDOVIZI, CARIKURU, CariKart_FID, CekBordroDT_FID, CekBordro_FID, CekKart_FID, DONEMNO, DOVIZALACAK, DOVIZBORC, Fatura_FID, HESAPADI, HESAPKODU, ISLEMKURU, IslemHesapPlani_FID, IslemKodu, KarsiKasaIslem_FID, KarsiKasaKart_FID, KasaFisi_FID, KasaIslem_ID, KasaKart_FID, KrediCariKart_FID, MASRAFCARIADI, MASRAFCARIKODU, MasrafCariKart_FID, MasrafDekontIsl_FID, Muhasebe, ONAY, OzelKod_FID, PARABIRIMI, Plasiyer_FID, SAAT` …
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
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:11 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:23 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash b9faad4a20)"

    ````sql
    
    
    
    CREATE VIEW [dbo].[View_KASAISLEM]
    AS
    SELECT     KasaIslem_ID, KASAISLEM.KasaKart_FID, KarsiKasaIslem_FID, KarsiKasaKart_FID, HESAPKODU, HESAPADI, TARIH, BORC, ALACAK, BankaKart_FID, Fatura_FID,
                          TaksitPlaniDT_FID, TaksitPlani_FID, MasrafCariKart_FID, MasrafDekontIsl_FID, Plasiyer_FID, BankaIslem_FID, KASAISLEM.CariKart_FID, KrediCariKart_FID,
                          CekKart_FID, SAAT, BELGENO, KASAISLEM.ACIKLAMA, TLBORC, TLALACAK, DOVIZBORC, DOVIZALACAK, PARABIRIMI, ISLEMKURU, CARIKURU, CARIDOVIZI, ISNULL(KASAISLEM.Muhasebe,'')Muhasebe,
                          SERINO, KasaFisi_FID, MASRAFCARIKODU, MASRAFCARIADI, TAHSILTUTARI, KASAISLEM.IslemKodu, DONEMNO, PLASIYER.KISAADI as SATICIADI, ISNULL(ONAY,'')ONAY, TMP_Virman, Sube_FID,
                          CekBordroDT_FID, KASAISLEM.OzelKod_FID,BakiyeBorc,BakiyeAlacak,Cekbordro_FID,IslemHesapPlani_FID,(CASE Aktarim WHEN 1 THEN '+' ELSE '' END) AS Aktarim, datename(MONTH,TARIH)DONEM,
    					  ISL.Aciklama AS ISLEMTIPI,OZELLIST.OZELKOD
    FROM         dbo.KASAISLEM
    LEFT JOIN PLASIYER ON (PLASIYER.Plasiyer_ID=KASAISLEM.Plasiyer_FID)
    LEFT JOIN VerimSQL.Dbo.ISLEMKODU ISL ON (ISL.ReferansAdi=KASAISLEM.ISLEMKODU)
    LEFT JOIN OZELLIST ON (OZELLIST.OZellist_ID=KASAISLEM.Ozelkod_FID)
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_KASAISLEM.md`</small>

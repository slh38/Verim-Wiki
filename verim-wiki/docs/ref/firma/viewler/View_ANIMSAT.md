# View_ANIMSAT

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sistem / Ayar / Yetki / Bakım SP'leri / Genel Araçlar](../moduller/sistem.md) · **Belge durumu:** ✏️ taslak

> ANIMSAT listesi; görev sahibi/ekleyen adlarını VerimSQL.KULLANICI'dan okur.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `Animsat_ID` | int |  |  |
| 2 | `BELGENO` | varchar(20) | ✓ |  |
| 3 | `GOREVNO` | varchar(20) | ✓ |  |
| 4 | `TARIH` | datetime | ✓ |  |
| 5 | `SAAT` | time | ✓ |  |
| 6 | `ANIMSATARIH` | datetime | ✓ |  |
| 7 | `ANIMSASAAT` | time | ✓ |  |
| 8 | `ANIMSATICI` | datetime | ✓ |  |
| 9 | `ANIMSAT` | bit | ✓ |  |
| 10 | `GOREVZAMANI` | datetime | ✓ |  |
| 11 | `GOREVTAMAM` | bit | ✓ |  |
| 12 | `NOTLAR` | text | ✓ |  |
| 13 | `CariKart_FID` | int | ✓ |  |
| 14 | `CARIDOVIZI` | varchar(5) | ✓ |  |
| 15 | `TUTARI` | decimal(18,6) | ✓ |  |
| 16 | `PARABIRIMI` | varchar(5) | ✓ |  |
| 17 | `TURU` | varchar(20) | ✓ |  |
| 18 | `ACIKLAMA2` | varchar(51) | ✓ |  |
| 19 | `ACIKLAMA3` | varchar(51) | ✓ |  |
| 20 | `OZELKOD` | varchar(25) | ✓ |  |
| 21 | `ACIKLAMA` | varchar(100) | ✓ |  |
| 22 | `ISLEMTURU` | varchar(25) | ✓ |  |
| 23 | `DURUMU` | varchar(20) | ✓ |  |
| 24 | `DURUMTARIHI` | datetime | ✓ |  |
| 25 | `KAYITTARIHI` | datetime | ✓ |  |
| 26 | `Kullanici_FID` | int | ✓ |  |
| 27 | `EkleyenKullanici_FID` | int | ✓ |  |
| 28 | `HESAPADI` | varchar(75) | ✓ |  |
| 29 | `TAMAMTARIHI` | datetime | ✓ |  |
| 30 | `ISLEMKODU` | varchar(25) | ✓ |  |
| 31 | `HESAPKODU` | varchar(30) | ✓ |  |
| 32 | `ONAY` | varchar(1) | ✓ |  |
| 33 | `DURUMKODU` | varchar(25) | ✓ |  |
| 34 | `SiparisDT_FID` | int | ✓ |  |
| 35 | `OzelKod_FID` | int | ✓ |  |
| 36 | `OzelKod2_FID` | int | ✓ |  |
| 37 | `OzelKod3_FID` | int | ✓ |  |
| 38 | `Grubu_FID` | int | ✓ |  |
| 39 | `Fatura_FID` | int | ✓ |  |
| 40 | `SahibiKullanici_FID` | int | ✓ |  |
| 41 | `Okundu` | bit | ✓ |  |
| 42 | `OZELKOD_1` | varchar(50) | ✓ |  |
| 43 | `OZELKOD_2` | varchar(50) | ✓ |  |
| 44 | `EKLEYEN` | varchar(20) | ✓ |  |
| 45 | `SAHIBI` | varchar(20) | ✓ |  |
| 46 | `GRUBU` | varchar(50) | ✓ |  |
| 47 | `GOREVSAHIBI` | varchar(20) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [ANIMSAT](../tablolar/ANIMSAT.md) — kolonlar: `ACIKLAMA, ACIKLAMA2, ACIKLAMA3, ANIMSASAAT, ANIMSAT, ANIMSATARIH, ANIMSATICI, Animsat_ID, BELGENO, CARIDOVIZI, CariKart_FID, DURUMKODU, DURUMTARIHI, DURUMU, EkleyenKullanici_FID, Fatura_FID, GOREVNO, GOREVTAMAM, GOREVZAMANI, Grubu_FID, HESAPADI, HESAPKODU, ISLEMKODU, ISLEMTURU, KAYITTARIHI, Kullanici_FID, NOTLAR, ONAY, OZELKOD, Okundu, OzelKod2_FID, OzelKod3_FID, OzelKod_FID, PARABIRIMI, SAAT, SahibiKullanici_FID, SiparisDT_FID, TAMAMTARIHI, TARIH, TURU` …
- [OZELLIST](../tablolar/OZELLIST.md) — kolonlar: `OZELKOD, OzelList_ID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:17 |
| Rest·Altın | restoran | A | 2025-12-20 16:12:22 |
| Sip·V1 | siparis | A | 2025-03-10 13:40:38 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:04 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:35 |
| Topt·V8 | toptan | A | 2025-09-24 10:01:02 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:40 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:48 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:21 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:13 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:24 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 2f0bdd11b5)"

    ````sql
    
    
    
    CREATE VIEW [dbo].[View_ANIMSAT]
    AS
    SELECT A.[Animsat_ID]
    	  ,CASE WHEN A.[BELGENO] is null THEN '' ELSE A.[BELGENO] END AS BELGENO
          ,A.[GOREVNO]
          ,A.[TARIH]
          ,A.[SAAT]
          ,A.[ANIMSATARIH]
          ,A.[ANIMSASAAT]
          ,A.[ANIMSATICI]
          ,A.[ANIMSAT]
          ,A.[GOREVZAMANI]
          ,A.[GOREVTAMAM]
          ,A.[NOTLAR]
          ,A.[CariKart_FID]
          ,A.[CARIDOVIZI]
          ,A.[TUTARI]
          ,A.[PARABIRIMI]
          ,A.[TURU]
          ,A.[ACIKLAMA2]
          ,A.[ACIKLAMA3]
          ,A.[OZELKOD]
          ,A.[ACIKLAMA]
          ,A.[ISLEMTURU]
          ,A.[DURUMU]
          ,A.[DURUMTARIHI]
          ,A.[KAYITTARIHI]
          ,A.[Kullanici_FID]
          ,A.[EkleyenKullanici_FID]
          ,A.[HESAPADI]
          ,A.[TAMAMTARIHI]
          ,A.[ISLEMKODU]
          ,A.[HESAPKODU]
          ,A.[ONAY]
          ,A.[DURUMKODU]
          ,A.[SiparisDT_FID]
          ,A.[OzelKod_FID]
          ,A.[OzelKod2_FID]
          ,A.[OzelKod3_FID]
          ,A.[Grubu_FID]
          ,A.[Fatura_FID]
          ,A.[SahibiKullanici_FID]
          ,A.[Okundu],Ozel1.OZELKOD as OZELKOD_1, Ozel2.OZELKOD as OZELKOD_2, K1.KULLANICI as EKLEYEN, K2.KULLANICI as SAHIBI,Grup.OZELKOD as GRUBU,
    	   K2.KULLANICI as GOREVSAHIBI
    FROM            dbo.ANIMSAT A
    
    LEFT JOIN OZELLIST Ozel1
    ON Ozel1.OzelList_ID = OzelKod_FID
    
    LEFT JOIN OZELLIST Ozel2
    ON Ozel2.OzelList_ID = OzelKod2_FID
    
    LEFT JOIN OZELLIST Grup
    ON Grup.OzelList_ID = Grubu_FID
    
    LEFT JOIN VerimSQL.dbo.KULLANICI K1
    ON K1.Kullanici_ID = A.Kullanici_FID
    
    LEFT JOIN VerimSQL.dbo.KULLANICI K2
    ON K2.Kullanici_ID = A.SahibiKullanici_FID
    
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_ANIMSAT.md`</small>

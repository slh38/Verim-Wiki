# View_MUHFISI

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Muhasebe / e-Defter / Bilanço](../moduller/muhasebe.md) · **Belge durumu:** ✏️ taslak

> MUHFISI listesi: işlem kodu açıklaması (VerimSQL.ISLEMKODU), özel kod, kaynak belge türü adı ve 'YYYY-A' dönem metni ile.

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `MuhFisi_ID` | int |  |  |
| 2 | `ISLEMKODU` | varchar(25) | ✓ |  |
| 3 | `ISLEMTIPI` | varchar(30) | ✓ |  |
| 4 | `SERINO` | varchar(10) | ✓ |  |
| 5 | `TARIH` | datetime | ✓ |  |
| 6 | `BELGENO` | varchar(20) | ✓ |  |
| 7 | `ONAY` | varchar(1) | ✓ |  |
| 8 | `YEVMIYENO` | int | ✓ |  |
| 9 | `OzelKod_FID` | int | ✓ |  |
| 10 | `BORC` | decimal(18,6) | ✓ |  |
| 11 | `ALACAK` | decimal(18,6) | ✓ |  |
| 12 | `ACIKLAMA` | varchar(100) | ✓ |  |
| 13 | `OZELKOD` | varchar(40) / varchar(50) | ✓ |  |
| 14 | `BelgeIslemKuru` | decimal(18,6) | ✓ |  |
| 15 | `BelgeParaBirimi` | varchar(10) | ✓ |  |
| 16 | `BelgeIslemKodu` | varchar(20) | ✓ |  |
| 17 | `Belge_FID` | int | ✓ |  |
| 18 | `BelgeIslemTipi` | varchar(30) | ✓ |  |
| 19 | `Donem` | varchar(8) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [MUHFISI](../tablolar/MUHFISI.md) — kolonlar: `ACIKLAMA, ALACAK, BELGENO, BORC, BelgeIslemKodu, BelgeIslemKuru, BelgeParaBirimi, Belge_FID, ISLEMKODU, MuhFisi_ID, ONAY, OzelKod_FID, SERINO, TARIH, YEVMIYENO`
- [OZELLIST](../tablolar/OZELLIST.md) — kolonlar: `OZELKOD, OzelList_ID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:12 |
| Rest·Altın | restoran | A | 2023-01-07 17:17:08 |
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

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash bc4d9923d3)"

    ````sql
    
    
    
    CREATE VIEW [View_MUHFISI]
    AS
    SELECT     dbo.MUHFISI.MuhFisi_ID, dbo.MUHFISI.ISLEMKODU,(SELECT     Aciklama
                                FROM          VerimSQL.dbo.ISLEMKODU
                                WHERE      (ReferansAdi = dbo.MUHFISI.ISLEMKODU)) AS ISLEMTIPI,
    							 dbo.MUHFISI.SERINO, dbo.MUHFISI.TARIH, dbo.MUHFISI.BELGENO, dbo.MUHFISI.ONAY, dbo.MUHFISI.YEVMIYENO, dbo.MUHFISI.OzelKod_FID, dbo.MUHFISI.BORC,
                           dbo.MUHFISI.ALACAK, dbo.MUHFISI.ACIKLAMA, dbo.OZELLIST.OZELKOD,dbo.MUHFISI.BelgeIslemKuru,dbo.MUHFISI.BelgeParaBirimi,dbo.MUHFISI.BelgeIslemKodu,Belge_FID,
    					   ISLEMADI.Aciklama as BelgeIslemTipi,Convert(varchar(5),YEAR(TARIH)) + '-' + Convert(varchar(2),MONTH(TARIH))Donem
    FROM         dbo.MUHFISI
    	LEFT OUTER JOIN dbo.OZELLIST
    	ON dbo.MUHFISI.OzelKod_FID = dbo.OZELLIST.OzelList_ID
    	LEFT JOIN VerimSQL.dbo.ISLEMKODU ISLEMADI
    	ON ISLEMADI.ReferansAdi = dbo.MUHFISI.BelgeIslemKodu
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_MUHFISI.md`</small>

# View_BANKAKART

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

> Banka kartları listesi (bakiye ile).

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `BankaKart_ID` | int |  |  |
| 2 | `HESAPNO` | varchar(20) | ✓ |  |
| 3 | `BANKA` | varchar(30) | ✓ |  |
| 4 | `HESAPADI` | varchar(50) | ✓ |  |
| 5 | `PARABIRIMI` | varchar(5) | ✓ |  |
| 6 | `ACIKLAMA` | varchar(50) | ✓ |  |
| 7 | `SUBESI` | varchar(30) | ✓ |  |
| 8 | `ILGILI` | varchar(50) | ✓ |  |
| 9 | `TELEFON` | varchar(16) | ✓ |  |
| 10 | `ADRESI` | varchar(60) | ✓ |  |
| 11 | `POSORANI` | decimal(18,6) | ✓ |  |
| 12 | `IBANNO` | varchar(50) | ✓ |  |
| 13 | `ALACAK` | decimal(18,6) | ✓ |  |
| 14 | `BORC` | decimal(18,6) | ✓ |  |
| 15 | `BAKIYE` | decimal(19,6) | ✓ |  |
| 16 | `HESAPTIPI` | varchar(30) | ✓ |  |
| 17 | `DurumKodu` | varchar(25) | ✓ |  |
| 18 | `KrediLimiti` | decimal(18,6) | ✓ |  |
| 19 | `KullanilabilirBakiye` | decimal(20,6) | ✓ |  |
| 20 | `VadeTarihi` | datetime | ✓ |  |
| 21 | `OZELKOD` | varchar(50) | ✓ |  |
| 22 | `BAKIYEBORC` | decimal(19,6) | ✓ |  |
| 23 | `BAKIYEALACAK` | decimal(21,6) | ✓ |  |
| 24 | `POSVAR` | varchar(1) |  |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [BANKAKART](../tablolar/BANKAKART.md) — kolonlar: `ACIKLAMA, ADRESI, ALACAK, BAKIYE, BANKA, BORC, BankaKart_ID, DurumKodu, HESAPADI, HESAPNO, IBANNO, ILGILI, IslemKodu, KrediLimiti, KullanilabilirBakiye, OzelKod_FID, PARABIRIMI, POSORANI, POSVAR, SUBESI, TELEFON, VadeTarihi`
- [OZELLIST](../tablolar/OZELLIST.md) — kolonlar: `OZELKOD, OzelList_ID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:12 |
| Rest·Altın | restoran | A | 2025-12-20 16:12:22 |
| Sip·V1 | siparis | A | 2026-07-11 11:58:36 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:03 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:34 |
| Topt·V8 | toptan | A | 2025-09-24 10:01:02 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:38 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:44 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:20 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:11 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:23 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 08512e15a7)"

    ````sql
    
    
    CREATE VIEW [dbo].[View_BANKAKART]
    AS
    SELECT     BankaKart_ID, HESAPNO, BANKA, HESAPADI, PARABIRIMI, BANKAKART.ACIKLAMA, SUBESI, ILGILI, TELEFON, ADRESI, POSORANI,
    IBANNO, ALACAK, BORC, BAKIYE,ISLEM.Aciklama AS HESAPTIPI,DurumKodu,BANKAKART.KrediLimiti,KullanilabilirBakiye,VadeTarihi,
    (Select OZELKOD From OZELLIST Where OzelList_ID = OzelKod_FID) as OZELKOD,CASE WHEN BAKIYE>0 THEN BAKIYE END as BAKIYEBORC,
    CASE WHEN BAKIYE<0 THEN BAKIYE*(-1) END as BAKIYEALACAK,(CASE POSVAR WHEN 1 THEN '+' ELSE '' END)POSVAR
    FROM         dbo.BANKAKART
    LEFT JOIN VerimSQL.dbo.ISLEMKODU ISLEM
    ON ISLEM.ReferansAdi = BANKAKART.IslemKodu
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/View_BANKAKART.md`</small>

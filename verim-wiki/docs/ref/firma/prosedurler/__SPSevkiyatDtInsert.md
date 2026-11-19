# __SPSevkiyatDtInsert

**Tür:** Stored Procedure · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Sevkiyat / Ürün Toplama / Kargo / Rota](../moduller/sevkiyat.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Sevkiyat satırı ekler.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@SPSevkiyat_FID` | int |  |
| 2 | `@SevkiyatBarkod_FID` | int |  |
| 3 | `@SiparisDT_FID` | int |  |
| 4 | `@StokKart_FID` | int |  |
| 5 | `@Kullanici_ID` | int |  |
| 6 | `@SevkBarkod` | varchar(50) |  |
| 7 | `@Tarih` | datetime |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

- [SPSEVKIYATDT](../tablolar/SPSEVKIYATDT.md) — kolonlar: `Kullanici_ID, SPSevkiyat_FID, SevkBarkod, SevkiyatBarkod_FID, SiparisDT_FID, StokKart_FID, Tarih`

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:38:33 |
| Rest·Altın | restoran | A | 2026-11-04 17:02:05 |
| Sip·V1 | siparis | A | 2026-10-13 12:32:26 |
| Rest·V2 | restoran | A | 2026-10-13 12:32:47 |
| Mezb·V3 | mezbaha | A | 2026-11-13 08:52:12 |
| Topt·V8 | toptan | A | 2026-08-25 12:02:05 |
| eTic·Adım | eticaret | A | 2026-10-31 10:03:48 |
| eTic·DBMob | eticaret | A | 2026-08-24 13:41:23 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:09:57 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:35:44 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash cc9a44a56f)"

    ````sql
    CREATE PROCEDURE [dbo].[__SPSevkiyatDtInsert]
    	@SPSevkiyat_FID int,
    	@SevkiyatBarkod_FID int,
    	@SiparisDT_FID int,
    	@StokKart_FID int,
    	@Kullanici_ID int,
    	@SevkBarkod varchar(50),
    	@Tarih datetime
    AS
    BEGIN
    	SET NOCOUNT ON;
    	insert into SPSEVKIYATDT (SPSevkiyat_FID, SevkiyatBarkod_FID, SiparisDT_FID, StokKart_FID, Kullanici_ID, SevkBarkod, Tarih)values(@SPSevkiyat_FID, @SevkiyatBarkod_FID, @SiparisDT_FID, @StokKart_FID, @Kullanici_ID, @SevkBarkod, @Tarih)
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__SPSevkiyatDtInsert.md`</small>

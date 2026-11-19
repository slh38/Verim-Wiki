# FN$SonSatisFiyati

**Tür:** Tablo Fonksiyonu · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Bir stoğun son satış fiyatı ve tarihi (FT_Satis, FT_Ihracat, FT_SatisIK).

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@StokKart_ID` | int |  |

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `SonSatisFiyati` | decimal(18,6) | ✓ |  |
| 2 | `SonIslemTarihi` | datetime | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [FATURADT](../tablolar/FATURADT.md) — kolonlar: `DVZBIRIMFIYAT, FaturaDT_ID, ISLEMKODU, ISLEMTARIHI, StokKart_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Bu nesneyi kullananlar

[SP$FaturaAfterInsertTriggerYerine](../prosedurler/SP$FaturaAfterInsertTriggerYerine.md), [TGR_FaturaDT_After_Delete](../triggerlar/TGR_FaturaDT_After_Delete.md), [TGR_FaturaDT_After_Update](../triggerlar/TGR_FaturaDT_After_Update.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:11 |
| Rest·Altın | restoran | A | 2023-01-07 17:17:08 |
| Sip·V1 | siparis | A | 2025-01-04 15:11:10 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:38 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:33 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | A | 2026-01-05 23:59:37 |
| eTic·DBMob | eticaret | A | 2026-01-01 10:53:43 |
| Ürt·Elitra | uretim | A | 2026-01-05 08:08:19 |
| Ürt·Zelmira | uretim | A | 2026-01-05 11:06:11 |
| Ürt·Brango | uretim | A | 2026-01-05 10:45:23 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash 8913d2e0c2)"

    ````sql
    
    CREATE FUNCTION [FN$SonSatisFiyati]
    (
    	@StokKart_ID int
    )
    RETURNS  @table_variable TABLE (SonSatisFiyati DECIMAL(18,6), SonIslemTarihi DateTime) AS
    
    BEGIN
    	DECLARE @SonSatis DECIMAL(18,6),
    			@SonTarih DateTime
    
    
    	SELECT Top(1) @SonSatis = DVZBIRIMFIYAT, @SonTarih = ISLEMTARIHI
    	From FATURADT
    	Where StokKart_FID = @StokKart_ID and (ISLEMKODU ='FT_Satis' or ISLEMKODU ='FT_Ihracat' or ISLEMKODU ='FT_SatisIK')
    	Order by ISLEMTARIHI DESC,FaturaDT_ID DESC
    
    	INSERT INTO  @table_variable VALUES(@SonSatis, @SonTarih)
    RETURN
    
    END
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FN$SonSatisFiyati.md`</small>

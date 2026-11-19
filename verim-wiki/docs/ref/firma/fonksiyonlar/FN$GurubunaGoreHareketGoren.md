# FN$GurubunaGoreHareketGoren

**Tür:** Inline Tablo Fonksiyonu · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Tarih aralığında belirli stok grubunda ve depoda satışı olan stoklar ve satış miktarları.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@TARIH1` | datetime |  |
| 2 | `@TARIH2` | datetime |  |
| 3 | `@GRUBU` | nvarchar(30) |  |
| 4 | `@DEPOLAR_FID` | int |  |

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `StokKart_FID` | int | ✓ |  |
| 2 | `Satis_Miktar` | decimal(38,6) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [OZELLIST](../tablolar/OZELLIST.md) — kolonlar: `OZELKOD, OzelList_ID, TURU`
- [STOKKART](../tablolar/STOKKART.md) — kolonlar: `StokGrubu_FID, StokKart_ID`
- [View_STOKHAREKETLERI_KISA](../viewler/View_STOKHAREKETLERI_KISA.md) — kolonlar: `CIKANMIKTAR, ISLEMKODU, ISLEMTARIHI, StokKart_FID`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:15 |
| Rest·Altın | restoran | A | 2026-11-14 17:28:43 |
| Sip·V1 | siparis | A | 2025-01-04 15:11:11 |
| Rest·V2 | restoran | A | 2022-05-09 09:39:38 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:34 |
| Topt·V8 | toptan | A | 2024-01-02 15:46:55 |
| eTic·Adım | eticaret | A | 2026-11-17 17:47:40 |
| eTic·DBMob | eticaret | A | 2026-11-17 17:47:54 |
| Ürt·Elitra | uretim | A | 2026-11-17 17:47:47 |
| Ürt·Zelmira | uretim | A | 2026-11-17 17:47:49 |
| Ürt·Brango | uretim | A | 2026-10-08 10:59:41 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash d3e27b5aa7)"

    ````sql
    
    
    
    
    
    create FUNCTION [FN$GurubunaGoreHareketGoren](@TARIH1 as datetime,@TARIH2 AS datetime,@GRUBU as nvarchar(30),@DEPOLAR_FID as Int)
    RETURNS TABLE
    as
    RETURN
    
    Select StokKart_FID,sum(CIKANMIKTAR)Satis_Miktar
    from View_STOKHAREKETLERI_KISA SH
    where StokKart_FID in (select StokKart_ID from STOKKART where StokGrubu_FID =
    (select top(1) OzelList_ID from OZELLIST where OZELKOD  = @GRUBU and TURU = 'Stokkart_StokGrubu_FID')
    ) and SH.ISLEMKODU = 'FT_Satis'
    and ISLEMTARIHI between @TARIH1 and @TARIH2
    group by StokKart_FID
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FN$GurubunaGoreHareketGoren.md`</small>

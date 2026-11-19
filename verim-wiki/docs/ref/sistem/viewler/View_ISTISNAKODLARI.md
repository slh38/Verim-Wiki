# View_ISTISNAKODLARI

**Tür:** View · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> Tam istisna, kısmi istisna ve ÖTV istisna kodlarını tek listede birleştirir (kod, ad, 'kod - ad', tip).

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `Kodu` | varchar(10) | ✓ |  |
| 2 | `Adi` | varchar(750) | ✓ |  |
| 3 | `KoduAdi` | varchar(763) | ✓ |  |
| 4 | `Tip` | varchar(1) |  |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

- [KISMIISTISNAKODU](../tablolar/KISMIISTISNAKODU.md) — kolonlar: `Adi, Kodu`
- [OTVISTISNAKODU](../tablolar/OTVISTISNAKODU.md) — kolonlar: `Adi, Kodu`
- [TAMISTISNAKODU](../tablolar/TAMISTISNAKODU.md) — kolonlar: `Adi, Kodu`

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | A | 2016-01-01 07:34:05 |
| SQL·test | sistem | A | 2020-08-21 13:56:31 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — SQL·tipis, SQL·test  (hash a51f4b424f)"

    ````sql
    
    
    
    CREATE VIEW [View_ISTISNAKODLARI]
    AS
    SELECT dbo.KISMIISTISNAKODU.Kodu, dbo.KISMIISTISNAKODU.Adi,(Kodu + ' - ' + Adi) As KoduAdi,'K' as Tip
    FROM         dbo.KISMIISTISNAKODU
    UNION
    SELECT dbo.TAMISTISNAKODU.Kodu, dbo.TAMISTISNAKODU.Adi,(Kodu + ' - ' + Adi),'T'
    FROM                      dbo.TAMISTISNAKODU
    UNION
    SELECT dbo.OTVISTISNAKODU.Kodu, dbo.OTVISTISNAKODU.Adi,(Kodu + ' - ' + Adi),'O'
    FROM                      dbo.OTVISTISNAKODU
    
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/View_ISTISNAKODLARI.md`</small>

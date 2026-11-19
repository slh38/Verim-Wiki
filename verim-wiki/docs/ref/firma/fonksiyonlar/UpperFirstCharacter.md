# UpperFirstCharacter

**Tür:** Skaler Fonksiyon · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sistem / Ayar / Yetki / Bakım SP'leri / Genel Araçlar](../moduller/sistem.md) · **Belge durumu:** ✏️ taslak

> Kelimelerin ilk harfini büyütür.

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 0 | `(dönüş)` | nvarchar(500) | OUTPUT |
| 1 | `@word` | nvarchar(500) |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-01-01 09:00:13 |
| Rest·Altın | restoran | A | 2026-11-14 17:28:43 |
| Sip·V1 | siparis | A | 2025-03-10 13:40:36 |
| Rest·V2 | restoran | A | 2025-11-20 16:08:03 |
| Mezb·V3 | mezbaha | A | 2026-01-02 11:35:34 |
| Topt·V8 | toptan | A | 2025-09-24 10:01:02 |
| eTic·Adım | eticaret | A | 2026-11-17 17:47:40 |
| eTic·DBMob | eticaret | A | 2026-11-17 17:47:54 |
| Ürt·Elitra | uretim | A | 2026-11-17 17:47:47 |
| Ürt·Zelmira | uretim | A | 2026-11-17 17:47:49 |
| Ürt·Brango | uretim | A | 2026-10-08 10:59:41 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Zelmira, Ürt·Brango  (hash abcc2b705d)"

    ````sql
    
    
    CREATE FUNCTION [dbo].[UpperFirstCharacter](@word nvarchar(500))
    RETURNS nvarchar(500)
    
    AS
    
    BEGIN
    RETURN stuff((
    
    select ' '+upper(left(T3.V, 1)) + lower(stuff(T3.V, 1, 1, ''))
    from (select cast(replace((select @Word as '*' for xml path('')), ' ', '<X/>') as xml).query('.')) as T1(X)
    cross apply T1.X.nodes('text()') as T2(X)
    cross apply (select T2.X.value('.', 'varchar(30)')) as T3(V)
    for xml path(''), type
    ).value('text()[1]', 'varchar(100)'), 1, 1, '');
    
    END
    
    
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/UpperFirstCharacter.md`</small>

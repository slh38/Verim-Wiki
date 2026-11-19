# STRING_SPLIT_2014

**Tür:** Tablo Fonksiyonu · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sistem / Ayar / Yetki / Bakım SP'leri / Genel Araçlar](../moduller/sistem.md) · **Belge durumu:** ✏️ taslak

> SQL 2014 için STRING_SPLIT yerine geçen tablo fonksiyonu (virgülle böler).

## Parametreler

| # | Ad | Tip | Çıkış |
|---|---|---|---|
| 1 | `@String` | nvarchar(max) |  |
| 2 | `@Delimiter` | nchar(1) |  |

## Kolonlar

| # | Kolon | Tip | Null | Açıklama |
|---|---|---|---|---|
| 1 | `value` | nvarchar(max) | ✓ |  |

## Yazdığı tablolar (INSERT / UPDATE / DELETE)

—

## Okuduğu tablolar / view'lar

—

## Çağırdığı prosedür / fonksiyonlar

—

## Veritabanlarındaki durumu

| Kaynak | Sektör | Tanım sürümü | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | A | 2026-10-20 07:34:52 |
| Rest·Altın | restoran | A | 2026-09-08 15:38:34 |
| Sip·V1 | siparis | A | 2026-08-25 12:11:28 |
| Rest·V2 | restoran | A | 2026-10-05 18:22:18 |
| Mezb·V3 | mezbaha | A | 2026-08-17 15:52:35 |
| Topt·V8 | toptan | A | 2026-08-17 15:53:00 |
| eTic·Adım | eticaret | A | 2026-09-11 16:50:43 |
| eTic·DBMob | eticaret | A | 2026-08-24 14:51:38 |
| Ürt·Elitra | uretim | A | 2026-09-22 10:04:41 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | A | 2026-10-06 23:33:05 |

## SQL tanımı { data-search-exclude }

???+ note "Sürüm A — eTic·V21, Rest·Altın, Sip·V1, Rest·V2, Mezb·V3, Topt·V8, eTic·Adım, eTic·DBMob, Ürt·Elitra, Ürt·Brango  (hash 33e7783143)"

    ````sql
    CREATE FUNCTION dbo.STRING_SPLIT_2014
    (
        @String NVARCHAR(MAX),
        @Delimiter NCHAR(1)
    )
    RETURNS @Result TABLE
    (
        value NVARCHAR(MAX)
    )
    AS
    BEGIN
        DECLARE @XML XML;
    
        SET @XML = CAST(
            '<x>' +
            REPLACE(
                (SELECT @String FOR XML PATH('')),
                @Delimiter,
                '</x><x>'
            ) +
            '</x>'
            AS XML
        );
    
        INSERT INTO @Result (value)
        SELECT T.c.value('.', 'NVARCHAR(MAX)')
        FROM @XML.nodes('/x') AS T(c);
    
        RETURN;
    END
    ````

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/STRING_SPLIT_2014.md`</small>

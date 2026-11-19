# RAPORDEGISKENDEGER

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> Rapor değişkeni kayıtlı değerleri. Yalnız testte, boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `RaporDegiskenDeger_ID` 🔑 identity | int |  |  | – |  |
| 2 | `Raporlar_FID` | int | ✓ | → [RAPORLAR](../tablolar/RAPORLAR.md) _(ad kuralından tahmin)_ | – |  |
| 3 | `DegiskenAdi` | varchar(30) | ✓ |  | – |  |
| 4 | `Degeri` | varchar(100) | ✓ |  | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Raporlar_FID` → [RAPORLAR](../tablolar/RAPORLAR.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["RAPORDEGISKENDEGER"] -->|Raporlar_FID| n1["RAPORLAR"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__RAPORDEGISKENDEGER | CLUSTERED | ✓ | ✓ | RaporDegiskenDeger_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | **yok** | |
| SQL·test | sistem | 0 | 2026-10-05 18:16:57 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/RAPORDEGISKENDEGER.md`</small>

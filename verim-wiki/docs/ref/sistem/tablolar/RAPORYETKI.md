# RAPORYETKI

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> Kullanıcı × rapor yetkisi. Boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `RaporYetki_ID` 🔑 identity | int |  |  |  |  |
| 2 | `Firma_FID` | int | ✓ | → [FIRMA](../tablolar/FIRMA.md) _(ad kuralından tahmin)_ |  |  |
| 3 | `Kullanici_FID` | int | ✓ | → [KULLANICI](../tablolar/KULLANICI.md) _(ad kuralından tahmin)_ |  |  |
| 4 | `RaporAdi` | varchar(50) | ✓ |  |  |  |
| 5 | `DosyaAdi` | varchar(50) | ✓ |  |  |  |
| 6 | `KlasorAdi` | varchar(50) | ✓ |  |  |  |
| 7 | `Yetki` | bit | ✓ |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Firma_FID` → [FIRMA](../tablolar/FIRMA.md) _(ad kuralından tahmin)_
- `Kullanici_FID` → [KULLANICI](../tablolar/KULLANICI.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["RAPORYETKI"] -->|Firma_FID| n1["FIRMA"]
    n0["RAPORYETKI"] -->|Kullanici_FID| n2["KULLANICI"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_RAPORYETKI | CLUSTERED | ✓ | ✓ | RaporYetki_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 0 | 2023-12-31 17:35:22 |
| SQL·test | sistem | 0 | 2023-06-09 10:09:55 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/RAPORYETKI.md`</small>

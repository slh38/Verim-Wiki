# BOSOLAMAZ

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> Firma/kullanıcı bazında zorunlu alan tanımları (tablo, alan, büyük/küçük harf tipi). Boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `BosOlmaz_ID` 🔑 identity | int |  |  |  |  |
| 2 | `Firma_FID` | int |  | → [FIRMA](../tablolar/FIRMA.md) _(ad kuralından tahmin)_ |  |  |
| 3 | `AlanAdi` | varchar(30) |  |  |  |  |
| 4 | `TabloAdi` | varchar(20) |  |  |  |  |
| 5 | `Aciklama` | varchar(30) | ✓ |  |  |  |
| 6 | `BuyukKucukTipi` | varchar(30) | ✓ |  |  |  |
| 7 | `Kullanici_FID` | int | ✓ | → [KULLANICI](../tablolar/KULLANICI.md) _(ad kuralından tahmin)_ |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Firma_FID` → [FIRMA](../tablolar/FIRMA.md) _(ad kuralından tahmin)_
- `Kullanici_FID` → [KULLANICI](../tablolar/KULLANICI.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["BOSOLAMAZ"] -->|Firma_FID| n1["FIRMA"]
    n0["BOSOLAMAZ"] -->|Kullanici_FID| n2["KULLANICI"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_BOSOLAMAZ | CLUSTERED | ✓ | ✓ | BosOlmaz_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 0 | 2025-09-05 16:09:58 |
| SQL·test | sistem | 0 | 2025-11-24 12:09:24 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/BOSOLAMAZ.md`</small>

# KULLANICIGRUBU

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> Kullanıcı ↔ grup ilişkisi. Boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `KullaniciGrubu_ID` | int |  |  |  |  |
| 2 | `Kullanici_FID` | int | ✓ | → [KULLANICI](../tablolar/KULLANICI.md) _(ad kuralından tahmin)_ |  |  |
| 3 | `Gruplar_FID` | int | ✓ |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Kullanici_FID` → [KULLANICI](../tablolar/KULLANICI.md) _(ad kuralından tahmin)_
- `Gruplar_FID` → ❓ _hedef bulunamadı_

**Bu tabloya referans veren tablolar (1):**

- [KULLANICIYETKI](../tablolar/KULLANICIYETKI.md).`KullaniciGrubu_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["KULLANICIGRUBU"] -->|Kullanici_FID| n1["KULLANICI"]
    n2["KULLANICIYETKI"] -->|KullaniciGrubu_FID| n0["KULLANICIGRUBU"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_KULLANICIGRUBU | CLUSTERED | ✓ | ✓ | KullaniciGrubu_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 0 | 2014-12-30 21:39:58 |
| SQL·test | sistem | 0 | 2020-08-21 13:35:59 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/KULLANICIGRUBU.md`</small>

# DEGISIMFISI

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sistem / Ayar / Yetki / Bakım SP'leri / Genel Araçlar](../moduller/sistem.md) · **Belge durumu:** ✏️ taslak

> Değişim fişi: iade faturası ile yerine kullanılan fatura arasındaki tutar/hak sahibi bağlantısı (perakende ürün değişimi). Boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `DegisimFisi_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `IadeFatura_FID` | int | ✓ | → [FATURA](../tablolar/FATURA.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `KullanilanFatura_FID` | int | ✓ | → [FATURA](../tablolar/FATURA.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `Tutar` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `Sahibi` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `Aciklama` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `IadeFatura_FID` → [FATURA](../tablolar/FATURA.md) _(ad kuralından tahmin)_
- `KullanilanFatura_FID` → [FATURA](../tablolar/FATURA.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["DEGISIMFISI"] -->|IadeFatura_FID| n1["FATURA"]
    n0["DEGISIMFISI"] -->|KullanilanFatura_FID| n1["FATURA"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__DEGISIMFISI | CLUSTERED | ✓ | ✓ | DegisimFisi_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 08:59:20 |
| Rest·Altın | restoran | 0 | 2025-12-20 16:11:06 |
| Sip·V1 | siparis | 0 | 2025-08-16 15:37:41 |
| Rest·V2 | restoran | 0 | 2025-11-20 16:07:28 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:34:56 |
| Topt·V8 | toptan | 0 | 2025-09-24 10:00:31 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:58:57 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:52:22 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:07:38 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:30 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:44:50 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/DEGISIMFISI.md`</small>

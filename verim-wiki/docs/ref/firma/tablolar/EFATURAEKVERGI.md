# EFATURAEKVERGI

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [e-Fatura / e-Arşiv / e-İrsaliye](../moduller/efatura.md) · **Belge durumu:** ✏️ taslak

> Gelen e-faturanın ek vergileri (ÖTV, ÖİV, damga…). Veri yok.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `EFaturaEkVergi` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `EFatura_FID` | int | ✓ | → [EFATURA](../tablolar/EFATURA.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `Matrah` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `Tutar` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `Oran` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `VergiAdi` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `VergiKodu` | varchar(10) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `EFatura_FID` → [EFATURA](../tablolar/EFATURA.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["EFATURAEKVERGI"] -->|EFatura_FID| n1["EFATURA"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__EFATURAEKVERGI | CLUSTERED | ✓ | ✓ | EFaturaEkVergi |  |
| PK_EFaturaEkVergi | CLUSTERED | ✓ | ✓ | EFaturaEkVergi |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 08:59:22 |
| Rest·Altın | restoran | 0 | 2025-02-24 13:09:27 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:06 |
| Rest·V2 | restoran | 0 | 2025-11-20 16:07:29 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:34:57 |
| Topt·V8 | toptan | 0 | 2024-01-02 15:46:52 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:58:58 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:52:25 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:07:40 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:32 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:44:51 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/EFATURAEKVERGI.md`</small>

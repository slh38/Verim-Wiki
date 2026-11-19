# TOPLUBARKODYAZ

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sevkiyat / Ürün Toplama / Kargo / Rota](../moduller/sevkiyat.md) · **Belge durumu:** ✏️ taslak

> Toplu barkod etiketi yazdırma kuyruğu. Veri yok.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `TopluBarkodYaz_FID` 🔑 identity | int |  | → [TOPLUBARKODYAZ](../tablolar/TOPLUBARKODYAZ.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `Barkod_FID` | int | ✓ | → [BARKOD](../tablolar/BARKOD.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `BarkodBilgisi` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `Barkodu` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `BOYUT1_FID` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `BOYUT2_FID` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `TopluBarkodYaz_FID` → [TOPLUBARKODYAZ](../tablolar/TOPLUBARKODYAZ.md) _(ad kuralından tahmin)_
- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_
- `Barkod_FID` → [BARKOD](../tablolar/BARKOD.md) _(ad kuralından tahmin)_
- `BOYUT1_FID` → ❓ _hedef bulunamadı_
- `BOYUT2_FID` → ❓ _hedef bulunamadı_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["TOPLUBARKODYAZ"] -->|TopluBarkodYaz_FID| n0["TOPLUBARKODYAZ"]
    n0["TOPLUBARKODYAZ"] -->|StokKart_FID| n1["STOKKART"]
    n0["TOPLUBARKODYAZ"] -->|Barkod_FID| n2["BARKOD"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__TOPLUBARKODYAZ | CLUSTERED | ✓ | ✓ | TopluBarkodYaz_FID |  |
| PK_TOPLUBARKODYAZ | CLUSTERED | ✓ | ✓ | TopluBarkodYaz_FID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 08:59:41 |
| Rest·Altın | restoran | 0 | 2025-02-24 13:09:27 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:06 |
| Rest·V2 | restoran | 0 | 2025-11-20 16:07:52 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:35:15 |
| Topt·V8 | toptan | 0 | 2024-11-04 13:53:14 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:59:13 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:52:59 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:07:53 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:45 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:45:05 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TOPLUBARKODYAZ.md`</small>

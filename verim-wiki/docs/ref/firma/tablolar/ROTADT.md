# ROTADT

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sevkiyat / Ürün Toplama / Kargo / Rota](../moduller/sevkiyat.md) · **Belge durumu:** ✏️ taslak

> Rota durakları (cariler). Veri yok.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `RotaDT_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `Rota_FID` | int | ✓ | → [ROTA](../tablolar/ROTA.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `CariKart_FID` | int | ✓ | → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `Fatura_FID` | int | ✓ | → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `IslemKodu` | varchar(25) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `NoktaGirisSaati` | time | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `NoktaCikisSaati` | time | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `NoktaGirisTarihi` | datetime | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 9 | `NoktaCikisTarihi` | datetime | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 10 | `Root` | varchar(30) / varchar(36) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Rota_FID` → [ROTA](../tablolar/ROTA.md) _(ad kuralından tahmin)_
- `CariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_
- `Fatura_FID` → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["ROTADT"] -->|Rota_FID| n1["ROTA"]
    n0["ROTADT"] -->|CariKart_FID| n2["CARIKART"]
    n0["ROTADT"] -->|Fatura_FID| n3["FATURA"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (1):** [View_ROTADT](../viewler/View_ROTADT.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__ROTADT | CLUSTERED | ✓ | ✓ | RotaDT_ID |  |
| PK_ROTADT | CLUSTERED | ✓ | ✓ | RotaDT_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:34:44 |
| Rest·Altın | restoran | 0 | 2026-08-07 17:33:21 |
| Sip·V1 | siparis | 0 | 2026-07-15 14:38:17 |
| Rest·V2 | restoran | 0 | 2026-08-08 15:35:12 |
| Mezb·V3 | mezbaha | 0 | 2026-08-01 18:52:02 |
| Topt·V8 | toptan | 0 | 2026-08-08 15:37:32 |
| eTic·Adım | eticaret | 0 | 2026-09-11 16:50:25 |
| eTic·DBMob | eticaret | 0 | 2026-08-24 14:51:14 |
| Ürt·Elitra | uretim | 0 | 2026-09-22 10:07:07 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:41 |
| Ürt·Brango | uretim | 0 | 2026-10-06 23:33:42 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/ROTADT.md`</small>

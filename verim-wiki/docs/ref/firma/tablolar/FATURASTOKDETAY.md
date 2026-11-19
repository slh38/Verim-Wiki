# FATURASTOKDETAY

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Fatura](../moduller/fatura.md) · **Belge durumu:** ✏️ taslak

> Fatura satırına bağlı ek bilgi/konu satırları (ör. ürün teknik detayı); UUID üzerinden satıra otomatik bağlanır.

## Açıklama

Kolonlar: `Fatura_FID`, `FaturaDT_FID`, `FaturaTakimDT_FID`, `Konu`, `Aciklama`, `FaturaDT_UUID`. INSERT'te FaturaDT_FID boşsa `TGR_FATURASTOKDETAY_After_Insert` UUID ile bağlar; satır silinince `TGR_FaturaDT_InsteadOf_Delete` siler. İncelenen DB'lerin hiçbirinde veri yok.

Restoranda ürün opsiyonları için kullanılan tablo bu değil, **`__FATURASTOKDETAYI`** (sonda I).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `FaturaStokDetay_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `Fatura_FID` | int | ✓ | → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `FaturaDT_FID` | int | ✓ | → [FATURADT](../tablolar/FATURADT.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `FaturaTakimDT_FID` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `Konu` | varchar(25) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `Aciklama` | varchar(100) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `FaturaDT_UUID` | varchar(36) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Fatura_FID` → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_
- `FaturaDT_FID` → [FATURADT](../tablolar/FATURADT.md) _(SQL kodundan)_
- `FaturaTakimDT_FID` → ❓ _hedef bulunamadı_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["FATURASTOKDETAY"] -->|Fatura_FID| n1["FATURA"]
    n0["FATURASTOKDETAY"] -->|FaturaDT_FID| n2["FATURADT"]
    style n0 fill:#f9d71c,color:#000
    ```

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [TGR_FATURASTOKDETAY_After_Insert](../triggerlar/TGR_FATURASTOKDETAY_After_Insert.md) | INSERT |  |

## Bu tabloyu kullanan nesneler

**Yazanlar (2):** [TGR_FaturaDT_InsteadOf_Delete](../triggerlar/TGR_FaturaDT_InsteadOf_Delete.md), [TGR_FATURASTOKDETAY_After_Insert](../triggerlar/TGR_FATURASTOKDETAY_After_Insert.md)

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__FATURASTOKDETAY | CLUSTERED | ✓ | ✓ | FaturaStokDetay_ID |  |
| PK_FATURASTOKDETAY | CLUSTERED | ✓ | ✓ | FaturaStokDetay_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:34:52 |
| Rest·Altın | restoran | 0 | 2026-08-07 17:33:35 |
| Sip·V1 | siparis | 0 | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | 0 | 2026-08-08 15:35:35 |
| Mezb·V3 | mezbaha | 0 | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | 0 | 2026-08-08 15:37:50 |
| eTic·Adım | eticaret | 0 | 2026-09-11 16:50:42 |
| eTic·DBMob | eticaret | 0 | 2026-08-24 14:51:38 |
| Ürt·Elitra | uretim | 0 | 2026-09-22 10:04:40 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | 0 | 2026-10-06 23:33:05 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FATURASTOKDETAY.md`</small>

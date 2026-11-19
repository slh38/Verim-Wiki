# SIPARISDETAY

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sipariş / Teklif / Rezerv](../moduller/siparis.md) · **Belge durumu:** ✏️ taslak

> Eski sipariş detay tablosu. Veri yok.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `SiparisDetay_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  | – |  |
| 2 | `Siparis_FID` | int | ✓ | → [SIPARIS](../tablolar/SIPARIS.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  | – |  |
| 3 | `Konu` | varchar(25) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 4 | `Aciklama` | varchar(100) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 5 | `Siparis_UUID` | varchar(36) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Siparis_FID` → [SIPARIS](../tablolar/SIPARIS.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["SIPARISDETAY"] -->|Siparis_FID| n1["SIPARIS"]
    style n0 fill:#f9d71c,color:#000
    ```

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [TGR_SIPARISDETAY_After_Insert](../triggerlar/TGR_SIPARISDETAY_After_Insert.md) | INSERT |  |

## Bu tabloyu kullanan nesneler

**Yazanlar (1):** [TGR_SIPARISDETAY_After_Insert](../triggerlar/TGR_SIPARISDETAY_After_Insert.md)

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__SIPARISDETAY | CLUSTERED | ✓ | ✓ | SiparisDetay_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:34:52 |
| Rest·Altın | restoran | 0 | 2026-08-07 17:33:35 |
| Sip·V1 | siparis | 0 | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | 0 | 2026-08-08 15:35:35 |
| Mezb·V3 | mezbaha | 0 | 2026-11-09 16:12:15 |
| Topt·V8 | toptan | 0 | 2026-08-08 15:37:51 |
| eTic·Adım | eticaret | 0 | 2026-09-11 16:50:43 |
| eTic·DBMob | eticaret | 0 | 2026-08-24 14:51:38 |
| Ürt·Elitra | uretim | 0 | 2026-09-22 10:04:41 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-10-06 23:33:05 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SIPARISDETAY.md`</small>

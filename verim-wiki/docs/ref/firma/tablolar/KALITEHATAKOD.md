# KALITEHATAKOD

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

> Çekirdek: kalite hata kodları. Boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `KaliteHataKod_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `KaliteHataGrubu` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `KaliteHataTanimi` | varchar(100) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

—

**Bu tabloya referans veren tablolar (1):**

- [KALITEKONTROLHAREKET](../tablolar/KALITEKONTROLHAREKET.md).`KaliteHataKod_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["KALITEKONTROLHAREKET"] -->|KaliteHataKod_FID| n1["KALITEHATAKOD"]
    style n1 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__KALITEHATAKOD | CLUSTERED | ✓ | ✓ | KaliteHataKod_ID |  |
| PK_KALITEHATA | CLUSTERED | ✓ | ✓ | KaliteHataKod_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 08:59:28 |
| Rest·Altın | restoran | 0 | 2025-02-24 13:09:27 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:06 |
| Rest·V2 | restoran | 0 | 2025-11-20 16:07:30 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:35:02 |
| Topt·V8 | toptan | 0 | 2024-11-04 13:53:14 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:59:03 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:52:36 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:07:44 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:36 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:44:55 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/KALITEHATAKOD.md`</small>

# ROTADTKA

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sevkiyat / Ürün Toplama / Kargo / Rota](../moduller/sevkiyat.md) · **Belge durumu:** ✏️ taslak

> Rota durağı ziyaret kayıtları. Veri yok.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `RotaKartDT_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `RotaKart_FID` | int | ✓ | → [ROTAKART](../tablolar/ROTAKART.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `CariKart_FID` | int | ✓ | → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `Plasiyer_FID` | int | ✓ | → [PLASIYER](../tablolar/PLASIYER.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `RotaSira` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `KalmaSuresi` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `CariKodu` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `CariAdi` | varchar(75) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `RotaKart_FID` → [ROTAKART](../tablolar/ROTAKART.md) _(SQL kodundan)_
- `CariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_
- `Plasiyer_FID` → [PLASIYER](../tablolar/PLASIYER.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["ROTADTKA"] -->|RotaKart_FID| n1["ROTAKART"]
    n0["ROTADTKA"] -->|CariKart_FID| n2["CARIKART"]
    n0["ROTADTKA"] -->|Plasiyer_FID| n3["PLASIYER"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (2):** [View_ROTA](../viewler/View_ROTA.md), [View_ROTADTKA](../viewler/View_ROTADTKA.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_ROTADTKA | CLUSTERED | ✓ | ✓ | RotaKartDT_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 09:01:05 |
| Rest·Altın | restoran | 0 | 2020-08-21 13:36:17 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:08 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:39:36 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:35:48 |
| Topt·V8 | toptan | 0 | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | 0 | 2026-01-06 00:00:09 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:54:00 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:08:45 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:06:22 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:45:43 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/ROTADTKA.md`</small>

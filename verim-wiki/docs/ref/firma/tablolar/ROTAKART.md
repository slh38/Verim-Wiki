# ROTAKART

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sevkiyat / Ürün Toplama / Kargo / Rota](../moduller/sevkiyat.md) · **Belge durumu:** ✏️ taslak

> Rota kartı tanımı. Veri yok.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `RotaKart_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `Plasiyer_FID` | int | ✓ | → [PLASIYER](../tablolar/PLASIYER.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `RotaKodu` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `RotaAdi` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `PlasiyerKodu` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `SECIM` | bit | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Plasiyer_FID` → [PLASIYER](../tablolar/PLASIYER.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (2):**

- [ROTA](../tablolar/ROTA.md).`RotaKart_FID`
- [ROTADTKA](../tablolar/ROTADTKA.md).`RotaKart_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["ROTAKART"] -->|Plasiyer_FID| n1["PLASIYER"]
    n2["ROTA"] -->|RotaKart_FID| n0["ROTAKART"]
    n3["ROTADTKA"] -->|RotaKart_FID| n0["ROTAKART"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (2):** [View_ROTA](../viewler/View_ROTA.md), [View_ROTAKART](../viewler/View_ROTAKART.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_ROTAKART | CLUSTERED | ✓ | ✓ | RotaKart_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 09:01:05 |
| Rest·Altın | restoran | 0 | 2020-08-21 14:02:46 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:08 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:39:36 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:35:48 |
| Topt·V8 | toptan | 0 | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | 0 | 2026-01-06 00:00:09 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:53:51 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:08:45 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:06:22 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:45:42 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/ROTAKART.md`</small>

# ROTA

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sevkiyat / Ürün Toplama / Kargo / Rota](../moduller/sevkiyat.md) · **Belge durumu:** ✏️ taslak

> Dağıtım rotası başlığı. Veri yok.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `Rota_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `Plasiyer_FID` | int | ✓ | → [PLASIYER](../tablolar/PLASIYER.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `RotaKartKodu` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `RotaAdi` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `PlasiyerAdi` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `BaslangicTarihi` | datetime | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `BaslangicSaati` | time | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `BitisTarihi` | datetime | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 9 | `BitisSaati` | time | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 10 | `BaslangicKm` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 11 | `BitisKm` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 12 | `ToplamSatisTutari` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 13 | `ToplamIadeTutari` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 14 | `UgradigiNoktaSayisi` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 15 | `RotaKart_FID` | int | ✓ | → [ROTAKART](../tablolar/ROTAKART.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Plasiyer_FID` → [PLASIYER](../tablolar/PLASIYER.md) _(SQL kodundan)_
- `RotaKart_FID` → [ROTAKART](../tablolar/ROTAKART.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (1):**

- [ROTADT](../tablolar/ROTADT.md).`Rota_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["ROTA"] -->|Plasiyer_FID| n1["PLASIYER"]
    n0["ROTA"] -->|RotaKart_FID| n2["ROTAKART"]
    n3["ROTADT"] -->|Rota_FID| n0["ROTA"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (1):** [View_ROTA](../viewler/View_ROTA.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__ROTA | CLUSTERED | ✓ | ✓ | Rota_ID |  |
| PK_ROTA | CLUSTERED | ✓ | ✓ | Rota_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-04-06 23:30:59 |
| Rest·Altın | restoran | 0 | 2020-08-21 14:02:46 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:08 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:39:36 |
| Mezb·V3 | mezbaha | 0 | 2026-06-15 12:58:57 |
| Topt·V8 | toptan | 0 | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | 0 | 2026-03-30 12:40:17 |
| eTic·DBMob | eticaret | 0 | 2026-04-07 09:03:38 |
| Ürt·Elitra | uretim | 0 | 2026-09-22 10:07:07 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:41 |
| Ürt·Brango | uretim | 0 | 2026-10-06 23:33:42 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/ROTA.md`</small>

# ALTSTOKDEPOTALEP

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Depo talep satırlarının varyant kırılımı (talep, onay, karşılanan, bekleyen miktarlar). Veri yok.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `AltStokDepoTalep_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `BOYUT1_FID` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `BOYUT2_FID` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `DepoTalep_FID` | int | ✓ | → [DEPOTALEP](../tablolar/DEPOTALEP.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `DepoTalepDT_FID` | int | ✓ | → [DEPOTALEPDT](../tablolar/DEPOTALEPDT.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `MIKTARI` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `TalepMiktari` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `BIRIMI` | varchar(10) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 9 | `OnayMiktari` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 9 | `KARSILANAN` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 11 | `BEKLEYEN` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 12 | `KALAN` hesaplanan | decimal(19,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 12 | `HAZIR` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 13 | `HAZIRMIKTAR` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 14 | `AltStokSablonu_FID` | int | ✓ | → [ALTSTOKSABLONU](../tablolar/ALTSTOKSABLONU.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 15 | `REFCARP` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 16 | `GIRENMIKTAR` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 17 | `CIKANMIKTAR` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 18 | `BoyutAdresi` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 19 | `GC_Tipi` | smallint | ✓ |  | – | – |  | – |  |  | – |  |  | – | – |
| 20 | `WebAltStokTeklif_ID` | int | ✓ |  | – | – |  | – |  |  | – |  |  | – | – |
| 21 | `DepoTalep_UUID` | varchar(36) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 22 | `DepoTalepDT_UUID` | varchar(36) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Tanımlı foreign key'ler:**

- `DepoTalepDT_FID` → [DEPOTALEPDT](../tablolar/DEPOTALEPDT.md).`DepoTalepDT_ID` (NO_ACTION)

**Bu tablodan çıkan referanslar (`_FID`):**

- `BOYUT1_FID` → ❓ _hedef bulunamadı_
- `BOYUT2_FID` → ❓ _hedef bulunamadı_
- `DepoTalep_FID` → [DEPOTALEP](../tablolar/DEPOTALEP.md) _(ad kuralından tahmin)_
- `DepoTalepDT_FID` → [DEPOTALEPDT](../tablolar/DEPOTALEPDT.md) _(ad kuralından tahmin)_
- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_
- `AltStokSablonu_FID` → [ALTSTOKSABLONU](../tablolar/ALTSTOKSABLONU.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (1):**

- [ALTSTOK](../tablolar/ALTSTOK.md).`AltStokDepoTalep_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["ALTSTOKDEPOTALEP"] -->|DepoTalep_FID| n1["DEPOTALEP"]
    n0["ALTSTOKDEPOTALEP"] -->|DepoTalepDT_FID| n2["DEPOTALEPDT"]
    n0["ALTSTOKDEPOTALEP"] -->|StokKart_FID| n3["STOKKART"]
    n0["ALTSTOKDEPOTALEP"] -->|AltStokSablonu_FID| n4["ALTSTOKSABLONU"]
    n5["ALTSTOK"] -->|AltStokDepoTalep_FID| n0["ALTSTOKDEPOTALEP"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (2):** [TGR_ALTSTOK_After_Delete](../triggerlar/TGR_ALTSTOK_After_Delete.md), [TGR_ALTSTOK_After_Update](../triggerlar/TGR_ALTSTOK_After_Update.md)

**Okuyanlar (1):** [ALTSTOKDEPOTALEP](../tablolar/ALTSTOKDEPOTALEP.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__ALTSTOKDEPOTALEP | CLUSTERED | ✓ | ✓ | AltStokDepoTalep_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:35:59 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:03:17 |
| Sip·V1 | siparis | 0 | 2026-10-13 12:28:51 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:30:02 |
| Mezb·V3 | mezbaha | 0 | 2026-10-13 12:31:12 |
| Topt·V8 | toptan | 0 | 2026-10-13 12:32:48 |
| eTic·Adım | eticaret | 0 | 2026-10-17 12:38:06 |
| eTic·DBMob | eticaret | 0 | 2026-08-24 14:52:14 |
| Ürt·Elitra | uretim | 0 | 2026-09-22 10:05:04 |
| Ürt·Zelmira | uretim | 0 | 2026-03-30 09:30:30 |
| Ürt·Brango | uretim | 0 | 2026-11-11 10:37:07 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/ALTSTOKDEPOTALEP.md`</small>

# WEBSECENEK

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

> Çekirdek web mağaza ayarı (mağaza adı, fiyat grupları, depo). Boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `WebSecenek_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `MagazaAdi` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `FiyatGrubu_FID` | int | ✓ | → [FIYATGRUBU](../tablolar/FIYATGRUBU.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `FiyatGrubu2_FID` | int | ✓ | → [FIYATGRUBU](../tablolar/FIYATGRUBU.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `Depolar_FID` | int | ✓ | → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `FiyatGrubu_FID` → [FIYATGRUBU](../tablolar/FIYATGRUBU.md) _(ad kuralından tahmin)_
- `FiyatGrubu2_FID` → [FIYATGRUBU](../tablolar/FIYATGRUBU.md) _(ad kuralından tahmin)_
- `Depolar_FID` → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["WEBSECENEK"] -->|FiyatGrubu_FID| n1["FIYATGRUBU"]
    n0["WEBSECENEK"] -->|FiyatGrubu2_FID| n1["FIYATGRUBU"]
    n0["WEBSECENEK"] -->|Depolar_FID| n2["DEPOLAR"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__WEBSECENEK | CLUSTERED | ✓ | ✓ | WebSecenek_ID |  |
| PK_WEBSECENEK | CLUSTERED | ✓ | ✓ | WebSecenek_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 08:59:44 |
| Rest·Altın | restoran | 0 | 2025-02-24 13:09:28 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:07 |
| Rest·V2 | restoran | 0 | 2025-11-20 16:07:36 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:35:19 |
| Topt·V8 | toptan | 0 | 2024-11-04 13:53:14 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:59:16 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:53:05 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:07:56 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:48 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:45:07 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/WEBSECENEK.md`</small>

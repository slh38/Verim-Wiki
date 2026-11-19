# URETIMPLANMAMUL

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

> Çekirdek: planın mamulleri. Boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `UretimPlanMamul_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `STOKKODU` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `STOKADI` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `MIKTAR` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `BIRIMI` | varchar(10) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `REFCARP` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `MALIYET` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 9 | `TOPLAMMALIYET` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 10 | `MALIYETORANI` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 11 | `UretimPlan_FID` | int | ✓ | → [URETIMPLAN](../tablolar/URETIMPLAN.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 12 | `Depolar_FID` | smallint | ✓ | → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 13 | `BIRIMMIKTAR` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 14 | `URETIMCARPANI` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 15 | `LOKASYON` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 16 | `GirisOnayi` | varchar(1) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 17 | `TMP_Serino` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 18 | `Seviye` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 19 | `Uretim_UUID` | varchar(36) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_
- `UretimPlan_FID` → [URETIMPLAN](../tablolar/URETIMPLAN.md) _(ad kuralından tahmin)_
- `Depolar_FID` → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["URETIMPLANMAMUL"] -->|StokKart_FID| n1["STOKKART"]
    n0["URETIMPLANMAMUL"] -->|UretimPlan_FID| n2["URETIMPLAN"]
    n0["URETIMPLANMAMUL"] -->|Depolar_FID| n3["DEPOLAR"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__URETIMPLANMAMUL | CLUSTERED | ✓ | ✓ | UretimPlanMamul_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 08:59:43 |
| Rest·Altın | restoran | 0 | 2025-12-20 16:11:08 |
| Sip·V1 | siparis | 0 | 2025-08-16 15:37:42 |
| Rest·V2 | restoran | 0 | 2025-11-20 16:07:35 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:35:17 |
| Topt·V8 | toptan | 0 | 2025-09-24 10:00:34 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:59:15 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:53:02 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:07:55 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:47 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:45:06 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/URETIMPLANMAMUL.md`</small>

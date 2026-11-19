# EFTESVIKBILGILARI

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [e-Fatura / e-Arşiv / e-İrsaliye](../moduller/efatura.md) · **Belge durumu:** ✏️ taslak

> Yatırım teşvik belgeli e-fatura satır bilgileri (harcama tipi kodu, makine adı/ID, teçhizat sıra no). Veri yok.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `EFTesvikBilgileri_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `Fatura_FID` | int | ✓ | → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `FaturaDT_FID` | int | ✓ | → [FATURADT](../tablolar/FATURADT.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `HarcamaTipKodu` | varchar(5) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `MakineAdi` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `MakineID` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `TechizatSiraNo` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `FaturaDT_UUID` | varchar(36) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Fatura_FID` → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_
- `FaturaDT_FID` → [FATURADT](../tablolar/FATURADT.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["EFTESVIKBILGILARI"] -->|Fatura_FID| n1["FATURA"]
    n0["EFTESVIKBILGILARI"] -->|FaturaDT_FID| n2["FATURADT"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__EFTESVIKBILGILARI | CLUSTERED | ✓ | ✓ | EFTesvikBilgileri_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-02-10 17:06:57 |
| Rest·Altın | restoran | 0 | 2026-06-05 10:30:31 |
| Sip·V1 | siparis | 0 | 2026-02-03 09:31:51 |
| Rest·V2 | restoran | 0 | 2026-04-04 15:51:49 |
| Mezb·V3 | mezbaha | 0 | 2026-02-24 23:07:28 |
| Topt·V8 | toptan | 0 | 2026-02-11 08:24:08 |
| eTic·Adım | eticaret | 0 | 2026-02-05 09:46:23 |
| eTic·DBMob | eticaret | 0 | 2026-03-11 14:55:17 |
| Ürt·Elitra | uretim | 0 | 2026-02-18 16:47:44 |
| Ürt·Zelmira | uretim | 0 | 2026-03-30 09:29:54 |
| Ürt·Brango | uretim | 0 | 2026-10-06 23:32:35 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/EFTESVIKBILGILARI.md`</small>

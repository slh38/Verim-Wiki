# SEVKADRES

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sevkiyat / Ürün Toplama / Kargo / Rota](../moduller/sevkiyat.md) · **Belge durumu:** ✏️ taslak

> Eski sevk adresi tablosu — kullanılmıyor; SevkAdres_FID kolonları ADRES'e bakar. Veri yok.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `SevkAdres_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `CariKart_FID` | int | ✓ | → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `ADRESADI` | varchar(75) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `ADRES` | varchar(100) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `ADRES2` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `ILI` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `ILCESI` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `TELEFONU` | varchar(14) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Tanımlı foreign key'ler:**

- `CariKart_FID` → [CARIKART](../tablolar/CARIKART.md).`CariKart_ID` (CASCADE)

**Bu tablodan çıkan referanslar (`_FID`):**

- `CariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["SEVKADRES"] -->|CariKart_FID| n1["CARIKART"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__SEVKADRES | CLUSTERED | ✓ | ✓ | SevkAdres_ID |  |
| primary key | NONCLUSTERED |  | ✓ | SevkAdres_ID |  |
| PK__SEVKADRS__8A62CFB310216507 | CLUSTERED | ✓ | ✓ | SevkAdres_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:35:26 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:03:33 |
| Sip·V1 | siparis | 0 | 2026-10-13 12:29:05 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:29:56 |
| Mezb·V3 | mezbaha | 0 | 2026-10-13 12:31:13 |
| Topt·V8 | toptan | 0 | 2026-10-13 12:32:21 |
| eTic·Adım | eticaret | 0 | 2026-10-17 12:38:14 |
| eTic·DBMob | eticaret | 0 | 2026-08-24 14:52:03 |
| Ürt·Elitra | uretim | 0 | 2026-09-22 10:06:32 |
| Ürt·Zelmira | uretim | 0 | 2026-03-30 09:30:20 |
| Ürt·Brango | uretim | 0 | 2026-11-11 10:37:26 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SEVKADRES.md`</small>

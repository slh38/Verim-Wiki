# KALITEKONTROLHAREKET

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

> Çekirdek: kalite kontrol hareketleri. Boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `KaliteKontrolHareket_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `FaturaDT_FID` | int | ✓ | → [FATURADT](../tablolar/FATURADT.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `Fatura_FID` | int | ✓ | → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `Irsaliye_FID` | int | ✓ | → [IRSALIYE](../tablolar/IRSALIYE.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `KaliteHataGrubu` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `KaliteHataKod_FID` | int | ✓ | → [KALITEHATAKOD](../tablolar/KALITEHATAKOD.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `Aciklama` | varchar(250) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `HataSayisi` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 9 | `Kullanici_FID` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 10 | `ResimDosyaAdi` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `FaturaDT_FID` → [FATURADT](../tablolar/FATURADT.md) _(SQL kodundan)_
- `Fatura_FID` → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_
- `Irsaliye_FID` → [IRSALIYE](../tablolar/IRSALIYE.md) _(SQL kodundan)_
- `KaliteHataKod_FID` → [KALITEHATAKOD](../tablolar/KALITEHATAKOD.md) _(ad kuralından tahmin)_
- `Kullanici_FID` → ❓ _hedef bulunamadı_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["KALITEKONTROLHAREKET"] -->|FaturaDT_FID| n1["FATURADT"]
    n0["KALITEKONTROLHAREKET"] -->|Fatura_FID| n2["FATURA"]
    n0["KALITEKONTROLHAREKET"] -->|Irsaliye_FID| n3["IRSALIYE"]
    n0["KALITEKONTROLHAREKET"] -->|KaliteHataKod_FID| n4["KALITEHATAKOD"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__KALITEKONTROLHAREKET | CLUSTERED | ✓ | ✓ | KaliteKontrolHareket_ID |  |
| PK_KaliteKontrolHata | CLUSTERED | ✓ | ✓ | KaliteKontrolHareket_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 08:59:28 |
| Rest·Altın | restoran | 0 | 2025-02-24 13:09:27 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:06 |
| Rest·V2 | restoran | 0 | 2025-11-20 16:07:31 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:35:03 |
| Topt·V8 | toptan | 0 | 2024-11-04 13:53:14 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:59:03 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:52:36 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:07:44 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:36 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:44:56 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/KALITEKONTROLHAREKET.md`</small>

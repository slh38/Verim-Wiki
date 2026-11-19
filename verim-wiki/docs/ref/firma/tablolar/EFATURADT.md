# EFATURADT

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [e-Fatura / e-Arşiv / e-İrsaliye](../moduller/efatura.md) · **Belge durumu:** ✏️ taslak

> Gelen e-fatura satırları ve stok eşleştirmesi (StokVar, Kistas, StokAc). Veri yok.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `EFaturaDT_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `EFatura_FID` | int | ✓ | → [EFATURA](../tablolar/EFATURA.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `SiraNo` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `Miktar` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `BirimFiyat` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `SatirIskonto1Yuzde` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `SatirIskonto1Tutar` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `KdvTutar` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 9 | `Kdv` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 10 | `Aciklama` | varchar(100) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 11 | `Birimi` | varchar(10) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 12 | `Toplam` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 13 | `ParaBirimi` | varchar(5) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 14 | `Kodu` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 15 | `Barkodu` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 16 | `UreticiKodu` | nvarchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 17 | `UrunAciklamasi` | nvarchar(100) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 18 | `Markasi` | nvarchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 19 | `Model` | nvarchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 20 | `Kistas` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 21 | `StokAc` | bit | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 22 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 23 | `StokVar` | bit | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 24 | `Turu` | varchar(10) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 25 | `EFaturaBirimi` | varchar(10) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 26 | `BirimTanim_FID` | int | ✓ | → [BIRIMTANIM](../tablolar/BIRIMTANIM.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 27 | `IndMasHiz_FID` | int | ✓ | → [INDMASHIZ](../tablolar/INDMASHIZ.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 28 | `VarsayilanBirim` | varchar(10) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 29 | `VarsayilanBirim_FID` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 30 | `Otv` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `EFatura_FID` → [EFATURA](../tablolar/EFATURA.md) _(ad kuralından tahmin)_
- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_
- `BirimTanim_FID` → [BIRIMTANIM](../tablolar/BIRIMTANIM.md) _(SQL kodundan)_
- `IndMasHiz_FID` → [INDMASHIZ](../tablolar/INDMASHIZ.md) _(ad kuralından tahmin)_
- `VarsayilanBirim_FID` → ❓ _hedef bulunamadı_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["EFATURADT"] -->|EFatura_FID| n1["EFATURA"]
    n0["EFATURADT"] -->|StokKart_FID| n2["STOKKART"]
    n0["EFATURADT"] -->|BirimTanim_FID| n3["BIRIMTANIM"]
    n0["EFATURADT"] -->|IndMasHiz_FID| n4["INDMASHIZ"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__EFATURADT | CLUSTERED | ✓ | ✓ | EFaturaDT_ID |  |
| PK_EFATURADT | CLUSTERED | ✓ | ✓ | EFaturaDT_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:34:42 |
| Rest·Altın | restoran | 0 | 2026-08-07 17:33:16 |
| Sip·V1 | siparis | 0 | 2026-07-11 11:58:16 |
| Rest·V2 | restoran | 0 | 2026-06-08 15:35:03 |
| Mezb·V3 | mezbaha | 0 | 2026-06-15 12:58:00 |
| Topt·V8 | toptan | 0 | 2026-08-08 15:37:28 |
| eTic·Adım | eticaret | 0 | 2026-09-11 16:50:16 |
| eTic·DBMob | eticaret | 0 | 2026-06-25 12:05:19 |
| Ürt·Elitra | uretim | 0 | 2026-09-22 10:04:08 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:31 |
| Ürt·Brango | uretim | 0 | 2026-10-06 23:32:40 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/EFATURADT.md`</small>

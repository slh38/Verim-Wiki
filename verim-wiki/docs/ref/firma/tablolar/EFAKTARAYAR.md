# EFAKTARAYAR

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [e-Fatura / e-Arşiv / e-İrsaliye](../moduller/efatura.md) · **Belge durumu:** ✏️ taslak

> Gelen e-faturaları Verim'e aktarma ayarları (tedarikçi VKN bazında ürün eşleştirme kıstası, stok açılsın mı, birim). Veri yok.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `EFAktarAyar_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `VergiNo` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `Kistas` | varchar(100) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `StokAc` | bit | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `StokKoduAlani` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `StokAdiAlani` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `StokAciklamaAlani` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `BirimTanim_FID` | int | ✓ | → [BIRIMTANIM](../tablolar/BIRIMTANIM.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 9 | `VarsayilanBirim` | varchar(10) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `BirimTanim_FID` → [BIRIMTANIM](../tablolar/BIRIMTANIM.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["EFAKTARAYAR"] -->|BirimTanim_FID| n1["BIRIMTANIM"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__EFAKTARAYAR | CLUSTERED | ✓ | ✓ | EFAktarAyar_ID |  |
| PK_EFAKTARAYAR | CLUSTERED | ✓ | ✓ | EFAktarAyar_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 08:59:21 |
| Rest·Altın | restoran | 0 | 2025-12-20 16:11:07 |
| Sip·V1 | siparis | 0 | 2025-02-05 08:10:45 |
| Rest·V2 | restoran | 0 | 2025-11-20 16:07:28 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:34:57 |
| Topt·V8 | toptan | 0 | 2025-01-02 13:36:44 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:58:58 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:52:25 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:07:39 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:31 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:44:51 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/EFAKTARAYAR.md`</small>

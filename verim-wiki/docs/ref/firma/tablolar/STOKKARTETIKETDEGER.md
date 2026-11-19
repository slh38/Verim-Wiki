# STOKKARTETIKETDEGER

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Stokların etiket şablonu alan değerleri. Veri yok.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `StokEtiketDTDeger_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `StokEtiket_FID` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `StokEtiketDT_FID` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `Deger` | varchar(600) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `Upt_Flg` | smallint | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `StokEtiket_FID` → ❓ _hedef bulunamadı_
- `StokEtiketDT_FID` → ❓ _hedef bulunamadı_
- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["STOKKARTETIKETDEGER"] -->|StokKart_FID| n1["STOKKART"]
    style n0 fill:#f9d71c,color:#000
    ```

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [TGR_STOKKARTETIKETDEGER_After_Delete](../triggerlar/TGR_STOKKARTETIKETDEGER_After_Delete.md) | DELETE |  |

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (1):** [__ProductWizardValues](../viewler/__ProductWizardValues.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__STOKKARTETIKETDEGER | CLUSTERED | ✓ | ✓ | StokEtiketDTDeger_ID |  |
| PK__STOKKART__84E6537D253D48D5 | CLUSTERED | ✓ | ✓ | StokEtiketDTDeger_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-17 15:45:15 |
| Rest·Altın | restoran | 0 | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | 0 | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | 0 | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | 0 | 2026-11-09 16:12:15 |
| Topt·V8 | toptan | 0 | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:59:41 |
| eTic·DBMob | eticaret | 0 | 2026-03-11 14:56:03 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:08:22 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:06:13 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:45:25 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/STOKKARTETIKETDEGER.md`</small>

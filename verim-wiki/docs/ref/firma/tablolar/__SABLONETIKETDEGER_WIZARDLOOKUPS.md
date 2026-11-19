# __SABLONETIKETDEGER_WIZARDLOOKUPS

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Etiket değerlerinin pazar yeri ürün sihirbazı seçenekleriyle eşlemesi. Veri yok.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  | – |  |
| 2 | `SablonEtiketDeger_ID` | int | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 3 | `LookupId` | int | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

—

**Bu tabloya referans veren tablolar (0):**

—

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (2):** [__ProductWizardLookups](../viewler/__ProductWizardLookups.md), [__ProductWizardValues](../viewler/__ProductWizardValues.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK___SABLONETIKETDEGER_WIZARDLOOKUPS | CLUSTERED | ✓ | ✓ | ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 09:08:56 |
| Rest·Altın | restoran | 0 | 2023-02-04 17:01:46 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:13:19 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:40:16 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:40:35 |
| Topt·V8 | toptan | 0 | 2026-03-13 14:43:31 |
| eTic·Adım | eticaret | 0 | 2026-01-06 00:01:28 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:58:42 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:10:32 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:46:29 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__SABLONETIKETDEGER_WIZARDLOOKUPS.md`</small>

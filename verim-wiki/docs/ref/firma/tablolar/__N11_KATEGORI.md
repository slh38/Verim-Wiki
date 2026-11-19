# __N11_KATEGORI

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 N11 kategori listesi. Boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `Id` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  | – |  |
| 2 | `ParentCategoryId` | bigint | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 3 | `CategoryId` | bigint | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 4 | `CategoryName` | nvarchar(200) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

—

**Bu tabloya referans veren tablolar (0):**

—

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK___N11_KATEGORI | CLUSTERED | ✓ | ✓ | Id |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:38:22 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:02:01 |
| Sip·V1 | siparis | 0 | 2026-10-13 12:32:16 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:32:40 |
| Mezb·V3 | mezbaha | 0 | 2026-11-13 08:52:07 |
| Topt·V8 | toptan | 0 | 2026-08-25 12:01:58 |
| eTic·Adım | eticaret | 0 | 2026-10-31 10:03:32 |
| eTic·DBMob | eticaret | 0 | 2026-08-24 13:41:11 |
| Ürt·Elitra | uretim | 0 | 2026-09-22 10:09:04 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-10-06 23:35:38 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__N11_KATEGORI.md`</small>

# __GG_STOK

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 GittiGidiyor ürün eşleştirmesi (ürün ID, kategori, listeleme gün sayısı, ücretsiz kargo, yayında). Boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `id` 🔑 identity | int |  |  | – |  | – |  | – | – | – | – | – | – | – |
| 2 | `StokKart_ID` | int | ✓ |  | – |  | – |  | – | – | – | – | – | – | – |
| 3 | `productID` | varchar(50) | ✓ |  | – |  | – |  | – | – | – | – | – | – | – |
| 4 | `categoryCode` | varchar(50) | ✓ |  | – |  | – |  | – | – | – | – | – | – | – |
| 5 | `listingdays` | varchar(50) | ✓ |  | – |  | – |  | – | – | – | – | – | – | – |
| 6 | `ggAktif` | bit | ✓ |  | – |  | – |  | – | – | – | – | – | – | – |
| 7 | `ucretsizKargo` | bit | ✓ |  | – |  | – |  | – | – | – | – | – | – | – |
| 8 | `yayinda` | bit | ✓ |  | – |  | – |  | – | – | – | – | – | – | – |
| 9 | `exCategoryCode` | varchar(20) | ✓ |  | – |  | – |  | – | – | – | – | – | – | – |
| 10 | `title` | varchar(100) | ✓ |  | – |  | – |  | – | – | – | – | – | – | – |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

—

**Bu tabloya referans veren tablolar (0):**

—

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [__GG_STOKKART_INSERT](../triggerlar/__GG_STOKKART_INSERT.md) | INSERT |  |
| [__GG_STOKKART_UPDATE](../triggerlar/__GG_STOKKART_UPDATE.md) | UPDATE |  |

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (1):** [__GG](../viewler/__GG.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK___GG_STOK | CLUSTERED | ✓ | ✓ | id |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | **yok** | |
| Rest·Altın | restoran | 0 | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | **yok** | |
| Rest·V2 | restoran | 0 | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | **yok** | |
| Topt·V8 | toptan | **yok** | |
| eTic·Adım | eticaret | **yok** | |
| eTic·DBMob | eticaret | **yok** | |
| Ürt·Elitra | uretim | **yok** | |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | **yok** | |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__GG_STOK.md`</small>

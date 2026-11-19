# __GG_VARIANTS

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 GittiGidiyor varyantları. Boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `Id` 🔑 identity | int |  |  | – |  | – |  | – | – | – | – | – | – | – |
| 2 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ | – |  | – |  | – | – | – | – | – | – | – |
| 3 | `Variant_Id` | varchar(50) | ✓ |  | – |  | – |  | – | – | – | – | – | – | – |
| 4 | `Altstoksablonu_FID` | varchar(50) | ✓ | → [ALTSTOKSABLONU](../tablolar/ALTSTOKSABLONU.md) _(SQL kodundan)_ | – |  | – |  | – | – | – | – | – | – | – |
| 5 | `Boyut` | int | ✓ |  | – |  | – |  | – | – | – | – | – | – | – |
| 6 | `AltStokBoyut_FID` | varchar(50) | ✓ | → [STOKBOYUT](../tablolar/STOKBOYUT.md) _(ad kuralından tahmin)_ | – |  | – |  | – | – | – | – | – | – | – |
| 7 | `Variant_Name` | varchar(50) | ✓ |  | – |  | – |  | – | – | – | – | – | – | – |
| 8 | `variantSpecId` | varchar(50) | ✓ |  | – |  | – |  | – | – | – | – | – | – | – |
| 9 | `variantSpecName` | varchar(50) | ✓ |  | – |  | – |  | – | – | – | – | – | – | – |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_
- `Altstoksablonu_FID` → [ALTSTOKSABLONU](../tablolar/ALTSTOKSABLONU.md) _(SQL kodundan)_
- `AltStokBoyut_FID` → [STOKBOYUT](../tablolar/STOKBOYUT.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["__GG_VARIANTS"] -->|StokKart_FID| n1["STOKKART"]
    n0["__GG_VARIANTS"] -->|Altstoksablonu_FID| n2["ALTSTOKSABLONU"]
    n0["__GG_VARIANTS"] -->|AltStokBoyut_FID| n3["STOKBOYUT"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK___GG_VARIANTS | CLUSTERED | ✓ | ✓ | Id |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | **yok** | |
| Rest·Altın | restoran | 0 | 2023-02-04 17:01:46 |
| Sip·V1 | siparis | **yok** | |
| Rest·V2 | restoran | 0 | 2022-05-09 09:40:16 |
| Mezb·V3 | mezbaha | **yok** | |
| Topt·V8 | toptan | **yok** | |
| eTic·Adım | eticaret | **yok** | |
| eTic·DBMob | eticaret | **yok** | |
| Ürt·Elitra | uretim | **yok** | |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | **yok** | |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__GG_VARIANTS.md`</small>

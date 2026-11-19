# __VERILENSIPARISKONTROL

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Sipariş / Teklif / Rezerv](../moduller/siparis.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Verilen siparişlerin mal kabul kontrolü. Veri yok.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `VerilenSiparisKontrol_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  | – |  |
| 2 | `CariKart_FID` | int | ✓ | → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  | – |  |
| 3 | `SevkiyatBarkod_FID` | int | ✓ | → [SEVKIYATBARKOD](../tablolar/SEVKIYATBARKOD.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  | – |  |
| 4 | `SevkBarkod` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 5 | `Aciklama` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 6 | `VerilenSiparisId` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `CariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_
- `SevkiyatBarkod_FID` → [SEVKIYATBARKOD](../tablolar/SEVKIYATBARKOD.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["__VERILENSIPARISKONTROL"] -->|CariKart_FID| n1["CARIKART"]
    n0["__VERILENSIPARISKONTROL"] -->|SevkiyatBarkod_FID| n2["SEVKIYATBARKOD"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK___VERILENSIPARISKONTROL | CLUSTERED | ✓ | ✓ | VerilenSiparisKontrol_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 09:09:18 |
| Rest·Altın | restoran | 0 | 2025-02-24 13:11:33 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:13:23 |
| Rest·V2 | restoran | 0 | 2025-11-20 16:06:47 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:40:37 |
| Topt·V8 | toptan | 0 | 2026-03-13 14:43:34 |
| eTic·Adım | eticaret | 0 | 2026-01-06 00:01:36 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:58:47 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:10:37 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:46:34 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__VERILENSIPARISKONTROL.md`</small>

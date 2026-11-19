# __SIPARISURETIM

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Sipariş / Teklif / Rezerv](../moduller/siparis.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Sipariş satırı ↔ üretim emri bağlantısı. Veri yok.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `Id` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  | – |  |
| 2 | `SiparisDT_FID` | int | ✓ | → [SIPARISDT](../tablolar/SIPARISDT.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  | – |  |
| 3 | `SiparisTakimDT_FID` | int | ✓ | → [SIPARISTAKIMDT](../tablolar/SIPARISTAKIMDT.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  | – |  |
| 4 | `Uretim_FID` | int | ✓ | → [URETIM](../tablolar/URETIM.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  | – |  |
| 5 | `Sira` | int | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 6 | `Miktar` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 7 | `Karsilanan` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `SiparisDT_FID` → [SIPARISDT](../tablolar/SIPARISDT.md) _(SQL kodundan)_
- `SiparisTakimDT_FID` → [SIPARISTAKIMDT](../tablolar/SIPARISTAKIMDT.md) _(SQL kodundan)_
- `Uretim_FID` → [URETIM](../tablolar/URETIM.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["__SIPARISURETIM"] -->|SiparisDT_FID| n1["SIPARISDT"]
    n0["__SIPARISURETIM"] -->|SiparisTakimDT_FID| n2["SIPARISTAKIMDT"]
    n0["__SIPARISURETIM"] -->|Uretim_FID| n3["URETIM"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (5):** [__FASONDTCEKILENDELETE](../triggerlar/__FASONDTCEKILENDELETE.md), [__FASONDTCEKILENINSERT](../triggerlar/__FASONDTCEKILENINSERT.md), [__STOKFISIDT_DELETE](../triggerlar/__STOKFISIDT_DELETE.md), [__STOKFISIDT_INSERT](../triggerlar/__STOKFISIDT_INSERT.md), [__STOKFISIDT_UPDATE](../triggerlar/__STOKFISIDT_UPDATE.md)

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK___SIPARISURETIM | CLUSTERED | ✓ | ✓ | Id |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 09:09:02 |
| Rest·Altın | restoran | 0 | 2023-02-04 17:01:48 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:13:20 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:40:17 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:40:36 |
| Topt·V8 | toptan | 0 | 2026-03-13 14:43:31 |
| eTic·Adım | eticaret | 0 | 2026-01-06 00:01:29 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:58:43 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:10:33 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:46:30 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__SIPARISURETIM.md`</small>

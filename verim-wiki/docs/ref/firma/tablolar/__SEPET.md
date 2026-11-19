# __SEPET

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Restoran / POS / Yazarkasa](../moduller/restoran.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Aktif sepet — kullanıcının (ve masa varsa masanın) faturaya dönüşmemiş ürünleri. Fatura/sipariş kesilince satırlar silinir ve __SEPET_DEL'e taşınır (trigger). Restoran canlı DB'lerinde boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `Sepet_ID` 🔑 identity | int |  |  |  |  | **100.0** |  | **100.0** |  |  |  |  | – |  |
| 2 | `Kullanici_FID` | int |  |  |  |  | **100.0** |  | **100.0** |  |  |  |  | – |  |
| 3 | `Masa_FID` | int |  |  |  |  | · |  | · |  |  |  |  | – |  |
| 4 | `StokKart_FID` | int |  | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  |  | **99.0** |  | **100.0** |  |  |  |  | – |  |
| 5 | `Miktar` | decimal(18,6) | ✓ |  |  |  | **100.0** |  | **100.0** |  |  |  |  | – |  |
| 6 | `BirimFiyati` | decimal(18,6) | ✓ |  |  |  | **71.2** |  | **86.8** |  |  |  |  | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Kullanici_FID` → ❓ _hedef bulunamadı_
- `Masa_FID` → ❓ _hedef bulunamadı_
- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["__SEPET"] -->|StokKart_FID| n1["STOKKART"]
    style n0 fill:#f9d71c,color:#000
    ```

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [__SEPET_DELETE](../triggerlar/__SEPET_DELETE.md) | DELETE |  |

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK___SEPET | CLUSTERED | ✓ | ✓ | Sepet_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "Sepet_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 935 | min `3` · max `6897` |
    | Mezb·V3 | 100.0% | 38 | min `1` · max `1028` |

??? abstract "Kullanici_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 4 | min `1` · max `18` |
    | Mezb·V3 | 100.0% | 1 | min `3` · max `3` |

??? abstract "StokKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 99.0% | 121 | min `0` · max `5442` |
    | Mezb·V3 | 100.0% | 12 | min `10` · max `3102` |

??? abstract "Miktar"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 24 | `1` (741); `2` (62); `5` (28); `3` (28); `4` (20); `1.6` (12); `6` (10); `10` (7) |
    | Mezb·V3 | 100.0% | 16 | `1` (20); `5` (2); `25` (2); `10` (2); `375` (1); `265` (1); `250` (1); `600` (1) |

??? abstract "BirimFiyati"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 71.2% | 101 | `100` (172); `2954` (45); `1` (32); `3155` (31); `2829` (28); `2952` (24); `2963` (23); `2832` (21) |
    | Mezb·V3 | 86.8% | 12 | `1` (9); `1450` (5); `1185` (4); `1050` (3); `850` (3); `1500` (2); `1150` (2); `900` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:38:33 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:02:05 |
| Sip·V1 | siparis | 935 | 2026-10-13 12:32:26 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:32:48 |
| Mezb·V3 | mezbaha | 38 | 2026-11-13 08:52:12 |
| Topt·V8 | toptan | 0 | 2026-08-25 12:02:05 |
| eTic·Adım | eticaret | 0 | 2026-10-31 10:03:49 |
| eTic·DBMob | eticaret | 0 | 2026-08-24 13:41:24 |
| Ürt·Elitra | uretim | 0 | 2026-09-22 10:09:58 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-10-06 23:35:44 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__SEPET.md`</small>

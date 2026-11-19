# MUSTAHSIL

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Mezbaha / Hayvan](../moduller/mezbaha.md) · **Belge durumu:** ✏️ taslak

> Çekirdek: müstahsil makbuzu kesintileri (stopaj, SSDF, Bağ-Kur, borsa oranları ve tutarları, matrah); fatura başına bir satır. V3'te 2.230 satır ama yalnız 14 fatura var: en az 2.216 satır silinmiş faturaya bakıyor. Tutarlar hep 0. Altın'da 1 satır (matrah dolu). VIEW_BABS okur.

## Açıklama

## Not

`MUSTAHSILPM` (müstahsil makbuzu kişi/kalem kaydı: TC no, baba adı, doğum yeri, stopaj/borsa/Bağ-Kur) bütün kaynaklarda boş. Mezbaha akışı müstahsil makbuzunu 🟧 `__Hayvan_*` prosedürleriyle `FATURA`/`FATURADT` üzerinden yürütüyor (bkz. [Mezbaha akışı](../../../akislar/mezbaha.md)).

**API için:** Kesinti tutarları bu tablodan okunamaz (hep 0). Yetim satırlar yüzünden `FATURA` ile `INNER JOIN` yapılmalı.

## Açık sorular

- [veri karşılaştırması] MUSTAHSIL satırını Verim masaüstü mü yazıyor? Mezbaha müşterisinde (emin helal) kesinti oranları dolu mu?

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `Mustahsil_ID` 🔑 identity | int |  | Birincil anahtar. |  | **100.0** |  |  | **100.0** |  |  |  |  |  |  |
| 2 | `Fatura_FID` | int | ✓ | Müstahsil makbuzu → FATURA. V3'te 2.230 farklı değer, FATURA'da 14 satır: fatura silinince bu satır silinmiyor.<br>→ [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_ |  | **100.0** |  |  | **100.0** |  |  |  |  |  |  |
| 3 | `STOPAJORANI` | decimal(18,6) | ✓ | Gelir vergisi stopaj oranı (V3'te hep boş). |  | · |  |  | · |  |  |  |  |  |  |
| 4 | `SSDFORANI` | decimal(18,6) | ✓ | SSDF (Destekleme ve Fiyat İstikrar Fonu) kesinti oranı. |  | · |  |  | · |  |  |  |  |  |  |
| 5 | `BAGKURORANI` | decimal(18,6) | ✓ | Bağ-Kur kesinti oranı. |  | · |  |  | · |  |  |  |  |  |  |
| 6 | `BORSAORANI` | decimal(18,6) | ✓ | Borsa tescil ücreti oranı. |  | · |  |  | · |  |  |  |  |  |  |
| 7 | `STOPAJ` | decimal(18,6) | ✓ | Stopaj tutarı (V3'te hep 0). |  | · |  |  | · |  |  |  |  |  |  |
| 8 | `SSDF` | decimal(18,6) | ✓ | SSDF tutarı. |  | · |  |  | · |  |  |  |  |  |  |
| 9 | `BAGKUR` | decimal(18,6) | ✓ | Bağ-Kur tutarı. |  | · |  |  | · |  |  |  |  |  |  |
| 10 | `BORSA` | decimal(18,6) | ✓ | Borsa tutarı. |  | · |  |  | · |  |  |  |  |  |  |
| 11 | `MATRAHI` | decimal(18,6) | ✓ | Kesinti matrahı (V3'te 0, Altın'daki tek satırda dolu). |  | **100.0** |  |  | · |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Fatura_FID` → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["MUSTAHSIL"] -->|Fatura_FID| n1["FATURA"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (1):** [View_BABS](../viewler/View_BABS.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__MUSTAHSIL | CLUSTERED | ✓ | ✓ | Mustahsil_ID |  |
| primary key | NONCLUSTERED |  | ✓ | Mustahsil_ID |  |
| PK__MUSTAHSL__8A62CFB34E53A1AA | CLUSTERED | ✓ | ✓ | Mustahsil_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "Mustahsil_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 1 | min `1` · max `1` |
    | Mezb·V3 | 100.0% | 2230 | min `1` · max `3229` |

??? abstract "Fatura_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 1 | min `13` · max `13` |
    | Mezb·V3 | 100.0% | 2230 | min `2` · max `8092` |

??? abstract "MATRAHI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 1 | `7446.66` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:34:53 |
| Rest·Altın | restoran | 1 | 2026-11-04 17:03:15 |
| Sip·V1 | siparis | 0 | 2026-10-13 12:28:44 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:29:50 |
| Mezb·V3 | mezbaha | 2.230 | 2026-10-13 12:31:03 |
| Topt·V8 | toptan | 0 | 2026-10-13 12:32:17 |
| eTic·Adım | eticaret | 0 | 2026-10-17 12:37:48 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:52:43 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:07:47 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:39 |
| Ürt·Brango | uretim | 0 | 2026-11-11 10:37:03 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/MUSTAHSIL.md`</small>

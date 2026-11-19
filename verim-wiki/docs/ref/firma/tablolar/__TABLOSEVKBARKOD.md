# __TABLOSEVKBARKOD

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Sevkiyat / Ürün Toplama / Kargo / Rota](../moduller/sevkiyat.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Sevkiyat barkodunun hangi belge satırına (TabloAdi='FATURA', TabloDT_FID) hangi operatörce okutulduğu; eklenince barkod için seri/seri hareketi kaydı açılır.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `TabloSevkBarkod_ID` 🔑 identity | int |  |  |  |  |  |  |  | **100.0** | **100.0** |  | **100.0** | – |  |
| 2 | `TabloAdi` | varchar(50) | ✓ |  |  |  |  |  |  | **100.0** | **100.0** |  | **100.0** | – |  |
| 3 | `TabloDT_FID` | int | ✓ |  |  |  |  |  |  | **100.0** | **100.0** |  | **100.0** | – |  |
| 4 | `SevkiyatBarkod_FID` | int | ✓ | → [SEVKIYATBARKOD](../tablolar/SEVKIYATBARKOD.md) _(SQL kodundan)_ |  |  |  |  |  | **100.0** | **100.0** |  | **100.0** | – |  |
| 5 | `Operator_FID` | int | ✓ |  |  |  |  |  |  | **100.0** | **100.0** |  | **100.0** | – |  |
| 6 | `Tarih` | datetime | ✓ |  |  |  |  |  |  | **100.0** | **100.0** |  | **100.0** | – |  |
| 7 | `LOKASYON` | varchar(20) | ✓ |  |  |  |  |  |  | · | **100.0** |  | **100.0** | – |  |
| 8 | `Vardiya_FID` | int | ✓ |  |  |  |  |  |  | · | · |  | · | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `TabloDT_FID` → ❓ _hedef bulunamadı_
- `SevkiyatBarkod_FID` → [SEVKIYATBARKOD](../tablolar/SEVKIYATBARKOD.md) _(SQL kodundan)_
- `Operator_FID` → ❓ _hedef bulunamadı_
- `Vardiya_FID` → ❓ _hedef bulunamadı_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["__TABLOSEVKBARKOD"] -->|SevkiyatBarkod_FID| n1["SEVKIYATBARKOD"]
    style n0 fill:#f9d71c,color:#000
    ```

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [__TABLOSEVKIYATBARKOD_INSERT](../triggerlar/__TABLOSEVKIYATBARKOD_INSERT.md) | INSERT |  |

## Bu tabloyu kullanan nesneler

**Yazanlar (1):** [__J_FATURADT_DELETE](../triggerlar/__J_FATURADT_DELETE.md)

**Okuyanlar (3):** [__CikisStokFisiDTKaydet](../prosedurler/__CikisStokFisiDTKaydet.md), [__irsaliyeCikisStokFisiDTKaydet](../prosedurler/__irsaliyeCikisStokFisiDTKaydet.md), [__STOKFISI_DELETE](../triggerlar/__STOKFISI_DELETE.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK___TABLOSEVKBARKOD | CLUSTERED | ✓ | ✓ | TabloSevkBarkod_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "TabloSevkBarkod_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 27 | min `1551` · max `1577` |
    | eTic·Adım | 100.0% | 5000 | min `1` · max `15620` |
    | Ürt·Elitra | 100.0% | 5000 | min `1` · max `12455` |

??? abstract "TabloAdi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | `FATURA` (27) |
    | eTic·Adım | 100.0% | 1 | `URETIM` (5000) |
    | Ürt·Elitra | 100.0% | 1 | `URETIM` (5000) |

??? abstract "TabloDT_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 27 | min `10597` · max `10623` |
    | eTic·Adım | 100.0% | 20 | min `226` · max `375` |
    | Ürt·Elitra | 100.0% | 2553 | min `127806` · max `160904` |

??? abstract "SevkiyatBarkod_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 27 | min `2092` · max `2118` |
    | eTic·Adım | 100.0% | 5000 | min `21337` · max `36956` |
    | Ürt·Elitra | 100.0% | 5000 | min `104610` · max `117064` |

??? abstract "Operator_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | min `-1` · max `-1` |
    | eTic·Adım | 100.0% | 1 | min `-1` · max `-1` |
    | Ürt·Elitra | 100.0% | 1 | min `-1` · max `-1` |

??? abstract "Tarih"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | min `2026-03-16T00:00:00` · max `2026-03-16T00:00:00` |
    | eTic·Adım | 100.0% | 3 | min `2026-01-08T00:00:00` · max `2026-08-22T00:00:00` |
    | Ürt·Elitra | 100.0% | 93 | min `2026-01-12T00:00:00` · max `2026-11-17T00:00:00` |

??? abstract "LOKASYON"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 20 | `376` (300); `374` (300); `305` (300); `306` (300); `299` (300); `304` (300); `303` (300); `307` (300) |
    | Ürt·Elitra | 100.0% | 2548 | `121262` (54); `123404` (48); `123249` (38); `121256` (27); `121255` (27); `121243` (20); `124625` (16); `120564` (16) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:38:34 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:02:06 |
| Sip·V1 | siparis | 0 | 2026-10-13 12:32:27 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:32:48 |
| Mezb·V3 | mezbaha | 0 | 2026-11-13 08:52:13 |
| Topt·V8 | toptan | 27 | 2026-08-25 12:02:05 |
| eTic·Adım | eticaret | 15.620 | 2026-10-31 10:03:50 |
| eTic·DBMob | eticaret | 0 | 2026-08-24 13:41:24 |
| Ürt·Elitra | uretim | 11.456 | 2026-09-22 10:09:59 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-10-06 23:35:44 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__TABLOSEVKBARKOD.md`</small>

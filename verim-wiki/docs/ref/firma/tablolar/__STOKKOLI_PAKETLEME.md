# __STOKKOLI_PAKETLEME

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Üretimde koli paketleme takibi (paketlenen/paketlenecek/kalan). Veri yok.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `Paketleme_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  | **100.0** | – |  |
| 2 | `Uretim_FID` | int |  | → [URETIM](../tablolar/URETIM.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  | **100.0** | – |  |
| 3 | `StokKoli_FID` | int |  | → [STOKKOLI](../tablolar/STOKKOLI.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  | **100.0** | – |  |
| 4 | `PaketlenenMiktar` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  | **100.0** | – |  |
| 5 | `PaketlenecekMiktar` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  | **100.0** | – |  |
| 6 | `Kalan` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  | 0.1 | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Uretim_FID` → [URETIM](../tablolar/URETIM.md) _(SQL kodundan)_
- `StokKoli_FID` → [STOKKOLI](../tablolar/STOKKOLI.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["__STOKKOLI_PAKETLEME"] -->|Uretim_FID| n1["URETIM"]
    n0["__STOKKOLI_PAKETLEME"] -->|StokKoli_FID| n2["STOKKOLI"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK___STOKKOLI_PAKETLEME | CLUSTERED | ✓ | ✓ | Paketleme_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "Paketleme_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 100.0% | 5000 | min `1` · max `7050` |

??? abstract "Uretim_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 100.0% | 4387 | min `127806` · max `160904` |

??? abstract "StokKoli_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 100.0% | 297 | min `350` · max `17007` |

??? abstract "PaketlenenMiktar"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 100.0% | 18 | `1` (3098); `2` (1443); `4` (205); `3` (112); `8` (46); `6` (29); `5` (21); `10` (18) |

??? abstract "PaketlenecekMiktar"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 100.0% | 18 | `1` (3099); `2` (1445); `4` (206); `3` (111); `8` (46); `6` (29); `5` (21); `10` (18) |

??? abstract "Kalan"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 0.1% | 2 | `1` (4); `2` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 09:09:03 |
| Rest·Altın | restoran | 0 | 2023-02-04 17:01:48 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:13:20 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:40:17 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:40:36 |
| Topt·V8 | toptan | 0 | 2026-03-13 14:43:32 |
| eTic·Adım | eticaret | 0 | 2026-01-06 00:01:30 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:58:44 |
| Ürt·Elitra | uretim | 7.050 | 2026-01-05 08:10:33 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:46:30 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__STOKKOLI_PAKETLEME.md`</small>

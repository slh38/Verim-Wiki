# BELGENOTU

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Fatura](../moduller/fatura.md) · **Belge durumu:** ✏️ taslak

> Fatura, sipariş, irsaliye veya stok fişine eklenen uzun serbest not.

## Açıklama

Kolonlar: `Fatura_FID` / `Siparis_FID` / `Irsaliye_FID` / `StokFisi_FID` (biri dolu), `Notlar`. V8'de 206 kayıt. `__BAKIMONARIMFATURALANDIR` bakım notlarını faturaya buradan taşır.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `BelgeNotu_ID` 🔑 identity | int |  |  |  |  | **100.0** |  |  | **100.0** |  |  | **100.0** |  |  |
| 2 | `Fatura_FID` | int | ✓ | → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_ |  |  | · |  |  | 31.6 |  |  | **100.0** |  |  |
| 3 | `Notlar` | text | ✓ |  |  |  | **100.0** |  |  | **93.7** |  |  | **100.0** |  |  |
| 4 | `Siparis_FID` | int | ✓ | → [SIPARIS](../tablolar/SIPARIS.md) _(SQL kodundan)_ |  |  | · |  |  | **62.6** |  |  | · |  |  |
| 5 | `Irsaliye_FID` | int | ✓ | → [IRSALIYE](../tablolar/IRSALIYE.md) _(SQL kodundan)_ |  |  | · |  |  | · |  |  | · |  |  |
| 6 | `StokFisi_FID` | int | ✓ | → [STOKFISI](../tablolar/STOKFISI.md) _(SQL kodundan)_ |  |  | · |  |  | · |  |  | · |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Fatura_FID` → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_
- `Siparis_FID` → [SIPARIS](../tablolar/SIPARIS.md) _(SQL kodundan)_
- `Irsaliye_FID` → [IRSALIYE](../tablolar/IRSALIYE.md) _(SQL kodundan)_
- `StokFisi_FID` → [STOKFISI](../tablolar/STOKFISI.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["BELGENOTU"] -->|Fatura_FID| n1["FATURA"]
    n0["BELGENOTU"] -->|Siparis_FID| n2["SIPARIS"]
    n0["BELGENOTU"] -->|Irsaliye_FID| n3["IRSALIYE"]
    n0["BELGENOTU"] -->|StokFisi_FID| n4["STOKFISI"]
    style n0 fill:#f9d71c,color:#000
    ```

## Yerel geliştirmenin (`__`) bu çekirdek tabloya dokunduğu yerler

<small>Bu tablo Verim çekirdeğine ait; aşağıdaki `__` nesneleri sonradan eklenmiştir ve tablonun davranışını değiştirir.</small>

- **Tabloya eklenmiş `__` trigger'lar (0):** —
- **Tabloya yazan `__` SP/fonksiyonlar (1):** [__BAKIMONARIMFATURALANDIR](../prosedurler/__BAKIMONARIMFATURALANDIR.md)

## Bu tabloyu kullanan nesneler

**Yazanlar (1):** [__BAKIMONARIMFATURALANDIR](../prosedurler/__BAKIMONARIMFATURALANDIR.md)

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__BELGENOTU | CLUSTERED | ✓ | ✓ | BelgeNotu_ID |  |
| PK_BELGENOTU | CLUSTERED | ✓ | ✓ | BelgeNotu_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "BelgeNotu_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | min `1` · max `1` |
    | Topt·V8 | 100.0% | 206 | min `1` · max `2201` |
    | Ürt·Elitra | 100.0% | 4 | min `1` · max `4` |

??? abstract "Fatura_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 31.6% | 65 | min `35` · max `8605` |
    | Ürt·Elitra | 100.0% | 4 | min `163` · max `3190` |

??? abstract "Siparis_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 62.6% | 129 | min `37` · max `4332` |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 08:59:17 |
| Rest·Altın | restoran | 0 | 2025-12-20 16:11:11 |
| Sip·V1 | siparis | 1 | 2025-08-16 15:37:43 |
| Rest·V2 | restoran | 0 | 2025-11-20 16:07:38 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:34:53 |
| Topt·V8 | toptan | 206 | 2025-09-24 10:00:36 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:58:55 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:52:18 |
| Ürt·Elitra | uretim | 4 | 2026-01-05 08:07:37 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:28 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:44:48 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/BELGENOTU.md`</small>

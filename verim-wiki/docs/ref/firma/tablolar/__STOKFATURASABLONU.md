# __STOKFATURASABLONU

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Restoran / POS / Yazarkasa](../moduller/restoran.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Ürün × opsiyon bağlantısı — bir üründe hangi opsiyonların seçilebileceği ve ürüne özel opsiyon fiyatı (Altıntabak'ta 1.685).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `StokFaturaSablonu_ID` 🔑 identity | int |  |  |  | **100.0** |  | **100.0** |  |  |  |  |  | – |  |
| 2 | `StokKart_FID` | int |  | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  | **100.0** |  | **100.0** |  |  |  |  |  | – |  |
| 3 | `FaturaStokDetaySablonDT_FID` | int |  |  |  | **100.0** |  | **100.0** |  |  |  |  |  | – |  |
| 4 | `FaturaStokDetaySablonDTFiyat` | decimal(18,6) | ✓ |  |  | 8.7 |  | 3.3 |  |  |  |  |  | – |  |
| 5 | `SiraNo` | int | ✓ |  |  | · |  | · |  |  |  |  |  | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_
- `FaturaStokDetaySablonDT_FID` → ❓ _hedef bulunamadı_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["__STOKFATURASABLONU"] -->|StokKart_FID| n1["STOKKART"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (5):** [__FaturaWebIslemleri](../prosedurler/__FaturaWebIslemleri.md), [__GeraPOSStokGetir](../prosedurler/__GeraPOSStokGetir.md), [__GETIRALTOZELLIK](../viewler/__GETIRALTOZELLIK.md), [__StokSil](../prosedurler/__StokSil.md), [__YEMEKSEPETIOZELLIKALTOZELLIK](../viewler/__YEMEKSEPETIOZELLIKALTOZELLIK.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK___StokFaturaSablonu | CLUSTERED | ✓ | ✓ | StokFaturaSablonu_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "StokFaturaSablonu_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 1685 | min `1` · max `2382` |
    | Rest·V2 | 100.0% | 30 | min `2` · max `1174` |

??? abstract "StokKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 99 | min `2` · max `228` |
    | Rest·V2 | 100.0% | 12 | min `4` · max `1183` |

??? abstract "FaturaStokDetaySablonDT_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 84 | min `1` · max `86` |
    | Rest·V2 | 100.0% | 5 | min `1` · max `7` |

??? abstract "FaturaStokDetaySablonDTFiyat"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 8.7% | 60 | `40` (20); `30` (9); `25` (9); `10` (8); `50` (7); `250` (6); `20` (5); `170` (5) |
    | Rest·V2 | 3.3% | 1 | `-50` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 09:09:02 |
| Rest·Altın | restoran | 1.685 | 2023-01-16 11:58:39 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:13:20 |
| Rest·V2 | restoran | 30 | 2022-05-09 09:40:17 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:40:36 |
| Topt·V8 | toptan | 0 | 2026-03-13 14:43:32 |
| eTic·Adım | eticaret | 0 | 2026-01-06 00:01:30 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:58:43 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:10:33 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:46:30 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__STOKFATURASABLONU.md`</small>

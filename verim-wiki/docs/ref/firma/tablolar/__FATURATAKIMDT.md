# __FATURATAKIMDT

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Fatura](../moduller/fatura.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Takım (set) ürün içeren fatura satırının bileşenleri — hangi alt ürünlerden hangi miktarda çıkıldığı.

## Açıklama

Kolonlar: `FaturaDT_FID` (takım satırı), `StokKart_FID` (takım), `StokKart2_FID` (bileşen), `Miktar`, `ToplamMiktar`, `Birimi`, `Fiyat`, `REFCARP`, `LOKASYON`, `WebFaturaTakimDT_ID`. Satır silinince `__J_FATURADT_DELETE` temizler. İncelenen DB'lerde veri yok.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `FaturaTakimDT_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  | **100.0** | – |  |
| 2 | `Irsaliye_FID` | int | ✓ | → [IRSALIYE](../tablolar/IRSALIYE.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  | **100.0** | – |  |
| 3 | `Fatura_FID` | int | ✓ | → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  | · | – |  |
| 4 | `FaturaDT_FID` | int | ✓ | → [FATURADT](../tablolar/FATURADT.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  | **100.0** | – |  |
| 5 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  | **100.0** | – |  |
| 6 | `StokKart2_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  | **100.0** | – |  |
| 7 | `WebFaturaTakimDT_ID` | int | ✓ |  |  |  |  |  |  |  |  |  | **100.0** | – |  |
| 8 | `StokKodu` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  | **100.0** | – |  |
| 9 | `StokAdi` | varchar(75) | ✓ |  |  |  |  |  |  |  |  |  | **100.0** | – |  |
| 10 | `Miktar` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  | **100.0** | – |  |
| 11 | `ToplamMiktar` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  | **100.0** | – |  |
| 12 | `Birimi` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  | **100.0** | – |  |
| 13 | `Fiyat` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  | 1.2 | – |  |
| 14 | `ToplamFiyat` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  | · | – |  |
| 15 | `Satir` | varchar(8) | ✓ |  |  |  |  |  |  |  |  |  | **100.0** | – |  |
| 16 | `REFCARP` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  | · | – |  |
| 17 | `LOKASYON` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  | · | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Irsaliye_FID` → [IRSALIYE](../tablolar/IRSALIYE.md) _(SQL kodundan)_
- `Fatura_FID` → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_
- `FaturaDT_FID` → [FATURADT](../tablolar/FATURADT.md) _(SQL kodundan)_
- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_
- `StokKart2_FID` → [STOKKART](../tablolar/STOKKART.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["__FATURATAKIMDT"] -->|Irsaliye_FID| n1["IRSALIYE"]
    n0["__FATURATAKIMDT"] -->|Fatura_FID| n2["FATURA"]
    n0["__FATURATAKIMDT"] -->|FaturaDT_FID| n3["FATURADT"]
    n0["__FATURATAKIMDT"] -->|StokKart_FID| n4["STOKKART"]
    n0["__FATURATAKIMDT"] -->|StokKart2_FID| n4["STOKKART"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (1):** [__J_FATURADT_DELETE](../triggerlar/__J_FATURADT_DELETE.md)

**Okuyanlar (2):** [__AlisFaturasiGirisCikislariniYap](../prosedurler/__AlisFaturasiGirisCikislariniYap.md), [__AlisIrsaliyesiGirisCikislariniYap](../prosedurler/__AlisIrsaliyesiGirisCikislariniYap.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_FaturaTAKIMDT | CLUSTERED | ✓ | ✓ | FaturaTakimDT_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "FaturaTakimDT_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 100.0% | 3827 | min `1` · max `3827` |

??? abstract "Irsaliye_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 100.0% | 791 | min `1` · max `4112` |

??? abstract "FaturaDT_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 100.0% | 1440 | min `1` · max `9884` |

??? abstract "StokKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 100.0% | 163 | min `2670` · max `16956` |

??? abstract "StokKart2_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 100.0% | 191 | min `795` · max `17032` |

??? abstract "WebFaturaTakimDT_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 100.0% | 3 | min `73` · max `79` |

??? abstract "StokKodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 100.0% | 163 | `S-006273` (223); `S-006495` (171); `S-006109` (125); `S-005968` (116); `S-005999` (112); `S-006547` (107); `S-005973` (103); `S-006178` (88) |

??? abstract "StokAdi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 100.0% | 168 | `MABEL 3'LÜ KANEPE` (223); `MABEL BERJER DÖNER AYAKLI` (171); `PRADA KÖŞE MODÜLÜ (C)` (125); `DİANA 3'LÜ KANEPE` (116); `DİANA TEKLİ` (112); `LİVA KÖŞE MODÜLÜ (C)` (107); `LİVA 3'LÜ KANEPE` (103); `PRADA KOLLU ÜÇLÜ SAĞ-3(R)` (88) |

??? abstract "Miktar"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 100.0% | 4 | `1` (2130); `2` (1624); `4` (61); `3` (12) |

??? abstract "ToplamMiktar"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 100.0% | 13 | `1` (1883); `2` (1632); `4` (155); `3` (60); `8` (51); `6` (18); `7` (8); `5` (5) |

??? abstract "Birimi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 100.0% | 1 | `ADET` (3827) |

??? abstract "Fiyat"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 1.2% | 13 | `4941` (6); `10721` (6); `4857` (4); `9622` (4); `5395` (4); `13530` (4); `13550` (4); `5163` (3) |

??? abstract "Satir"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 100.0% | 101 | `1-0002` (579); `1-0001` (579); `2-0002` (280); `2-0001` (280); `1-0003` (178); `3-0002` (169); `3-0001` (169); `2-0003` (125) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 09:08:47 |
| Rest·Altın | restoran | 0 | 2023-02-04 17:01:45 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:13:17 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:40:16 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:40:35 |
| Topt·V8 | toptan | 0 | 2026-03-13 14:43:29 |
| eTic·Adım | eticaret | 0 | 2026-01-06 00:01:25 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:58:40 |
| Ürt·Elitra | uretim | 3.827 | 2026-01-05 08:10:31 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:46:27 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__FATURATAKIMDT.md`</small>

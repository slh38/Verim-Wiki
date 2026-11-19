# __URTASAMAHAREKETI

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Aşama başlama/bitiş olayları (emir, aşama, sıra, zaman, önceki zaman, durum, miktar); __UrtAsamaHareketiKaydet yazar, __UretimDetayli okur. Elitra 2.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `UrtAsamaHareketi_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  | **100.0** | – |  |
| 2 | `Uretim_FID` | int | ✓ | → [URETIM](../tablolar/URETIM.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  | **100.0** | – |  |
| 3 | `AsamaSiraNo` | int | ✓ |  |  |  |  |  |  |  |  |  | **100.0** | – |  |
| 4 | `Tarih` | datetime | ✓ |  |  |  |  |  |  |  |  |  | **100.0** | – |  |
| 5 | `Saat` | time | ✓ |  |  |  |  |  |  |  |  |  | **100.0** | – |  |
| 6 | `Aciklama` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  | · | – |  |
| 8 | `Durumu` | smallint | ✓ |  |  |  |  |  |  |  |  |  | **100.0** | – |  |
| 9 | `UretimAsamaAdi_FID` | int | ✓ | → [URETIMASAMAADI](../tablolar/URETIMASAMAADI.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  | **100.0** | – |  |
| 10 | `Miktar` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  | **100.0** | – |  |
| 11 | `OncekiZaman` | datetime | ✓ |  |  |  |  |  |  |  |  |  | **100.0** | – |  |
| 12 | `Zaman` | datetime | ✓ |  |  |  |  |  |  |  |  |  | **100.0** | – |  |
| 13 | `Operator_FID` | int | ✓ |  |  |  |  |  |  |  |  |  | · | – |  |
| 14 | `OncekiSaat` | time | ✓ |  |  |  |  |  |  |  |  |  | **50.0** | – |  |
| 15 | `Sira` | int | ✓ |  |  |  |  |  |  |  |  |  | · | – |  |
| 16 | `Tamamlandi` | bit | ✓ |  |  |  |  |  |  |  |  |  | · | – |  |
| 23 | `Sure` hesaplanan | int | ✓ |  |  |  |  |  |  |  |  |  | · | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Uretim_FID` → [URETIM](../tablolar/URETIM.md) _(SQL kodundan)_
- `UretimAsamaAdi_FID` → [URETIMASAMAADI](../tablolar/URETIMASAMAADI.md) _(ad kuralından tahmin)_
- `Operator_FID` → ❓ _hedef bulunamadı_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["__URTASAMAHAREKETI"] -->|Uretim_FID| n1["URETIM"]
    n0["__URTASAMAHAREKETI"] -->|UretimAsamaAdi_FID| n2["URETIMASAMAADI"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (1):** [__UrtAsamaHareketiKaydet](../prosedurler/__UrtAsamaHareketiKaydet.md)

**Okuyanlar (3):** [__UretimDetayli](../fonksiyonlar/__UretimDetayli.md), [__UretimDetayliOperatorBazli](../fonksiyonlar/__UretimDetayliOperatorBazli.md), [__URTASAMAHAREKETI](../tablolar/__URTASAMAHAREKETI.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_URTASAMAHAREKETI__ID__ | CLUSTERED | ✓ | ✓ | UrtAsamaHareketi_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "UrtAsamaHareketi_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 100.0% | 2 | min `1` · max `2` |

??? abstract "Uretim_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 100.0% | 1 | min `148308` · max `148308` |

??? abstract "AsamaSiraNo"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 100.0% | 1 | `1` (2) |

??? abstract "Tarih"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 100.0% | 1 | min `2026-07-20T00:00:00` · max `2026-07-20T00:00:00` |

??? abstract "Saat"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 100.0% | 2 | min `10:03:20` · max `10:04:48` |

??? abstract "Durumu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 100.0% | 2 | `2` (1); `1` (1) |

??? abstract "UretimAsamaAdi_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 100.0% | 1 | min `11` · max `11` |

??? abstract "Miktar"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 100.0% | 2 | `1` (1); `8` (1) |

??? abstract "OncekiZaman"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 100.0% | 1 | min `2026-07-20T00:00:00` · max `2026-07-20T00:00:00` |

??? abstract "Zaman"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 100.0% | 1 | min `2026-07-20T00:00:00` · max `2026-07-20T00:00:00` |

??? abstract "OncekiSaat"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 50.0% | 1 | min `10:03:20` · max `10:03:20` |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:38:30 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:02:02 |
| Sip·V1 | siparis | 0 | 2026-10-13 12:32:20 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:32:43 |
| Mezb·V3 | mezbaha | 0 | 2026-11-13 08:52:08 |
| Topt·V8 | toptan | 0 | 2026-08-25 12:02:01 |
| eTic·Adım | eticaret | 0 | 2026-10-31 10:03:38 |
| eTic·DBMob | eticaret | 0 | 2026-08-24 13:41:15 |
| Ürt·Elitra | uretim | 2 | 2026-09-22 10:09:35 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-10-06 23:35:40 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__URTASAMAHAREKETI.md`</small>

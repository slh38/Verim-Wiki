# __N11_AYAR

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 N11 ek ayarları. Boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `Ayar_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  | **100.0** |  | – |  |
| 2 | `StokKart_ID` | int | ✓ |  |  |  |  |  |  |  |  | **100.0** |  | – |  |
| 3 | `Category_ID` | bigint | ✓ |  |  |  |  |  |  |  |  | **100.0** |  | – |  |
| 4 | `Attr_ID` | bigint |  |  |  |  |  |  |  |  |  | **100.0** |  | – |  |
| 5 | `AttrName` | varchar(100) |  |  |  |  |  |  |  |  |  | **100.0** |  | – |  |
| 6 | `Value` | varchar(100) | ✓ |  |  |  |  |  |  |  |  | **61.5** |  | – |  |
| 7 | `Mandatory` | bit |  |  |  |  |  |  |  |  |  | **60.7** |  | – |  |
| 8 | `AnaKategori` | bigint | ✓ |  |  |  |  |  |  |  |  | **100.0** |  | – |  |
| 9 | `AltKategori` | bigint | ✓ |  |  |  |  |  |  |  |  | **100.0** |  | – |  |
| 10 | `AltKategori2` | bigint | ✓ |  |  |  |  |  |  |  |  | 22.8 |  | – |  |
| 11 | `AltStokBoyut1` | int | ✓ |  |  |  |  |  |  |  |  | · |  | – |  |
| 12 | `AltStokBoyut2` | int | ✓ |  |  |  |  |  |  |  |  | · |  | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

—

**Bu tabloya referans veren tablolar (0):**

—

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (1):** [__N11](../viewler/__N11.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK___N11_AYAR | CLUSTERED | ✓ | ✓ | Ayar_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "Ayar_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·DBMob | 100.0% | 377 | min `1` · max `520` |

??? abstract "StokKart_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·DBMob | 100.0% | 104 | min `82` · max `5856` |

??? abstract "Category_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·DBMob | 100.0% | 19 | min `1000212` · max `1165207` |

??? abstract "Attr_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·DBMob | 100.0% | 46 | min `1` · max `7589` |

??? abstract "AnaKategori"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·DBMob | 100.0% | 4 | min `1000210` · max `1000604` |

??? abstract "AltKategori"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·DBMob | 100.0% | 9 | min `1000211` · max `1165207` |

??? abstract "AltKategori2"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·DBMob | 22.8% | 3 | min `0` · max `1000360` |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 09:08:54 |
| Rest·Altın | restoran | 0 | 2025-05-29 16:04:58 |
| Sip·V1 | siparis | 0 | 2025-04-10 08:32:33 |
| Rest·V2 | restoran | 0 | 2025-11-20 16:06:44 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:40:35 |
| Topt·V8 | toptan | 0 | 2026-03-13 14:43:30 |
| eTic·Adım | eticaret | 0 | 2026-01-06 00:01:27 |
| eTic·DBMob | eticaret | 377 | 2026-01-01 10:58:42 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:10:32 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:46:28 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__N11_AYAR.md`</small>

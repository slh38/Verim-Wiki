# __N11_BARKOD

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 N11'e gönderilen barkodlar (V21 19).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `Id` 🔑 identity | int |  |  | **100.0** |  |  |  |  |  |  | **100.0** |  | – |  |
| 2 | `StokKart_ID` | int | ✓ |  | **100.0** |  |  |  |  |  |  | **100.0** |  | – |  |
| 3 | `N11_ID` | bigint | ✓ |  | **100.0** |  |  |  |  |  |  | **100.0** |  | – |  |
| 4 | `Barkod` | varchar(50) | ✓ |  | **100.0** |  |  |  |  |  |  | **100.0** |  | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

—

**Bu tabloya referans veren tablolar (0):**

—

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK___N11_BARKOD | CLUSTERED | ✓ | ✓ | Id |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "Id"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 19 | min `104` · max `122` |
    | eTic·DBMob | 100.0% | 218 | min `1` · max `1213` |

??? abstract "StokKart_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 13 | min `103` · max `296820` |
    | eTic·DBMob | 100.0% | 208 | min `28` · max `8799` |

??? abstract "N11_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 19 | min `115672602` · max `739131980` |
    | eTic·DBMob | 100.0% | 212 | min `645575455` · max `812945023` |

??? abstract "Barkod"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 19 | `[13 hane]` (16); `TYBNOUCF283QEGIF38` (1); `TYBMNWN7WIV4LCB719` (1); `[14 hane]` (1) |
    | eTic·DBMob | 100.0% | 212 | `[13 hane]` (217); `HBV000012F5N8` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 19 | 2026-01-01 09:08:54 |
| Rest·Altın | restoran | 0 | 2025-02-24 13:47:34 |
| Sip·V1 | siparis | 0 | 2025-03-06 07:36:21 |
| Rest·V2 | restoran | 0 | 2025-11-20 16:06:44 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:40:35 |
| Topt·V8 | toptan | 0 | 2026-03-13 14:43:30 |
| eTic·Adım | eticaret | 0 | 2026-01-06 00:01:27 |
| eTic·DBMob | eticaret | 218 | 2026-01-01 10:58:42 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:10:32 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:46:28 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__N11_BARKOD.md`</small>

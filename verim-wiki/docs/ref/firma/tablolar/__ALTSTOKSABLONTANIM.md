# __ALTSTOKSABLONTANIM

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Varyant şablon türleri sözlüğü (5 sabit kayıt, tüm DB'lerde aynı).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `AltStokSablonTanim_ID` 🔑 identity | int |  |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | – | **100.0** |
| 2 | `Tanim` | nvarchar(50) |  |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | – | **100.0** |
| 3 | `Aciklama` | nvarchar(100) |  |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | – | **100.0** |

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
| PK___ALTSTOKSABLONTANIM | CLUSTERED | ✓ | ✓ | AltStokSablonTanim_ID,Aciklama |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "AltStokSablonTanim_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 5 | min `1` · max `5` |
    | Rest·Altın | 100.0% | 5 | min `1` · max `5` |
    | Sip·V1 | 100.0% | 5 | min `1` · max `5` |
    | Rest·V2 | 100.0% | 5 | min `1` · max `5` |
    | Mezb·V3 | 100.0% | 5 | min `1` · max `5` |
    | Topt·V8 | 100.0% | 5 | min `1` · max `5` |
    | eTic·Adım | 100.0% | 5 | min `1` · max `5` |
    | eTic·DBMob | 100.0% | 5 | min `1` · max `5` |
    | Ürt·Elitra | 100.0% | 5 | min `1` · max `5` |
    | Ürt·Brango | 100.0% | 5 | min `1` · max `5` |

??? abstract "Tanim"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 5 | `Renk ve Numarası` (1); `Renk ve Bedeni` (1); `Numarası` (1); `Bedeni` (1); `Rengi` (1) |
    | Rest·Altın | 100.0% | 5 | `Renk ve Numarası` (1); `Renk ve Bedeni` (1); `Numarası` (1); `Bedeni` (1); `Rengi` (1) |
    | Sip·V1 | 100.0% | 5 | `Renk ve Numarası` (1); `Renk ve Bedeni` (1); `Numarası` (1); `Bedeni` (1); `Rengi` (1) |
    | Rest·V2 | 100.0% | 5 | `Renk ve Numarası` (1); `Renk ve Bedeni` (1); `Numarası` (1); `Bedeni` (1); `Rengi` (1) |
    | Mezb·V3 | 100.0% | 5 | `Renk ve Numarası` (1); `Renk ve Bedeni` (1); `Numarası` (1); `Bedeni` (1); `Rengi` (1) |
    | Topt·V8 | 100.0% | 5 | `Renk ve Numarası` (1); `Renk ve Bedeni` (1); `Numarası` (1); `Bedeni` (1); `Rengi` (1) |
    | eTic·Adım | 100.0% | 5 | `Renk ve Numarası` (1); `Renk ve Bedeni` (1); `Numarası` (1); `Bedeni` (1); `Rengi` (1) |
    | eTic·DBMob | 100.0% | 5 | `Renk ve Numarası` (1); `Renk ve Bedeni` (1); `Numarası` (1); `Bedeni` (1); `Rengi` (1) |
    | Ürt·Elitra | 100.0% | 5 | `Renk ve Numarası` (1); `Renk ve Bedeni` (1); `Numarası` (1); `Bedeni` (1); `Rengi` (1) |
    | Ürt·Brango | 100.0% | 5 | `Renk ve Numarası` (1); `Renk ve Bedeni` (1); `Numarası` (1); `Bedeni` (1); `Rengi` (1) |

??? abstract "Aciklama"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 5 | `Renk-Numara` (1); `Renk-Beden` (1); `Numara` (1); `Beden` (1); `Renk` (1) |
    | Rest·Altın | 100.0% | 5 | `Renk-Numara` (1); `Renk-Beden` (1); `Numara` (1); `Beden` (1); `Renk` (1) |
    | Sip·V1 | 100.0% | 5 | `Renk-Numara` (1); `Renk-Beden` (1); `Numara` (1); `Beden` (1); `Renk` (1) |
    | Rest·V2 | 100.0% | 5 | `Renk-Numara` (1); `Renk-Beden` (1); `Numara` (1); `Beden` (1); `Renk` (1) |
    | Mezb·V3 | 100.0% | 5 | `Renk-Numara` (1); `Renk-Beden` (1); `Numara` (1); `Beden` (1); `Renk` (1) |
    | Topt·V8 | 100.0% | 5 | `Renk-Numara` (1); `Renk-Beden` (1); `Numara` (1); `Beden` (1); `Renk` (1) |
    | eTic·Adım | 100.0% | 5 | `Renk-Numara` (1); `Renk-Beden` (1); `Numara` (1); `Beden` (1); `Renk` (1) |
    | eTic·DBMob | 100.0% | 5 | `Renk-Numara` (1); `Renk-Beden` (1); `Numara` (1); `Beden` (1); `Renk` (1) |
    | Ürt·Elitra | 100.0% | 5 | `Renk-Numara` (1); `Renk-Beden` (1); `Numara` (1); `Beden` (1); `Renk` (1) |
    | Ürt·Brango | 100.0% | 5 | `Renk-Numara` (1); `Renk-Beden` (1); `Numara` (1); `Beden` (1); `Renk` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 5 | 2026-01-01 09:08:38 |
| Rest·Altın | restoran | 5 | 2023-02-04 17:01:42 |
| Sip·V1 | siparis | 5 | 2025-01-04 15:13:15 |
| Rest·V2 | restoran | 5 | 2022-05-09 09:40:14 |
| Mezb·V3 | mezbaha | 5 | 2026-01-02 11:40:34 |
| Topt·V8 | toptan | 5 | 2026-03-13 14:43:28 |
| eTic·Adım | eticaret | 5 | 2026-01-06 00:01:21 |
| eTic·DBMob | eticaret | 5 | 2026-01-01 10:58:38 |
| Ürt·Elitra | uretim | 5 | 2026-01-05 08:06:34 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 5 | 2026-01-05 10:46:25 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__ALTSTOKSABLONTANIM.md`</small>

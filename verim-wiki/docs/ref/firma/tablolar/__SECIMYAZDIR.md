# __SECIMYAZDIR

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Restoran / POS / Yazarkasa](../moduller/restoran.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Seçilen sipariş satırlarının toplu yazdırma işi (başlık, tarih).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `SecimYazdir_ID` 🔑 identity | int |  |  |  |  | **100.0** |  | **100.0** |  |  |  | **100.0** | – | **100.0** |
| 2 | `SecimYazdirTarihi` | datetime | ✓ |  |  |  | **100.0** |  | **100.0** |  |  |  | **100.0** | – | **100.0** |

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
| PK___SECIMYAZDIR | CLUSTERED | ✓ | ✓ | SecimYazdir_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "SecimYazdir_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | min `1` · max `1` |
    | Mezb·V3 | 100.0% | 6 | min `1` · max `1003` |
    | Ürt·Elitra | 100.0% | 1 | min `1` · max `1` |
    | Ürt·Brango | 100.0% | 1 | min `1` · max `1` |

??? abstract "SecimYazdirTarihi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | min `2025-01-08T00:00:00` · max `2025-01-08T00:00:00` |
    | Mezb·V3 | 100.0% | 3 | min `2026-10-07T00:00:00` · max `2026-10-15T00:00:00` |
    | Ürt·Elitra | 100.0% | 1 | min `2026-10-07T00:00:00` · max `2026-10-07T00:00:00` |
    | Ürt·Brango | 100.0% | 1 | min `2026-01-12T00:00:00` · max `2026-01-12T00:00:00` |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 09:08:59 |
| Rest·Altın | restoran | 0 | 2023-02-04 17:01:47 |
| Sip·V1 | siparis | 1 | 2025-01-04 15:13:20 |
| Rest·V2 | restoran | 0 | 2023-05-01 14:42:30 |
| Mezb·V3 | mezbaha | 6 | 2026-01-02 11:40:36 |
| Topt·V8 | toptan | 0 | 2026-03-13 14:43:31 |
| eTic·Adım | eticaret | 0 | 2026-01-06 00:01:29 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:58:43 |
| Ürt·Elitra | uretim | 1 | 2026-01-05 08:10:33 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 1 | 2026-01-05 10:46:29 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__SECIMYAZDIR.md`</small>

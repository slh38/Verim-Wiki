# __KULLANICIDEPARTMANYETKISI

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Restoran / POS / Yazarkasa](../moduller/restoran.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Kullanıcının (garson/kasiyer) hangi restoran bölümlerinin masalarını görebileceği.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `Kullanici_FID` | int | ✓ |  |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |  |  |  | – |  |
| 2 | `Departman_FID` | int | ✓ |  |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |  |  |  | – |  |
| 3 | `Yetki` | bit | ✓ |  |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |  |  |  | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Kullanici_FID` → ❓ _hedef bulunamadı_
- `Departman_FID` → ❓ _hedef bulunamadı_

**Bu tabloya referans veren tablolar (0):**

—

## Bu tabloyu kullanan nesneler

**Yazanlar (1):** [__DEPARTMANSIL](../triggerlar/__DEPARTMANSIL.md)

**Okuyanlar (0):** —

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "Kullanici_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 17 | min `1` · max `18` |
    | Sip·V1 | 100.0% | 3 | min `1` · max `5` |
    | Rest·V2 | 100.0% | 6 | min `2` · max `14` |
    | Mezb·V3 | 100.0% | 1 | min `2` · max `2` |
    | Topt·V8 | 100.0% | 2 | min `1` · max `2` |

??? abstract "Departman_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 4 | min `1` · max `4` |
    | Sip·V1 | 100.0% | 1 | min `1` · max `1` |
    | Rest·V2 | 100.0% | 1 | min `5` · max `5` |
    | Mezb·V3 | 100.0% | 1 | min `1` · max `1` |
    | Topt·V8 | 100.0% | 1 | min `1` · max `1` |

??? abstract "Yetki"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 1 | `1` (68) |
    | Sip·V1 | 100.0% | 1 | `1` (3) |
    | Rest·V2 | 100.0% | 1 | `1` (6) |
    | Mezb·V3 | 100.0% | 1 | `1` (1) |
    | Topt·V8 | 100.0% | 1 | `1` (2) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 09:08:52 |
| Rest·Altın | restoran | 68 | 2023-02-04 17:01:46 |
| Sip·V1 | siparis | 3 | 2025-01-04 15:13:18 |
| Rest·V2 | restoran | 6 | 2022-05-09 09:40:16 |
| Mezb·V3 | mezbaha | 1 | 2026-01-02 11:40:35 |
| Topt·V8 | toptan | 2 | 2026-03-13 14:43:30 |
| eTic·Adım | eticaret | 0 | 2026-01-06 00:01:26 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:58:41 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:10:31 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:46:28 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__KULLANICIDEPARTMANYETKISI.md`</small>

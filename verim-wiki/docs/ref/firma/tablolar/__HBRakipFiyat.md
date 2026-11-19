# __HBRakipFiyat

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Hepsiburada'da izlenen rakiplerin fiyat geçmişi (piyasa, satış, sepet fiyatı, indirim oranı, tarih). Boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `Id` 🔑 identity | int |  |  |  |  |  |  |  |  |  | **100.0** |  | – |  |
| 2 | `Rakip_FID` | int | ✓ |  |  |  |  |  |  |  |  | **100.0** |  | – |  |
| 3 | `Root_Id` | int | ✓ |  |  |  |  |  |  |  |  | **100.0** |  | – |  |
| 4 | `PiyasaFiyati` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  | **100.0** |  | – |  |
| 5 | `SatisFiyati` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  | **100.0** |  | – |  |
| 6 | `IndirimOrani` | int | ✓ |  |  |  |  |  |  |  |  | · |  | – |  |
| 7 | `SepetFiyati` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  | · |  | – |  |
| 8 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  |  |  |  |  |  |  | **100.0** |  | – |  |
| 9 | `Tarih` | datetime | ✓ |  |  |  |  |  |  |  |  | **100.0** |  | – |  |
| 10 | `BARKODU` | varchar(50) | ✓ |  |  |  |  |  |  |  |  | **100.0** |  | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Rakip_FID` → ❓ _hedef bulunamadı_
- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["__HBRakipFiyat"] -->|StokKart_FID| n1["STOKKART"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (1):** [__PiyasaDurumAnalizi](../prosedurler/__PiyasaDurumAnalizi.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK___HBRakipFiyat | CLUSTERED | ✓ | ✓ | Id |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "Id"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·DBMob | 100.0% | 2 | min `1` · max `2` |

??? abstract "Rakip_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·DBMob | 100.0% | 2 | min `1` · max `2` |

??? abstract "Root_Id"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·DBMob | 100.0% | 1 | min `1` · max `1` |

??? abstract "PiyasaFiyati"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·DBMob | 100.0% | 2 | `886` (1); `885` (1) |

??? abstract "SatisFiyati"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·DBMob | 100.0% | 2 | `886` (1); `885` (1) |

??? abstract "StokKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·DBMob | 100.0% | 1 | min `3479` · max `3479` |

??? abstract "Tarih"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·DBMob | 100.0% | 1 | min `2023-10-27T14:00:42` · max `2023-10-27T14:00:42` |

??? abstract "BARKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·DBMob | 100.0% | 1 | `HBCV000052BQJ9` (2) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 09:08:49 |
| Rest·Altın | restoran | 0 | 2023-02-04 17:01:46 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:13:18 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:40:16 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:40:35 |
| Topt·V8 | toptan | 0 | 2026-03-13 14:43:29 |
| eTic·Adım | eticaret | 0 | 2026-01-06 00:01:25 |
| eTic·DBMob | eticaret | 2 | 2026-01-01 10:58:40 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:10:31 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:46:27 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__HBRakipFiyat.md`</small>

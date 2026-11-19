# TASIYICI

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sevkiyat / Ürün Toplama / Kargo / Rota](../moduller/sevkiyat.md) · **Belge durumu:** ✏️ taslak

> Taşıyıcı firmalar/şoförler (tür FIRMA/SAHIS, ünvan, VKN, ad-soyad, plaka, adres) — e-İrsaliye taşıyıcı bilgisi.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `Tasiyici_ID` 🔑 identity | int |  |  | **100.0** |  |  |  |  |  | **100.0** |  | **100.0** |  |  |
| 2 | `Turu` | varchar(10) | ✓ |  | **100.0** |  |  |  |  |  | **100.0** |  | **50.0** |  |  |
| 3 | `FirmaUnvani` | varchar(100) | ✓ |  | **100.0** |  |  |  |  |  | **100.0** |  | · |  |  |
| 4 | `VergiNo` | varchar(20) | ✓ |  | **100.0** |  |  |  |  |  | **100.0** |  | **100.0** |  |  |
| 5 | `Adi` | varchar(50) | ✓ |  | **100.0** |  |  |  |  |  | **100.0** |  | **100.0** |  |  |
| 6 | `Soyadi` | varchar(50) | ✓ |  | **100.0** |  |  |  |  |  | **100.0** |  | **100.0** |  |  |
| 7 | `Plaka` | varchar(20) | ✓ |  | **100.0** |  |  |  |  |  | **100.0** |  | **100.0** |  |  |
| 8 | `Varsayilan` | bit | ✓ |  | · |  |  |  |  |  | · |  | · |  |  |
| 9 | `Ili` | varchar(30) | ✓ |  | **100.0** |  |  |  |  |  | **100.0** |  | **50.0** |  |  |
| 10 | `Ilcesi` | varchar(30) | ✓ |  | **100.0** |  |  |  |  |  | **100.0** |  | **50.0** |  |  |
| 11 | `Ulke` | varchar(30) | ✓ |  | **100.0** |  |  |  |  |  | **100.0** |  | · |  |  |
| 12 | `PostaKodu` | varchar(5) | ✓ |  | **100.0** |  |  |  |  |  | **100.0** |  | · |  |  |
| 13 | `DorsePlakasi` | varchar(20) | ✓ |  | · |  |  |  |  |  | · |  | · |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

—

**Bu tabloya referans veren tablolar (1):**

- [EIRSALIYEBILGILERI](../tablolar/EIRSALIYEBILGILERI.md).`Tasiyici_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["EIRSALIYEBILGILERI"] -->|Tasiyici_FID| n1["TASIYICI"]
    style n1 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_TASIYICI | CLUSTERED | ✓ | ✓ | Tasiyici_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "Tasiyici_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 4 | min `1` · max `4` |
    | eTic·Adım | 100.0% | 4 | min `1` · max `4` |
    | Ürt·Elitra | 100.0% | 2 | min `1` · max `2` |

??? abstract "Turu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `FIRMA` (4) |
    | eTic·Adım | 100.0% | 1 | `FIRMA` (4) |
    | Ürt·Elitra | 50.0% | 1 | `SAHIS` (1) |

??? abstract "FirmaUnvani"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 4 | `Ra*** Mo*** Ço*** Ge***` (1); `MN*** KA*** YU*** VE***` (1); `Yu*** Ka*** Se*** A.***` (1); `Ar*** Ka*** Yu*** Yu***` (1) |
    | eTic·Adım | 100.0% | 4 | `AD*** RE*** SA***` (2); `AD*** RE*** MO***` (1); `AD*** RE***` (1) |

??? abstract "VergiNo"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 4 | `[10 haneli numara]` (4) |
    | eTic·Adım | 100.0% | 2 | `[10 haneli numara]` (4) |
    | Ürt·Elitra | 100.0% | 2 | `[11 haneli numara]` (1); `[10 haneli numara]` (1) |

??? abstract "Adi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 4 | `Ra*** Mo*** Ço*** Ge***` (1); `MN***` (1); `Yu***` (1); `AR***` (1) |
    | eTic·Adım | 100.0% | 3 | `BU***` (2); `MA***` (1); `ÖM***` (1) |
    | Ürt·Elitra | 100.0% | 2 | `ME***` (1); `cu***` (1) |

??? abstract "Soyadi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 3 | `Ka***` (2); `Te*** Ti***` (1); `KA***` (1) |
    | eTic·Adım | 100.0% | 3 | `DE***` (2); `FA***` (1); `ER***` (1) |
    | Ürt·Elitra | 100.0% | 2 | `BE***` (1); `de***` (1) |

??? abstract "Plaka"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 4 | `38***` (3); `34***` (1) |
    | eTic·Adım | 100.0% | 4 | `38***` (1); `38*** AO*** 05***` (1); `38*** AR*** 69***` (1); `38*** R*** 06***` (1) |
    | Ürt·Elitra | 100.0% | 2 | `01*** JB*** 99***` (1); `38***` (1) |

??? abstract "Ili"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 3 | `Kayseri` (2); `İstanbul` (1); `İSTANBUL` (1) |
    | eTic·Adım | 100.0% | 1 | `KAYSERİ` (4) |
    | Ürt·Elitra | 50.0% | 1 | `ADANA` (1) |

??? abstract "Ilcesi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 3 | `Melikgazi` (2); `Sarıyer` (1); `SARIYER` (1) |
    | eTic·Adım | 100.0% | 2 | `KOCASİNAN` (2); `HACILAR` (2) |
    | Ürt·Elitra | 50.0% | 1 | `SEYHAN` (1) |

??? abstract "Ulke"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 2 | `Türkiye` (3); `TÜRKİYE` (1) |
    | eTic·Adım | 100.0% | 1 | `TÜRKİYE` (4) |

??? abstract "PostaKodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 4 | `38***` (2); `34***` (2) |
    | eTic·Adım | 100.0% | 3 | `38***` (4) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 4 | 2026-01-01 09:01:08 |
| Rest·Altın | restoran | 0 | 2023-01-07 17:17:07 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:06 |
| Rest·V2 | restoran | 0 | 2025-11-20 16:07:52 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:35:54 |
| Topt·V8 | toptan | 0 | 2024-01-02 15:46:52 |
| eTic·Adım | eticaret | 4 | 2026-01-06 00:00:13 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:54:15 |
| Ürt·Elitra | uretim | 2 | 2026-01-05 08:08:48 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:06:23 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:45:44 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TASIYICI.md`</small>

# CARIBANKA

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Cari Hesap / Adres / Plasiyer / Risk](../moduller/cari.md) · **Belge durumu:** ✏️ taslak

> Carinin banka hesapları (banka, şube, hesap no, IBAN).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `CariBanka_ID` 🔑 identity | int |  |  | **100.0** |  |  |  |  |  |  |  | **100.0** |  |  |
| 2 | `CariKart_FID` | int | ✓ | → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_ | **100.0** |  |  |  |  |  |  |  | **100.0** |  |  |
| 3 | `BankaAdi` | varchar(50) | ✓ |  | **100.0** |  |  |  |  |  |  |  | **78.3** |  |  |
| 4 | `Sehir` | varchar(50) | ✓ |  | · |  |  |  |  |  |  |  | 2.4 |  |  |
| 5 | `SubeAdi` | varchar(50) | ✓ |  | · |  |  |  |  |  |  |  | 3.6 |  |  |
| 6 | `HesapNo` | varchar(50) | ✓ |  | · |  |  |  |  |  |  |  | 1.2 |  |  |
| 7 | `IbanNo` | varchar(50) | ✓ |  | · |  |  |  |  |  |  |  | **98.8** |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `CariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["CARIBANKA"] -->|CariKart_FID| n1["CARIKART"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (1):** [__CariSil](../prosedurler/__CariSil.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_CARIBANKA | CLUSTERED | ✓ | ✓ | CariBanka_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "CariBanka_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | min `1` · max `1` |
    | Ürt·Elitra | 100.0% | 83 | min `1` · max `83` |

??? abstract "CariKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | min `123` · max `123` |
    | Ürt·Elitra | 100.0% | 78 | min `94` · max `12465` |

??? abstract "BankaAdi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `1709` (1) |
    | Ürt·Elitra | 78.3% | 43 | `AKBANK` (4); `HALKBANKASI` (4); `KUVEYTTÜRK` (4); `GARANTİ BANKASI` (4); `ziraat` (3); `GARANTİ` (3); `garanti` (2); `DENİZBANK` (2) |

??? abstract "Sehir"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 2.4% | 1 | `KAYSERİ` (2) |

??? abstract "SubeAdi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 3.6% | 3 | ` ULUDAĞ TİCARİ` (1); `ESKİ SAN. ŞUBE` (1); `YENİ SAN. ŞUBE` (1) |

??? abstract "HesapNo"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 1.2% | 1 | `[9 haneli numara]` (1) |

??? abstract "IbanNo"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 98.8% | 80 | `TR***` (12); `TR*** 00*** 40*** 00***` (7); `TR*** 00*** 50*** 58***` (5); `TR*** 00*** 10*** 00***` (4); `TR*** 00*** 20*** 52***` (4); `TR*** 00*** 20*** 61***` (3); `TR*** 00*** 20*** 41***` (3); `TR*** 00*** 50*** 09***` (2) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 1 | 2026-01-01 09:01:18 |
| Rest·Altın | restoran | 0 | 2020-08-21 14:02:46 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:09 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:39:37 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:35:58 |
| Topt·V8 | toptan | 0 | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:59:47 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:54:33 |
| Ürt·Elitra | uretim | 83 | 2026-01-05 08:08:55 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:06:28 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:45:29 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/CARIBANKA.md`</small>

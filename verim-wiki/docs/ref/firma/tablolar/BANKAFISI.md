# BANKAFISI

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

> Toplu banka fişi başlığı (birden çok banka işlemini gruplar). Yalnız V1'de (56).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `BankaFisi_ID` 🔑 identity | int |  |  |  |  | **100.0** |  |  |  |  |  | **100.0** |  |  |
| 2 | `BankaKart_FID` | int | ✓ | → [BANKAKART](../tablolar/BANKAKART.md) _(SQL kodundan)_ |  |  | · |  |  |  |  |  | · |  |  |
| 3 | `ISLEMTIPI` | varchar(20) | ✓ |  |  |  | **100.0** |  |  |  |  |  | **100.0** |  |  |
| 4 | `SERINO` | varchar(20) | ✓ |  |  |  | **100.0** |  |  |  |  |  | **100.0** |  |  |
| 5 | `TARIHI` | datetime | ✓ |  |  |  | **100.0** |  |  |  |  |  | **100.0** |  |  |
| 6 | `BELGENO` | varchar(10) | ✓ |  |  |  | · |  |  |  |  |  | · |  |  |
| 7 | `OZELKOD` | varchar(20) | ✓ |  |  |  | · |  |  |  |  |  | · |  |  |
| 8 | `ACIKLAMA` | varchar(50) | ✓ |  |  |  | 1.8 |  |  |  |  |  | 4.3 |  |  |
| 9 | `BORC` | decimal(18,6) | ✓ |  |  |  | 1.8 |  |  |  |  |  | · |  |  |
| 10 | `ALACAK` | decimal(18,6) | ✓ |  |  |  | **98.2** |  |  |  |  |  | **100.0** |  |  |
| 11 | `ISLEMNO` | int | ✓ |  |  |  | · |  |  |  |  |  | · |  |  |
| 12 | `SAAT` | time | ✓ |  |  |  | **100.0** |  |  |  |  |  | **100.0** |  |  |
| 13 | `PARABIRIMI` | varchar(5) | ✓ |  |  |  | **100.0** |  |  |  |  |  | **100.0** |  |  |
| 14 | `ISLEMKURU` | decimal(18,6) | ✓ |  |  |  | · |  |  |  |  |  | · |  |  |
| 15 | `ISLEMKODU` | varchar(25) | ✓ |  |  |  | **100.0** |  |  |  |  |  | **100.0** |  |  |
| 16 | `Plasiyer_FID` | int | ✓ | → [PLASIYER](../tablolar/PLASIYER.md) _(SQL kodundan)_ |  |  | · |  |  |  |  |  | · |  |  |
| 17 | `SATICIADI` | varchar(30) | ✓ |  |  |  | · |  |  |  |  |  | · |  |  |
| 18 | `OzelKod_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ |  |  | 28.6 |  |  |  |  |  | · |  |  |
| 19 | `CARIDOVIZI` | varchar(5) | ✓ |  |  |  | · |  |  |  |  |  | · |  |  |
| 20 | `CARIKURU` | decimal(18,6) | ✓ |  |  |  | · |  |  |  |  |  | · |  |  |
| 21 | `SATIRACIKLAMASI` | varchar(100) | ✓ |  |  |  | · |  |  |  |  |  | · |  |  |
| 22 | `SATIRTUTARI` | decimal(18,6) | ✓ |  |  |  | · |  |  |  |  |  | · |  |  |
| 23 | `Sube_FID` | int | ✓ | → [SUBE](../tablolar/SUBE.md) _(ad kuralından tahmin)_ |  |  | · |  |  |  |  |  | · |  |  |
| 24 | `MasrafCariKart_FID` | int | ✓ | → [CARIKART](../tablolar/CARIKART.md) _(ad kuralından tahmin)_ |  |  | · |  |  |  |  |  | · |  |  |
| 25 | `MASRAFCARIKODU` | varchar(30) | ✓ |  |  |  | · |  |  |  |  |  | · |  |  |
| 26 | `MASRAFCARIADI` | varchar(75) | ✓ |  |  |  | · |  |  |  |  |  | · |  |  |
| 27 | `MASRAFCARIDOVIZI` | varchar(5) | ✓ |  |  |  | · |  |  |  |  |  | · |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `BankaKart_FID` → [BANKAKART](../tablolar/BANKAKART.md) _(SQL kodundan)_
- `Plasiyer_FID` → [PLASIYER](../tablolar/PLASIYER.md) _(SQL kodundan)_
- `OzelKod_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `Sube_FID` → [SUBE](../tablolar/SUBE.md) _(ad kuralından tahmin)_
- `MasrafCariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (1):**

- [BANKAISLEM](../tablolar/BANKAISLEM.md).`BankaFisi_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["BANKAFISI"] -->|BankaKart_FID| n1["BANKAKART"]
    n0["BANKAFISI"] -->|Plasiyer_FID| n2["PLASIYER"]
    n0["BANKAFISI"] -->|OzelKod_FID| n3["OZELLIST"]
    n0["BANKAFISI"] -->|Sube_FID| n4["SUBE"]
    n0["BANKAFISI"] -->|MasrafCariKart_FID| n5["CARIKART"]
    n6["BANKAISLEM"] -->|BankaFisi_FID| n0["BANKAFISI"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (1):** [__CariSil](../prosedurler/__CariSil.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__BANKAFISI | CLUSTERED | ✓ | ✓ | BankaFisi_ID |  |
| PK_BANKAFISI | CLUSTERED | ✓ | ✓ | BankaFisi_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "BankaFisi_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 56 | min `1` · max `57` |
    | Ürt·Elitra | 100.0% | 23 | min `1` · max `23` |

??? abstract "ISLEMTIPI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 2 | `Gönderilen Havale` (55); `Gelen Havale` (1) |
    | Ürt·Elitra | 100.0% | 1 | `Gönderilen Havale` (23) |

??? abstract "SERINO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 56 | `FİŞ00427` (1); `FİŞ00422` (1); `FİŞ00421` (1); `FİŞ00420` (1); `FİŞ00419` (1); `FİŞ00418` (1); `FİŞ00413` (1); `FİŞ00391` (1) |
    | Ürt·Elitra | 100.0% | 23 | `ELT-013-00/02084` (1); `ELT-013-00/02019` (1); `ELT-013-00/00411` (1); `ELT-013-00/00674` (1); `ELT-013-00/00656` (1); `ELT-013-00/00600` (1); `ELT-013-00/00582` (1); `ELT-013-00/00535` (1) |

??? abstract "TARIHI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 31 | min `2025-01-03T00:00:00` · max `2025-05-05T00:00:00` |
    | Ürt·Elitra | 100.0% | 23 | min `2026-01-09T00:00:00` · max `2026-11-10T00:00:00` |

??? abstract "ACIKLAMA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 1.8% | 1 | `SAFRANO NİSAN MAAŞ` (1) |
    | Ürt·Elitra | 4.3% | 1 | `ocak ayı avans` (1) |

??? abstract "BORC"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 1.8% | 1 | `1005498.01` (1) |

??? abstract "ALACAK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 98.2% | 55 | `697095.6` (1); `599862.71` (1); `1076752.98` (1); `1180909.67` (1); `1002221.44` (1); `1130243.67` (1); `1303533.26` (1); `596609.89` (1) |
    | Ürt·Elitra | 100.0% | 23 | `733069.08` (1); `741750` (1); `626806.24` (1); `726787.39` (1); `632771.54` (1); `750000` (1); `745850.86` (1); `623000` (1) |

??? abstract "SAAT"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 56 | min `09:01:00` · max `17:46:02` |
    | Ürt·Elitra | 100.0% | 23 | min `08:54:26` · max `17:06:19` |

??? abstract "PARABIRIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `TL` (56) |
    | Ürt·Elitra | 100.0% | 1 | `TL` (23) |

??? abstract "ISLEMKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 2 | `BN_GonderilenHavale` (55); `BN_GelenHavale` (1) |
    | Ürt·Elitra | 100.0% | 1 | `BN_GonderilenHavale` (23) |

??? abstract "OzelKod_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 28.6% | 1 | min `267` · max `267` |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-17 15:47:07 |
| Rest·Altın | restoran | 0 | 2020-08-21 14:02:47 |
| Sip·V1 | siparis | 56 | 2025-01-04 15:11:08 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:39:36 |
| Mezb·V3 | mezbaha | 0 | 2026-02-24 23:08:42 |
| Topt·V8 | toptan | 0 | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | 0 | 2026-01-25 22:04:28 |
| eTic·DBMob | eticaret | 0 | 2026-03-11 14:57:42 |
| Ürt·Elitra | uretim | 23 | 2026-02-19 09:13:18 |
| Ürt·Zelmira | uretim | 0 | 2026-03-30 09:30:38 |
| Ürt·Brango | uretim | 0 | 2026-01-13 10:29:00 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/BANKAFISI.md`</small>

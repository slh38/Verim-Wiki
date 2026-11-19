# TEMINAT

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

> Cari teminatları (alınan/verilen; açık kredi, banka teminat mektubu, teminat senedi, ipotek; tutar, vade). Vadesi geçmemiş teminatlar cari riske girer (View_CariRiskToplamlari). Yalnız V1'de (3.902).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `Teminat_ID` 🔑 identity | int |  |  |  |  | **100.0** |  |  |  |  |  |  |  |  |
| 2 | `CariKart_FID` | int | ✓ | → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_ |  |  | **99.4** |  |  |  |  |  |  |  |  |
| 3 | `Tipi` | varchar(10) | ✓ |  |  |  | **100.0** |  |  |  |  |  |  |  |  |
| 4 | `Turu` | varchar(50) | ✓ |  |  |  | **100.0** |  |  |  |  |  |  |  |  |
| 5 | `Aciklama` | varchar(100) | ✓ |  |  |  | 10.1 |  |  |  |  |  |  |  |  |
| 6 | `Tutar` | decimal(18,6) | ✓ |  |  |  | **100.0** |  |  |  |  |  |  |  |  |
| 7 | `Vadesi` | datetime | ✓ |  |  |  | **100.0** |  |  |  |  |  |  |  |  |
| 8 | `AlisTarihi` | datetime | ✓ |  |  |  | **100.0** |  |  |  |  |  |  |  |  |
| 9 | `DovizTuru` | varchar(5) | ✓ |  |  |  | **100.0** |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `CariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["TEMINAT"] -->|CariKart_FID| n1["CARIKART"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (1):** [View_CariRiskToplamlari](../viewler/View_CariRiskToplamlari.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_TEMINAT | CLUSTERED | ✓ | ✓ | Teminat_ID |  |
| PK__TEMINAT | CLUSTERED | ✓ | ✓ | Teminat_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "Teminat_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 3902 | min `1` · max `3938` |

??? abstract "CariKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 99.4% | 2567 | min `2` · max `4836` |

??? abstract "Tipi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 2 | `Alinan` (3900); `a` (1) |

??? abstract "Turu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 5 | `AcikKredi` (3852); `BankaTeminatMektubu` (45); `DigerTeminatlar` (2); `TeminatSenedi` (2); `GayriMenkulIpotegi` (1) |

??? abstract "Aciklama"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 10.1% | 238 | `ÖN ÖDEMELİ` (47); `esef bey bilg` (26); `ÖN ÖDEME` (19); `e.g onaylı` (7); `esef bey` (6); `ERDAL BEY ONAYLI` (5); `m.gönülalan bilg` (4); `erdal bey bilg` (4) |

??? abstract "Tutar"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 195 | `1` (663); `500000` (451); `1000000` (279); `200000` (248); `300000` (217); `250000` (216); `100000` (207); `400000` (145) |

??? abstract "Vadesi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 248 | min `2024-02-15T00:00:00` · max `2058-01-01T00:00:00` |

??? abstract "AlisTarihi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 253 | min `2020-10-30T00:00:00` · max `2026-03-17T00:00:00` |

??? abstract "DovizTuru"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `TL` (3902) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 09:01:19 |
| Rest·Altın | restoran | 0 | 2025-02-24 13:09:27 |
| Sip·V1 | siparis | 3.902 | 2025-01-04 15:11:06 |
| Rest·V2 | restoran | 0 | 2025-11-20 16:07:34 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:35:59 |
| Topt·V8 | toptan | 0 | 2024-11-04 13:53:14 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:59:47 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:53:51 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:08:55 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:06:28 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:45:29 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TEMINAT.md`</small>

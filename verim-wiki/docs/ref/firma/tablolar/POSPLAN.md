# POSPLAN

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

> POS hesabının taksit → hesaba geçme günü planı (BankaKart_FID, TAKSITNO, GUN). V1'de 60 satır.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `PosPlan_ID` 🔑 identity | int |  |  |  |  | **100.0** |  |  |  |  |  |  |  |  |
| 2 | `BankaKart_FID` | int | ✓ | → [BANKAKART](../tablolar/BANKAKART.md) _(SQL kodundan)_ |  |  | **100.0** |  |  |  |  |  |  |  |  |
| 3 | `TAKSITNO` | smallint | ✓ |  |  |  | **96.7** |  |  |  |  |  |  |  |  |
| 4 | `ISKONTO` | decimal(18,6) | ✓ |  |  |  | · |  |  |  |  |  |  |  |  |
| 5 | `GUN` | smallint | ✓ |  |  |  | **95.0** |  |  |  |  |  |  |  |  |
| 6 | `HIZMETKOMS` | decimal(18,6) | ✓ |  |  |  | · |  |  |  |  |  |  |  |  |
| 7 | `PUAN` | decimal(18,6) | ✓ |  |  |  | · |  |  |  |  |  |  |  |  |
| 8 | `ISKONTO2` | decimal(18,6) | ✓ |  |  |  | · |  |  |  |  |  |  |  |  |
| 9 | `GUN2` | smallint | ✓ |  |  |  | · |  |  |  |  |  |  |  |  |
| 10 | `HIZMETKOMS2` | decimal(18,6) | ✓ |  |  |  | · |  |  |  |  |  |  |  |  |
| 11 | `PUAN2` | decimal(18,6) | ✓ |  |  |  | · |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `BankaKart_FID` → [BANKAKART](../tablolar/BANKAKART.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["POSPLAN"] -->|BankaKart_FID| n1["BANKAKART"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__POSPLAN | CLUSTERED | ✓ | ✓ | PosPlan_ID |  |
| primary key | NONCLUSTERED |  | ✓ | PosPlan_ID |  |
| PK__POSPLAN__8A62CFB36CD828CA | CLUSTERED | ✓ | ✓ | PosPlan_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "PosPlan_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 60 | min `1` · max `60` |

??? abstract "BankaKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 8 | min `2` · max `10` |

??? abstract "TAKSITNO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 96.7% | 9 | `7` (8); `6` (8); `5` (8); `4` (8); `3` (8); `2` (8); `1` (8); `9` (1) |

??? abstract "GUN"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 95.0% | 38 | `1` (6); `91` (3); `61` (3); `121` (3); `160` (2); `211` (2); `181` (2); `151` (2) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:34:52 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:03:15 |
| Sip·V1 | siparis | 60 | 2026-10-13 12:28:44 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:29:52 |
| Mezb·V3 | mezbaha | 0 | 2026-10-13 12:31:02 |
| Topt·V8 | toptan | 0 | 2026-10-13 12:32:19 |
| eTic·Adım | eticaret | 0 | 2026-10-17 12:37:49 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:52:46 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:07:48 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:40 |
| Ürt·Brango | uretim | 0 | 2026-11-11 10:37:03 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/POSPLAN.md`</small>

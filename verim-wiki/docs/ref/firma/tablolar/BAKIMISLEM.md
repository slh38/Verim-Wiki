# BAKIMISLEM

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Bakım / Onarım / Servis](../moduller/bakim.md) · **Belge durumu:** ✏️ taslak

> Çekirdek servis/bakım: yapılan iş, tarih, ücret (V1'de 6 deneme kaydı).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `BakimIslem_ID` 🔑 identity | int |  |  |  |  | **100.0** |  |  |  |  |  |  |  |  |
| 2 | `BakimOnarim_FID` | int | ✓ | → [BAKIMONARIM](../tablolar/BAKIMONARIM.md) _(ad kuralından tahmin)_ |  |  | **100.0** |  |  |  |  |  |  |  |  |
| 3 | `YAPILANIS` | varchar(100) | ✓ |  |  |  | **100.0** |  |  |  |  |  |  |  |  |
| 4 | `TARIH` | datetime | ✓ |  |  |  | **100.0** |  |  |  |  |  |  |  |  |
| 5 | `BITISTARIHI` | datetime | ✓ |  |  |  | 16.7 |  |  |  |  |  |  |  |  |
| 6 | `FIRMAADI` | varchar(50) | ✓ |  |  |  | · |  |  |  |  |  |  |  |  |
| 7 | `KARGOADI` | varchar(20) | ✓ |  |  |  | · |  |  |  |  |  |  |  |  |
| 8 | `UCRET` | decimal(18,6) | ✓ |  |  |  | **83.3** |  |  |  |  |  |  |  |  |
| 9 | `FIRMAID` | int | ✓ |  |  |  | · |  |  |  |  |  |  |  |  |
| 10 | `Dekont_FID` | int | ✓ |  |  |  | · |  |  |  |  |  |  |  |  |
| 11 | `CariKart_FID` | int | ✓ | → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_ |  |  | **100.0** |  |  |  |  |  |  |  |  |
| 12 | `PARABIRIMI` | varchar(5) | ✓ |  |  |  | **100.0** |  |  |  |  |  |  |  |  |

## İlişkiler

**Tanımlı foreign key'ler:**

- `BakimOnarim_FID` → [BAKIMONARIM](../tablolar/BAKIMONARIM.md).`BakimOnarim_ID` (CASCADE)

**Bu tablodan çıkan referanslar (`_FID`):**

- `BakimOnarim_FID` → [BAKIMONARIM](../tablolar/BAKIMONARIM.md) _(ad kuralından tahmin)_
- `Dekont_FID` → ❓ _hedef bulunamadı_
- `CariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["BAKIMISLEM"] -->|BakimOnarim_FID| n1["BAKIMONARIM"]
    n0["BAKIMISLEM"] -->|CariKart_FID| n2["CARIKART"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_BAKIMISLEM | CLUSTERED | ✓ | ✓ | BakimIslem_ID |  |
| PK_BAKIMISL | CLUSTERED | ✓ | ✓ | BakimIslem_ID |  |
| PK__BAKIMISLEM | CLUSTERED | ✓ | ✓ | BakimIslem_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "BakimIslem_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 6 | min `1` · max `7` |

??? abstract "BakimOnarim_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 5 | min `1` · max `11` |

??? abstract "YAPILANIS"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 6 | `gg` (1); `hdkdh` (1); `degosim` (1); `tesbit için gidildi` (1); `hh` (1); `test` (1) |

??? abstract "TARIH"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 6 | min `2026-06-11T00:00:00` · max `2026-06-15T15:58:32` |

??? abstract "BITISTARIHI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 16.7% | 1 | min `2026-06-12T00:00:00` · max `2026-06-12T00:00:00` |

??? abstract "UCRET"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 83.3% | 3 | `150` (2); `1500` (2); `250` (1) |

??? abstract "CariKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 5 | min `3` · max `4838` |

??? abstract "PARABIRIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `TL` (6) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:35:24 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:03:37 |
| Sip·V1 | siparis | 6 | 2026-10-13 12:29:11 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:30:11 |
| Mezb·V3 | mezbaha | 0 | 2026-10-13 12:31:13 |
| Topt·V8 | toptan | 0 | 2026-10-13 12:32:41 |
| eTic·Adım | eticaret | 0 | 2026-10-17 12:38:12 |
| eTic·DBMob | eticaret | 0 | 2026-08-24 14:51:57 |
| Ürt·Elitra | uretim | 0 | 2026-09-22 10:05:43 |
| Ürt·Zelmira | uretim | 0 | 2026-03-30 09:30:37 |
| Ürt·Brango | uretim | 0 | 2026-11-11 10:37:21 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/BAKIMISLEM.md`</small>

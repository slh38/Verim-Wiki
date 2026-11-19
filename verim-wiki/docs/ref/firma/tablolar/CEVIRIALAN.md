# CEVIRIALAN

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sistem / Ayar / Yetki / Bakım SP'leri / Genel Araçlar](../moduller/sistem.md) · **Belge durumu:** ✏️ taslak

> Kayıt düzeyinde alan çevirisi (tablo, alan, kayıt ID, Türkçe/İngilizce/Almanca/…/Kürtçe). V2'de 1 satır.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `CeviriAlan_ID` 🔑 identity | int |  |  |  |  |  | **100.0** |  |  |  |  |  |  |  |
| 2 | `TabloAdi` | varchar(45) | ✓ |  |  |  |  | **100.0** |  |  |  |  |  |  |  |
| 3 | `TabloAlanAdi` | varchar(45) | ✓ |  |  |  |  | **100.0** |  |  |  |  |  |  |  |
| 4 | `Tablo_ID` | int | ✓ |  |  |  |  | **100.0** |  |  |  |  |  |  |  |
| 5 | `Turkce` | varchar(100) | ✓ |  |  |  |  | · |  |  |  |  |  |  |  |
| 6 | `Ingilizce` | varchar(100) | ✓ |  |  |  |  | · |  |  |  |  |  |  |  |
| 7 | `Almanca` | varchar(100) | ✓ |  |  |  |  | · |  |  |  |  |  |  |  |
| 8 | `Fransizca` | varchar(100) | ✓ |  |  |  |  | · |  |  |  |  |  |  |  |
| 9 | `Romen` | varchar(100) | ✓ |  |  |  |  | · |  |  |  |  |  |  |  |
| 10 | `Rusca` | nvarchar(100) / varchar(100) | ✓ |  |  |  |  | · |  |  |  |  |  |  |  |
| 11 | `Arapca` | nvarchar(100) | ✓ |  |  |  |  | · |  |  |  |  |  |  |  |
| 12 | `Flemenkce` | nvarchar(100) | ✓ |  |  |  |  | · |  |  |  |  |  |  |  |
| 13 | `Kurtce` | nvarchar(100) | ✓ |  |  |  |  | · |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

—

**Bu tabloya referans veren tablolar (0):**

—

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (1):** [View_STOKKART_4Web](../viewler/View_STOKKART_4Web.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__CEVIRIALAN | CLUSTERED | ✓ | ✓ | CeviriAlan_ID |  |
| PK_CEVIRIALAN | CLUSTERED | ✓ | ✓ | CeviriAlan_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "CeviriAlan_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·V2 | 100.0% | 1 | min `1` · max `1` |

??? abstract "TabloAdi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·V2 | 100.0% | 1 | `STOKKART` (1) |

??? abstract "TabloAlanAdi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·V2 | 100.0% | 1 | `STOKADI` (1) |

??? abstract "Tablo_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·V2 | 100.0% | 1 | min `2206` · max `2206` |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 08:59:19 |
| Rest·Altın | restoran | 0 | 2025-02-24 13:09:28 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:09 |
| Rest·V2 | restoran | 1 | 2022-05-09 09:39:37 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:34:55 |
| Topt·V8 | toptan | 0 | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:58:56 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:52:21 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:07:38 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:30 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:44:49 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/CEVIRIALAN.md`</small>

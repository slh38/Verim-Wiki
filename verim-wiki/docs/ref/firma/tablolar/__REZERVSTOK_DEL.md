# __REZERVSTOK_DEL

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Log / Silinen / Gölge Tablolar](../moduller/log.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Silinen stok rezervleri arşivi (__REZERVDELETE). V1 6.725.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `RezervId` | int |  |  |  |  | **100.0** |  |  | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 2 | `SiparisDT_FID` | int | ✓ | → [SIPARISDT](../tablolar/SIPARISDT.md) _(SQL kodundan)_ |  |  | **100.0** |  |  | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 3 | `SiparisTakimDT_FID` | int | ✓ | → [SIPARISTAKIMDT](../tablolar/SIPARISTAKIMDT.md) _(SQL kodundan)_ |  |  | · |  |  | · | · |  | **72.1** | – | · |
| 4 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  |  | **100.0** |  |  | **100.0** | **100.0** |  | **99.9** | – | **100.0** |
| 5 | `Stoktan` | bit | ✓ |  |  |  | **100.0** |  |  | **100.0** | · |  | 2.2 | – | · |
| 6 | `Uretimden` | bit | ✓ |  |  |  | · |  |  | · | · |  | 13.3 | – | 0.4 |
| 7 | `Uretilecek` | bit | ✓ |  |  |  | · |  |  | · | **100.0** |  | **97.8** | – | **100.0** |
| 8 | `SiparisMiktari` | decimal(18,6) | ✓ |  |  |  | **100.0** |  |  | **100.0** | **100.0** |  | **99.9** | – | **99.9** |
| 9 | `StokSevkMiktari` | decimal(18,6) | ✓ |  |  |  | **98.1** |  |  | **100.0** | · |  | 14.7 | – | 0.2 |
| 10 | `UretimSevkMiktari` | decimal(18,6) | ✓ |  |  |  | · |  |  | · | · |  | 0.3 | – | 0.4 |
| 11 | `UretilecekMiktar` | decimal(18,6) | ✓ |  |  |  | · |  |  | · | **100.0** |  | **85.0** | – | **99.3** |
| 12 | `Tamamlandi` | bit | ✓ |  |  |  | · |  |  | · | · |  | · | – | · |
| 13 | `DeleteDateTime` | datetime | ✓ |  |  |  | **100.0** |  |  | **100.0** | **100.0** |  | **100.0** | – | **100.0** |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `SiparisDT_FID` → [SIPARISDT](../tablolar/SIPARISDT.md) _(SQL kodundan)_
- `SiparisTakimDT_FID` → [SIPARISTAKIMDT](../tablolar/SIPARISTAKIMDT.md) _(SQL kodundan)_
- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["__REZERVSTOK_DEL"] -->|SiparisDT_FID| n1["SIPARISDT"]
    n0["__REZERVSTOK_DEL"] -->|SiparisTakimDT_FID| n2["SIPARISTAKIMDT"]
    n0["__REZERVSTOK_DEL"] -->|StokKart_FID| n3["STOKKART"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (1):** [__REZERVDELETE](../triggerlar/__REZERVDELETE.md)

**Okuyanlar (0):** —

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "RezervId"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 5000 | `68178` (1); `72678` (1); `71428` (1); `80152` (1); `83569` (1); `83570` (1); `83534` (1); `83535` (1) |
    | Topt·V8 | 100.0% | 1 | `2` (1) |
    | eTic·Adım | 100.0% | 1 | `19763` (1) |
    | Ürt·Elitra | 100.0% | 1638 | `70404` (1); `70405` (1); `70406` (1); `70414` (1); `70415` (1); `70416` (1); `70418` (1); `70419` (1) |
    | Ürt·Brango | 100.0% | 1193 | `6838` (1); `6841` (1); `6844` (1); `6846` (1); `6848` (1); `6850` (1); `6854` (1); `6857` (1) |

??? abstract "SiparisDT_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 4229 | min `1849` · max `102353` |
    | Topt·V8 | 100.0% | 1 | min `5165` · max `5165` |
    | eTic·Adım | 100.0% | 1 | min `33642` · max `33642` |
    | Ürt·Elitra | 100.0% | 880 | min `77453` · max `94653` |
    | Ürt·Brango | 100.0% | 735 | min `3777` · max `5995` |

??? abstract "SiparisTakimDT_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 72.1% | 1075 | min `55655` · max `71261` |

??? abstract "StokKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 760 | min `1969` · max `4390` |
    | Topt·V8 | 100.0% | 1 | min `4394` · max `4394` |
    | eTic·Adım | 100.0% | 1 | min `1055` · max `1055` |
    | Ürt·Elitra | 99.9% | 215 | min `2670` · max `17044` |
    | Ürt·Brango | 100.0% | 21 | min `6611` · max `13715` |

??? abstract "Stoktan"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `1` (4999) |
    | Topt·V8 | 100.0% | 1 | `1` (1) |
    | Ürt·Elitra | 2.2% | 1 | `1` (36) |

??? abstract "Uretimden"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 13.3% | 1 | `1` (218) |
    | Ürt·Brango | 0.4% | 1 | `1` (5) |

??? abstract "Uretilecek"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 1 | `1` (1) |
    | Ürt·Elitra | 97.8% | 1 | `1` (1602) |
    | Ürt·Brango | 100.0% | 1 | `1` (1193) |

??? abstract "SiparisMiktari"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 63 | `1` (1298); `2` (944); `5` (561); `3` (434); `10` (427); `4` (254); `6` (178); `20` (156) |
    | Topt·V8 | 100.0% | 1 | `25000` (1) |
    | eTic·Adım | 100.0% | 1 | `1` (1) |
    | Ürt·Elitra | 99.9% | 12 | `1` (979); `2` (445); `4` (66); `3` (53); `8` (37); `10` (17); `7` (14); `5` (12) |
    | Ürt·Brango | 99.9% | 123 | `1` (212); `10` (88); `20` (69); `100` (65); `2` (63); `6` (50); `14` (39); `4` (33) |

??? abstract "StokSevkMiktari"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 98.1% | 58 | `1` (1362); `2` (980); `5` (546); `3` (438); `10` (386); `4` (272); `6` (174); `20` (131) |
    | Topt·V8 | 100.0% | 1 | `500` (1) |
    | Ürt·Elitra | 14.7% | 7 | `1` (138); `2` (81); `4` (8); `6` (6); `3` (5); `10` (2); `20` (1) |
    | Ürt·Brango | 0.2% | 2 | `364` (1); `309` (1) |

??? abstract "UretimSevkMiktari"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 0.3% | 3 | `2` (2); `1` (2); `9` (1) |
    | Ürt·Brango | 0.4% | 5 | `100` (1); `65` (1); `60` (1); `402` (1); `28` (1) |

??? abstract "UretilecekMiktar"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 1 | `1` (1) |
    | Ürt·Elitra | 85.0% | 12 | `1` (840); `2` (362); `4` (58); `3` (48); `8` (37); `10` (14); `7` (14); `5` (12) |
    | Ürt·Brango | 99.3% | 122 | `1` (212); `10` (87); `20` (69); `2` (63); `100` (63); `6` (50); `14` (39); `4` (33) |

??? abstract "DeleteDateTime"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1929 | min `2025-01-05T08:49:20` · max `2025-05-08T13:09:45` |
    | Topt·V8 | 100.0% | 1 | min `2026-03-16T14:30:41` · max `2026-03-16T14:30:41` |
    | eTic·Adım | 100.0% | 1 | min `2026-07-14T15:29:35` · max `2026-07-14T15:29:35` |
    | Ürt·Elitra | 100.0% | 1163 | min `2026-01-05T11:02:19` · max `2026-11-17T08:12:21` |
    | Ürt·Brango | 100.0% | 1192 | min `2026-01-05T11:10:53` · max `2026-11-17T10:46:05` |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 09:08:56 |
| Rest·Altın | restoran | 0 | 2023-02-04 17:01:46 |
| Sip·V1 | siparis | 6.725 | 2025-01-04 15:13:19 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:40:16 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:40:35 |
| Topt·V8 | toptan | 1 | 2026-03-13 14:43:31 |
| eTic·Adım | eticaret | 1 | 2026-01-06 00:01:28 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:58:42 |
| Ürt·Elitra | uretim | 1.638 | 2026-01-05 08:10:32 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 1.193 | 2026-01-05 10:46:29 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__REZERVSTOK_DEL.md`</small>

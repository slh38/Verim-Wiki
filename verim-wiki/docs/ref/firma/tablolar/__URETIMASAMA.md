# __URETIMASAMA

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Üretim aşama hareketi: bir iş emrinin bir aşamada ne kadar işlendiği, operatör, başlangıç/bitiş zamanı. __UretimGirisCikisYap 'GCFIS' satırı yazar; aşama ekranları aşama adıyla (KUMAŞ KESİM, MONTAJ, BOYAHANE…) yazar. Elitra 31.138, Brango 1.518, adım 48.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `UretimAsama_ID` 🔑 identity | int |  | Birincil anahtar. |  |  |  |  |  | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 2 | `Uretim_FID` | int | ✓ | İş emri.<br>→ [URETIM](../tablolar/URETIM.md) _(SQL kodundan)_ |  |  |  |  |  | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 3 | `ISLEMTIPI` | varchar(30) | ✓ | 'GCFIS' (stok giriş/çıkış fişi yazılan bildirim) ya da aşama adı. |  |  |  |  |  | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 4 | `AsamaSirasi` | smallint | ✓ | Aşama sırası; -1 = GCFIS satırı. |  |  |  |  |  | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 5 | `OncekiAsama` | smallint | ✓ | Önceki aşama (GCFIS satırında bildirilen aşama ID'si). |  |  |  |  |  | · | 2.1 |  | **63.8** | – | 2.6 |
| 6 | `TARIH` | datetime | ✓ | Tarih. |  |  |  |  |  | **100.0** | **100.0** |  | **100.0** | – | **68.1** |
| 7 | `SAAT` | time | ✓ | Saat (metin). |  |  |  |  |  | **100.0** | **100.0** |  | **100.0** | – | **68.1** |
| 8 | `MIKTAR` | decimal(18,6) | ✓ | İşlenen miktar. |  |  |  |  |  | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 9 | `GIREN` | decimal(18,6) | ✓ | Aşamaya giren. |  |  |  |  |  | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 10 | `CIKAN` | decimal(18,6) | ✓ | Aşamadan çıkan. |  |  |  |  |  | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 11 | `ACIKLAMA` | varchar(100) | ✓ |  |  |  |  |  |  | · | · |  | 19.9 | – | · |
| 12 | `ISLEMKODU` | varchar(25) | ✓ |  |  |  |  |  |  | · | · |  | · | – | · |
| 13 | `UretimAsamaAdi_FID` | int | ✓ | Aşama (__URETIMASAMAADI); GCFIS satırında -1.<br>→ [URETIMASAMAADI](../tablolar/URETIMASAMAADI.md) _(ad kuralından tahmin)_ |  |  |  |  |  | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 14 | `UretimBandi` | varchar(50) | ✓ |  |  |  |  |  |  | · | · |  | · | – | · |
| 15 | `OncekiZaman` | datetime | ✓ | Başlangıç zamanı. |  |  |  |  |  | · | · |  | · | – | · |
| 16 | `Zaman` | datetime | ✓ | Bitiş zamanı. |  |  |  |  |  | **100.0** | **97.9** |  | 36.2 | – | **65.4** |
| 17 | `OPERATOR` | int | ✓ | Operatör. |  |  |  |  |  | · | · |  | · | – | · |
| 18 | `Miktar2` | decimal(18,6) | ✓ | İkinci miktar (Brango). |  |  |  |  |  | · | · |  | · | – | **84.0** |
| 19 | `Miktar3` | decimal(18,6) | ✓ | Üçüncü miktar (Brango). |  |  |  |  |  | · | · |  | · | – | **73.6** |
| 20 | `Vardiya_FID` | int | ✓ |  |  |  |  |  |  | · | · |  | · | – | · |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Uretim_FID` → [URETIM](../tablolar/URETIM.md) _(SQL kodundan)_
- `UretimAsamaAdi_FID` → [URETIMASAMAADI](../tablolar/URETIMASAMAADI.md) _(ad kuralından tahmin)_
- `Vardiya_FID` → ❓ _hedef bulunamadı_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["__URETIMASAMA"] -->|Uretim_FID| n1["URETIM"]
    n0["__URETIMASAMA"] -->|UretimAsamaAdi_FID| n2["URETIMASAMAADI"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (3):** [__FASONDELETE](../triggerlar/__FASONDELETE.md), [__STOKFISIDT_DELETE](../triggerlar/__STOKFISIDT_DELETE.md), [__UretimGirisCikisYap](../prosedurler/__UretimGirisCikisYap.md)

**Okuyanlar (2):** [__CM](../fonksiyonlar/__CM.md), [__G](../fonksiyonlar/__G.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__URTASAMA__ID__ | CLUSTERED | ✓ | ✓ | UretimAsama_ID |  |
| IX___URETIMASAMA_Uretim_FID_OncekiAsama2 | NONCLUSTERED |  |  | Uretim_FID,OncekiAsama |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "UretimAsama_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | min `1` · max `1` |
    | eTic·Adım | 100.0% | 48 | min `72` · max `253` |
    | Ürt·Elitra | 100.0% | 5000 | min `1` · max `32141` |
    | Ürt·Brango | 100.0% | 1518 | min `1` · max `1518` |

??? abstract "Uretim_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | min `1` · max `1` |
    | eTic·Adım | 100.0% | 47 | min `62` · max `375` |
    | Ürt·Elitra | 100.0% | 2068 | min `127806` · max `162198` |
    | Ürt·Brango | 100.0% | 1478 | min `1` · max `1513` |

??? abstract "ISLEMTIPI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | `BOBİN` (1) |
    | eTic·Adım | 100.0% | 5 | `HIRDAVAT PAKETLEME` (35); `TERZİHANE` (6); `BOYA` (5); `METAL` (1); `GCFIS` (1) |
    | Ürt·Elitra | 100.0% | 4 | `GCFIS` (2233); `KUMAŞ KESİM` (1033); `ÜRETİM` (1003); `MALZEME KUTUSU` (731) |
    | Ürt·Brango | 100.0% | 8 | `BÜKÜM` (993); `MONTAJ` (485); `BOYAHANE` (8); `MENTEŞE` (8); `KAYNAK` (8); `KESİM` (8); `GCFIS` (6); `KASA KAPLAMA` (2) |

??? abstract "AsamaSirasi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | `1` (1) |
    | eTic·Adım | 100.0% | 2 | `1` (47); `-1` (1) |
    | Ürt·Elitra | 100.0% | 3 | `-1` (2233); `1` (1764); `2` (1003) |
    | Ürt·Brango | 100.0% | 7 | `1` (1478); `5` (8); `4` (8); `3` (8); `2` (8); `-1` (6); `6` (2) |

??? abstract "OncekiAsama"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 2.1% | 1 | `1` (1) |
    | Ürt·Elitra | 63.8% | 3 | `11` (1262); `1` (1003); `10` (971) |
    | Ürt·Brango | 2.6% | 5 | `4` (14); `3` (8); `2` (8); `1` (8); `5` (2) |

??? abstract "TARIH"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | min `2026-03-13T00:00:00` · max `2026-03-13T00:00:00` |
    | eTic·Adım | 100.0% | 9 | min `2025-11-06T00:00:00` · max `2026-08-22T00:00:00` |
    | Ürt·Elitra | 100.0% | 38 | min `2026-01-05T00:00:00` · max `2026-11-17T00:00:00` |
    | Ürt·Brango | 68.1% | 23 | min `2026-06-17T00:00:00` · max `2026-10-16T00:00:00` |

??? abstract "SAAT"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | min `15:06:19` · max `15:06:19` |
    | eTic·Adım | 100.0% | 48 | min `09:31:09` · max `18:32:40` |
    | Ürt·Elitra | 100.0% | 4423 | min `06:36:54` · max `20:10:04` |
    | Ürt·Brango | 68.1% | 564 | min `08:51:38` · max `19:12:12` |

??? abstract "MIKTAR"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | `5000` (1) |
    | eTic·Adım | 100.0% | 11 | `300` (31); `1` (3); `100` (3); `244` (2); `660` (2); `5` (2); `2` (1); `7` (1) |
    | Ürt·Elitra | 100.0% | 11 | `1` (3621); `2` (1082); `4` (134); `3` (80); `8` (27); `6` (24); `16` (10); `7` (8) |
    | Ürt·Brango | 100.0% | 97 | `1` (198); `20` (112); `10` (99); `6` (82); `4` (82); `2` (68); `3` (67); `14` (54) |

??? abstract "GIREN"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | `5000` (1) |
    | eTic·Adım | 100.0% | 11 | `300` (31); `1` (3); `100` (3); `244` (2); `660` (2); `5` (2); `2` (1); `7` (1) |
    | Ürt·Elitra | 100.0% | 11 | `1` (3621); `2` (1082); `4` (134); `3` (80); `8` (27); `6` (24); `16` (10); `7` (8) |
    | Ürt·Brango | 100.0% | 97 | `1` (198); `20` (112); `10` (99); `6` (82); `4` (82); `2` (68); `3` (67); `14` (54) |

??? abstract "CIKAN"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | `5000` (1) |
    | eTic·Adım | 100.0% | 11 | `300` (31); `1` (3); `100` (3); `244` (2); `660` (2); `5` (2); `2` (1); `7` (1) |
    | Ürt·Elitra | 100.0% | 11 | `1` (3621); `2` (1082); `4` (134); `3` (80); `8` (27); `6` (24); `16` (10); `7` (8) |
    | Ürt·Brango | 100.0% | 97 | `1` (198); `20` (112); `10` (99); `6` (82); `4` (82); `2` (68); `3` (67); `14` (54) |

??? abstract "ACIKLAMA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 19.9% | 47 | `1` (589); `2` (273); `4` (20); `3` (16); `1 tkm` (11); `2 ad` (7); `4 ad` (6); `1 ad` (6) |

??? abstract "UretimAsamaAdi_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | min `1` · max `1` |
    | eTic·Adım | 100.0% | 5 | min `-1` · max `5` |
    | Ürt·Elitra | 100.0% | 4 | min `-1` · max `11` |
    | Ürt·Brango | 100.0% | 8 | min `-1` · max `8` |

??? abstract "Zaman"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | min `2026-03-13T15:06:19` · max `2026-03-13T15:06:19` |
    | eTic·Adım | 97.9% | 47 | min `2025-11-06T11:18:34` · max `2026-08-22T12:38:17` |
    | Ürt·Elitra | 36.2% | 1442 | min `2026-01-05T08:51:07` · max `2026-11-17T14:38:47` |
    | Ürt·Brango | 65.4% | 529 | min `2026-06-17T12:30:34` · max `2026-10-16T12:12:33` |

??? abstract "Miktar2"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 84.0% | 72 | `1` (163); `2` (128); `5` (103); `10` (94); `3` (61); `4` (54); `7` (52); `50` (45) |

??? abstract "Miktar3"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 73.6% | 70 | `3` (122); `5` (113); `1` (111); `10` (95); `2` (83); `7` (61); `4` (45); `50` (45) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 09:09:28 |
| Rest·Altın | restoran | 0 | 2023-02-04 17:01:55 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:13:31 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:40:22 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:40:39 |
| Topt·V8 | toptan | 1 | 2026-03-13 14:43:39 |
| eTic·Adım | eticaret | 48 | 2026-01-06 00:01:47 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:58:54 |
| Ürt·Elitra | uretim | 31.138 | 2026-09-22 12:28:51 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 1.518 | 2026-01-05 10:46:37 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__URETIMASAMA.md`</small>

# __N11_STOK

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 N11 ürün eşleştirmesi — iki mağaza için ayrı kolonlar (N11_Aktif/N11_Aktif_2, N11_ID/N11_ID_2, Kargo/Kargo_2, indirim değeri/tipi/tarihleri _2), üst ürün ID, ürün durumu. V21 13.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `Id` 🔑 identity | int |  |  | **100.0** |  |  |  |  |  |  | **100.0** |  | – |  |
| 2 | `StokKart_ID` | int |  |  | **100.0** |  |  |  |  |  |  | **100.0** |  | – |  |
| 3 | `N11_Aktif` | bit | ✓ |  | **100.0** |  |  |  |  |  |  | **90.6** |  | – |  |
| 4 | `N11_Aktif_2` | bit | ✓ |  | · |  |  |  |  |  |  | · |  | – |  |
| 5 | `Kargo` | varchar(200) | ✓ |  | **100.0** |  |  |  |  |  |  | **100.0** |  | – |  |
| 6 | `Kargo_2` | nvarchar(200) | ✓ |  | · |  |  |  |  |  |  | · |  | – |  |
| 7 | `UrunDurumu` | varchar(50) | ✓ |  | **100.0** |  |  |  |  |  |  | **100.0** |  | – |  |
| 8 | `N11_ID` | bigint | ✓ |  | · |  |  |  |  |  |  | · |  | – |  |
| 9 | `N11_ID_2` | bigint | ✓ |  | · |  |  |  |  |  |  | · |  | – |  |
| 10 | `value` | nvarchar(500) | ✓ |  | · |  |  |  |  |  |  | · |  | – |  |
| 11 | `type` | nvarchar(50) | ✓ |  | · |  |  |  |  |  |  | · |  | – |  |
| 12 | `startDate` | nvarchar(50) | ✓ |  | · |  |  |  |  |  |  | · |  | – |  |
| 13 | `endDate` | nvarchar(50) | ✓ |  | · |  |  |  |  |  |  | · |  | – |  |
| 14 | `value_2` | nvarchar(500) | ✓ |  | · |  |  |  |  |  |  | · |  | – |  |
| 15 | `type_2` | nvarchar(50) | ✓ |  | · |  |  |  |  |  |  | · |  | – |  |
| 16 | `startDate_2` | nvarchar(50) | ✓ |  | · |  |  |  |  |  |  | · |  | – |  |
| 17 | `endDate_2` | nvarchar(50) | ✓ |  | · |  |  |  |  |  |  | · |  | – |  |
| 18 | `N11_UstUrunID` | bigint | ✓ |  | · |  |  |  |  |  |  | · |  | – |  |
| 19 | `Barkod` | bit | ✓ |  | **100.0** |  |  |  |  |  |  | **91.0** |  | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

—

**Bu tabloya referans veren tablolar (0):**

—

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [__N11_STOKKART_INSERT](../triggerlar/__N11_STOKKART_INSERT.md) | INSERT |  |
| [__N11_STOKKART_UPDATE](../triggerlar/__N11_STOKKART_UPDATE.md) | UPDATE |  |

## Bu tabloyu kullanan nesneler

**Yazanlar (1):** [__STOKKART_Delete](../triggerlar/__STOKKART_Delete.md)

**Okuyanlar (4):** [__FIYAT_Update](../triggerlar/__FIYAT_Update.md), [__N11](../viewler/__N11.md), [__StokAktarimKontrol](../prosedurler/__StokAktarimKontrol.md), [__STOKKART_Update](../triggerlar/__STOKKART_Update.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK___N11_STOK | CLUSTERED | ✓ | ✓ | Id |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "Id"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 13 | min `198709` · max `198721` |
    | eTic·DBMob | 100.0% | 233 | min `1` · max `1285` |

??? abstract "StokKart_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 13 | min `103` · max `296820` |
    | eTic·DBMob | 100.0% | 224 | min `28` · max `8799` |

??? abstract "N11_Aktif"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `1` (13) |
    | eTic·DBMob | 90.6% | 1 | `1` (211) |

??? abstract "Kargo"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `PS` (13) |
    | eTic·DBMob | 100.0% | 2 | `özka gsm` (120); `özka` (113) |

??? abstract "UrunDurumu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `1` (13) |
    | eTic·DBMob | 100.0% | 1 | `1` (233) |

??? abstract "Barkod"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `1` (13) |
    | eTic·DBMob | 91.0% | 1 | `1` (212) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 13 | 2026-10-20 07:38:33 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:02:05 |
| Sip·V1 | siparis | 0 | 2026-10-13 12:32:26 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:32:48 |
| Mezb·V3 | mezbaha | 0 | 2026-11-13 08:52:12 |
| Topt·V8 | toptan | 0 | 2026-08-25 12:02:05 |
| eTic·Adım | eticaret | 0 | 2026-10-31 10:03:49 |
| eTic·DBMob | eticaret | 233 | 2026-08-24 13:41:24 |
| Ürt·Elitra | uretim | 0 | 2026-09-22 10:09:58 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-10-06 23:35:44 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__N11_STOK.md`</small>

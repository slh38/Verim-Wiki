# __AKTARIM

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Sistem / Ayar / Yetki / Bakım SP'leri / Genel Araçlar](../moduller/sistem.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Pazar yeri / web senkron kuyruğu: kart (stok) ID'si, kanal (TRENDYOL, HB, ticimax, woo, proticaret…), işlem (insert/update/delete), öncelik, işlendi işareti. Stok, fiyat ve pazar yeri eşleme tablolarındaki trigger'lar yazar; dış entegrasyon servisi okuyup Aktarim = 1 yapar. Kuyruğun işlendiği tek DB V21 (64.994 satır, %98'i işlenmiş).

## Açıklama

## Not

Ayrıntılı akış: [Stok → senkron kuyruğu](../../../akislar/stok.md) ve [Pazar yeri](../../../akislar/pazaryeri.md). V21 dışındaki DB'lerde birkaç düzine işlenmemiş satır var. Bu satırlar trigger'ların e-ticaret kullanılmayan müşterilerde de kuyruk yazdığını gösteriyor (woo/ticimax/proticaret).

**API için:** Kuyruğu mevcut servisle çakışmamak için yalnız okuyun. Yeni bir tüketici eklenecekse `Aktarim` yerine ayrı bir işlendi kolonu ya da tablo kullanın.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `Id` 🔑 identity | int |  | Birincil anahtar. | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | – |  |
| 2 | `Kart_Id` | int | ✓ | Değişen kartın ID'si (çoğunlukla StokKart_ID). | **99.6** | **75.0** | **100.0** | **82.3** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | – |  |
| 3 | `Oncelik` | int | ✓ | Öncelik (1, 2, 9; düşük sayı önce olabilir). | 27.7 | **100.0** | **94.5** | **100.0** | **100.0** | **100.0** | **100.0** | 1.5 | · | – |  |
| 4 | `Durum` | varchar(20) | ✓ | 'insert' / 'update' / 'delete'. | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | – |  |
| 5 | `Tur` | varchar(15) | ✓ | Hedef kanal: TRENDYOL, HB, ticimax (V21); woo, ticimax, proticaret (diğerleri). | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | – |  |
| 6 | `Aktarim` | bit |  | 1 = servis işledi. V21'de %98 dolu; diğer DB'lerde hiç işlenmemiş (servis yalnız V21'de çalışıyor). | **97.8** | · | · | · | · | · | · | **95.4** | · | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

—

**Bu tabloya referans veren tablolar (0):**

—

## Bu tabloyu kullanan nesneler

**Yazanlar (34):** [__AMAZON_STOKKART_INSERT](../triggerlar/__AMAZON_STOKKART_INSERT.md), [__AMAZON_STOKKART_UPDATE](../triggerlar/__AMAZON_STOKKART_UPDATE.md), [__EPTT_STOK_INSERT](../triggerlar/__EPTT_STOK_INSERT.md), [__EPTT_STOK_UPDATE](../triggerlar/__EPTT_STOK_UPDATE.md), [__FIYAT_Delete_fiyatModuluicin](../triggerlar/__FIYAT_Delete_fiyatModuluicin.md), [__FIYAT_Insert_fiyatModuluicin](../triggerlar/__FIYAT_Insert_fiyatModuluicin.md), [__FIYAT_Update](../triggerlar/__FIYAT_Update.md), [__FIYAT_Update_fiyatModuluicin](../triggerlar/__FIYAT_Update_fiyatModuluicin.md), [__GG_STOKKART_INSERT](../triggerlar/__GG_STOKKART_INSERT.md), [__GG_STOKKART_UPDATE](../triggerlar/__GG_STOKKART_UPDATE.md), [__HB_STOK_INSERT](../triggerlar/__HB_STOK_INSERT.md), [__HB_STOK_UPDATE](../triggerlar/__HB_STOK_UPDATE.md), [__IDEFIX_STOKKART_INSERT](../triggerlar/__IDEFIX_STOKKART_INSERT.md), [__IDEFIX_STOKKART_UPDATE](../triggerlar/__IDEFIX_STOKKART_UPDATE.md), [__KATEGORI_Insert](../triggerlar/__KATEGORI_Insert.md), [__KATEGORI_Update](../triggerlar/__KATEGORI_Update.md), [__MARKA_Delete](../triggerlar/__MARKA_Delete.md), [__MARKA_Insert](../triggerlar/__MARKA_Insert.md), [__MARKA_Update](../triggerlar/__MARKA_Update.md), [__MN_STOKKART_UPDATE](../triggerlar/__MN_STOKKART_UPDATE.md), [__N11_STOKKART_INSERT](../triggerlar/__N11_STOKKART_INSERT.md), [__N11_STOKKART_UPDATE](../triggerlar/__N11_STOKKART_UPDATE.md), [__NN_STOKKART_INSERT](../triggerlar/__NN_STOKKART_INSERT.md), [__PZRM_STOKKART_INSERT](../triggerlar/__PZRM_STOKKART_INSERT.md), [__PZRM_STOKKART_UPDATE](../triggerlar/__PZRM_STOKKART_UPDATE.md), [__SM_STOKKART_INSERT](../triggerlar/__SM_STOKKART_INSERT.md), [__SM_STOKKART_UPDATE](../triggerlar/__SM_STOKKART_UPDATE.md), [__StokAktarimKontrol](../prosedurler/__StokAktarimKontrol.md), [__STOKKART_Delete](../triggerlar/__STOKKART_Delete.md), [__STOKKART_Insert](../triggerlar/__STOKKART_Insert.md), [__TY_STOKKART_INSERT](../triggerlar/__TY_STOKKART_INSERT.md), [__TY_STOKKART_UPDATE](../triggerlar/__TY_STOKKART_UPDATE.md), [__WOO_STOKKART_INSERT](../triggerlar/__WOO_STOKKART_INSERT.md), [__WOO_STOKKART_UPDATE](../triggerlar/__WOO_STOKKART_UPDATE.md)

**Okuyanlar (1):** [__STOKKART_Update](../triggerlar/__STOKKART_Update.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK___AKTARIM | CLUSTERED | ✓ | ✓ | Id |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "Id"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 5000 | min `1` · max `90929` |
    | Rest·Altın | 100.0% | 60 | min `1` · max `65` |
    | Sip·V1 | 100.0% | 55 | min `1` · max `1051` |
    | Rest·V2 | 100.0% | 62 | min `1` · max `66` |
    | Mezb·V3 | 100.0% | 22 | min `1` · max `2005` |
    | Topt·V8 | 100.0% | 2 | min `1` · max `2` |
    | eTic·Adım | 100.0% | 6 | min `1` · max `6` |
    | eTic·DBMob | 100.0% | 5000 | min `1` · max `21541` |
    | Ürt·Elitra | 100.0% | 1 | min `1` · max `1` |

??? abstract "Kart_Id"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.6% | 1302 | min `2` · max `301933` |
    | Rest·Altın | 75.0% | 15 | min `1` · max `15` |
    | Sip·V1 | 100.0% | 29 | min `1` · max `5442` |
    | Rest·V2 | 82.3% | 26 | min `1` · max `26` |
    | Mezb·V3 | 100.0% | 11 | min `1` · max `2036` |
    | Topt·V8 | 100.0% | 1 | min `1` · max `1` |
    | eTic·Adım | 100.0% | 3 | min `1` · max `187` |
    | eTic·DBMob | 100.0% | 1291 | min `1` · max `8799` |
    | Ürt·Elitra | 100.0% | 1 | min `649` · max `649` |

??? abstract "Oncelik"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 27.7% | 3 | `9` (1655); `2` (10); `1` (8) |
    | Rest·Altın | 100.0% | 1 | `2` (60) |
    | Sip·V1 | 94.5% | 3 | `2` (41); `9` (8); `1` (3) |
    | Rest·V2 | 100.0% | 1 | `2` (62) |
    | Mezb·V3 | 100.0% | 2 | `2` (18); `1` (4) |
    | Topt·V8 | 100.0% | 1 | `2` (2) |
    | eTic·Adım | 100.0% | 2 | `1` (4); `2` (2) |
    | eTic·DBMob | 1.5% | 2 | `2` (40); `1` (4) |

??? abstract "Durum"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 2 | `insert` (2519); `update` (2481) |
    | Rest·Altın | 100.0% | 2 | `insert` (55); `delete` (5) |
    | Sip·V1 | 100.0% | 1 | `insert` (55) |
    | Rest·V2 | 100.0% | 2 | `insert` (58); `delete` (4) |
    | Mezb·V3 | 100.0% | 1 | `insert` (22) |
    | Topt·V8 | 100.0% | 1 | `insert` (2) |
    | eTic·Adım | 100.0% | 1 | `insert` (6) |
    | eTic·DBMob | 100.0% | 2 | `insert` (2523); `update` (2477) |
    | Ürt·Elitra | 100.0% | 1 | `insert` (1) |

??? abstract "Tur"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 7 | `TRENDYOL` (1982); `ticimax` (1664); `HB` (1186); `IDEFIX` (149); `woo` (9); `n11` (8); `PAZARAMA` (2) |
    | Rest·Altın | 100.0% | 3 | `woo` (20); `ticimax` (20); `proticaret` (20) |
    | Sip·V1 | 100.0% | 3 | `ticimax` (28); `woo` (20); `proticaret` (7) |
    | Rest·V2 | 100.0% | 3 | `proticaret` (30); `ticimax` (29); `woo` (3) |
    | Mezb·V3 | 100.0% | 3 | `ticimax` (11); `woo` (9); `proticaret` (2) |
    | Topt·V8 | 100.0% | 2 | `woo` (1); `ticimax` (1) |
    | eTic·Adım | 100.0% | 3 | `ticimax` (3); `woo` (2); `proticaret` (1) |
    | eTic·DBMob | 100.0% | 6 | `HB` (1608); `TRENDYOL` (1600); `PAZARAMA` (1335); `n11` (413); `woo` (22); `ticimax` (22) |
    | Ürt·Elitra | 100.0% | 1 | `proticaret` (1) |

??? abstract "Aktarim"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 97.8% | 1 | `1` (4954) |
    | eTic·DBMob | 95.4% | 1 | `1` (4748) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 65.019 | 2026-01-01 09:08:38 |
| Rest·Altın | restoran | 60 | 2023-02-04 17:01:42 |
| Sip·V1 | siparis | 55 | 2025-01-04 15:13:15 |
| Rest·V2 | restoran | 62 | 2022-05-09 09:40:14 |
| Mezb·V3 | mezbaha | 22 | 2026-01-02 11:40:34 |
| Topt·V8 | toptan | 2 | 2026-03-13 14:43:28 |
| eTic·Adım | eticaret | 6 | 2026-01-06 00:01:21 |
| eTic·DBMob | eticaret | 14.211 | 2026-01-01 10:58:38 |
| Ürt·Elitra | uretim | 1 | 2026-01-05 08:06:34 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:46:25 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__AKTARIM.md`</small>

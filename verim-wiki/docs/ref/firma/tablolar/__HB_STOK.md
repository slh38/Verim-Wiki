# __HB_STOK

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Hepsiburada ürün eşleştirmesi — stok kartı ↔ HB SKU, aktiflik, en fazla alınabilir adet, kargoya veriliş süresi. Varyant SKU'ları __HB_ALTSTOK'ta. Gönderilen veri __HB görünümünden okunur.

## Açıklama

## Gönderilen veri (`__HB` görünümü)

`STOKKART` + `FIYAT` (fiyat grubu `'HepsiburadaFiyati'`, **INNER JOIN** → HB fiyatı olmayan ürün görünmez) + `__STOKKARTURUNDURUM.Desi` + `STOKNOT` + `__MARKA`. `Mevcut` = `NetMiktar − MINSTOK` (takım üründe bileşen oranı). `DISTINCT` ile tekilleştirilir.

## Yan etkiler

| Olay | Trigger | Etki |
|---|---|---|
| INSERT | `__HB_STOK_INSERT` 🟧 | hbAktif=1 ve kuyrukta yoksa `__AKTARIM (0, 'insert', 'HB')` |
| UPDATE | `__HB_STOK_UPDATE` 🟧 | **Çalışmıyor** (aşağıda) |

## Bilinen sorunlar

1. **`__HB_STOK_UPDATE` ölü:** yeni değeri `@HB_Aktif` yerine `@HB_Aktif_eski`'ye okuyor (`select @StokKart_ID=StokKart_ID, @HB_Aktif_eski=hbAktif from inserted`), sonra eski değerle eziyor; `@HB_Aktif` hep NULL kaldığı için koşul hiç sağlanmaz. Sonuç: HB'de ürünü aktif/pasif yapmak kuyruğa iş düşürmez. Trendyol ve N11 karşılıkları doğru yazılmış.
2. `__HbExcelYapisiOlustur` global geçici tablo (`##HbExcel`) kullanıyor: aynı anda iki çağrı çakışır; hata olursa tablo silinmez ve sonraki çağrılar da düşer.

## Açık sorular

- 45 bin satırın yalnız %11'inde SKU var: geri kalanlar HB'ye hiç gönderilmemiş mi, yoksa varyant SKU'su mu kullanılıyor?

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `ID` 🔑 identity | int |  | Birincil anahtar. | **100.0** |  |  |  |  |  |  | **100.0** |  | – |  |
| 2 | `HB_Sku` | varchar(100) | ✓ | Hepsiburada SKU'su ('HBCV…'). Yalnız %11 dolu — varyantlı ürünlerde SKU __HB_ALTSTOK.hepsiburadaSku'da (27 bin satır, %100). | 11.0 |  |  |  |  |  |  | **100.0** |  | – |  |
| 3 | `StokKart_ID` | int | ✓ | Verim stok kartı (kolon adı _ID ama yabancı anahtar). | **100.0** |  |  |  |  |  |  | **100.0** |  | – |  |
| 4 | `hbAktif` | bit | ✓ | 1 = HB'de satışta. | **100.0** |  |  |  |  |  |  | **100.0** |  | – |  |
| 5 | `MaximumPurchasableQuantity` | int | ✓ | Müşteri başına en fazla alınabilir adet. | · |  |  |  |  |  |  | · |  | – |  |
| 6 | `dispatchTime` | int | ✓ | Kargoya veriliş süresi (gün). | · |  |  |  |  |  |  | · |  | – |  |
| 7 | `Barkod` | varchar(100) | ✓ | HB'deki barkod (%11, varyantsız ürünler). | 11.0 |  |  |  |  |  |  | **100.0** |  | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

—

**Bu tabloya referans veren tablolar (0):**

—

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [__HB_STOK_INSERT](../triggerlar/__HB_STOK_INSERT.md) | INSERT |  |
| [__HB_STOK_UPDATE](../triggerlar/__HB_STOK_UPDATE.md) | UPDATE |  |

## Bu tabloyu kullanan nesneler

**Yazanlar (1):** [__STOKKART_Delete](../triggerlar/__STOKKART_Delete.md)

**Okuyanlar (4):** [__FIYAT_Update](../triggerlar/__FIYAT_Update.md), [__HB](../viewler/__HB.md), [__StokAktarimKontrol](../prosedurler/__StokAktarimKontrol.md), [__STOKKART_Update](../triggerlar/__STOKKART_Update.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK___HB_STOK | CLUSTERED | ✓ | ✓ | ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 5000 | min `3` · max `97492` |
    | eTic·DBMob | 100.0% | 1316 | min `6` · max `7677` |

??? abstract "HB_Sku"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 11.0% | 506 | `HBCV000053DY3Y` (2); `HBCV00009NW60B` (1); `HBCV00002TKTR2` (1); `HBCV00006DYYFN` (1); `HBCV0000KT3LVK` (1); `HBCV0000MNBAL9` (1); `HBCV00006YCS8X` (1); `HBCV0000GLXZJZ` (1) |
    | eTic·DBMob | 100.0% | 1315 | `BSBT[13 hane]` (4); `BDBT[13 hane]` (3); `HBCV00000NQ5P3` (2); `HBCV[10 hane]` (2); `HBCV0000HVIE0G` (1); `HBCV00006QF7ZF` (1); `HBCV0000OEKM0A` (1); `HBCV0000BBU631` (1) |

??? abstract "StokKart_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 775 | min `8` · max `301930` |
    | eTic·DBMob | 100.0% | 1118 | min `18` · max `8797` |

??? abstract "hbAktif"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `1` (5000) |
    | eTic·DBMob | 100.0% | 1 | `1` (1316) |

??? abstract "MaximumPurchasableQuantity"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.0% | 0 | min `0` · max `1` |

??? abstract "Barkod"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 11.0% | 506 | `[13 hane]` (344); `[12 hane]` (50); `[14 hane]` (32); `[15 hane]` (18); `[10 haneli numara]` (10); `[16 hane]` (7); `[8 hane]` (7); `[9 hane]` (5) |
    | eTic·DBMob | 100.0% | 1315 | `BSBT[13 hane]` (4); `BDBT[13 hane]` (3); `HBCV00000NQ5P3` (2); `HBCV[10 hane]` (2); `HBCV0000HVIE0G` (1); `HBCV00006QF7ZF` (1); `HBCV0000OEKM0A` (1); `HBCV0000BBU631` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 45.227 | 2026-10-20 07:38:34 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:02:06 |
| Sip·V1 | siparis | 0 | 2026-10-13 12:32:27 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:32:48 |
| Mezb·V3 | mezbaha | 0 | 2026-11-13 08:52:13 |
| Topt·V8 | toptan | 0 | 2026-08-25 12:02:06 |
| eTic·Adım | eticaret | 0 | 2026-10-31 10:03:50 |
| eTic·DBMob | eticaret | 1.316 | 2026-08-24 13:41:25 |
| Ürt·Elitra | uretim | 0 | 2026-09-22 10:09:59 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-10-06 23:35:45 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__HB_STOK.md`</small>

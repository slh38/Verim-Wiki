# __TY_STOK

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Trendyol'a gönderilecek ürün listesi ve eşleştirmesi — stok kartı başına başlık, Trendyol marka/kategori ID'si, kargo, aktif bayrağı. Satır eklenince/aktiflik değişince __AKTARIM'a 'TRENDYOL' işi düşer; gönderilen veri __TY görünümünden okunur.

## Açıklama

## Gönderilen veri (`__TY` görünümü)

| Trendyol alanı | Kaynak |
|---|---|
| `barcode`, `productMainId`, `stockCode` | `StokKart_FID` (stok ID'si) |
| `title`, `brandId`, `categoryId`, `cargo` | bu tablo |
| `quantity` | `STOKKART.NetMiktar − MINSTOK` (negatifse 0); takım üründe bileşen mevcutlarının en küçük oranı |
| `salePrice` | FIYAT, fiyat grubu = `__FIYATGRUPLARI.ProFiyat = 'TrendyolFiyati'` |
| `listPrice` | **salePrice + 10** (sabit) |
| `vatRate` | `STOKKART.KDV` |
| `dimensionalWeight` | `__STOKKARTURUNDURUM.Desi` |
| `description` | `STOKNOT.NOTLAR` |

## Yan etkiler

| Olay | Trigger | Etki |
|---|---|---|
| INSERT | `__TY_STOKKART_INSERT` 🟧 | Aktif=1 ve kuyrukta yoksa `__AKTARIM (Oncelik 0, 'insert', 'TRENDYOL')` |
| UPDATE | `__TY_STOKKART_UPDATE` 🟧 | Aktif=1 ya da 1→0: insert gönderilmişse 'update' işi ekler; ikisi de gönderilmişse update'i `Aktarim=0` ile yeniden kuyruğa alır |

Fiyat/stok değişiklikleri bu tablodan değil, STOKKART/FIYAT trigger'larından kuyruğa düşer (bkz. [Stok akışı](../../../akislar/stok.md)).

## Bilinen sorunlar

1. Liste fiyatı her zaman satış fiyatı + 10 TL (sabit kod).
2. Tek satır varsayan trigger'lar.
3. Stok ID'si barkod olarak gidiyor; Trendyol'daki ürün eşleşmesi Verim barkoduna değil stok ID'sine dayanıyor.

## Açık sorular

- [veri karşılaştırması] Varyantlı ürünlerde barkod: __TY stok ID'sini barkod gönderiyor; varyant barkodları __TrendyolBarkodUret ile mi üretiliyor, entegrasyon servisi mi karar veriyor?
- __TYSECENEKLER'de iki mağaza var; __TY_STOK mağaza ayrımı yapmıyor — ikinci mağazaya aynı ürünler mi gidiyor?

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `ID` 🔑 identity | int |  | Birincil anahtar. | **100.0** |  |  |  |  |  | **100.0** | **100.0** |  | – |  |
| 2 | `StokKart_FID` | int | ✓ | Verim stok kartı. __TY görünümünde Trendyol'a **barcode, productMainId ve stockCode olarak aynı değer (stok ID'si)** gider.<br>→ [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ | **100.0** |  |  |  |  |  | **100.0** | **100.0** |  | – |  |
| 3 | `Title` | varchar(250) | ✓ | Trendyol ürün başlığı (STOKADI'ndan farklı olabilir; %90 dolu). | **89.5** |  |  |  |  |  | · | **83.4** |  | – |  |
| 4 | `MarkaID` | int | ✓ | Trendyol marka ID'si (__TY_BRAND.TYBrand_ID). -1 = eşleşmemiş. | **95.7** |  |  |  |  |  | · | **95.8** |  | – |  |
| 5 | `MarkaAdi` | varchar(50) | ✓ | Marka adı (kopya). | **85.6** |  |  |  |  |  | · | · |  | – |  |
| 6 | `KategoriID` | int | ✓ | Trendyol kategori ID'si (__TY_KATEGORI). -1 = eşleşmemiş. | **95.5** |  |  |  |  |  | · | **93.1** |  | – |  |
| 7 | `Kargo` | varchar(50) | ✓ | Trendyol kargo firması ID'si ('7', '17'; metin). | **95.7** |  |  |  |  |  | · | **95.8** |  | – |  |
| 8 | `Aktif` | bit | ✓ | 1 = Trendyol'da satışta. 1→0 geçişi de kuyruğa güncelleme işi düşürür (pasife alma). | **95.6** |  |  |  |  |  | · | **93.3** |  | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["__TY_STOK"] -->|StokKart_FID| n1["STOKKART"]
    style n0 fill:#f9d71c,color:#000
    ```

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [__TY_STOKKART_INSERT](../triggerlar/__TY_STOKKART_INSERT.md) | INSERT |  |
| [__TY_STOKKART_UPDATE](../triggerlar/__TY_STOKKART_UPDATE.md) | UPDATE |  |

## Bu tabloyu kullanan nesneler

**Yazanlar (1):** [__STOKKART_Delete](../triggerlar/__STOKKART_Delete.md)

**Okuyanlar (5):** [__FIYAT_Update](../triggerlar/__FIYAT_Update.md), [__StokAktarimKontrol](../prosedurler/__StokAktarimKontrol.md), [__STOKKART_Update](../triggerlar/__STOKKART_Update.md), [__StokSil](../prosedurler/__StokSil.md), [__TY](../viewler/__TY.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK___TY_STOK | CLUSTERED | ✓ | ✓ | ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 5000 | min `54` · max `44773` |
    | eTic·Adım | 100.0% | 2 | min `1` · max `2` |
    | eTic·DBMob | 100.0% | 2853 | min `1` · max `7879` |

??? abstract "StokKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 5000 | min `8` · max `301933` |
    | eTic·Adım | 100.0% | 2 | min `110` · max `857` |
    | eTic·DBMob | 100.0% | 2853 | min `13` · max `8797` |

??? abstract "Title"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 89.5% | 4217 | `Globber One K E-Motion 4 Plus - Işıklı Elektrikli Scooter - …` (2); `Andywawa Erkek Bebek 10'lu Hastane Çıkış Seti Ekru AC25851` (2); `Andywawa Unisex Bebek Patikli Tulum Kırmızı AC25328` (2); `Jadeer Sema Kız Bebek Fiyonklu Simli İlk Adım Ayakkabı  Pemb…` (2); `U.S.Polo Erkek Çocuk Garson Boy Eşofman Takımı Lacivert US19…` (2); `Jadeer Erkek Çocuk Patik Bot Gri Botss 26-30 SOLMAZ` (1); `Jadeer Erkek Çocuk Patik Bot Kahverengi Botss 26-30 SOLMAZ` (1); `Vicco Sorti Kız Çocuk Bot Siyah 946.F26K.255` (1) |
    | eTic·DBMob | 83.4% | 2288 | `Torras Apple iPhone 17 Pro Max P Stand Serisi Magsafe Kılıf …` (4); `Yesido C163 Izgara Klipsli 360 Derece Ayarlanabilir Araç Tut…` (2); `EVEREST KM-6244 BUNNY MOR RENKLİ TUŞLU KABLOSUZ SET` (2); `Philips Micro SDXC Kart 256GB Class10 UHS-I U1 Adaptörlü - F…` (2); `Everest FAN12 DynaBreeze Krem/Gold 9" 70W 3 Hız Kademeli 200…` (2); `S-link SL-03 16A Akım Korumalı Akıllı Priz RGB Işıklı 2.4 G …` (2); `Mikado MD-254 2+1 25W(5w*2+15w) Usb+SD+Fm Bluetooth Destekli…` (2); `Everest KM-6809 Usb Siyah Mavi Işıklı Optik Mouse` (2) |

??? abstract "MarkaID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 95.7% | 90 | `21591` (1069); `9391` (579); `39497` (524); `-1` (469); `1120` (335); `2169` (218); `1642614` (191); `14225` (150) |
    | eTic·DBMob | 95.8% | 1 | `-1` (2734) |

??? abstract "MarkaAdi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 85.6% | 89 | `MAYORAL` (1069); `andywawa` (579); `nk kids` (524); `Vicco` (335); `Bebetto` (218); `jadeer` (191); `SLIPSTOP` (150); `Dmb` (129) |

??? abstract "KategoriID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 95.5% | 109 | `-1` (970); `2160` (359); `947` (317); `604` (285); `529` (263); `1182` (219); `975` (189); `546` (163) |
    | eTic·DBMob | 93.1% | 1 | `-1` (2655) |

??? abstract "Kargo"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 95.7% | 2 | `7` (4696); `17` (1) |
    | eTic·DBMob | 95.8% | 1 | `17` (2734) |

??? abstract "Aktif"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 95.6% | 1 | `1` (4686) |
    | eTic·DBMob | 93.3% | 1 | `1` (2662) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 11.550 | 2026-10-20 07:38:34 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:02:06 |
| Sip·V1 | siparis | 0 | 2026-10-13 12:32:27 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:32:48 |
| Mezb·V3 | mezbaha | 0 | 2026-11-13 08:52:13 |
| Topt·V8 | toptan | 0 | 2026-08-25 12:02:06 |
| eTic·Adım | eticaret | 2 | 2026-10-31 10:03:50 |
| eTic·DBMob | eticaret | 2.853 | 2026-08-24 13:41:25 |
| Ürt·Elitra | uretim | 0 | 2026-09-22 10:09:59 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-10-06 23:35:45 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__TY_STOK.md`</small>

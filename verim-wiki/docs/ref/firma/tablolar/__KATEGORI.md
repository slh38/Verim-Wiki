# __KATEGORI

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Verim stok kategorisinin (STOKKATEGORI) web/POS karşılığı: başlık, SEO, gösterim sırası, Ticimax/Woo kategori ID'si, yazar kasa departman ID'si. Tüm müşterilerde var; restoranda POS menü kategorisi olarak kullanılıyor.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `ID` 🔑 identity | int |  | Birincil anahtar. | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |  | – |  |
| 2 | `Description` | ntext | ✓ | Açıklama. | · | · | · | · | · | · | · | · |  | – |  |
| 3 | `Title` | varchar(500) | ✓ | Kategori başlığı.<br>**eticaret:** Site kategori adı ('Spor Ayakkabı', 'Bot').<br>**restoran:** POS menü grubu ('Menüler', 'Kahvaltı', 'İçecekler'). | **100.0** | **100.0** | 25.0 | **100.0** | · | **100.0** | **100.0** | **100.0** |  | – |  |
| 4 | `Desc` | varchar(500) | ✓ | SEO açıklaması. | · | · | · | · | · | · | · | · |  | – |  |
| 5 | `Keywords` | varchar(500) | ✓ | SEO anahtar kelimeleri. | · | · | · | · | · | · | · | · |  | – |  |
| 6 | `CatFID` | int | ✓ | Üst kategori. | · | · | · | · | · | · | · | · |  | – |  |
| 7 | `StokKategori_FID` | int | ✓ | Verim kategorisi → STOKKATEGORI.<br>→ [STOKKATEGORI](../tablolar/STOKKATEGORI.md) _(SQL kodundan)_ | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |  | – |  |
| 8 | `GosterimSirasi` | int | ✓ | Gösterim sırası (site/POS). | · | · | · | · | · | · | · | · |  | – |  |
| 9 | `YazarKasaDeptID` | int | ✓ | Yazar kasa (ÖKC) departman numarası — restoran/POS. | · | · | · | · | · | · | · | · |  | – |  |
| 10 | `TicimaxKategoriId` | int | ✓ | Ticimax kategori ID'si (yalnız V21). | **100.0** | · | · | · | · | · | · | · |  | – |  |
| 11 | `WooKategoriId` | int | ✓ | WooCommerce kategori ID'si. | · | · | · | · | · | · | · | · |  | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `StokKategori_FID` → [STOKKATEGORI](../tablolar/STOKKATEGORI.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["__KATEGORI"] -->|StokKategori_FID| n1["STOKKATEGORI"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (4):** [__Categories](../viewler/__Categories.md), [__GeraPOSStokGetir](../prosedurler/__GeraPOSStokGetir.md), [__GeraPOSStokGetirAlisFiyati](../prosedurler/__GeraPOSStokGetirAlisFiyati.md), [__ProductCategories](../viewler/__ProductCategories.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK___KATEGORI | CLUSTERED | ✓ | ✓ | ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 209 | min `1002` · max `1367` |
    | Rest·Altın | 100.0% | 10 | min `1` · max `15` |
    | Sip·V1 | 100.0% | 16 | min `1` · max `1005` |
    | Rest·V2 | 100.0% | 22 | min `1` · max `26` |
    | Mezb·V3 | 100.0% | 9 | min `1` · max `1002` |
    | Topt·V8 | 100.0% | 1 | min `1` · max `1` |
    | eTic·Adım | 100.0% | 1 | min `1` · max `1` |
    | eTic·DBMob | 100.0% | 20 | min `1` · max `20` |

??? abstract "Title"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 166 | `Spor Ayakkabı` (4); `Deniz ve Havuz Ayakkabısı` (4); `Panduf` (4); `Bot` (4); `Pijama Takımı` (4); `Alt - Üst Takım` (4); `Sandalet - Terlik` (3); `Alt Giyim` (3) |
    | Rest·Altın | 100.0% | 10 | `Menüler` (1); `Kahvaltı` (1); `Dürümler` (1); `İçecekler` (1); `Tatlılar` (1); `Salatalar` (1); `Fırın` (1); `Izgaralar` (1) |
    | Sip·V1 | 25.0% | 3 | `SABAH` (2); `deneme` (1); `ALTUS` (1) |
    | Rest·V2 | 100.0% | 21 | `YAPRAK ET DÖNER` (2); `DEPREM MENÜ` (1); `RAMAZAN MENÜLERİ` (1); `b` (1); `1,5 PORSİYONLAR` (1); `YARIM POSİYONLAR` (1); `DÜRÜMLER` (1); `BUĞLAMA` (1) |
    | Topt·V8 | 100.0% | 1 | `HIZLI` (1) |
    | eTic·Adım | 100.0% | 1 | `BARKODSUZ ÜRÜNLER` (1) |
    | eTic·DBMob | 100.0% | 20 | `2+1` (1); `müzik kutusu` (1); `power kablo` (1); `usb uzatma` (1); `yazıcı kablosu` (1); `vga kablo` (1); `modem adaptörü` (1); `gece lambası` (1) |

??? abstract "StokKategori_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 209 | min `2` · max `370` |
    | Rest·Altın | 100.0% | 10 | min `1` · max `15` |
    | Sip·V1 | 100.0% | 16 | min `1` · max `1017` |
    | Rest·V2 | 100.0% | 22 | min `1` · max `26` |
    | Mezb·V3 | 100.0% | 9 | min `1` · max `1002` |
    | Topt·V8 | 100.0% | 1 | min `1` · max `1` |
    | eTic·Adım | 100.0% | 1 | min `1` · max `1` |
    | eTic·DBMob | 100.0% | 20 | min `1` · max `20` |

??? abstract "TicimaxKategoriId"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 209 | `492` (1); `491` (1); `490` (1); `489` (1); `488` (1); `487` (1); `486` (1); `483` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 209 | 2026-01-01 09:08:52 |
| Rest·Altın | restoran | 10 | 2023-10-24 12:24:34 |
| Sip·V1 | siparis | 16 | 2025-01-04 15:13:18 |
| Rest·V2 | restoran | 22 | 2023-12-26 16:53:28 |
| Mezb·V3 | mezbaha | 9 | 2026-01-02 11:40:35 |
| Topt·V8 | toptan | 1 | 2026-03-13 14:43:30 |
| eTic·Adım | eticaret | 1 | 2026-01-06 00:01:26 |
| eTic·DBMob | eticaret | 20 | 2026-01-01 10:58:41 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:10:31 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:46:28 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__KATEGORI.md`</small>

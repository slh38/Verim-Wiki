# __TICIMAXSTOK

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Verim stok kartı / varyantı ↔ Ticimax (e-ticaret sitesi) ürün ve varyant ID'si eşleştirmesi. Siteye gönderilen veri __TICIMAX görünümünden okunur; WebteYayinla=1 kartlar __AKTARIM'a 'ticimax' işi olarak düşer.

## Açıklama

## Gönderilen veri (`__TICIMAX` görünümü, `WebteYayinla = 1`)

| Alan | Kaynak |
|---|---|
| `BARKODU` | `STOKKART.OZELKOD4 = 'XML'` ise `URETICIKODU` (tedarikçi kodu), değilse ilk BARKOD |
| `NetMiktar` | `OZELKOD4 = 'XML'` ise **`MAXSTOK`** (tedarikçi stoğu), değilse `NetMiktar` |
| `BirimFiyati` | fiyat grubu `'SatisFiyati1'` |
| `PiyasaFiyati` | `'PiyasaFiyati'` grubu; satış fiyatından küçükse ya da yoksa satış + 10 |
| `AkakceFiyati` | `'AkakceFiyati'` grubu |
| `AltKategori` | en derin STOKKATEGORI seviyesi |
| SEO alanları | `__STOKKARTSEO` |
| Rozetler | `__STOKKARTURUNDURUM` (YeniUrun, FirsatUrunu, HizliKargo → `UcretsizKargo`) |

`OZELKOD4 = 'XML'`: tedarikçi XML'inden gelen (stoksuz/dropship) ürün işareti, muhtemelen; bu ürünlerde stok `MAXSTOK`'tan okunuyor.

## Bilinen sorunlar

1. `HizliKargo` bayrağı siteye `UcretsizKargo` olarak gidiyor (anlam kayması).
2. Piyasa fiyatı yoksa satış + 10 TL sabit.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `StokKart_FID` | int | ✓ | Verim stok kartı.<br>→ [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ | **100.0** |  |  |  |  |  |  |  |  | – |  |
| 2 | `Ticimax_ID` | int | ✓ | Ticimax ürün ID'si. | **100.0** |  |  |  |  |  |  |  |  | – |  |
| 3 | `TicimaxBoyut_ID` | int | ✓ | Ticimax varyant ID'si. | **100.0** |  |  |  |  |  |  |  |  | – |  |
| 4 | `AltStokBoyut1_ID` | int | ✓ | Verim varyant boyut 1 (ALTSTOKBOYUT1) — %93. | **92.6** |  |  |  |  |  |  |  |  | – |  |
| 5 | `AltStokBoyut2_ID` | int | ✓ | Verim varyant boyut 2 (ALTSTOKBOYUT2) — %93. | **92.6** |  |  |  |  |  |  |  |  | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["__TICIMAXSTOK"] -->|StokKart_FID| n1["STOKKART"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (1):** [__STOKKART_Delete](../triggerlar/__STOKKART_Delete.md)

**Okuyanlar (2):** [__TICIMAX](../viewler/__TICIMAX.md), [__TICIMAXALTSTOK](../viewler/__TICIMAXALTSTOK.md)

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "StokKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1606 | min `42` · max `301930` |

??? abstract "Ticimax_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1606 | min `2625` · max `24388` |

??? abstract "TicimaxBoyut_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 4747 | min `74283` · max `192907` |

??? abstract "AltStokBoyut1_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 92.6% | 105 | min `1041` · max `26574` |

??? abstract "AltStokBoyut2_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 92.6% | 485 | min `1045` · max `30299` |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 30.759 | 2026-01-01 09:09:04 |
| Rest·Altın | restoran | 0 | 2023-02-04 17:01:48 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:13:21 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:40:17 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:40:36 |
| Topt·V8 | toptan | 0 | 2026-03-13 14:43:32 |
| eTic·Adım | eticaret | 0 | 2026-01-06 00:01:30 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:58:44 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:10:34 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:46:31 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__TICIMAXSTOK.md`</small>

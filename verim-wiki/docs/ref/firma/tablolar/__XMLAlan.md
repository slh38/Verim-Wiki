# __XMLAlan

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 XML alanı ↔ Verim tablo.alan eşleşmesi (ör. 'UrunAdi-0' → STOKKART.ACIKLAMA, fiyat → FIYAT.BirimFiyati, resim → STOKRESIM.DosyaAdi) ve alan türü (Veri, İndirilebilir, KarşılaştırmaVerisi).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `XMLAlan_ID` 🔑 identity | int |  |  | **100.0** |  |  |  |  |  |  |  |  | – |  |
| 2 | `XML_FID` | int | ✓ |  | **100.0** |  |  |  |  |  |  |  |  | – |  |
| 3 | `XMLAlanAdi` | varchar(50) | ✓ |  | **100.0** |  |  |  |  |  |  |  |  | – |  |
| 4 | `XMLAlanTuru` | varchar(50) | ✓ |  | **65.1** |  |  |  |  |  |  |  |  | – |  |
| 5 | `XMLEslesilenAlan` | varchar(50) | ✓ |  | **65.1** |  |  |  |  |  |  |  |  | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `XML_FID` → ❓ _hedef bulunamadı_

**Bu tabloya referans veren tablolar (0):**

—

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK___XMLAlan | CLUSTERED | ✓ | ✓ | XMLAlan_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "XMLAlan_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 43 | min `1` · max `43` |

??? abstract "XML_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | min `3` · max `3` |

??? abstract "XMLAlanAdi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 41 | `UrunAdi-0` (2); `Marka-0` (2); `Tanim-0` (1); `MarkaID-0` (1); `Resim-11` (1); `Resim-10` (1); `Resim-9` (1); `Resim-8` (1) |

??? abstract "XMLAlanTuru"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 65.1% | 3 | `Veri` (15); `İndirilebilir` (12); `KarşılatırmaVerisi` (1) |

??? abstract "XMLEslesilenAlan"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 65.1% | 14 | `STOKRESIM.DosyaAdi` (12); `FIYAT.BirimFiyati` (3); `STOKKART.DisBaglanti` (2); `STOKKART.ACIKLAMA` (1); `STOKKART.MARKASI` (1); `__STOKKARTURUNDURUM.Desi` (1); `STOKKART.DOVIZTURU` (1); `STOKKART.KDV` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 43 | 2026-01-01 09:09:18 |
| Rest·Altın | restoran | 0 | 2023-02-04 17:01:50 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:13:23 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:40:19 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:40:37 |
| Topt·V8 | toptan | 0 | 2026-03-13 14:43:34 |
| eTic·Adım | eticaret | 0 | 2026-01-06 00:01:36 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:58:47 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:10:37 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:46:34 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__XMLAlan.md`</small>

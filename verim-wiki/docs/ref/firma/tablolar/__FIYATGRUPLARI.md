# __FIYATGRUPLARI

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Verim fiyat grubu ↔ web sitesi/pazar yeri fiyat alanı eşlemesi (VerimFiyat → ProFiyat, ör. 'AmazonFiyati').

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `ID` 🔑 identity | int |  |  | **100.0** |  |  |  |  |  | **100.0** | **100.0** |  | – |  |
| 2 | `VerimFiyat` | nvarchar(25) | ✓ |  | **100.0** |  |  |  |  |  | **100.0** | **100.0** |  | – |  |
| 3 | `ProFiyat` | nvarchar(25) | ✓ |  | **100.0** |  |  |  |  |  | **100.0** | **100.0** |  | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

—

**Bu tabloya referans veren tablolar (0):**

—

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (14):** [__BarkodFiyatlariOlustur](../prosedurler/__BarkodFiyatlariOlustur.md), [__GG](../viewler/__GG.md), [__HB](../viewler/__HB.md), [__IDEFIX](../viewler/__IDEFIX.md), [__MODANISA](../viewler/__MODANISA.md), [__N11](../viewler/__N11.md), [__ProductUnits](../viewler/__ProductUnits.md), [__PZRM](../viewler/__PZRM.md), [__SEFAMERVE](../viewler/__SEFAMERVE.md), [__TICIMAX](../viewler/__TICIMAX.md), [__TICIMAXALTSTOK](../viewler/__TICIMAXALTSTOK.md), [__TY](../viewler/__TY.md), [__users](../viewler/__users.md), [__WOO](../viewler/__WOO.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK___FIYATGRUPLARI | CLUSTERED | ✓ | ✓ | ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 15 | min `39` · max `68` |
    | eTic·Adım | 100.0% | 5 | min `1` · max `5` |
    | eTic·DBMob | 100.0% | 5 | min `4` · max `8` |

??? abstract "VerimFiyat"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 14 | `15` (2); `20` (1); `19` (1); `18` (1); `12` (1); `14` (1); `10` (1); `16` (1) |
    | eTic·Adım | 100.0% | 5 | `5` (1); `6` (1); `1` (1); `4` (1); `3` (1) |
    | eTic·DBMob | 100.0% | 5 | `9` (1); `7` (1); `8` (1); `6` (1); `5` (1) |

??? abstract "ProFiyat"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 15 | `IdefixFiyati` (1); `AmazonFiyati` (1); `PazaramaFiyati` (1); `HepsiburadaFiyati` (1); `TrendyolFiyati` (1); `GGUcretsizKargo` (1); `CicekSepetiFiyati` (1); `AkakceFiyati` (1) |
    | eTic·Adım | 100.0% | 5 | `TrendyolFiyati` (1); `HepsiburadaFiyati` (1); `SatisFiyati2` (1); `SatisFiyati1` (1); `AlisFiyati` (1) |
    | eTic·DBMob | 100.0% | 5 | `[kod]` (1); `N11UcretsizKargo` (1); `PazaramaFiyati` (1); `HepsiburadaFiyati` (1); `TrendyolFiyati` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 15 | 2026-01-01 09:08:48 |
| Rest·Altın | restoran | 0 | 2023-02-04 17:01:46 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:13:17 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:40:16 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:40:35 |
| Topt·V8 | toptan | 0 | 2026-03-13 14:43:29 |
| eTic·Adım | eticaret | 5 | 2026-01-06 00:01:25 |
| eTic·DBMob | eticaret | 5 | 2026-01-01 10:58:40 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:10:31 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:46:27 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__FIYATGRUPLARI.md`</small>

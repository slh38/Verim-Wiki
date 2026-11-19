# __BELGESERISISABLON

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 __GeraBelgeSerisiOlustur'un seri açacağı 121 grup × işlem kodu listesi.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `BelgeSeriID` 🔑 identity | int |  |  | **100.0** | **100.0** |
| 2 | `Grubu` | varchar(25) | ✓ |  | **100.0** | **100.0** |
| 3 | `IslemKodu` | varchar(25) | ✓ |  | **100.0** | **100.0** |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

—

**Bu tabloya referans veren tablolar (0):**

—

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (1):** [__GeraBelgeSerisiOlustur](../prosedurler/__GeraBelgeSerisiOlustur.md)

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "BelgeSeriID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 121 | min `1` · max `121` |
    | SQL·test | 100.0% | 121 | min `1` · max `121` |

??? abstract "Grubu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 14 | `CekSenet` (23); `KasaIslemi` (22); `BankaIslemi` (16); `Fatura` (9); `CariFisleri` (8); `Irsaliye` (7); `StokFisleri` (7); `Stok` (6) |
    | SQL·test | 100.0% | 14 | `CekSenet` (23); `KasaIslemi` (22); `BankaIslemi` (16); `Fatura` (9); `CariFisleri` (8); `Irsaliye` (7); `StokFisleri` (7); `Stok` (6) |

??? abstract "IslemKodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 121 | `GR_TahsilGorevi` (1); `GR_Gorev` (1); `MH_MahsupFisi` (1); `MH_TediyeFisi` (1); `MH_TahsilFisi` (1); `MH_AcilisFisi` (1); `TK_TaksitliSatis` (1); `TK_TaksitliAlis` (1) |
    | SQL·test | 100.0% | 121 | `GR_TahsilGorevi` (1); `GR_Gorev` (1); `MH_MahsupFisi` (1); `MH_TediyeFisi` (1); `MH_TahsilFisi` (1); `MH_AcilisFisi` (1); `TK_TaksitliSatis` (1); `TK_TaksitliAlis` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 121 | 2026-04-06 23:36:44 |
| SQL·test | sistem | 121 | 2026-11-13 08:52:06 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/__BELGESERISISABLON.md`</small>

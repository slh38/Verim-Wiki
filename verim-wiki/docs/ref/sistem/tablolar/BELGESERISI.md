# BELGESERISI

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> Belge seri numarası tanımı: firma × kullanıcı × işlem kodu başına bir seri öneki (SeriTipi, ör. 'FTS000002/'). Belge no bunun sonuna sayaç eklenerek üretilir. Yerel 11.355, test 2.671 satır. 🟧 __GeraBelgeSerisiOlustur, __BELGESERISISABLON'daki 121 tür için eksik serileri açar.

## Açıklama

## Not

Yerelde serilerin çoğu (%80) boş öneklidir: kayıt her kullanıcı × firma × tür için açılmış ama seri girilmemiş. Bu durumda belge numarasını masaüstü uygulamanın kendi kuralı üretiyor olmalı. Firma başına seri 121 tür × kullanıcı sayısı kadar büyür (yeni yıl firması açıldıkça çoğalır).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `BelgeSerisi_ID` 🔑 identity | int |  | Birincil anahtar. | **100.0** | **100.0** |
| 2 | `Firma_FID` | int | ✓ | Firma (FIRMA.Firma_ID).<br>→ [FIRMA](../tablolar/FIRMA.md) _(ad kuralından tahmin)_ | **100.0** | **100.0** |
| 3 | `Kullanici_FID` | int | ✓ | Kullanıcı; seriler kullanıcıya özel.<br>→ [KULLANICI](../tablolar/KULLANICI.md) _(ad kuralından tahmin)_ | **97.9** | **100.0** |
| 4 | `Grubu` | varchar(25) | ✓ | İşlem grubu (ISLEMKODU.Grubu). | **100.0** | **100.0** |
| 5 | `IslemKodu` | varchar(25) | ✓ | Belge türü (ISLEMKODU.ReferansAdi). | **100.0** | **100.0** |
| 6 | `SeriTipi` | varchar(20) | ✓ | Seri öneki. Elle girilenler serbest ('FTS000002/', 'FIS…/'); __GeraBelgeSerisiOlustur'un açtıkları: işlem kodunun büyük harfleri + sıfır dolgu + '/' (toplam 10 karakter; MH_TahsilFisi → 'MHTF00000/'). Yerelde %20 dolu, testte %86. | 20.2 | **86.4** |
| 7 | `Uzunluk` | int | ✓ | Numara uzunluğu (çoğunlukla boş; 16). | 1.4 | 0.3 |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Firma_FID` → [FIRMA](../tablolar/FIRMA.md) _(ad kuralından tahmin)_
- `Kullanici_FID` → [KULLANICI](../tablolar/KULLANICI.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["BELGESERISI"] -->|Firma_FID| n1["FIRMA"]
    n0["BELGESERISI"] -->|Kullanici_FID| n2["KULLANICI"]
    style n0 fill:#f9d71c,color:#000
    ```

## Yerel geliştirmenin (`__`) bu çekirdek tabloya dokunduğu yerler

<small>Bu tablo Verim çekirdeğine ait; aşağıdaki `__` nesneleri sonradan eklenmiştir ve tablonun davranışını değiştirir.</small>

- **Tabloya eklenmiş `__` trigger'lar (0):** —
- **Tabloya yazan `__` SP/fonksiyonlar (1):** [__GeraBelgeSerisiOlustur](../prosedurler/__GeraBelgeSerisiOlustur.md)

## Bu tabloyu kullanan nesneler

**Yazanlar (1):** [__GeraBelgeSerisiOlustur](../prosedurler/__GeraBelgeSerisiOlustur.md)

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_BELGESERISI | CLUSTERED | ✓ | ✓ | BelgeSerisi_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "BelgeSerisi_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 5000 | min `1` · max `12993` |
    | SQL·test | 100.0% | 2671 | min `1` · max `2671` |

??? abstract "Firma_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 6 | min `1` · max `21` |
    | SQL·test | 100.0% | 3 | min `1` · max `3` |

??? abstract "Kullanici_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 97.9% | 11 | min `0` · max `13` |
    | SQL·test | 100.0% | 18 | min `1` · max `18` |

??? abstract "Grubu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 14 | `CekSenet` (946); `KasaIslemi` (902); `BankaIslemi` (672); `Fatura` (365); `CariFisleri` (328); `Irsaliye` (287); `StokFisleri` (287); `Cari` (250) |
    | SQL·test | 100.0% | 14 | `CekSenet` (506); `KasaIslemi` (484); `BankaIslemi` (352); `Fatura` (202); `CariFisleri` (176); `Irsaliye` (154); `StokFisleri` (154); `Cari` (133) |

??? abstract "IslemKodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 124 | `GR_TahsilGorevi` (42); `GR_Gorev` (42); `MH_MahsupFisi` (42); `MH_TediyeFisi` (42); `MH_TahsilFisi` (42); `MH_AcilisFisi` (42); `TK_TaksitliSatis` (42); `TK_TaksitliAlis` (42) |
    | SQL·test | 100.0% | 124 | `GR_TahsilGorevi` (22); `GR_Gorev` (22); `MH_MahsupFisi` (22); `MH_TediyeFisi` (22); `MH_TahsilFisi` (22); `MH_AcilisFisi` (22); `TK_TaksitliSatis` (22); `TK_TaksitliAlis` (22) |

??? abstract "SeriTipi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 20.2% | 130 | `FTS000002/` (273); `FIS[7 hane]/` (36); `ZPS[7 hane]/` (36); `YPS[7 hane]/` (27); `MHTF00000/` (26); `STD000000/` (26); `STTM00000/` (26); `BNGH00000/` (20) |
    | SQL·test | 86.4% | 124 | `FİS[7 hane]/` (119); `MHTF00000/` (36); `BNGH00000/` (36); `STD000000/` (36); `STTM00000/` (36); `GRTG00000/` (18); `GRG000000/` (18); `MHMF00000/` (18) |

??? abstract "Uzunluk"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 1.4% | 1 | `16` (135) |
    | SQL·test | 0.3% | 1 | `16` (7) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 11.355 | 2014-12-30 21:44:07 |
| SQL·test | sistem | 2.671 | 2020-08-21 13:36:00 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/BELGESERISI.md`</small>

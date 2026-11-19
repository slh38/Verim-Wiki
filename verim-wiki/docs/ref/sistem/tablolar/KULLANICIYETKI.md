# KULLANICIYETKI

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> Kullanıcı × firma × yetki satırı (YETKISABLONU'ndaki her yetki için bir satır, Yetki bit). Yerel 78.767, test 28.246 satır. Yeni yetkiler şablondan eklenirken herkese VERİLMİŞ (Yetki = 1) olarak ekleniyor.

## Açıklama

## Yazanlar

| Prosedür | Ne yapar |
|---|---|
| `SP$YetkiGuncelle` 🟦 | Her kullanıcı × yetkisi olan firma için şablonda olup kullanıcıda olmayan yetkileri **`'True'`** ile ekler (üç iç içe imleç) |
| `__KullaniciYetkileriniDuzenle` 🟧 | Tek kullanıcı × firma için aynı işi yapar, yine `Yetki = 1` |
| `__COKLAMISYETKITEMIZLE` 🟧 | Aynı yetkinin çift kayıtlarını temizler |

## Bilinen sorunlar (düzeltme önerisi)

1. **Yeni yetki varsayılan olarak açık:** Program güncellemesiyle eklenen her yetki tüm kullanıcılara verilmiş olarak ekleniyor; kısıtlı kullanıcılar yeni ekranlara otomatik erişiyor.
2. `__COKLAMISYETKITEMIZLE` her grup için yalnız en büyük ID'li satırı siliyor. Üç kopyalı yetkide bir çift kalır; tekrar çalıştırmak gerekiyor.
3. Satır sayısı kullanıcı × firma(yıl) × ~730 yetki olarak büyüyor.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `KullaniciYetki_ID` 🔑 identity | int |  | Birincil anahtar. | **100.0** | **100.0** |
| 2 | `YetkiSirasi` | varchar(50) |  | Yetkinin ağaçtaki yeri ('96.13.07'); YETKISABLONU anahtarı. | **100.0** | **100.0** |
| 3 | `YetkiKodu` | varchar(50) | ✓ | Yetki adı ('Siparis Iptal', 'KurGirebilir', 'Kasa İşlem'). | **100.0** | **100.0** |
| 4 | `YetkiGrubu` | varchar(25) | ✓ | Üst grup sırası. | **95.0** | **96.6** |
| 5 | `Kullanici_FID` | int | ✓ | KULLANICI.<br>→ [KULLANICI](../tablolar/KULLANICI.md) _(ad kuralından tahmin)_ | **100.0** | **100.0** |
| 6 | `KullaniciGrubu_FID` | int | ✓ | Kullanıcı grubu (boş; KULLANICIGRUBU kullanılmıyor).<br>→ [KULLANICIGRUBU](../tablolar/KULLANICIGRUBU.md) _(ad kuralından tahmin)_ | · | · |
| 7 | `Firma_FID` | int | ✓ | Firma (mali yıl); her yeni yıl firması için yetkiler yeniden çoğaltılır.<br>→ [FIRMA](../tablolar/FIRMA.md) _(ad kuralından tahmin)_ | **100.0** | **100.0** |
| 8 | `Yetki` | bit | ✓ | 1 = izinli. Yerelde %89, testte %97 satırda 1. | **88.9** | **96.7** |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Kullanici_FID` → [KULLANICI](../tablolar/KULLANICI.md) _(ad kuralından tahmin)_
- `KullaniciGrubu_FID` → [KULLANICIGRUBU](../tablolar/KULLANICIGRUBU.md) _(ad kuralından tahmin)_
- `Firma_FID` → [FIRMA](../tablolar/FIRMA.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["KULLANICIYETKI"] -->|Kullanici_FID| n1["KULLANICI"]
    n0["KULLANICIYETKI"] -->|KullaniciGrubu_FID| n2["KULLANICIGRUBU"]
    n0["KULLANICIYETKI"] -->|Firma_FID| n3["FIRMA"]
    style n0 fill:#f9d71c,color:#000
    ```

## Yerel geliştirmenin (`__`) bu çekirdek tabloya dokunduğu yerler

<small>Bu tablo Verim çekirdeğine ait; aşağıdaki `__` nesneleri sonradan eklenmiştir ve tablonun davranışını değiştirir.</small>

- **Tabloya eklenmiş `__` trigger'lar (0):** —
- **Tabloya yazan `__` SP/fonksiyonlar (2):** [__COKLAMISYETKITEMIZLE](../prosedurler/__COKLAMISYETKITEMIZLE.md), [__KullaniciYetkileriniDuzenle](../prosedurler/__KullaniciYetkileriniDuzenle.md)

## Bu tabloyu kullanan nesneler

**Yazanlar (3):** [SP$YetkiGuncelle](../prosedurler/SP$YetkiGuncelle.md), [__COKLAMISYETKITEMIZLE](../prosedurler/__COKLAMISYETKITEMIZLE.md), [__KullaniciYetkileriniDuzenle](../prosedurler/__KullaniciYetkileriniDuzenle.md)

**Okuyanlar (0):** —

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "KullaniciYetki_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 5000 | min `1` · max `85706` |
    | SQL·test | 100.0% | 5000 | min `1` · max `77634` |

??? abstract "YetkiSirasi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 730 | `99.02.02.08` (10); `96.13.07` (10); `96.13.06` (10); `96.13.05` (10); `96.13.04` (10); `96.13.03` (10); `96.13.02` (10); `96.13.01` (10) |
    | SQL·test | 100.0% | 906 | `99.02.01.14` (14); `97.02.02` (14); `97.02.01` (14); `97.02` (14); `96.14` (14); `95.06` (13); `95.05` (13); `95.04` (13) |

??? abstract "YetkiKodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 726 | `Siparis Iptal` (16); `StokFiyatIsleme` (12); `KurGirebilir` (11); `KurCekebilir` (11); `Satır Taşı` (10); `Parça Bağımsız Üretim Satır Silme` (10); `Parça Bağımsız Üretim Onay Kaldırma` (10); `Parça Bağımsız Üretim Onay` (10) |
    | SQL·test | 100.0% | 898 | `KurGirebilir` (15); `KurCekebilir` (15); `Siparis Iptal` (14); `Kasa İşlem` (14); `Sevkiyat Onay` (14); `Ürün Toplama Onay` (14); `Onaylar` (14); `Maliyet Planlama` (14) |

??? abstract "YetkiGrubu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 95.0% | 136 | `08.02.10.01` (154); `99.02.01` (121); `07` (108); `06` (97); `96` (94); `07.01` (72); `96.13` (70); `99.02.02` (67) |
    | SQL·test | 96.6% | 161 | `08.02.10.01` (116); `00` (101); `99.02.01` (99); `96` (79); `95` (78); `05.02` (74); `04` (72); `07` (71) |

??? abstract "Kullanici_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 10 | min `1` · max `13` |
    | SQL·test | 100.0% | 14 | min `1` · max `18` |

??? abstract "Firma_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 100.0% | 1 | min `1` · max `21` |
    | SQL·test | 100.0% | 3 | min `1` · max `7` |

??? abstract "Yetki"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 88.9% | 1 | `1` (4383) |
    | SQL·test | 96.7% | 1 | `1` (4909) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 78.767 | 2014-12-30 21:39:58 |
| SQL·test | sistem | 28.246 | 2020-08-21 13:35:59 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/KULLANICIYETKI.md`</small>

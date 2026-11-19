# KULLANICIZAMANI

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

> Kullanıcı oturum süresi kaydı (bilgisayar adı, başlama/bitiş, çalışma süresi). Yerel VerimSQL'de 🟧 __ZAMANINSERT / __ZAMANUPDATE INSTEAD OF trigger'ları her ekleme ve güncellemeyi yutuyor: kayıt tutulmuyor. Test sunucusunda bu trigger'lar yok, 32 kayıt var.

## Açıklama

## Not

Tabloda birincil anahtar yok. Yerel VerimSQL'deki iki trigger, INSERT ve UPDATE yerine anlamsız bir `UPDATE … SET CalismaSuresi = NULL WHERE CalismaSuresi IS NULL` çalıştırıyor. Bu yüzden yeni kayıt eklenemiyor, mevcutlar güncellenemiyor. Yerel geliştirici süre kaydını bu yolla **bilerek kapatmış** olmalı (muhtemelen masaüstü uygulamanın bu tabloya yazarken hata vermesini ya da yavaşlamasını önlemek için). `KULLANICIZAMANI2` eski kopya (13 satır).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `ClientName` | varchar(50) | ✓ | Bilgisayar adı (profilde maskeli). | **100.0** | **100.0** |
| 2 | `BaslamaZamani` | datetime | ✓ | Oturum başlangıcı. | **66.7** | **96.9** |
| 3 | `BitisZamani` | datetime | ✓ | Oturum sonu. | **66.7** | **96.9** |
| 4 | `CalismaSuresi` | decimal(18,6) | ✓ | Süre (testte 0,01 ile 446 arası değerler; birimi muhtemelen saat). | **66.7** | **90.6** |
| 5 | `UserName` | varchar(25) | ✓ | Kullanıcı adı. | **66.7** | 46.9 |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

—

**Bu tabloya referans veren tablolar (0):**

—

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [__ZAMANINSERT](../triggerlar/__ZAMANINSERT.md) | INSERT | ✓ |
| [__ZAMANUPDATE](../triggerlar/__ZAMANUPDATE.md) | UPDATE | ✓ |

## Yerel geliştirmenin (`__`) bu çekirdek tabloya dokunduğu yerler

<small>Bu tablo Verim çekirdeğine ait; aşağıdaki `__` nesneleri sonradan eklenmiştir ve tablonun davranışını değiştirir.</small>

- **Tabloya eklenmiş `__` trigger'lar (2):** [__ZAMANINSERT](../triggerlar/__ZAMANINSERT.md), [__ZAMANUPDATE](../triggerlar/__ZAMANUPDATE.md)
- **Tabloya yazan `__` SP/fonksiyonlar (0):** —

## Bu tabloyu kullanan nesneler

**Yazanlar (2):** [__ZAMANINSERT](../triggerlar/__ZAMANINSERT.md), [__ZAMANUPDATE](../triggerlar/__ZAMANUPDATE.md)

**Okuyanlar (0):** —

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "BaslamaZamani"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 66.7% | 2 | min `2019-05-23T10:24:27` · max `2019-05-23T10:24:30` |
    | SQL·test | 96.9% | 31 | min `2014-09-10T13:06:55` · max `2026-06-29T14:29:34` |

??? abstract "BitisZamani"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 66.7% | 2 | min `2019-05-23T10:25:27` · max `2019-05-23T10:25:30` |
    | SQL·test | 96.9% | 31 | min `2015-11-30T16:31:53` · max `2026-11-16T14:28:36` |

??? abstract "CalismaSuresi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | SQL·tipis | 66.7% | 1 | `0.0007` (2) |
    | SQL·test | 90.6% | 28 | `235.1173` (2); `446.1423` (1); `134.9588` (1); `134.9401` (1); `0.0113` (1); `0.0099` (1); `31.9678` (1); `31.9762` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 3 | 2019-05-23 10:26:02 |
| SQL·test | sistem | 32 | 2020-08-21 13:56:30 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/KULLANICIZAMANI.md`</small>

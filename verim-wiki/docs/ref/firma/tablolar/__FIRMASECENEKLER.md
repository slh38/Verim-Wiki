# __FIRMASECENEKLER

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Sistem / Ayar / Yetki / Bakım SP'leri / Genel Araçlar](../moduller/sistem.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Yerel firma ayarları: son işlenen stok fişi/fatura satırı ID'leri, TürkVet kullanıcı/parola (kimlik bilgisi), belediye entegrasyonu, küçükbaş/büyükbaş kulak numarası önekleri, platform güncelleme, otomatik kargo paketleme. V21 ve V3'te 1 satır.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `ID` 🔑 identity | int |  |  | **100.0** |  |  |  | **100.0** |  | **100.0** | **100.0** | **100.0** | – |  |
| 2 | `StokFisiDTSonIslemID` | int | ✓ |  | · |  |  |  | · |  | · | · | **100.0** | – |  |
| 3 | `FaturaDTSonIslemID` | int | ✓ |  | · |  |  |  | · |  | · | · | **100.0** | – |  |
| 4 | `HayvanCokluYazdirmaAdet` | int | ✓ |  | · |  |  |  | · |  | · | · | · | – |  |
| 5 | `TurkVetKullaniciAdi` | varchar(50) | ✓ |  | · |  |  |  | **100.0** |  | · | · | · | – |  |
| 6 | `TurkVetParola` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 7 | `BelediyeAuth` | nvarchar(250) | ✓ |  | · |  |  |  | · |  | · | · | · | – |  |
| 8 | `BelediyeTahakkuksuz` | nvarchar(250) | ✓ |  | · |  |  |  | · |  | · | · | · | – |  |
| 9 | `KucukbasKulakNumarasi` | varchar(50) | ✓ |  | · |  |  |  | **100.0** |  | · | · | · | – |  |
| 10 | `BuyukbasKulakNumarasi` | varchar(50) | ✓ |  | · |  |  |  | **100.0** |  | · | · | · | – |  |
| 11 | `PlatformlariGuncelle` | bit | ✓ |  | · |  |  |  | · |  | · | **100.0** | · | – |  |
| 12 | `OtomatikKargoPaketleme` | bit | ✓ |  | · |  |  |  | · |  | · | · | · | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

—

**Bu tabloya referans veren tablolar (0):**

—

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK___FIRMASECENEKLER | CLUSTERED | ✓ | ✓ | ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | min `1` · max `1` |
    | Mezb·V3 | 100.0% | 1 | min `1` · max `1` |
    | eTic·Adım | 100.0% | 1 | min `1` · max `1` |
    | eTic·DBMob | 100.0% | 1 | min `1` · max `1` |
    | Ürt·Elitra | 100.0% | 1 | min `1` · max `1` |

??? abstract "StokFisiDTSonIslemID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 100.0% | 1 | min `47883` · max `47883` |

??? abstract "FaturaDTSonIslemID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 100.0% | 1 | min `5391` · max `5391` |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 1 | 2026-10-20 07:38:19 |
| Rest·Altın | restoran | 0 | 2026-09-08 15:20:06 |
| Sip·V1 | siparis | 0 | 2026-08-13 12:54:57 |
| Rest·V2 | restoran | 0 | 2026-08-25 11:59:24 |
| Mezb·V3 | mezbaha | 1 | 2026-08-25 11:59:45 |
| Topt·V8 | toptan | 0 | 2026-08-25 12:00:04 |
| eTic·Adım | eticaret | 1 | 2026-09-11 22:20:52 |
| eTic·DBMob | eticaret | 1 | 2026-08-24 13:41:09 |
| Ürt·Elitra | uretim | 1 | 2026-09-22 10:08:57 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-10-06 23:34:31 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__FIRMASECENEKLER.md`</small>

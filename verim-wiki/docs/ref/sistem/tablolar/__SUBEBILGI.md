# __SUBEBILGI

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Şube aktarım kuyruğu: şube, tablo adı, merkez/şube kayıt ID'si, işlem kodu, durum (0 = aktarılmadı). Boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `SubeBilgi_ID` 🔑 identity | int |  |  |  | – |
| 2 | `Sube_FID` | int | ✓ |  |  | – |
| 3 | `TabloAdi` | nchar(10) | ✓ |  |  | – |
| 4 | `Tablo_ID` | int | ✓ |  |  | – |
| 5 | `SubeTablo_ID` | int | ✓ |  |  | – |
| 6 | `Firma_ID` | int | ✓ |  |  | – |
| 7 | `Upt_Flg` | int | ✓ |  |  | – |
| 8 | `MerkezTablo_ID` | int | ✓ |  |  | – |
| 9 | `IslemKodu` | varchar(10) | ✓ |  |  | – |
| 10 | `Durumu` | bit | ✓ |  |  | – |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Sube_FID` → ❓ _hedef bulunamadı_

**Bu tabloya referans veren tablolar (0):**

—

## Bu tabloyu kullanan nesneler

**Yazanlar (1):** [__YeniSubeAktarimOlustur](../prosedurler/__YeniSubeAktarimOlustur.md)

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK___SUBEBILGI | CLUSTERED | ✓ | ✓ | SubeBilgi_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 0 | 2019-12-05 10:24:46 |
| SQL·test | sistem | **yok** | |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/__SUBEBILGI.md`</small>

# __SUBELER

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [VerimSQL (Sistem)](../moduller/verimsql.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Şube tanımı (IP, port, SQL kullanıcı/parola, merkez mi) — merkez ↔ şube veri aktarımı için tasarlanmış. Yeni şube eklenince __SubeAfterInsert, __YeniSubeAktarimOlustur ile ilk şubenin aktarım listesini (__SUBEBILGI) yeni şubeye kopyalar. Yalnız yerel VerimSQL'de var ve boş: kullanılmıyor.

## Açıklama

## Not

`__YeniSubeAktarimOlustur` en küçük `Sube_FID`'li şubenin `__SUBEBILGI` satırlarını (tablo adı, merkez kayıt ID'si, işlem kodu) yeni şube için `Durumu = 0` (aktarılmadı) olarak kopyalıyor. Trigger tek satır varsayıyor. Restoran şubeleri arası senkron için düşünülmüş ama kullanılmamış. Firma veritabanlarındaki `SUBELER` / `SUBEYETKI` ile ayrı bir yapı.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | SQL·tipis | SQL·test |
|---|---|---|---|---|---:|---:|
| 1 | `Sube_Id` 🔑 identity | int |  | Birincil anahtar. |  | – |
| 2 | `SubeAdi` | nvarchar(50) | ✓ | Şube adı. |  | – |
| 3 | `SubeIp` | nvarchar(50) | ✓ | Şube SQL sunucusu IP'si. |  | – |
| 4 | `SubePort` | int | ✓ | Port. |  | – |
| 5 | `SubeYetkili` | nvarchar(75) | ✓ |  |  | – |
| 6 | `SubeTelefon` | nvarchar(20) | ✓ |  |  | – |
| 7 | `MerkezMi` | bit | ✓ | Merkez şube işareti. |  | – |
| 8 | `Firma_FID` | smallint | ✓ | Firma.<br>→ [FIRMA](../tablolar/FIRMA.md) _(ad kuralından tahmin)_ |  | – |
| 9 | `SQLUser` | nvarchar(50) | ✓ | Şube SQL kullanıcısı (kimlik bilgisi). |  | – |
| 10 | `SQLPassword` | nvarchar(50) | ✓ | Şube SQL parolası (açık metin kimlik bilgisi). |  | – |
| 11 | `InstanceName` | nvarchar(50) | ✓ | SQL instance adı. |  | – |
| 12 | `Aktif` | bit | ✓ | Aktif. |  | – |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Firma_FID` → [FIRMA](../tablolar/FIRMA.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["__SUBELER"] -->|Firma_FID| n1["FIRMA"]
    style n0 fill:#f9d71c,color:#000
    ```

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [__SubeAfterInsert](../triggerlar/__SubeAfterInsert.md) | INSERT |  |

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK___SUBELER | CLUSTERED | ✓ | ✓ | Sube_Id |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| SQL·tipis | sistem | 0 | 2019-12-11 09:08:55 |
| SQL·test | sistem | **yok** | |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/sistem/__SUBELER.md`</small>

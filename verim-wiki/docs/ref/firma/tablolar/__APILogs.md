# __APILogs

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Log / Silinen / Gölge Tablolar](../moduller/log.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 GeraPOSWeb API'sinin Serilog günlüğü (MSSqlServer sink; appsettings.json tableName = '__APILogs'): mesaj, şablon, seviye, zaman, istisna, özellikler. Altın 719, V3 75, V2 25, V1 24.

## Açıklama

## Not

Altın'daki kayıtların çoğu uygulama açılış uyarıları: veri koruma anahtarları kalıcı değil (`No XML encryptor configured`, `Using an in-memory repository`), HTTPS yönlendirme portu yok, decimal kolon tipi belirtilmemiş. Bu yüzden API her yeniden başladığında oturum ve anahtarlar sıfırlanıyor olabilir. Hata kayıtları: işlenmemiş istek istisnaları (24), sorgu sonucu istisnaları (20, 8 Eylül 2026), kayıt hataları (2023).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `Id` 🔑 identity | int |  | Birincil anahtar. | – |  |  |  |  | – | – | – | – | – | – |
| 2 | `Message` | nvarchar(max) | ✓ | Biçimlendirilmiş mesaj. | – |  |  |  |  | – | – | – | – | – | – |
| 3 | `MessageTemplate` | nvarchar(max) | ✓ | Serilog mesaj şablonu. | – |  |  |  |  | – | – | – | – | – | – |
| 4 | `Level` | nvarchar(max) | ✓ | 'Warning' / 'Error' (Information yazılmıyor). | – |  |  |  |  | – | – | – | – | – | – |
| 5 | `TimeStamp` | datetime | ✓ | Zaman. | – |  |  |  |  | – | – | – | – | – | – |
| 6 | `Exception` | nvarchar(max) | ✓ | İstisna metni (yığın izi). | – |  |  |  |  | – | – | – | – | – | – |
| 7 | `Properties` | nvarchar(max) | ✓ | Serilog özellikleri (XML). | – |  |  |  |  | – | – | – | – | – | – |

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
| PK___APILogs | CLUSTERED | ✓ | ✓ | Id |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | **yok** | |
| Rest·Altın | restoran | 719 | 2023-10-24 12:29:10 |
| Sip·V1 | siparis | 24 | 2025-08-21 14:13:12 |
| Rest·V2 | restoran | 25 | 2022-05-09 10:38:53 |
| Mezb·V3 | mezbaha | 75 | 2026-06-25 12:06:18 |
| Topt·V8 | toptan | **yok** | |
| eTic·Adım | eticaret | **yok** | |
| eTic·DBMob | eticaret | **yok** | |
| Ürt·Elitra | uretim | **yok** | |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | **yok** | |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__APILogs.md`</small>

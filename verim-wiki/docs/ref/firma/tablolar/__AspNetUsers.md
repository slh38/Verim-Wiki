# __AspNetUsers

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Geçici / Teknik Tablolar](../moduller/gecici.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 GeraPOSWeb API kullanıcıları (ASP.NET Identity; parola özeti burada). Altın, V1, V2'de 1'er kullanıcı. Kurulum betiği: sqldata 'api user auth.sql'.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `Id` | nvarchar(450) |  |  | – |  |  |  | – | – | – | – | – | – | – |
| 2 | `UserName` | nvarchar(256) | ✓ |  | – |  |  |  | – | – | – | – | – | – | – |
| 3 | `NormalizedUserName` | nvarchar(256) | ✓ |  | – |  |  |  | – | – | – | – | – | – | – |
| 4 | `Email` | nvarchar(256) | ✓ |  | – |  |  |  | – | – | – | – | – | – | – |
| 5 | `NormalizedEmail` | nvarchar(256) | ✓ |  | – |  |  |  | – | – | – | – | – | – | – |
| 6 | `EmailConfirmed` | bit |  |  | – |  |  |  | – | – | – | – | – | – | – |
| 7 | `PasswordHash` | nvarchar(max) | ✓ |  | – |  |  |  | – | – | – | – | – | – | – |
| 8 | `SecurityStamp` | nvarchar(max) | ✓ |  | – |  |  |  | – | – | – | – | – | – | – |
| 9 | `ConcurrencyStamp` | nvarchar(max) | ✓ |  | – |  |  |  | – | – | – | – | – | – | – |
| 10 | `PhoneNumber` | nvarchar(max) | ✓ |  | – |  |  |  | – | – | – | – | – | – | – |
| 11 | `PhoneNumberConfirmed` | bit |  |  | – |  |  |  | – | – | – | – | – | – | – |
| 12 | `TwoFactorEnabled` | bit |  |  | – |  |  |  | – | – | – | – | – | – | – |
| 13 | `LockoutEnd` | datetimeoffset | ✓ |  | – |  |  |  | – | – | – | – | – | – | – |
| 14 | `LockoutEnabled` | bit |  |  | – |  |  |  | – | – | – | – | – | – | – |
| 15 | `AccessFailedCount` | int |  |  | – |  |  |  | – | – | – | – | – | – | – |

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
| PK___AspNetUsers | CLUSTERED | ✓ | ✓ | Id |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | **yok** | |
| Rest·Altın | restoran | 1 | 2025-12-20 16:12:33 |
| Sip·V1 | siparis | 1 | 2026-10-05 18:21:13 |
| Rest·V2 | restoran | 1 | 2026-04-04 15:53:32 |
| Mezb·V3 | mezbaha | **yok** | |
| Topt·V8 | toptan | **yok** | |
| eTic·Adım | eticaret | **yok** | |
| eTic·DBMob | eticaret | **yok** | |
| Ürt·Elitra | uretim | **yok** | |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | **yok** | |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__AspNetUsers.md`</small>

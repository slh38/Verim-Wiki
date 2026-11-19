# __AspNetUserLogins

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Geçici / Teknik Tablolar](../moduller/gecici.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 ASP.NET Identity dış giriş sağlayıcıları. Boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `LoginProvider` | nvarchar(450) |  |  | – |  |  |  | – | – | – | – | – | – | – |
| 2 | `ProviderKey` | nvarchar(450) |  |  | – |  |  |  | – | – | – | – | – | – | – |
| 3 | `ProviderDisplayName` | nvarchar(max) | ✓ |  | – |  |  |  | – | – | – | – | – | – | – |
| 4 | `UserId` | nvarchar(450) |  |  | – |  |  |  | – | – | – | – | – | – | – |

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
| PK___AspNetUserLogins | CLUSTERED | ✓ | ✓ | LoginProvider,ProviderKey |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | **yok** | |
| Rest·Altın | restoran | 0 | 2025-12-20 16:12:32 |
| Sip·V1 | siparis | 0 | 2026-10-05 18:21:11 |
| Rest·V2 | restoran | 0 | 2026-04-04 15:53:28 |
| Mezb·V3 | mezbaha | **yok** | |
| Topt·V8 | toptan | **yok** | |
| eTic·Adım | eticaret | **yok** | |
| eTic·DBMob | eticaret | **yok** | |
| Ürt·Elitra | uretim | **yok** | |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | **yok** | |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__AspNetUserLogins.md`</small>

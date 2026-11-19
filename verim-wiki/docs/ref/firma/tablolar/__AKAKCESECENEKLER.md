# __AKAKCESECENEKLER

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Akakçe (fiyat karşılaştırma) bağlantı ayarları — kullanıcı, şifre (açık metin), hesap kodu öneki.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `AkakceAktif` | bit | ✓ |  | · |  |  |  |  |  |  |  |  | – |  |
| 2 | `AkakceUserName` | nvarchar(150) | ✓ |  | · |  |  |  |  |  |  |  |  | – |  |
| 3 | `AkakcePass` | nvarchar(150) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 4 | `AkakceHesapKoduBaslangic` | varchar(20) | ✓ |  | · |  |  |  |  |  |  |  |  | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

—

**Bu tabloya referans veren tablolar (0):**

—

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 1 | 2026-01-01 09:08:38 |
| Rest·Altın | restoran | 0 | 2023-02-04 17:01:42 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:13:15 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:40:14 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:40:34 |
| Topt·V8 | toptan | 0 | 2026-03-13 14:43:28 |
| eTic·Adım | eticaret | 0 | 2026-01-06 00:01:21 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:58:38 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:06:34 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:46:25 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__AKAKCESECENEKLER.md`</small>

# __TICIMAXSECENEKLER

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Ticimax bağlantı ayarları (site, üye kodu = API anahtarı), hesap kodu öneki, 'SadeceSiparis' (yalnız sipariş çek, ürün gönderme).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `TicimaxAktif` | bit | ✓ |  | **100.0** |  |  |  |  |  |  |  |  | – |  |
| 2 | `TicimaxWebSitesi` | nvarchar(100) | ✓ |  | **100.0** |  |  |  |  |  |  |  |  | – |  |
| 3 | `TicimaxUyeKodu` | nvarchar(50) | ✓ |  | **100.0** |  |  |  |  |  |  |  |  | – |  |
| 4 | `CariMuhasebeKodu` | varchar(50) | ✓ |  | · |  |  |  |  |  |  |  |  | – |  |
| 5 | `KargoKoduGetir` | bit | ✓ |  | **100.0** |  |  |  |  |  |  |  |  | – |  |
| 6 | `TiciHesapKoduBaslangic` | varchar(20) | ✓ |  | **100.0** |  |  |  |  |  |  |  |  | – |  |
| 7 | `SadeceSiparis` | bit | ✓ |  | · |  |  |  |  |  |  |  |  | – |  |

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
| eTic·V21 | eticaret | 1 | 2026-01-01 09:09:04 |
| Rest·Altın | restoran | 0 | 2025-05-29 16:05:00 |
| Sip·V1 | siparis | 0 | 2025-04-10 08:32:35 |
| Rest·V2 | restoran | 0 | 2025-11-20 16:06:45 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:40:36 |
| Topt·V8 | toptan | 0 | 2026-03-13 14:43:32 |
| eTic·Adım | eticaret | 0 | 2026-01-06 00:01:30 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:58:44 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:10:33 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:46:31 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__TICIMAXSECENEKLER.md`</small>

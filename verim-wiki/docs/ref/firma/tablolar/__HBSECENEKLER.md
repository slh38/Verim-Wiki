# __HBSECENEKLER

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Hepsiburada bağlantı ayarları (kullanıcı, şifre açık metin, merchant ID; ayrıca test ortamı kimlikleri), hesap kodu öneki.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `HBAktif` | bit | ✓ |  | **100.0** |  |  |  |  |  | **100.0** | **100.0** |  | – |  |
| 2 | `HBUserName` | varchar(50) | ✓ |  | **100.0** |  |  |  |  |  | **100.0** | **100.0** |  | – |  |
| 3 | `HBPassword` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 4 | `HBMerchantId` | varchar(50) | ✓ |  | **100.0** |  |  |  |  |  | **100.0** | **100.0** |  | – |  |
| 5 | `HBKargoKoduGetir` | bit | ✓ |  | **100.0** |  |  |  |  |  | **100.0** | **100.0** |  | – |  |
| 6 | `HBCariMuhasebeKodu` | varchar(50) | ✓ |  | · |  |  |  |  |  | · | · |  | – |  |
| 7 | `HBTestAktif` | bit | ✓ |  | · |  |  |  |  |  | · | · |  | – |  |
| 8 | `HBTestUserName` | varchar(50) | ✓ |  | · |  |  |  |  |  | · | · |  | – |  |
| 9 | `HBTestPassword` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 10 | `HBTestMerchantId` | varchar(50) | ✓ |  | · |  |  |  |  |  | · | · |  | – |  |
| 11 | `HBHesapKoduBaslangic` | varchar(20) | ✓ |  | **100.0** |  |  |  |  |  | **100.0** | **100.0** |  | – |  |
| 12 | `MagazaAdi` | varchar(50) | ✓ |  | · |  |  |  |  |  | · | · |  | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

—

**Bu tabloya referans veren tablolar (0):**

—

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (1):** [__J_STOK_UPDATE](../triggerlar/__J_STOK_UPDATE.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 1 | 2026-01-01 09:08:49 |
| Rest·Altın | restoran | 0 | 2023-06-09 10:20:32 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:13:18 |
| Rest·V2 | restoran | 0 | 2023-05-01 14:42:29 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:40:35 |
| Topt·V8 | toptan | 0 | 2026-03-13 14:43:30 |
| eTic·Adım | eticaret | 1 | 2026-01-06 00:01:25 |
| eTic·DBMob | eticaret | 1 | 2026-01-01 10:58:40 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:10:31 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:46:27 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__HBSECENEKLER.md`</small>

# __PAZARAMASECENEKLER

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Pazarama bağlantı ayarları (client id/secret açık metin), hesap kodu öneki.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `Aktif` | bit | ✓ |  | **100.0** |  |  |  |  |  | **100.0** | **100.0** |  | – |  |
| 2 | `ClientId` | varchar(250) | ✓ |  | **100.0** |  |  |  |  |  | **100.0** | **100.0** |  | – |  |
| 3 | `ClientSecret` | varchar(250) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 4 | `CariMuhasebeKodu` | varchar(50) | ✓ |  | · |  |  |  |  |  | · | · |  | – |  |
| 5 | `KargoKoduGetir` | bit | ✓ |  | **100.0** |  |  |  |  |  | **100.0** | **100.0** |  | – |  |
| 6 | `HesapKoduBaslangic` | varchar(20) | ✓ |  | **100.0** |  |  |  |  |  | **100.0** | **100.0** |  | – |  |
| 7 | `MagazaAdi` | varchar(50) | ✓ |  | · |  |  |  |  |  | · | · |  | – |  |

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
| eTic·V21 | eticaret | 1 | 2026-01-01 09:08:55 |
| Rest·Altın | restoran | 0 | 2025-02-24 13:11:30 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:13:19 |
| Rest·V2 | restoran | 0 | 2025-11-20 16:06:44 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:40:35 |
| Topt·V8 | toptan | 0 | 2026-03-13 14:43:30 |
| eTic·Adım | eticaret | 1 | 2026-01-06 00:01:27 |
| eTic·DBMob | eticaret | 1 | 2026-01-01 10:58:42 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:10:32 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:46:28 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__PAZARAMASECENEKLER.md`</small>

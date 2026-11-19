# __EPTTSECENEKLER

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 PTT AVM bağlantı ayarları (mağaza ID, kullanıcı, şifre açık metin, hesap kodu öneki).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `Aktif` | bit | ✓ |  | **100.0** |  |  |  |  |  | **100.0** |  |  | – |  |
| 2 | `MagazaId` | varchar(200) | ✓ |  | **100.0** |  |  |  |  |  | **100.0** |  |  | – |  |
| 3 | `KullaniciAdi` | nvarchar(100) | ✓ |  | **100.0** |  |  |  |  |  | **100.0** |  |  | – |  |
| 4 | `Sifresi` | nvarchar(100) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 5 | `KargoKoduGetir` | bit | ✓ |  | · |  |  |  |  |  | **100.0** |  |  | – |  |
| 6 | `CariMuhasebeKodu` | varchar(50) | ✓ |  | · |  |  |  |  |  | · |  |  | – |  |
| 7 | `EPTTHesapKoduBaslangic` | varchar(20) | ✓ |  | · |  |  |  |  |  | **100.0** |  |  | – |  |
| 8 | `MagazaAdi` | varchar(50) | ✓ |  | · |  |  |  |  |  | · |  |  | – |  |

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
| eTic·V21 | eticaret | 1 | 2026-01-01 09:08:42 |
| Rest·Altın | restoran | 0 | 2025-02-24 13:11:29 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:13:16 |
| Rest·V2 | restoran | 0 | 2025-11-20 16:06:43 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:40:34 |
| Topt·V8 | toptan | 0 | 2026-03-13 14:43:29 |
| eTic·Adım | eticaret | 1 | 2026-01-06 00:01:23 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:58:39 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:10:30 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:46:26 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__EPTTSECENEKLER.md`</small>

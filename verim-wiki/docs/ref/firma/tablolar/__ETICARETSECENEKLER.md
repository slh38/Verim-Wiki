# __ETICARETSECENEKLER

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 E-ticaret sitesi genel ayarları: site adresi/IP, FTP kullanıcı/şifre, e-posta sunucusu ve şifresi, site veritabanı bağlantısı (DataSource, InitialCatalog, UserId, Password) — hepsi açık metin; kargo, fiyat modülü, bekleme süresi.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `EticaretAktif` | bit | ✓ |  | · |  | · |  |  |  |  | · |  | – | · |
| 2 | `WebSitesi` | nvarchar(100) | ✓ |  | **100.0** |  | **100.0** |  |  |  |  | **100.0** |  | – | · |
| 3 | `WebSitesiIp` | nvarchar(30) | ✓ |  | **100.0** |  | · |  |  |  |  | **100.0** |  | – | · |
| 4 | `FTPKullaniciAdi` | nvarchar(50) | ✓ |  | **100.0** |  | · |  |  |  |  | **100.0** |  | – | · |
| 5 | `FTPPassword` | nvarchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 6 | `FtpAktarimAktif` | bit | ✓ |  | **100.0** |  | · |  |  |  |  | **100.0** |  | – | · |
| 7 | `EpostaGonderimi` | bit | ✓ |  | · |  | · |  |  |  |  | · |  | – | · |
| 8 | `GidenMailAdresi` | nvarchar(150) | ✓ |  | · |  | · |  |  |  |  | · |  | – | · |
| 9 | `GidenMailSunucusu` | nvarchar(50) | ✓ |  | · |  | · |  |  |  |  | · |  | – | · |
| 10 | `GidenMailSifresi` | nvarchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 11 | `AliciMailAdresi` | nvarchar(50) | ✓ |  | · |  | · |  |  |  |  | · |  | – | · |
| 12 | `MuhasebeGorselAdresi` | nvarchar(250) | ✓ |  | **100.0** |  | · |  |  |  |  | **100.0** |  | – | **100.0** |
| 13 | `OdemeGetir` | bit | ✓ |  | · |  | · |  |  |  |  | · |  | – | · |
| 14 | `WebSiteOnEki` | nvarchar(10) | ✓ |  | **100.0** |  | · |  |  |  |  | **100.0** |  | – | · |
| 15 | `KargoId` | nchar(10) | ✓ |  | **100.0** |  | · |  |  |  |  | **100.0** |  | – | · |
| 16 | `FiyatModuluAktif` | bit | ✓ |  | · |  | · |  |  |  |  | · |  | – | · |
| 17 | `DataSource` | nvarchar(50) | ✓ |  | **100.0** |  | · |  |  |  |  | **100.0** |  | – | · |
| 18 | `InitialCatalog` | nvarchar(50) | ✓ |  | **100.0** |  | · |  |  |  |  | · |  | – | · |
| 19 | `UserId` | nvarchar(50) | ✓ |  | **100.0** |  | · |  |  |  |  | · |  | – | · |
| 20 | `Password` | nvarchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 21 | `BeklemeSuresi` | int | ✓ |  | · |  | · |  |  |  |  | · |  | – | · |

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
| eTic·V21 | eticaret | 1 | 2026-01-01 09:08:43 |
| Rest·Altın | restoran | 0 | 2023-02-04 17:01:45 |
| Sip·V1 | siparis | 1 | 2025-01-04 15:13:17 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:40:15 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:40:34 |
| Topt·V8 | toptan | 0 | 2026-03-13 14:43:29 |
| eTic·Adım | eticaret | 0 | 2026-01-06 00:01:23 |
| eTic·DBMob | eticaret | 1 | 2026-01-01 10:58:39 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:10:30 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 1 | 2026-01-05 10:46:26 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__ETICARETSECENEKLER.md`</small>

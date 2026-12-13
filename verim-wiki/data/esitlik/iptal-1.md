# Eşitlik testi: iptal-1

- Zaman: 2026-12-13 22:33
- Sonuç: **ERP = API = Günlük (açıklanmamış fark yok)**
- Bilinçli/doğal farklar: 4

## A. ERP = API (adım adım veri farkı)

| Tablo | Durum | API (+ekle −sil ~değiş) | Fark |
|---|---|---|---|
| **4. POST /entegrasyon/siparis/1033/iptal ↔ ERP adım 1** | | | |
| `Verim_1.SIPARIS` | ✅ | +0 -0 ~1 |  |
| `Verim_1.SIPARISDT` | ✅ | +0 -0 ~1 |  |
| `Verim_1.STOKKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +0 -0 ~1 |  |
| **7. POST /entegrasyon/siparis/1032/iptal ↔ ERP adım 2** | | | |
| `Verim_1.SIPARIS` | ✅ | +0 -0 ~1 |  |
| `Verim_1.SIPARISDT` | ✅ | +0 -0 ~1 |  |
| `Verim_1.STOKKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +0 -0 ~1 |  |

## B–E. Günlük, başarısızlık, tekrar, şema

| Kontrol | Durum | Ayrıntı |
|---|---|---|
| 1. POST /entegrasyon/siparis/1033/iptal: HTTP 403 | ✅ | 403 |
| 1. POST /entegrasyon/siparis/1033/iptal: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 1. POST /entegrasyon/siparis/1033/iptal: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 2. POST /entegrasyon/siparis/1027/iptal: HTTP 409 | ✅ | 409 |
| 2. POST /entegrasyon/siparis/1027/iptal: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 2. POST /entegrasyon/siparis/1027/iptal: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(409, 'Reddedildi')] |
| 3. POST /entegrasyon/siparis/99999/iptal: HTTP 404 | ✅ | 404 |
| 3. POST /entegrasyon/siparis/99999/iptal: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 3. POST /entegrasyon/siparis/99999/iptal: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(404, 'Reddedildi')] |
| 4. POST /entegrasyon/siparis/1033/iptal: HTTP 200 | ✅ | 200 |
| 4. POST /entegrasyon/siparis/1033/iptal: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 4. POST /entegrasyon/siparis/1033/iptal: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-iptal-1-20261213223222-4 |
| 4. POST /entegrasyon/siparis/1033/iptal: işlem adı SiparisIptal | ✅ | SiparisIptal |
| 4. POST /entegrasyon/siparis/1033/iptal: şema sürümü kayıtlı (E) | ✅ | 59a43755ad14 |
| 4. POST /entegrasyon/siparis/1033/iptal: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 4. POST /entegrasyon/siparis/1033/iptal: beklenen tablolar günlükte (SIPARIS, SIPARISDT) | ✅ |  |
| 4. POST /entegrasyon/siparis/1033/iptal: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 4. POST /entegrasyon/siparis/1033/iptal: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 200 evet |
| 4. POST /entegrasyon/siparis/1033/iptal: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 5. POST /entegrasyon/siparis/1033/iptal: HTTP 409 | ✅ | 409 |
| 5. POST /entegrasyon/siparis/1033/iptal: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 5. POST /entegrasyon/siparis/1033/iptal: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(409, 'Reddedildi')] |
| 6. PUT /entegrasyon/siparis/1033: HTTP 409 | ✅ | 409 |
| 6. PUT /entegrasyon/siparis/1033: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 6. PUT /entegrasyon/siparis/1033: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(409, 'Reddedildi')] |
| 7. POST /entegrasyon/siparis/1032/iptal: HTTP 200 | ✅ | 200 |
| 7. POST /entegrasyon/siparis/1032/iptal: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 7. POST /entegrasyon/siparis/1032/iptal: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-iptal-1-20261213223222-7 |
| 7. POST /entegrasyon/siparis/1032/iptal: işlem adı SiparisIptal | ✅ | SiparisIptal |
| 7. POST /entegrasyon/siparis/1032/iptal: şema sürümü kayıtlı (E) | ✅ | 59a43755ad14 |
| 7. POST /entegrasyon/siparis/1032/iptal: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 7. POST /entegrasyon/siparis/1032/iptal: beklenen tablolar günlükte (SIPARIS, SIPARISDT) | ✅ |  |
| 7. POST /entegrasyon/siparis/1032/iptal: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 7. POST /entegrasyon/siparis/1032/iptal: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 200 evet |
| 7. POST /entegrasyon/siparis/1032/iptal: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| koşu boyunca işlem günlüğü satırı = başarılı istek sayısı (D) | ✅ | 2 satır, 2 başarılı istek |
| son istekten sonra gecikmeli veri yazımı yok | ✅ |  |
| istekler sırasında şema günlüğünde `Durdur` yok (E) | ✅ | 0 olay |

## Bilinçli ve doğal farklar (kurala göre dışlanan)

- 4. POST /entegrasyon/siparis/1033/iptal: `Verim_1.STOKKART` 1 `SatirVerNo`: her zaman
- 4. POST /entegrasyon/siparis/1033/iptal: `Verim_1.TABLODEGKISI` 2441 `DEGISTIRMESAATI`: her zaman
- 7. POST /entegrasyon/siparis/1032/iptal: `Verim_1.STOKKART` 4 `SatirVerNo`: her zaman
- 7. POST /entegrasyon/siparis/1032/iptal: `Verim_1.TABLODEGKISI` 2440 `DEGISTIRMESAATI`: her zaman

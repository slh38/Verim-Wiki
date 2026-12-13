# Eşitlik testi: cariyasam-2

- Zaman: 2026-12-13 18:26
- Sonuç: **ERP = API = Günlük (açıklanmamış fark yok)**
- Bilinçli/doğal farklar: 6

## A. ERP = API (adım adım veri farkı)

| Tablo | Durum | API (+ekle −sil ~değiş) | Fark |
|---|---|---|---|
| **1. POST /entegrasyon/cari/kart ↔ ERP adım 1** | | | |
| `Verim_1.CARIKART` | ✅ | +1 -0 ~0 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +1 -0 ~0 |  |
| **9. PATCH /entegrasyon/cari/kart/7 ↔ ERP adım 2** | | | |
| `Verim_1.CARIKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +0 -0 ~1 |  |
| **12. DELETE /entegrasyon/cari/kart/7 ↔ ERP adım 3** | | | |
| `Verim_1.CARIKART` | ✅ | +0 -1 ~0 |  |
| `Verim_1.SILINEN` | ✅ | +1 -0 ~0 |  |
| `Verim_1.rpr_DELETEDRECORDS` | ✅ | +1 -0 ~0 |  |

## B–E. Günlük, başarısızlık, tekrar, şema

| Kontrol | Durum | Ayrıntı |
|---|---|---|
| 1. POST /entegrasyon/cari/kart: HTTP 201 | ✅ | 201 |
| 1. POST /entegrasyon/cari/kart: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 1. POST /entegrasyon/cari/kart: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-cariyasam-2-20261213182240-1 |
| 1. POST /entegrasyon/cari/kart: işlem adı CariKartEkle | ✅ | CariKartEkle |
| 1. POST /entegrasyon/cari/kart: şema sürümü kayıtlı (E) | ✅ | 4f25c379a12d |
| 1. POST /entegrasyon/cari/kart: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 1. POST /entegrasyon/cari/kart: beklenen tablolar günlükte (CARIKART) | ✅ |  |
| 1. POST /entegrasyon/cari/kart: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 1. POST /entegrasyon/cari/kart: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 201 evet |
| 1. POST /entegrasyon/cari/kart: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 2. POST /entegrasyon/cari/kart: HTTP 403 | ✅ | 403 |
| 2. POST /entegrasyon/cari/kart: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 2. POST /entegrasyon/cari/kart: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 3. PATCH /entegrasyon/cari/kart/7: HTTP 403 | ✅ | 403 |
| 3. PATCH /entegrasyon/cari/kart/7: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 3. PATCH /entegrasyon/cari/kart/7: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 4. DELETE /entegrasyon/cari/kart/7: HTTP 403 | ✅ | 403 |
| 4. DELETE /entegrasyon/cari/kart/7: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 4. DELETE /entegrasyon/cari/kart/7: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 5. POST /entegrasyon/cari/kart: HTTP 409 | ✅ | 409 |
| 5. POST /entegrasyon/cari/kart: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 5. POST /entegrasyon/cari/kart: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(409, 'Reddedildi')] |
| 6. POST /entegrasyon/cari/kart: HTTP 409 | ✅ | 409 |
| 6. POST /entegrasyon/cari/kart: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 6. POST /entegrasyon/cari/kart: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(409, 'GeriAlindi')] |
| 7. POST /entegrasyon/cari/kart: HTTP 400 | ✅ | 400 |
| 7. POST /entegrasyon/cari/kart: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 7. POST /entegrasyon/cari/kart: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 8. PATCH /entegrasyon/cari/kart/7: HTTP 409 | ✅ | 409 |
| 8. PATCH /entegrasyon/cari/kart/7: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 8. PATCH /entegrasyon/cari/kart/7: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(409, 'Reddedildi')] |
| 9. PATCH /entegrasyon/cari/kart/7: HTTP 200 | ✅ | 200 |
| 9. PATCH /entegrasyon/cari/kart/7: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 9. PATCH /entegrasyon/cari/kart/7: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-cariyasam-2-20261213182240-9 |
| 9. PATCH /entegrasyon/cari/kart/7: işlem adı CariKartDuzenle | ✅ | CariKartDuzenle |
| 9. PATCH /entegrasyon/cari/kart/7: şema sürümü kayıtlı (E) | ✅ | b71da8c9417f |
| 9. PATCH /entegrasyon/cari/kart/7: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 9. PATCH /entegrasyon/cari/kart/7: beklenen tablolar günlükte (CARIKART) | ✅ |  |
| 9. PATCH /entegrasyon/cari/kart/7: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 9. PATCH /entegrasyon/cari/kart/7: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 200 evet |
| 9. PATCH /entegrasyon/cari/kart/7: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 10. DELETE /entegrasyon/cari/kart/1: HTTP 409 | ✅ | 409 |
| 10. DELETE /entegrasyon/cari/kart/1: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 10. DELETE /entegrasyon/cari/kart/1: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(409, 'Reddedildi')] |
| 11. DELETE /entegrasyon/cari/kart/7: HTTP 409 | ✅ | 409 |
| 11. DELETE /entegrasyon/cari/kart/7: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 11. DELETE /entegrasyon/cari/kart/7: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(409, 'Reddedildi')] |
| 12. DELETE /entegrasyon/cari/kart/7: HTTP 200 | ✅ | 200 |
| 12. DELETE /entegrasyon/cari/kart/7: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 12. DELETE /entegrasyon/cari/kart/7: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-cariyasam-2-20261213182240-12 |
| 12. DELETE /entegrasyon/cari/kart/7: işlem adı CariKartSil | ✅ | CariKartSil |
| 12. DELETE /entegrasyon/cari/kart/7: şema sürümü kayıtlı (E) | ✅ | 033dd1399afc |
| 12. DELETE /entegrasyon/cari/kart/7: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 12. DELETE /entegrasyon/cari/kart/7: beklenen tablolar günlükte (CARIKART) | ✅ |  |
| 12. DELETE /entegrasyon/cari/kart/7: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 12. DELETE /entegrasyon/cari/kart/7: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 200 evet |
| 12. DELETE /entegrasyon/cari/kart/7: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 13. DELETE /entegrasyon/cari/kart/7: HTTP 404 | ✅ | 404 |
| 13. DELETE /entegrasyon/cari/kart/7: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 13. DELETE /entegrasyon/cari/kart/7: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(404, 'Reddedildi')] |
| koşu boyunca işlem günlüğü satırı = başarılı istek sayısı (D) | ✅ | 3 satır, 3 başarılı istek |
| son istekten sonra gecikmeli veri yazımı yok | ✅ |  |
| istekler sırasında şema günlüğünde `Durdur` yok (E) | ✅ | 0 olay |

## Bilinçli ve doğal farklar (kurala göre dışlanan)

- 1. POST /entegrasyon/cari/kart: `Verim_1.CARIKART` 7 `SatirVerNo`: her zaman
- 1. POST /entegrasyon/cari/kart: `Verim_1.TABLODEGKISI` 2422 `EKLEMESAATI`: her zaman
- 9. PATCH /entegrasyon/cari/kart/7: `Verim_1.CARIKART` 7 `SatirVerNo`: her zaman
- 9. PATCH /entegrasyon/cari/kart/7: `Verim_1.TABLODEGKISI` 2422 `DEGISTIRMESAATI`: her zaman
- 12. DELETE /entegrasyon/cari/kart/7: `Verim_1.SILINEN` 1287 `Saat`: her zaman
- 12. DELETE /entegrasyon/cari/kart/7: `Verim_1.rpr_DELETEDRECORDS` 1510 `DeletedDatetime`: her zaman

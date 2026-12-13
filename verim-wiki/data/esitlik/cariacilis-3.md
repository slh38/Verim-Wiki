# Eşitlik testi: cariacilis-3

- Zaman: 2026-12-13 19:16
- Sonuç: **ERP = API = Günlük (açıklanmamış fark yok)**
- Bilinçli/doğal farklar: 7

## A. ERP = API (adım adım veri farkı)

| Tablo | Durum | API (+ekle −sil ~değiş) | Fark |
|---|---|---|---|
| **1. POST /entegrasyon/cari/kart/4/acilis ↔ ERP adım 1** | | | |
| `Verim_1.CARIKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.DEKONTISL` | ✅ | +1 -0 ~0 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +1 -0 ~0 |  |
| **7. DELETE /entegrasyon/cari/acilis/1029 ↔ ERP adım 2** | | | |
| `Verim_1.CARIKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.DEKONTISL` | ✅ | +0 -1 ~0 |  |
| `Verim_1.DEKONTISL_DEL` | ✅ | +1 -0 ~0 |  |
| `Verim_1.SILINEN` | ✅ | +1 -0 ~0 |  |
| `Verim_1.rpr_DELETEDRECORDS` | ✅ | +1 -0 ~0 |  |

## B–E. Günlük, başarısızlık, tekrar, şema

| Kontrol | Durum | Ayrıntı |
|---|---|---|
| 1. POST /entegrasyon/cari/kart/4/acilis: HTTP 201 | ✅ | 201 |
| 1. POST /entegrasyon/cari/kart/4/acilis: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 1. POST /entegrasyon/cari/kart/4/acilis: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-cariacilis-3-20261213191602-1 |
| 1. POST /entegrasyon/cari/kart/4/acilis: işlem adı CariAcilisEkle | ✅ | CariAcilisEkle |
| 1. POST /entegrasyon/cari/kart/4/acilis: şema sürümü kayıtlı (E) | ✅ | 72ffac1105b6 |
| 1. POST /entegrasyon/cari/kart/4/acilis: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 1. POST /entegrasyon/cari/kart/4/acilis: beklenen tablolar günlükte (DEKONTISL) | ✅ |  |
| 1. POST /entegrasyon/cari/kart/4/acilis: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 1. POST /entegrasyon/cari/kart/4/acilis: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 201 evet |
| 1. POST /entegrasyon/cari/kart/4/acilis: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 2. POST /entegrasyon/cari/kart/4/acilis: HTTP 403 | ✅ | 403 |
| 2. POST /entegrasyon/cari/kart/4/acilis: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 2. POST /entegrasyon/cari/kart/4/acilis: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 3. DELETE /entegrasyon/cari/acilis/1029: HTTP 403 | ✅ | 403 |
| 3. DELETE /entegrasyon/cari/acilis/1029: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 3. DELETE /entegrasyon/cari/acilis/1029: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 4. POST /entegrasyon/cari/kart/4/acilis: HTTP 400 | ✅ | 400 |
| 4. POST /entegrasyon/cari/kart/4/acilis: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 4. POST /entegrasyon/cari/kart/4/acilis: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 5. POST /entegrasyon/cari/kart/999/acilis: HTTP 404 | ✅ | 404 |
| 5. POST /entegrasyon/cari/kart/999/acilis: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 5. POST /entegrasyon/cari/kart/999/acilis: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(404, 'Reddedildi')] |
| 6. DELETE /entegrasyon/cari/acilis/1026: HTTP 400 | ✅ | 400 |
| 6. DELETE /entegrasyon/cari/acilis/1026: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 6. DELETE /entegrasyon/cari/acilis/1026: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 7. DELETE /entegrasyon/cari/acilis/1029: HTTP 200 | ✅ | 200 |
| 7. DELETE /entegrasyon/cari/acilis/1029: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 7. DELETE /entegrasyon/cari/acilis/1029: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-cariacilis-3-20261213191602-7 |
| 7. DELETE /entegrasyon/cari/acilis/1029: işlem adı CariAcilisSil | ✅ | CariAcilisSil |
| 7. DELETE /entegrasyon/cari/acilis/1029: şema sürümü kayıtlı (E) | ✅ | faf620c6d778 |
| 7. DELETE /entegrasyon/cari/acilis/1029: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 7. DELETE /entegrasyon/cari/acilis/1029: beklenen tablolar günlükte (DEKONTISL) | ✅ |  |
| 7. DELETE /entegrasyon/cari/acilis/1029: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 7. DELETE /entegrasyon/cari/acilis/1029: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 200 evet |
| 7. DELETE /entegrasyon/cari/acilis/1029: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 8. DELETE /entegrasyon/cari/acilis/1029: HTTP 404 | ✅ | 404 |
| 8. DELETE /entegrasyon/cari/acilis/1029: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 8. DELETE /entegrasyon/cari/acilis/1029: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(404, 'Reddedildi')] |
| koşu boyunca işlem günlüğü satırı = başarılı istek sayısı (D) | ✅ | 2 satır, 2 başarılı istek |
| son istekten sonra gecikmeli veri yazımı yok | ✅ |  |
| istekler sırasında şema günlüğünde `Durdur` yok (E) | ✅ | 0 olay |

## Bilinçli ve doğal farklar (kurala göre dışlanan)

- 1. POST /entegrasyon/cari/kart/4/acilis: `Verim_1.CARIKART` 4 `SatirVerNo`: her zaman
- 1. POST /entegrasyon/cari/kart/4/acilis: `Verim_1.DEKONTISL` 1029 `SAAT`: her zaman
- 1. POST /entegrasyon/cari/kart/4/acilis: `Verim_1.TABLODEGKISI` 2426 `EKLEMESAATI`: her zaman
- 7. DELETE /entegrasyon/cari/acilis/1029: `Verim_1.CARIKART` 4 `SatirVerNo`: her zaman
- 7. DELETE /entegrasyon/cari/acilis/1029: `Verim_1.DEKONTISL_DEL` 1029 `SAAT`: her zaman
- 7. DELETE /entegrasyon/cari/acilis/1029: `Verim_1.SILINEN` 1291 `Saat`: her zaman
- 7. DELETE /entegrasyon/cari/acilis/1029: `Verim_1.rpr_DELETEDRECORDS` 1514 `DeletedDatetime`: her zaman

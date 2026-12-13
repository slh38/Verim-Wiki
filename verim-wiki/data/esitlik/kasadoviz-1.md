# Eşitlik testi: kasadoviz-1

- Zaman: 2026-12-13 21:42
- Sonuç: **ERP = API = Günlük (açıklanmamış fark yok)**
- Bilinçli/doğal farklar: 21

## A. ERP = API (adım adım veri farkı)

| Tablo | Durum | API (+ekle −sil ~değiş) | Fark |
|---|---|---|---|
| **1. POST /entegrasyon/kasa/doviz ↔ ERP adım 1** | | | |
| `Verim_1.KASAISLEM` | ✅ | +2 -0 ~0 |  |
| `Verim_1.KASAKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +1 -0 ~0 |  |
| **10. DELETE /entegrasyon/kasa/doviz/151 ↔ ERP adım 2** | | | |
| `Verim_1.KASAISLEM` | ✅ | +0 -2 ~0 |  |
| `Verim_1.KASAISLEM_DEL` | ✅ | +2 -0 ~0 |  |
| `Verim_1.KASAKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.SILINEN` | ✅ | +1 -0 ~0 |  |
| `Verim_1.rpr_DELETEDRECORDS` | ✅ | +6 -0 ~0 |  |
| **12. POST /entegrasyon/kasa/doviz ↔ ERP adım 3** | | | |
| `Verim_1.KASAISLEM` | ✅ | +2 -0 ~0 |  |
| `Verim_1.KASAKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +1 -0 ~0 |  |

## B–E. Günlük, başarısızlık, tekrar, şema

| Kontrol | Durum | Ayrıntı |
|---|---|---|
| 1. POST /entegrasyon/kasa/doviz: HTTP 201 | ✅ | 201 |
| 1. POST /entegrasyon/kasa/doviz: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 1. POST /entegrasyon/kasa/doviz: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-kasadoviz-1-20261213214127-1 |
| 1. POST /entegrasyon/kasa/doviz: işlem adı KasaTransferEkle | ✅ | KasaTransferEkle |
| 1. POST /entegrasyon/kasa/doviz: şema sürümü kayıtlı (E) | ✅ | 3952a78ce87b |
| 1. POST /entegrasyon/kasa/doviz: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 1. POST /entegrasyon/kasa/doviz: beklenen tablolar günlükte (KASAISLEM) | ✅ |  |
| 1. POST /entegrasyon/kasa/doviz: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 1. POST /entegrasyon/kasa/doviz: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 201 evet |
| 1. POST /entegrasyon/kasa/doviz: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 2. POST /entegrasyon/kasa/doviz: HTTP 403 | ✅ | 403 |
| 2. POST /entegrasyon/kasa/doviz: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 2. POST /entegrasyon/kasa/doviz: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 3. DELETE /entegrasyon/kasa/doviz/151: HTTP 403 | ✅ | 403 |
| 3. DELETE /entegrasyon/kasa/doviz/151: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 3. DELETE /entegrasyon/kasa/doviz/151: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 4. POST /entegrasyon/kasa/doviz: HTTP 400 | ✅ | 400 |
| 4. POST /entegrasyon/kasa/doviz: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 4. POST /entegrasyon/kasa/doviz: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 5. POST /entegrasyon/kasa/doviz: HTTP 400 | ✅ | 400 |
| 5. POST /entegrasyon/kasa/doviz: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 5. POST /entegrasyon/kasa/doviz: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 6. POST /entegrasyon/kasa/doviz: HTTP 400 | ✅ | 400 |
| 6. POST /entegrasyon/kasa/doviz: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 6. POST /entegrasyon/kasa/doviz: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 7. POST /entegrasyon/kasa/doviz: HTTP 404 | ✅ | 404 |
| 7. POST /entegrasyon/kasa/doviz: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 7. POST /entegrasyon/kasa/doviz: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(404, 'Reddedildi')] |
| 8. DELETE /entegrasyon/kasa/doviz/152: HTTP 400 | ✅ | 400 |
| 8. DELETE /entegrasyon/kasa/doviz/152: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 8. DELETE /entegrasyon/kasa/doviz/152: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 9. DELETE /entegrasyon/kasa/islem/151: HTTP 400 | ✅ | 400 |
| 9. DELETE /entegrasyon/kasa/islem/151: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 9. DELETE /entegrasyon/kasa/islem/151: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 10. DELETE /entegrasyon/kasa/doviz/151: HTTP 200 | ✅ | 200 |
| 10. DELETE /entegrasyon/kasa/doviz/151: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 10. DELETE /entegrasyon/kasa/doviz/151: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-kasadoviz-1-20261213214127-10 |
| 10. DELETE /entegrasyon/kasa/doviz/151: işlem adı KasaTransferSil | ✅ | KasaTransferSil |
| 10. DELETE /entegrasyon/kasa/doviz/151: şema sürümü kayıtlı (E) | ✅ | abf82d0618f8 |
| 10. DELETE /entegrasyon/kasa/doviz/151: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 10. DELETE /entegrasyon/kasa/doviz/151: beklenen tablolar günlükte (KASAISLEM) | ✅ |  |
| 10. DELETE /entegrasyon/kasa/doviz/151: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 10. DELETE /entegrasyon/kasa/doviz/151: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 200 evet |
| 10. DELETE /entegrasyon/kasa/doviz/151: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 11. DELETE /entegrasyon/kasa/doviz/151: HTTP 404 | ✅ | 404 |
| 11. DELETE /entegrasyon/kasa/doviz/151: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 11. DELETE /entegrasyon/kasa/doviz/151: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(404, 'Reddedildi')] |
| 12. POST /entegrasyon/kasa/doviz: HTTP 201 | ✅ | 201 |
| 12. POST /entegrasyon/kasa/doviz: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 12. POST /entegrasyon/kasa/doviz: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-kasadoviz-1-20261213214127-12 |
| 12. POST /entegrasyon/kasa/doviz: işlem adı KasaTransferEkle | ✅ | KasaTransferEkle |
| 12. POST /entegrasyon/kasa/doviz: şema sürümü kayıtlı (E) | ✅ | 3952a78ce87b |
| 12. POST /entegrasyon/kasa/doviz: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 12. POST /entegrasyon/kasa/doviz: beklenen tablolar günlükte (KASAISLEM) | ✅ |  |
| 12. POST /entegrasyon/kasa/doviz: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 12. POST /entegrasyon/kasa/doviz: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 201 evet |
| 12. POST /entegrasyon/kasa/doviz: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 13. POST /entegrasyon/kasa/doviz: HTTP 400 | ✅ | 400 |
| 13. POST /entegrasyon/kasa/doviz: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 13. POST /entegrasyon/kasa/doviz: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 14. POST /entegrasyon/kasa/doviz: HTTP 400 | ✅ | 400 |
| 14. POST /entegrasyon/kasa/doviz: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 14. POST /entegrasyon/kasa/doviz: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 15. GET /entegrasyon/kasa/kur: HTTP 403 | ✅ | 403 |
| 15. GET /entegrasyon/kasa/kur: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 15. GET /entegrasyon/kasa/kur: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| koşu boyunca işlem günlüğü satırı = başarılı istek sayısı (D) | ✅ | 3 satır, 3 başarılı istek |
| son istekten sonra gecikmeli veri yazımı yok | ✅ |  |
| istekler sırasında şema günlüğünde `Durdur` yok (E) | ✅ | 0 olay |

## Bilinçli ve doğal farklar (kurala göre dışlanan)

- 1. POST /entegrasyon/kasa/doviz: `Verim_1.KASAISLEM` 151 `SAAT`: her zaman
- 1. POST /entegrasyon/kasa/doviz: `Verim_1.KASAISLEM` 151 `KasaIslem_UUID`: her zaman
- 1. POST /entegrasyon/kasa/doviz: `Verim_1.KASAISLEM` 152 `SAAT`: her zaman
- 1. POST /entegrasyon/kasa/doviz: `Verim_1.KASAISLEM` 152 `KasaIslem_UUID`: her zaman
- 1. POST /entegrasyon/kasa/doviz: `Verim_1.TABLODEGKISI` 2437 `EKLEMESAATI`: her zaman
- 10. DELETE /entegrasyon/kasa/doviz/151: `Verim_1.KASAISLEM_DEL` 151 `SAAT`: her zaman
- 10. DELETE /entegrasyon/kasa/doviz/151: `Verim_1.KASAISLEM_DEL` 151 `KasaIslem_UUID`: her zaman
- 10. DELETE /entegrasyon/kasa/doviz/151: `Verim_1.KASAISLEM_DEL` 152 `SAAT`: her zaman
- 10. DELETE /entegrasyon/kasa/doviz/151: `Verim_1.KASAISLEM_DEL` 152 `KasaIslem_UUID`: her zaman
- 10. DELETE /entegrasyon/kasa/doviz/151: `Verim_1.SILINEN` 1297 `Saat`: her zaman
- 10. DELETE /entegrasyon/kasa/doviz/151: `Verim_1.rpr_DELETEDRECORDS` 1531 `DeletedDatetime`: her zaman
- 10. DELETE /entegrasyon/kasa/doviz/151: `Verim_1.rpr_DELETEDRECORDS` 1532 `DeletedDatetime`: her zaman
- 10. DELETE /entegrasyon/kasa/doviz/151: `Verim_1.rpr_DELETEDRECORDS` 1533 `DeletedDatetime`: her zaman
- 10. DELETE /entegrasyon/kasa/doviz/151: `Verim_1.rpr_DELETEDRECORDS` 1534 `DeletedDatetime`: her zaman
- 10. DELETE /entegrasyon/kasa/doviz/151: `Verim_1.rpr_DELETEDRECORDS` 1535 `DeletedDatetime`: her zaman
- 10. DELETE /entegrasyon/kasa/doviz/151: `Verim_1.rpr_DELETEDRECORDS` 1536 `DeletedDatetime`: her zaman
- 12. POST /entegrasyon/kasa/doviz: `Verim_1.KASAISLEM` 153 `SAAT`: her zaman
- 12. POST /entegrasyon/kasa/doviz: `Verim_1.KASAISLEM` 153 `KasaIslem_UUID`: her zaman
- 12. POST /entegrasyon/kasa/doviz: `Verim_1.KASAISLEM` 154 `SAAT`: her zaman
- 12. POST /entegrasyon/kasa/doviz: `Verim_1.KASAISLEM` 154 `KasaIslem_UUID`: her zaman
- 12. POST /entegrasyon/kasa/doviz: `Verim_1.TABLODEGKISI` 2438 `EKLEMESAATI`: her zaman

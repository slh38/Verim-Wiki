# Eşitlik testi: kasavirman-1

- Zaman: 2026-12-13 21:17
- Sonuç: **ERP = API = Günlük (açıklanmamış fark yok)**
- Bilinçli/doğal farklar: 35

## A. ERP = API (adım adım veri farkı)

| Tablo | Durum | API (+ekle −sil ~değiş) | Fark |
|---|---|---|---|
| **1. POST /entegrasyon/kasa/virman ↔ ERP adım 1** | | | |
| `Verim_1.KASAISLEM` | ✅ | +2 -0 ~0 |  |
| `Verim_1.KASAKART` | ✅ | +0 -0 ~2 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +1 -0 ~0 |  |
| **8. DELETE /entegrasyon/kasa/virman/147 ↔ ERP adım 2** | | | |
| `Verim_1.KASAISLEM` | ✅ | +0 -2 ~0 |  |
| `Verim_1.KASAISLEM_DEL` | ✅ | +2 -0 ~0 |  |
| `Verim_1.KASAKART` | ✅ | +0 -0 ~2 |  |
| `Verim_1.SILINEN` | ✅ | +1 -0 ~0 |  |
| `Verim_1.rpr_DELETEDRECORDS` | ✅ | +6 -0 ~0 |  |
| **10. POST /entegrasyon/kasa/banka ↔ ERP adım 3** | | | |
| `Verim_1.BANKAISLEM` | ✅ | +1 -0 ~0 |  |
| `Verim_1.BANKAKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.KASAISLEM` | ✅ | +1 -0 ~0 |  |
| `Verim_1.KASAKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +1 -0 ~0 |  |
| **14. DELETE /entegrasyon/kasa/banka/149 ↔ ERP adım 4** | | | |
| `Verim_1.BANKAISLEM` | ✅ | +0 -1 ~0 |  |
| `Verim_1.BANKAISLEM_DEL` | ✅ | +1 -0 ~0 |  |
| `Verim_1.BANKAKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.KASAISLEM` | ✅ | +0 -1 ~0 |  |
| `Verim_1.KASAISLEM_DEL` | ✅ | +1 -0 ~0 |  |
| `Verim_1.KASAKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.SILINEN` | ✅ | +1 -0 ~0 |  |
| `Verim_1.rpr_DELETEDRECORDS` | ✅ | +4 -0 ~0 |  |
| **15. POST /entegrasyon/kasa/banka ↔ ERP adım 5** | | | |
| `Verim_1.BANKAISLEM` | ✅ | +1 -0 ~0 |  |
| `Verim_1.BANKAKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.KASAISLEM` | ✅ | +1 -0 ~0 |  |
| `Verim_1.KASAKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +1 -0 ~0 |  |

## B–E. Günlük, başarısızlık, tekrar, şema

| Kontrol | Durum | Ayrıntı |
|---|---|---|
| 1. POST /entegrasyon/kasa/virman: HTTP 201 | ✅ | 201 |
| 1. POST /entegrasyon/kasa/virman: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 1. POST /entegrasyon/kasa/virman: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-kasavirman-1-20261213211639-1 |
| 1. POST /entegrasyon/kasa/virman: işlem adı KasaTransferEkle | ✅ | KasaTransferEkle |
| 1. POST /entegrasyon/kasa/virman: şema sürümü kayıtlı (E) | ✅ | b2efa3ab2c33 |
| 1. POST /entegrasyon/kasa/virman: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 1. POST /entegrasyon/kasa/virman: beklenen tablolar günlükte (KASAISLEM) | ✅ |  |
| 1. POST /entegrasyon/kasa/virman: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 1. POST /entegrasyon/kasa/virman: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 201 evet |
| 1. POST /entegrasyon/kasa/virman: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 2. POST /entegrasyon/kasa/virman: HTTP 403 | ✅ | 403 |
| 2. POST /entegrasyon/kasa/virman: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 2. POST /entegrasyon/kasa/virman: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 3. DELETE /entegrasyon/kasa/banka/147: HTTP 403 | ✅ | 403 |
| 3. DELETE /entegrasyon/kasa/banka/147: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 3. DELETE /entegrasyon/kasa/banka/147: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 4. POST /entegrasyon/kasa/virman: HTTP 400 | ✅ | 400 |
| 4. POST /entegrasyon/kasa/virman: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 4. POST /entegrasyon/kasa/virman: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 5. POST /entegrasyon/kasa/virman: HTTP 404 | ✅ | 404 |
| 5. POST /entegrasyon/kasa/virman: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 5. POST /entegrasyon/kasa/virman: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(404, 'Reddedildi')] |
| 6. DELETE /entegrasyon/kasa/virman/148: HTTP 400 | ✅ | 400 |
| 6. DELETE /entegrasyon/kasa/virman/148: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 6. DELETE /entegrasyon/kasa/virman/148: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 7. DELETE /entegrasyon/kasa/islem/147: HTTP 400 | ✅ | 400 |
| 7. DELETE /entegrasyon/kasa/islem/147: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 7. DELETE /entegrasyon/kasa/islem/147: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 8. DELETE /entegrasyon/kasa/virman/147: HTTP 200 | ✅ | 200 |
| 8. DELETE /entegrasyon/kasa/virman/147: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 8. DELETE /entegrasyon/kasa/virman/147: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-kasavirman-1-20261213211639-8 |
| 8. DELETE /entegrasyon/kasa/virman/147: işlem adı KasaTransferSil | ✅ | KasaTransferSil |
| 8. DELETE /entegrasyon/kasa/virman/147: şema sürümü kayıtlı (E) | ✅ | a53d1260ef6e |
| 8. DELETE /entegrasyon/kasa/virman/147: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 8. DELETE /entegrasyon/kasa/virman/147: beklenen tablolar günlükte (KASAISLEM) | ✅ |  |
| 8. DELETE /entegrasyon/kasa/virman/147: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 8. DELETE /entegrasyon/kasa/virman/147: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 200 evet |
| 8. DELETE /entegrasyon/kasa/virman/147: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 9. DELETE /entegrasyon/kasa/virman/147: HTTP 404 | ✅ | 404 |
| 9. DELETE /entegrasyon/kasa/virman/147: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 9. DELETE /entegrasyon/kasa/virman/147: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(404, 'Reddedildi')] |
| 10. POST /entegrasyon/kasa/banka: HTTP 201 | ✅ | 201 |
| 10. POST /entegrasyon/kasa/banka: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 10. POST /entegrasyon/kasa/banka: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-kasavirman-1-20261213211639-10 |
| 10. POST /entegrasyon/kasa/banka: işlem adı KasaTransferEkle | ✅ | KasaTransferEkle |
| 10. POST /entegrasyon/kasa/banka: şema sürümü kayıtlı (E) | ✅ | b2efa3ab2c33 |
| 10. POST /entegrasyon/kasa/banka: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 10. POST /entegrasyon/kasa/banka: beklenen tablolar günlükte (KASAISLEM, BANKAISLEM) | ✅ |  |
| 10. POST /entegrasyon/kasa/banka: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 10. POST /entegrasyon/kasa/banka: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 201 evet |
| 10. POST /entegrasyon/kasa/banka: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 11. POST /entegrasyon/kasa/banka: HTTP 404 | ✅ | 404 |
| 11. POST /entegrasyon/kasa/banka: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 11. POST /entegrasyon/kasa/banka: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(404, 'Reddedildi')] |
| 12. POST /entegrasyon/kasa/banka: HTTP 400 | ✅ | 400 |
| 12. POST /entegrasyon/kasa/banka: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 12. POST /entegrasyon/kasa/banka: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 13. DELETE /entegrasyon/kasa/banka/141: HTTP 400 | ✅ | 400 |
| 13. DELETE /entegrasyon/kasa/banka/141: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 13. DELETE /entegrasyon/kasa/banka/141: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 14. DELETE /entegrasyon/kasa/banka/149: HTTP 200 | ✅ | 200 |
| 14. DELETE /entegrasyon/kasa/banka/149: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 14. DELETE /entegrasyon/kasa/banka/149: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-kasavirman-1-20261213211639-14 |
| 14. DELETE /entegrasyon/kasa/banka/149: işlem adı KasaTransferSil | ✅ | KasaTransferSil |
| 14. DELETE /entegrasyon/kasa/banka/149: şema sürümü kayıtlı (E) | ✅ | a53d1260ef6e |
| 14. DELETE /entegrasyon/kasa/banka/149: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 14. DELETE /entegrasyon/kasa/banka/149: beklenen tablolar günlükte (KASAISLEM, BANKAISLEM) | ✅ |  |
| 14. DELETE /entegrasyon/kasa/banka/149: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 14. DELETE /entegrasyon/kasa/banka/149: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 200 evet |
| 14. DELETE /entegrasyon/kasa/banka/149: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 15. POST /entegrasyon/kasa/banka: HTTP 201 | ✅ | 201 |
| 15. POST /entegrasyon/kasa/banka: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 15. POST /entegrasyon/kasa/banka: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-kasavirman-1-20261213211639-15 |
| 15. POST /entegrasyon/kasa/banka: işlem adı KasaTransferEkle | ✅ | KasaTransferEkle |
| 15. POST /entegrasyon/kasa/banka: şema sürümü kayıtlı (E) | ✅ | b2efa3ab2c33 |
| 15. POST /entegrasyon/kasa/banka: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 15. POST /entegrasyon/kasa/banka: beklenen tablolar günlükte (KASAISLEM, BANKAISLEM) | ✅ |  |
| 15. POST /entegrasyon/kasa/banka: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 15. POST /entegrasyon/kasa/banka: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 201 evet |
| 15. POST /entegrasyon/kasa/banka: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 16. DELETE /entegrasyon/kasa/islem/150: HTTP 400 | ✅ | 400 |
| 16. DELETE /entegrasyon/kasa/islem/150: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 16. DELETE /entegrasyon/kasa/islem/150: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| koşu boyunca işlem günlüğü satırı = başarılı istek sayısı (D) | ✅ | 5 satır, 5 başarılı istek |
| son istekten sonra gecikmeli veri yazımı yok | ✅ |  |
| istekler sırasında şema günlüğünde `Durdur` yok (E) | ✅ | 0 olay |

## Bilinçli ve doğal farklar (kurala göre dışlanan)

- 1. POST /entegrasyon/kasa/virman: `Verim_1.KASAISLEM` 147 `SAAT`: her zaman
- 1. POST /entegrasyon/kasa/virman: `Verim_1.KASAISLEM` 147 `KasaIslem_UUID`: her zaman
- 1. POST /entegrasyon/kasa/virman: `Verim_1.KASAISLEM` 148 `SAAT`: her zaman
- 1. POST /entegrasyon/kasa/virman: `Verim_1.KASAISLEM` 148 `KasaIslem_UUID`: her zaman
- 1. POST /entegrasyon/kasa/virman: `Verim_1.TABLODEGKISI` 2434 `EKLEMESAATI`: her zaman
- 8. DELETE /entegrasyon/kasa/virman/147: `Verim_1.KASAISLEM_DEL` 147 `SAAT`: her zaman
- 8. DELETE /entegrasyon/kasa/virman/147: `Verim_1.KASAISLEM_DEL` 147 `KasaIslem_UUID`: her zaman
- 8. DELETE /entegrasyon/kasa/virman/147: `Verim_1.KASAISLEM_DEL` 148 `SAAT`: her zaman
- 8. DELETE /entegrasyon/kasa/virman/147: `Verim_1.KASAISLEM_DEL` 148 `KasaIslem_UUID`: her zaman
- 8. DELETE /entegrasyon/kasa/virman/147: `Verim_1.SILINEN` 1295 `Saat`: her zaman
- 8. DELETE /entegrasyon/kasa/virman/147: `Verim_1.rpr_DELETEDRECORDS` 1521 `DeletedDatetime`: her zaman
- 8. DELETE /entegrasyon/kasa/virman/147: `Verim_1.rpr_DELETEDRECORDS` 1522 `DeletedDatetime`: her zaman
- 8. DELETE /entegrasyon/kasa/virman/147: `Verim_1.rpr_DELETEDRECORDS` 1523 `DeletedDatetime`: her zaman
- 8. DELETE /entegrasyon/kasa/virman/147: `Verim_1.rpr_DELETEDRECORDS` 1524 `DeletedDatetime`: her zaman
- 8. DELETE /entegrasyon/kasa/virman/147: `Verim_1.rpr_DELETEDRECORDS` 1525 `DeletedDatetime`: her zaman
- 8. DELETE /entegrasyon/kasa/virman/147: `Verim_1.rpr_DELETEDRECORDS` 1526 `DeletedDatetime`: her zaman
- 10. POST /entegrasyon/kasa/banka: `Verim_1.BANKAISLEM` 3 `SAAT`: her zaman
- 10. POST /entegrasyon/kasa/banka: `Verim_1.BANKAISLEM` 3 `BankaIslem_UUID`: her zaman
- 10. POST /entegrasyon/kasa/banka: `Verim_1.KASAISLEM` 149 `SAAT`: her zaman
- 10. POST /entegrasyon/kasa/banka: `Verim_1.KASAISLEM` 149 `KasaIslem_UUID`: her zaman
- 10. POST /entegrasyon/kasa/banka: `Verim_1.TABLODEGKISI` 2435 `EKLEMESAATI`: her zaman
- 14. DELETE /entegrasyon/kasa/banka/149: `Verim_1.BANKAISLEM_DEL` 3 `SAAT`: her zaman
- 14. DELETE /entegrasyon/kasa/banka/149: `Verim_1.BANKAISLEM_DEL` 3 `BankaIslem_UUID`: her zaman
- 14. DELETE /entegrasyon/kasa/banka/149: `Verim_1.KASAISLEM_DEL` 149 `SAAT`: her zaman
- 14. DELETE /entegrasyon/kasa/banka/149: `Verim_1.KASAISLEM_DEL` 149 `KasaIslem_UUID`: her zaman
- 14. DELETE /entegrasyon/kasa/banka/149: `Verim_1.SILINEN` 1296 `Saat`: her zaman
- 14. DELETE /entegrasyon/kasa/banka/149: `Verim_1.rpr_DELETEDRECORDS` 1527 `DeletedDatetime`: her zaman
- 14. DELETE /entegrasyon/kasa/banka/149: `Verim_1.rpr_DELETEDRECORDS` 1528 `DeletedDatetime`: her zaman
- 14. DELETE /entegrasyon/kasa/banka/149: `Verim_1.rpr_DELETEDRECORDS` 1529 `DeletedDatetime`: her zaman
- 14. DELETE /entegrasyon/kasa/banka/149: `Verim_1.rpr_DELETEDRECORDS` 1530 `DeletedDatetime`: her zaman
- 15. POST /entegrasyon/kasa/banka: `Verim_1.BANKAISLEM` 4 `SAAT`: her zaman
- 15. POST /entegrasyon/kasa/banka: `Verim_1.BANKAISLEM` 4 `BankaIslem_UUID`: her zaman
- 15. POST /entegrasyon/kasa/banka: `Verim_1.KASAISLEM` 150 `SAAT`: her zaman
- 15. POST /entegrasyon/kasa/banka: `Verim_1.KASAISLEM` 150 `KasaIslem_UUID`: her zaman
- 15. POST /entegrasyon/kasa/banka: `Verim_1.TABLODEGKISI` 2436 `EKLEMESAATI`: her zaman

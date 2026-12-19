# Eşitlik testi: caridekont-1

- Zaman: 2026-12-19 15:59
- Sonuç: **ERP = API = Günlük (açıklanmamış fark yok)**
- Bilinçli/doğal farklar: 22

## A. ERP = API (adım adım veri farkı)

| Tablo | Durum | API (+ekle −sil ~değiş) | Fark |
|---|---|---|---|
| **1. POST /entegrasyon/cari/dekont ↔ ERP adım 1** | | | |
| `Verim_1.CARIKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.DEKONTISL` | ✅ | +1 -0 ~0 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +1 -0 ~0 |  |
| **10. PATCH /entegrasyon/cari/dekont/1030 ↔ ERP adım 2** | | | |
| `Verim_1.CARIKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.DEKONTISL` | ✅ | +0 -0 ~1 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +0 -0 ~1 |  |
| **13. POST /entegrasyon/cari/dekont ↔ ERP adım 3** | | | |
| `Verim_1.CARIKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.DEKONTISL` | ✅ | +1 -0 ~0 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +1 -0 ~0 |  |
| **14. DELETE /entegrasyon/cari/dekont/1031 ↔ ERP adım 4** | | | |
| `Verim_1.CARIKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.DEKONTISL` | ✅ | +0 -1 ~0 |  |
| `Verim_1.DEKONTISL_DEL` | ✅ | +1 -0 ~0 |  |
| `Verim_1.SILINEN` | ✅ | +1 -0 ~0 |  |
| `Verim_1.rpr_DELETEDRECORDS` | ✅ | +1 -0 ~0 |  |
| **16. POST /entegrasyon/cari/virman ↔ ERP adım 5** | | | |
| `Verim_1.CARIKART` | ✅ | +0 -0 ~2 |  |
| `Verim_1.DEKONTFISI` | ✅ | +1 -0 ~0 |  |
| `Verim_1.DEKONTISL` | ✅ | +2 -0 ~0 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +2 -0 ~0 |  |
| **23. DELETE /entegrasyon/cari/virman/2 ↔ ERP adım 6** | | | |
| `Verim_1.CARIKART` | ✅ | +0 -0 ~2 |  |
| `Verim_1.DEKONTFISI` | ✅ | +0 -1 ~0 |  |
| `Verim_1.DEKONTFISI_DEL` | ✅ | +1 -0 ~0 |  |
| `Verim_1.DEKONTISL` | ✅ | +0 -2 ~0 |  |
| `Verim_1.DEKONTISL_DEL` | ✅ | +2 -0 ~0 |  |
| `Verim_1.SILINEN` | ✅ | +2 -0 ~0 |  |
| `Verim_1.rpr_DELETEDRECORDS` | ✅ | +2 -0 ~0 |  |

## B–E. Günlük, başarısızlık, tekrar, şema

| Kontrol | Durum | Ayrıntı |
|---|---|---|
| 1. POST /entegrasyon/cari/dekont: HTTP 201 | ✅ | 201 |
| 1. POST /entegrasyon/cari/dekont: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 1. POST /entegrasyon/cari/dekont: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-caridekont-1-20261219155838-1 |
| 1. POST /entegrasyon/cari/dekont: işlem adı CariDekontEkle | ✅ | CariDekontEkle |
| 1. POST /entegrasyon/cari/dekont: şema sürümü kayıtlı (E) | ✅ | 72ffac1105b6 |
| 1. POST /entegrasyon/cari/dekont: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 1. POST /entegrasyon/cari/dekont: beklenen tablolar günlükte (DEKONTISL) | ✅ |  |
| 1. POST /entegrasyon/cari/dekont: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 1. POST /entegrasyon/cari/dekont: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 201 evet |
| 1. POST /entegrasyon/cari/dekont: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 2. POST /entegrasyon/cari/dekont: HTTP 403 | ✅ | 403 |
| 2. POST /entegrasyon/cari/dekont: ret nedeni 'CariFisleriEkleme' | ✅ | Bu işlem için 'CariFisleriEkleme' yetkisi gerekiyor. |
| 2. POST /entegrasyon/cari/dekont: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 2. POST /entegrasyon/cari/dekont: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 3. PATCH /entegrasyon/cari/dekont/1030: HTTP 403 | ✅ | 403 |
| 3. PATCH /entegrasyon/cari/dekont/1030: ret nedeni 'CariFisleriDegistirme' | ✅ | Bu işlem için 'CariFisleriDegistirme' yetkisi gerekiyor. |
| 3. PATCH /entegrasyon/cari/dekont/1030: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 3. PATCH /entegrasyon/cari/dekont/1030: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 4. DELETE /entegrasyon/cari/dekont/1030: HTTP 403 | ✅ | 403 |
| 4. DELETE /entegrasyon/cari/dekont/1030: ret nedeni 'CariFisleriSilme' | ✅ | Bu işlem için 'CariFisleriSilme' yetkisi gerekiyor. |
| 4. DELETE /entegrasyon/cari/dekont/1030: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 4. DELETE /entegrasyon/cari/dekont/1030: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 5. POST /entegrasyon/cari/dekont: HTTP 400 | ✅ | 400 |
| 5. POST /entegrasyon/cari/dekont: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 5. POST /entegrasyon/cari/dekont: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 6. POST /entegrasyon/cari/dekont: HTTP 400 | ✅ | 400 |
| 6. POST /entegrasyon/cari/dekont: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 6. POST /entegrasyon/cari/dekont: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 7. POST /entegrasyon/cari/dekont: HTTP 400 | ✅ | 400 |
| 7. POST /entegrasyon/cari/dekont: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 7. POST /entegrasyon/cari/dekont: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 8. POST /entegrasyon/cari/dekont: HTTP 404 | ✅ | 404 |
| 8. POST /entegrasyon/cari/dekont: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 8. POST /entegrasyon/cari/dekont: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(404, 'Reddedildi')] |
| 9. PATCH /entegrasyon/cari/dekont/999999: HTTP 404 | ✅ | 404 |
| 9. PATCH /entegrasyon/cari/dekont/999999: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 9. PATCH /entegrasyon/cari/dekont/999999: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(404, 'Reddedildi')] |
| 10. PATCH /entegrasyon/cari/dekont/1030: HTTP 200 | ✅ | 200 |
| 10. PATCH /entegrasyon/cari/dekont/1030: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 10. PATCH /entegrasyon/cari/dekont/1030: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-caridekont-1-20261219155838-10 |
| 10. PATCH /entegrasyon/cari/dekont/1030: işlem adı CariDekontDuzenle | ✅ | CariDekontDuzenle |
| 10. PATCH /entegrasyon/cari/dekont/1030: şema sürümü kayıtlı (E) | ✅ | 6e746113b7ef |
| 10. PATCH /entegrasyon/cari/dekont/1030: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 10. PATCH /entegrasyon/cari/dekont/1030: beklenen tablolar günlükte (DEKONTISL) | ✅ |  |
| 10. PATCH /entegrasyon/cari/dekont/1030: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 10. PATCH /entegrasyon/cari/dekont/1030: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 200 evet |
| 10. PATCH /entegrasyon/cari/dekont/1030: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 11. PATCH /entegrasyon/cari/dekont/1024: HTTP 400 | ✅ | 400 |
| 11. PATCH /entegrasyon/cari/dekont/1024: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 11. PATCH /entegrasyon/cari/dekont/1024: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 12. DELETE /entegrasyon/cari/dekont/1024: HTTP 400 | ✅ | 400 |
| 12. DELETE /entegrasyon/cari/dekont/1024: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 12. DELETE /entegrasyon/cari/dekont/1024: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 13. POST /entegrasyon/cari/dekont: HTTP 201 | ✅ | 201 |
| 13. POST /entegrasyon/cari/dekont: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 13. POST /entegrasyon/cari/dekont: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-caridekont-1-20261219155838-13 |
| 13. POST /entegrasyon/cari/dekont: işlem adı CariDekontEkle | ✅ | CariDekontEkle |
| 13. POST /entegrasyon/cari/dekont: şema sürümü kayıtlı (E) | ✅ | 72ffac1105b6 |
| 13. POST /entegrasyon/cari/dekont: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 13. POST /entegrasyon/cari/dekont: beklenen tablolar günlükte (DEKONTISL) | ✅ |  |
| 13. POST /entegrasyon/cari/dekont: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 13. POST /entegrasyon/cari/dekont: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 201 evet |
| 13. POST /entegrasyon/cari/dekont: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 14. DELETE /entegrasyon/cari/dekont/1031: HTTP 200 | ✅ | 200 |
| 14. DELETE /entegrasyon/cari/dekont/1031: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 14. DELETE /entegrasyon/cari/dekont/1031: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-caridekont-1-20261219155838-14 |
| 14. DELETE /entegrasyon/cari/dekont/1031: işlem adı CariDekontSil | ✅ | CariDekontSil |
| 14. DELETE /entegrasyon/cari/dekont/1031: şema sürümü kayıtlı (E) | ✅ | 993db502e8ba |
| 14. DELETE /entegrasyon/cari/dekont/1031: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 14. DELETE /entegrasyon/cari/dekont/1031: beklenen tablolar günlükte (DEKONTISL) | ✅ |  |
| 14. DELETE /entegrasyon/cari/dekont/1031: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 14. DELETE /entegrasyon/cari/dekont/1031: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 200 evet |
| 14. DELETE /entegrasyon/cari/dekont/1031: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 15. DELETE /entegrasyon/cari/dekont/1031: HTTP 404 | ✅ | 404 |
| 15. DELETE /entegrasyon/cari/dekont/1031: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 15. DELETE /entegrasyon/cari/dekont/1031: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(404, 'Reddedildi')] |
| 16. POST /entegrasyon/cari/virman: HTTP 201 | ✅ | 201 |
| 16. POST /entegrasyon/cari/virman: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 16. POST /entegrasyon/cari/virman: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-caridekont-1-20261219155838-16 |
| 16. POST /entegrasyon/cari/virman: işlem adı CariVirmanEkle | ✅ | CariVirmanEkle |
| 16. POST /entegrasyon/cari/virman: şema sürümü kayıtlı (E) | ✅ | 6e01e3a26604 |
| 16. POST /entegrasyon/cari/virman: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 16. POST /entegrasyon/cari/virman: beklenen tablolar günlükte (DEKONTFISI, DEKONTISL) | ✅ |  |
| 16. POST /entegrasyon/cari/virman: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 16. POST /entegrasyon/cari/virman: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 201 evet |
| 16. POST /entegrasyon/cari/virman: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 17. POST /entegrasyon/cari/virman: HTTP 400 | ✅ | 400 |
| 17. POST /entegrasyon/cari/virman: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 17. POST /entegrasyon/cari/virman: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 18. POST /entegrasyon/cari/virman: HTTP 404 | ✅ | 404 |
| 18. POST /entegrasyon/cari/virman: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 18. POST /entegrasyon/cari/virman: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(404, 'Reddedildi')] |
| 19. POST /entegrasyon/cari/virman: HTTP 403 | ✅ | 403 |
| 19. POST /entegrasyon/cari/virman: ret nedeni 'CariFisleriEkleme' | ✅ | Bu işlem için 'CariFisleriEkleme' yetkisi gerekiyor. |
| 19. POST /entegrasyon/cari/virman: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 19. POST /entegrasyon/cari/virman: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 20. DELETE /entegrasyon/cari/virman/2: HTTP 403 | ✅ | 403 |
| 20. DELETE /entegrasyon/cari/virman/2: ret nedeni 'CariFisleriSilme' | ✅ | Bu işlem için 'CariFisleriSilme' yetkisi gerekiyor. |
| 20. DELETE /entegrasyon/cari/virman/2: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 20. DELETE /entegrasyon/cari/virman/2: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 21. PATCH /entegrasyon/cari/dekont/1033: HTTP 400 | ✅ | 400 |
| 21. PATCH /entegrasyon/cari/dekont/1033: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 21. PATCH /entegrasyon/cari/dekont/1033: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 22. DELETE /entegrasyon/cari/dekont/1033: HTTP 400 | ✅ | 400 |
| 22. DELETE /entegrasyon/cari/dekont/1033: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 22. DELETE /entegrasyon/cari/dekont/1033: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 23. DELETE /entegrasyon/cari/virman/2: HTTP 200 | ✅ | 200 |
| 23. DELETE /entegrasyon/cari/virman/2: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 23. DELETE /entegrasyon/cari/virman/2: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-caridekont-1-20261219155838-23 |
| 23. DELETE /entegrasyon/cari/virman/2: işlem adı CariVirmanSil | ✅ | CariVirmanSil |
| 23. DELETE /entegrasyon/cari/virman/2: şema sürümü kayıtlı (E) | ✅ | b10ca105bfbc |
| 23. DELETE /entegrasyon/cari/virman/2: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 23. DELETE /entegrasyon/cari/virman/2: beklenen tablolar günlükte (DEKONTFISI, DEKONTISL) | ✅ |  |
| 23. DELETE /entegrasyon/cari/virman/2: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 23. DELETE /entegrasyon/cari/virman/2: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 200 evet |
| 23. DELETE /entegrasyon/cari/virman/2: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 24. DELETE /entegrasyon/cari/virman/2: HTTP 404 | ✅ | 404 |
| 24. DELETE /entegrasyon/cari/virman/2: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 24. DELETE /entegrasyon/cari/virman/2: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(404, 'Reddedildi')] |
| koşu boyunca işlem günlüğü satırı = başarılı istek sayısı (D) | ✅ | 6 satır, 6 başarılı istek |
| son istekten sonra gecikmeli veri yazımı yok | ✅ |  |
| istekler sırasında şema günlüğünde `Durdur` yok (E) | ✅ | 0 olay |

## Bilinçli ve doğal farklar (kurala göre dışlanan)

- 1. POST /entegrasyon/cari/dekont: `Verim_1.CARIKART` 9 `SatirVerNo`: her zaman
- 1. POST /entegrasyon/cari/dekont: `Verim_1.DEKONTISL` 1030 `SAAT`: her zaman
- 1. POST /entegrasyon/cari/dekont: `Verim_1.TABLODEGKISI` 2507 `EKLEMESAATI`: her zaman
- 10. PATCH /entegrasyon/cari/dekont/1030: `Verim_1.CARIKART` 9 `SatirVerNo`: her zaman
- 10. PATCH /entegrasyon/cari/dekont/1030: `Verim_1.TABLODEGKISI` 2507 `DEGISTIRMESAATI`: her zaman
- 13. POST /entegrasyon/cari/dekont: `Verim_1.CARIKART` 4 `SatirVerNo`: her zaman
- 13. POST /entegrasyon/cari/dekont: `Verim_1.DEKONTISL` 1031 `SAAT`: her zaman
- 13. POST /entegrasyon/cari/dekont: `Verim_1.TABLODEGKISI` 2508 `EKLEMESAATI`: her zaman
- 14. DELETE /entegrasyon/cari/dekont/1031: `Verim_1.CARIKART` 4 `SatirVerNo`: her zaman
- 14. DELETE /entegrasyon/cari/dekont/1031: `Verim_1.DEKONTISL_DEL` 1031 `SAAT`: her zaman
- 14. DELETE /entegrasyon/cari/dekont/1031: `Verim_1.SILINEN` 1316 `Saat`: her zaman
- 14. DELETE /entegrasyon/cari/dekont/1031: `Verim_1.rpr_DELETEDRECORDS` 1564 `DeletedDatetime`: her zaman
- 16. POST /entegrasyon/cari/virman: `Verim_1.CARIKART` 4 `SatirVerNo`: her zaman
- 16. POST /entegrasyon/cari/virman: `Verim_1.CARIKART` 9 `SatirVerNo`: her zaman
- 16. POST /entegrasyon/cari/virman: `Verim_1.TABLODEGKISI` 2509 `EKLEMESAATI`: her zaman
- 16. POST /entegrasyon/cari/virman: `Verim_1.TABLODEGKISI` 2510 `EKLEMESAATI`: her zaman
- 23. DELETE /entegrasyon/cari/virman/2: `Verim_1.CARIKART` 4 `SatirVerNo`: her zaman
- 23. DELETE /entegrasyon/cari/virman/2: `Verim_1.CARIKART` 9 `SatirVerNo`: her zaman
- 23. DELETE /entegrasyon/cari/virman/2: `Verim_1.SILINEN` 1317 `Saat`: her zaman
- 23. DELETE /entegrasyon/cari/virman/2: `Verim_1.SILINEN` 1318 `Saat`: her zaman
- 23. DELETE /entegrasyon/cari/virman/2: `Verim_1.rpr_DELETEDRECORDS` 1565 `DeletedDatetime`: her zaman
- 23. DELETE /entegrasyon/cari/virman/2: `Verim_1.rpr_DELETEDRECORDS` 1566 `DeletedDatetime`: her zaman

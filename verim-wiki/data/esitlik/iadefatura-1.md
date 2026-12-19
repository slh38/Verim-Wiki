# Eşitlik testi: iadefatura-1

- Zaman: 2026-12-19 16:21
- Sonuç: **ERP = API = Günlük (açıklanmamış fark yok)**
- Bilinçli/doğal farklar: 88

## A. ERP = API (adım adım veri farkı)

| Tablo | Durum | API (+ekle −sil ~değiş) | Fark |
|---|---|---|---|
| **9. POST /entegrasyon/fatura ↔ ERP adım 1** | | | |
| `Verim_1.CARIKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.EDITTEMP` | ✅ | +0 -0 ~0 |  |
| `Verim_1.FATURA` | ✅ | +1 -0 ~0 |  |
| `Verim_1.FATURADT` | ✅ | +2 -0 ~0 |  |
| `Verim_1.IRSALIYE` | ✅ | +1 -0 ~0 |  |
| `Verim_1.STOKKART` | ✅ | +0 -0 ~2 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +1 -0 ~0 |  |
| **11. POST /entegrasyon/fatura ↔ ERP adım 2** | | | |
| `Verim_1.CARIKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.EDITTEMP` | ✅ | +0 -0 ~0 |  |
| `Verim_1.FATURA` | ✅ | +1 -0 ~0 |  |
| `Verim_1.FATURADT` | ✅ | +2 -0 ~0 |  |
| `Verim_1.IRSALIYE` | ✅ | +1 -0 ~0 |  |
| `Verim_1.STOKKART` | ✅ | +0 -0 ~2 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +1 -0 ~0 |  |
| **14. PUT /entegrasyon/fatura/37 ↔ ERP adım 3** | | | |
| `Verim_1.CARIKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.FATURA` | ✅ | +0 -0 ~1 |  |
| `Verim_1.FATURADT` | ✅ | +0 -0 ~1 |  |
| `Verim_1.IRSALIYE` | ✅ | +0 -0 ~1 |  |
| `Verim_1.STOKKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +0 -0 ~1 |  |
| **15. PUT /entegrasyon/fatura/38 ↔ ERP adım 4** | | | |
| `Verim_1.CARIKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.FATURA` | ✅ | +0 -0 ~1 |  |
| `Verim_1.FATURADT` | ✅ | +0 -0 ~1 |  |
| `Verim_1.IRSALIYE` | ✅ | +0 -0 ~1 |  |
| `Verim_1.STOKKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +0 -0 ~1 |  |
| **17. POST /entegrasyon/fatura ↔ ERP adım 5** | | | |
| `Verim_1.CARIKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.EDITTEMP` | ✅ | +0 -0 ~0 |  |
| `Verim_1.FATURA` | ✅ | +1 -0 ~0 |  |
| `Verim_1.FATURADT` | ✅ | +1 -0 ~0 |  |
| `Verim_1.IRSALIYE` | ✅ | +1 -0 ~0 |  |
| `Verim_1.STOKKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +1 -0 ~0 |  |
| **18. POST /entegrasyon/fatura ↔ ERP adım 6** | | | |
| `Verim_1.CARIKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.EDITTEMP` | ✅ | +0 -0 ~0 |  |
| `Verim_1.FATURA` | ✅ | +1 -0 ~0 |  |
| `Verim_1.FATURADT` | ✅ | +1 -0 ~0 |  |
| `Verim_1.IRSALIYE` | ✅ | +1 -0 ~0 |  |
| `Verim_1.STOKKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +1 -0 ~0 |  |
| **20. DELETE /entegrasyon/fatura/39 ↔ ERP adım 7** | | | |
| `Verim_1.CARIKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.FATURA` | ✅ | +0 -1 ~0 |  |
| `Verim_1.FATURADT` | ✅ | +0 -1 ~0 |  |
| `Verim_1.FATURADT_DEL` | ✅ | +1 -0 ~0 |  |
| `Verim_1.FATURA_DEL` | ✅ | +1 -0 ~0 |  |
| `Verim_1.IRSALIYE` | ✅ | +0 -1 ~0 |  |
| `Verim_1.IRSALIYE_DEL` | ✅ | +1 -0 ~0 |  |
| `Verim_1.SILINEN` | ✅ | +1 -0 ~0 |  |
| `Verim_1.STOKKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.rpr_DELETEDRECORDS` | ✅ | +2 -0 ~0 |  |
| **21. DELETE /entegrasyon/fatura/40 ↔ ERP adım 8** | | | |
| `Verim_1.CARIKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.FATURA` | ✅ | +0 -1 ~0 |  |
| `Verim_1.FATURADT` | ✅ | +0 -1 ~0 |  |
| `Verim_1.FATURADT_DEL` | ✅ | +1 -0 ~0 |  |
| `Verim_1.FATURA_DEL` | ✅ | +1 -0 ~0 |  |
| `Verim_1.IRSALIYE` | ✅ | +0 -1 ~0 |  |
| `Verim_1.IRSALIYE_DEL` | ✅ | +1 -0 ~0 |  |
| `Verim_1.SILINEN` | ✅ | +1 -0 ~0 |  |
| `Verim_1.STOKKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.rpr_DELETEDRECORDS` | ✅ | +2 -0 ~0 |  |

## B–E. Günlük, başarısızlık, tekrar, şema

| Kontrol | Durum | Ayrıntı |
|---|---|---|
| 1. POST /entegrasyon/fatura: HTTP 403 | ✅ | 403 |
| 1. POST /entegrasyon/fatura: ret nedeni 'FT_SatisIadeEkleme' | ✅ | Bu işlem için 'FT_SatisIadeEkleme' yetkisi gerekiyor. |
| 1. POST /entegrasyon/fatura: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 1. POST /entegrasyon/fatura: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 2. POST /entegrasyon/fatura: HTTP 403 | ✅ | 403 |
| 2. POST /entegrasyon/fatura: ret nedeni 'FT_AlisIadeEkleme' | ✅ | Bu işlem için 'FT_AlisIadeEkleme' yetkisi gerekiyor. |
| 2. POST /entegrasyon/fatura: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 2. POST /entegrasyon/fatura: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 3. POST /entegrasyon/fatura: HTTP 400 | ✅ | 400 |
| 3. POST /entegrasyon/fatura: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 3. POST /entegrasyon/fatura: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 4. POST /entegrasyon/fatura: HTTP 400 | ✅ | 400 |
| 4. POST /entegrasyon/fatura: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 4. POST /entegrasyon/fatura: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 5. POST /entegrasyon/fatura: HTTP 400 | ✅ | 400 |
| 5. POST /entegrasyon/fatura: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 5. POST /entegrasyon/fatura: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 6. POST /entegrasyon/fatura: HTTP 400 | ✅ | 400 |
| 6. POST /entegrasyon/fatura: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 6. POST /entegrasyon/fatura: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 7. POST /entegrasyon/fatura: HTTP 400 | ✅ | 400 |
| 7. POST /entegrasyon/fatura: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 7. POST /entegrasyon/fatura: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 8. POST /entegrasyon/fatura: HTTP 404 | ✅ | 404 |
| 8. POST /entegrasyon/fatura: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 8. POST /entegrasyon/fatura: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(404, 'Reddedildi')] |
| 9. POST /entegrasyon/fatura: HTTP 201 | ✅ | 201 |
| 9. POST /entegrasyon/fatura: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 9. POST /entegrasyon/fatura: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-iadefatura-1-20261219162027-9 |
| 9. POST /entegrasyon/fatura: işlem adı FaturaEkle | ✅ | FaturaEkle |
| 9. POST /entegrasyon/fatura: şema sürümü kayıtlı (E) | ✅ | ee3e5ae69b33 |
| 9. POST /entegrasyon/fatura: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 9. POST /entegrasyon/fatura: beklenen tablolar günlükte (FATURA, FATURADT) | ✅ |  |
| 9. POST /entegrasyon/fatura: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 9. POST /entegrasyon/fatura: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 201 evet |
| 9. POST /entegrasyon/fatura: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 10. POST /entegrasyon/fatura: HTTP 409 | ✅ | 409 |
| 10. POST /entegrasyon/fatura: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 10. POST /entegrasyon/fatura: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(409, 'Reddedildi')] |
| 11. POST /entegrasyon/fatura: HTTP 201 | ✅ | 201 |
| 11. POST /entegrasyon/fatura: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 11. POST /entegrasyon/fatura: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-iadefatura-1-20261219162027-11 |
| 11. POST /entegrasyon/fatura: işlem adı FaturaEkle | ✅ | FaturaEkle |
| 11. POST /entegrasyon/fatura: şema sürümü kayıtlı (E) | ✅ | ee3e5ae69b33 |
| 11. POST /entegrasyon/fatura: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 11. POST /entegrasyon/fatura: beklenen tablolar günlükte (FATURA, FATURADT) | ✅ |  |
| 11. POST /entegrasyon/fatura: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 11. POST /entegrasyon/fatura: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 201 evet |
| 11. POST /entegrasyon/fatura: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 12. PUT /entegrasyon/fatura/37: HTTP 403 | ✅ | 403 |
| 12. PUT /entegrasyon/fatura/37: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 12. PUT /entegrasyon/fatura/37: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 13. PUT /entegrasyon/fatura/37: HTTP 400 | ✅ | 400 |
| 13. PUT /entegrasyon/fatura/37: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 13. PUT /entegrasyon/fatura/37: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 14. PUT /entegrasyon/fatura/37: HTTP 200 | ✅ | 200 |
| 14. PUT /entegrasyon/fatura/37: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 14. PUT /entegrasyon/fatura/37: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-iadefatura-1-20261219162027-14 |
| 14. PUT /entegrasyon/fatura/37: işlem adı FaturaDuzenle | ✅ | FaturaDuzenle |
| 14. PUT /entegrasyon/fatura/37: şema sürümü kayıtlı (E) | ✅ | 6b401b843cdc |
| 14. PUT /entegrasyon/fatura/37: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 14. PUT /entegrasyon/fatura/37: beklenen tablolar günlükte (FATURA, FATURADT) | ✅ |  |
| 14. PUT /entegrasyon/fatura/37: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 14. PUT /entegrasyon/fatura/37: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 200 evet |
| 14. PUT /entegrasyon/fatura/37: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 15. PUT /entegrasyon/fatura/38: HTTP 200 | ✅ | 200 |
| 15. PUT /entegrasyon/fatura/38: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 15. PUT /entegrasyon/fatura/38: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-iadefatura-1-20261219162027-15 |
| 15. PUT /entegrasyon/fatura/38: işlem adı FaturaDuzenle | ✅ | FaturaDuzenle |
| 15. PUT /entegrasyon/fatura/38: şema sürümü kayıtlı (E) | ✅ | 6b401b843cdc |
| 15. PUT /entegrasyon/fatura/38: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 15. PUT /entegrasyon/fatura/38: beklenen tablolar günlükte (FATURA, FATURADT) | ✅ |  |
| 15. PUT /entegrasyon/fatura/38: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 15. PUT /entegrasyon/fatura/38: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 200 evet |
| 15. PUT /entegrasyon/fatura/38: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 16. PUT /entegrasyon/fatura/37: HTTP 200 | ✅ | 200 |
| 16. PUT /entegrasyon/fatura/37: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 16. PUT /entegrasyon/fatura/37: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-iadefatura-1-20261219162027-16 |
| 16. PUT /entegrasyon/fatura/37: işlem adı FaturaDuzenle | ✅ | FaturaDuzenle |
| 16. PUT /entegrasyon/fatura/37: şema sürümü kayıtlı (E) | ✅ | 6b401b843cdc |
| 16. PUT /entegrasyon/fatura/37: değişikliksiz istek veri değiştirmedi | ✅ |  |
| 16. PUT /entegrasyon/fatura/37: günlükte değişiklik yok | ✅ | None |
| 16. PUT /entegrasyon/fatura/37: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 200 evet |
| 16. PUT /entegrasyon/fatura/37: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 17. POST /entegrasyon/fatura: HTTP 201 | ✅ | 201 |
| 17. POST /entegrasyon/fatura: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 17. POST /entegrasyon/fatura: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-iadefatura-1-20261219162027-17 |
| 17. POST /entegrasyon/fatura: işlem adı FaturaEkle | ✅ | FaturaEkle |
| 17. POST /entegrasyon/fatura: şema sürümü kayıtlı (E) | ✅ | ee3e5ae69b33 |
| 17. POST /entegrasyon/fatura: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 17. POST /entegrasyon/fatura: beklenen tablolar günlükte (FATURA, FATURADT) | ✅ |  |
| 17. POST /entegrasyon/fatura: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 17. POST /entegrasyon/fatura: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 201 evet |
| 17. POST /entegrasyon/fatura: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 18. POST /entegrasyon/fatura: HTTP 201 | ✅ | 201 |
| 18. POST /entegrasyon/fatura: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 18. POST /entegrasyon/fatura: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-iadefatura-1-20261219162027-18 |
| 18. POST /entegrasyon/fatura: işlem adı FaturaEkle | ✅ | FaturaEkle |
| 18. POST /entegrasyon/fatura: şema sürümü kayıtlı (E) | ✅ | ee3e5ae69b33 |
| 18. POST /entegrasyon/fatura: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 18. POST /entegrasyon/fatura: beklenen tablolar günlükte (FATURA, FATURADT) | ✅ |  |
| 18. POST /entegrasyon/fatura: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 18. POST /entegrasyon/fatura: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 201 evet |
| 18. POST /entegrasyon/fatura: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 19. DELETE /entegrasyon/fatura/39: HTTP 403 | ✅ | 403 |
| 19. DELETE /entegrasyon/fatura/39: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 19. DELETE /entegrasyon/fatura/39: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 20. DELETE /entegrasyon/fatura/39: HTTP 200 | ✅ | 200 |
| 20. DELETE /entegrasyon/fatura/39: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 20. DELETE /entegrasyon/fatura/39: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-iadefatura-1-20261219162027-20 |
| 20. DELETE /entegrasyon/fatura/39: işlem adı FaturaSil | ✅ | FaturaSil |
| 20. DELETE /entegrasyon/fatura/39: şema sürümü kayıtlı (E) | ✅ | 87a52c1d7bc8 |
| 20. DELETE /entegrasyon/fatura/39: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 20. DELETE /entegrasyon/fatura/39: beklenen tablolar günlükte (FATURA, FATURADT) | ✅ |  |
| 20. DELETE /entegrasyon/fatura/39: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 20. DELETE /entegrasyon/fatura/39: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 200 evet |
| 20. DELETE /entegrasyon/fatura/39: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 21. DELETE /entegrasyon/fatura/40: HTTP 200 | ✅ | 200 |
| 21. DELETE /entegrasyon/fatura/40: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 21. DELETE /entegrasyon/fatura/40: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-iadefatura-1-20261219162027-21 |
| 21. DELETE /entegrasyon/fatura/40: işlem adı FaturaSil | ✅ | FaturaSil |
| 21. DELETE /entegrasyon/fatura/40: şema sürümü kayıtlı (E) | ✅ | 87a52c1d7bc8 |
| 21. DELETE /entegrasyon/fatura/40: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 21. DELETE /entegrasyon/fatura/40: beklenen tablolar günlükte (FATURA, FATURADT) | ✅ |  |
| 21. DELETE /entegrasyon/fatura/40: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 21. DELETE /entegrasyon/fatura/40: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 200 evet |
| 21. DELETE /entegrasyon/fatura/40: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 22. DELETE /entegrasyon/fatura/39: HTTP 404 | ✅ | 404 |
| 22. DELETE /entegrasyon/fatura/39: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 22. DELETE /entegrasyon/fatura/39: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(404, 'Reddedildi')] |
| koşu boyunca işlem günlüğü satırı = başarılı istek sayısı (D) | ✅ | 9 satır, 9 başarılı istek |
| son istekten sonra gecikmeli veri yazımı yok | ✅ |  |
| istekler sırasında şema günlüğünde `Durdur` yok (E) | ✅ | 0 olay |

## Bilinçli ve doğal farklar (kurala göre dışlanan)

- 9. POST /entegrasyon/fatura: `Verim_1.CARIKART` 1 `SatirVerNo`: her zaman
- 9. POST /entegrasyon/fatura: `Verim_1.EDITTEMP` yalnız ERP'de {"Belge_FID": 37, "Kullanici_FID": 1, "TabloAdi": "FATURA"}: programın belge kilidi (form açılınca yazılır); ardışık girilen faturalarda kayıttan sonra silinmeden kalabiliyor (F10 izi, kdvdahil-1, faturayuvarlama-1; fatura-1 ve satisfatura'da kalmadı, nedeni bilinmiyor). API belge kilidi tutmaz (yazma-fatura.md F10)
- 9. POST /entegrasyon/fatura: `Verim_1.FATURA` 37 `SAAT`: her zaman
- 9. POST /entegrasyon/fatura: `Verim_1.FATURA` 37 `SatirVerNo`: her zaman
- 9. POST /entegrasyon/fatura: `Verim_1.FATURA` 37 `Fatura_UUID`: her zaman
- 9. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1089 `DeleteDateTime`: her zaman
- 9. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1089 `KimlikTmp`: formun satır başına verdiği geçici negatif sayaç (oturumda artar: izde -1…-3, fatura-1'de -15…-17); API satır sırasına göre -1, -2… yazar, okunmaz (yazma-fatura.md 6.1)
- 9. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1089 `FaturaDT_UUID`: her zaman
- 9. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1089 `Fatura_UUID`: her zaman
- 9. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1090 `DeleteDateTime`: her zaman
- 9. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1090 `KimlikTmp`: formun satır başına verdiği geçici negatif sayaç (oturumda artar: izde -1…-3, fatura-1'de -15…-17); API satır sırasına göre -1, -2… yazar, okunmaz (yazma-fatura.md 6.1)
- 9. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1090 `FaturaDT_UUID`: her zaman
- 9. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1090 `Fatura_UUID`: her zaman
- 9. POST /entegrasyon/fatura: `Verim_1.IRSALIYE` 1067 `SAAT`: her zaman
- 9. POST /entegrasyon/fatura: `Verim_1.IRSALIYE` 1067 `Irsaliye_UUID`: her zaman
- 9. POST /entegrasyon/fatura: `Verim_1.STOKKART` 1 `SatirVerNo`: her zaman
- 9. POST /entegrasyon/fatura: `Verim_1.STOKKART` 4 `SatirVerNo`: her zaman
- 9. POST /entegrasyon/fatura: `Verim_1.TABLODEGKISI` 2511 `EKLEMESAATI`: her zaman
- 11. POST /entegrasyon/fatura: `Verim_1.CARIKART` 4 `SatirVerNo`: her zaman
- 11. POST /entegrasyon/fatura: `Verim_1.EDITTEMP` yalnız ERP'de {"Belge_FID": 38, "Kullanici_FID": 1, "TabloAdi": "FATURA"}: programın belge kilidi (form açılınca yazılır); ardışık girilen faturalarda kayıttan sonra silinmeden kalabiliyor (F10 izi, kdvdahil-1, faturayuvarlama-1; fatura-1 ve satisfatura'da kalmadı, nedeni bilinmiyor). API belge kilidi tutmaz (yazma-fatura.md F10)
- 11. POST /entegrasyon/fatura: `Verim_1.FATURA` 38 `SAAT`: her zaman
- 11. POST /entegrasyon/fatura: `Verim_1.FATURA` 38 `SatirVerNo`: her zaman
- 11. POST /entegrasyon/fatura: `Verim_1.FATURA` 38 `Fatura_UUID`: her zaman
- 11. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1091 `DeleteDateTime`: her zaman
- 11. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1091 `KimlikTmp`: formun satır başına verdiği geçici negatif sayaç (oturumda artar: izde -1…-3, fatura-1'de -15…-17); API satır sırasına göre -1, -2… yazar, okunmaz (yazma-fatura.md 6.1)
- 11. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1091 `FaturaDT_UUID`: her zaman
- 11. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1091 `Fatura_UUID`: her zaman
- 11. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1092 `DeleteDateTime`: her zaman
- 11. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1092 `KimlikTmp`: formun satır başına verdiği geçici negatif sayaç (oturumda artar: izde -1…-3, fatura-1'de -15…-17); API satır sırasına göre -1, -2… yazar, okunmaz (yazma-fatura.md 6.1)
- 11. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1092 `FaturaDT_UUID`: her zaman
- 11. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1092 `Fatura_UUID`: her zaman
- 11. POST /entegrasyon/fatura: `Verim_1.IRSALIYE` 1068 `SAAT`: her zaman
- 11. POST /entegrasyon/fatura: `Verim_1.IRSALIYE` 1068 `Irsaliye_UUID`: her zaman
- 11. POST /entegrasyon/fatura: `Verim_1.STOKKART` 1 `SatirVerNo`: her zaman
- 11. POST /entegrasyon/fatura: `Verim_1.STOKKART` 4 `SatirVerNo`: her zaman
- 11. POST /entegrasyon/fatura: `Verim_1.TABLODEGKISI` 2512 `EKLEMESAATI`: her zaman
- 14. PUT /entegrasyon/fatura/37: `Verim_1.CARIKART` 1 `SatirVerNo`: her zaman
- 14. PUT /entegrasyon/fatura/37: `Verim_1.FATURA` 37 `SatirVerNo`: her zaman
- 14. PUT /entegrasyon/fatura/37: `Verim_1.STOKKART` 4 `SatirVerNo`: her zaman
- 14. PUT /entegrasyon/fatura/37: `Verim_1.TABLODEGKISI` 2511 `DEGISTIRMESAATI`: her zaman
- 15. PUT /entegrasyon/fatura/38: `Verim_1.CARIKART` 4 `SatirVerNo`: her zaman
- 15. PUT /entegrasyon/fatura/38: `Verim_1.FATURA` 38 `SatirVerNo`: her zaman
- 15. PUT /entegrasyon/fatura/38: `Verim_1.STOKKART` 4 `SatirVerNo`: her zaman
- 15. PUT /entegrasyon/fatura/38: `Verim_1.TABLODEGKISI` 2512 `DEGISTIRMESAATI`: her zaman
- 17. POST /entegrasyon/fatura: `Verim_1.CARIKART` 9 `SatirVerNo`: her zaman
- 17. POST /entegrasyon/fatura: `Verim_1.EDITTEMP` yalnız ERP'de {"Belge_FID": 39, "Kullanici_FID": 1, "TabloAdi": "FATURA"}: programın belge kilidi (form açılınca yazılır); ardışık girilen faturalarda kayıttan sonra silinmeden kalabiliyor (F10 izi, kdvdahil-1, faturayuvarlama-1; fatura-1 ve satisfatura'da kalmadı, nedeni bilinmiyor). API belge kilidi tutmaz (yazma-fatura.md F10)
- 17. POST /entegrasyon/fatura: `Verim_1.FATURA` 39 `SAAT`: her zaman
- 17. POST /entegrasyon/fatura: `Verim_1.FATURA` 39 `SatirVerNo`: her zaman
- 17. POST /entegrasyon/fatura: `Verim_1.FATURA` 39 `Fatura_UUID`: her zaman
- 17. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1093 `DeleteDateTime`: her zaman
- 17. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1093 `KimlikTmp`: formun satır başına verdiği geçici negatif sayaç (oturumda artar: izde -1…-3, fatura-1'de -15…-17); API satır sırasına göre -1, -2… yazar, okunmaz (yazma-fatura.md 6.1)
- 17. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1093 `FaturaDT_UUID`: her zaman
- 17. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1093 `Fatura_UUID`: her zaman
- 17. POST /entegrasyon/fatura: `Verim_1.IRSALIYE` 1069 `SAAT`: her zaman
- 17. POST /entegrasyon/fatura: `Verim_1.IRSALIYE` 1069 `Irsaliye_UUID`: her zaman
- 17. POST /entegrasyon/fatura: `Verim_1.STOKKART` 4 `SatirVerNo`: her zaman
- 17. POST /entegrasyon/fatura: `Verim_1.TABLODEGKISI` 2513 `EKLEMESAATI`: her zaman
- 18. POST /entegrasyon/fatura: `Verim_1.CARIKART` 4 `SatirVerNo`: her zaman
- 18. POST /entegrasyon/fatura: `Verim_1.EDITTEMP` yalnız ERP'de {"Belge_FID": 40, "Kullanici_FID": 1, "TabloAdi": "FATURA"}: programın belge kilidi (form açılınca yazılır); ardışık girilen faturalarda kayıttan sonra silinmeden kalabiliyor (F10 izi, kdvdahil-1, faturayuvarlama-1; fatura-1 ve satisfatura'da kalmadı, nedeni bilinmiyor). API belge kilidi tutmaz (yazma-fatura.md F10)
- 18. POST /entegrasyon/fatura: `Verim_1.FATURA` 40 `SAAT`: her zaman
- 18. POST /entegrasyon/fatura: `Verim_1.FATURA` 40 `SatirVerNo`: her zaman
- 18. POST /entegrasyon/fatura: `Verim_1.FATURA` 40 `Fatura_UUID`: her zaman
- 18. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1094 `DeleteDateTime`: her zaman
- 18. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1094 `KimlikTmp`: formun satır başına verdiği geçici negatif sayaç (oturumda artar: izde -1…-3, fatura-1'de -15…-17); API satır sırasına göre -1, -2… yazar, okunmaz (yazma-fatura.md 6.1)
- 18. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1094 `FaturaDT_UUID`: her zaman
- 18. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1094 `Fatura_UUID`: her zaman
- 18. POST /entegrasyon/fatura: `Verim_1.IRSALIYE` 1070 `SAAT`: her zaman
- 18. POST /entegrasyon/fatura: `Verim_1.IRSALIYE` 1070 `Irsaliye_UUID`: her zaman
- 18. POST /entegrasyon/fatura: `Verim_1.STOKKART` 4 `SatirVerNo`: her zaman
- 18. POST /entegrasyon/fatura: `Verim_1.TABLODEGKISI` 2514 `EKLEMESAATI`: her zaman
- 20. DELETE /entegrasyon/fatura/39: `Verim_1.CARIKART` 9 `SatirVerNo`: her zaman
- 20. DELETE /entegrasyon/fatura/39: `Verim_1.FATURA_DEL` 39 `SAAT`: her zaman
- 20. DELETE /entegrasyon/fatura/39: `Verim_1.FATURA_DEL` 39 `SatirVerNo`: her zaman
- 20. DELETE /entegrasyon/fatura/39: `Verim_1.FATURA_DEL` 39 `Fatura_UUID`: her zaman
- 20. DELETE /entegrasyon/fatura/39: `Verim_1.IRSALIYE_DEL` 1069 `SAAT`: her zaman
- 20. DELETE /entegrasyon/fatura/39: `Verim_1.SILINEN` 1319 `Saat`: her zaman
- 20. DELETE /entegrasyon/fatura/39: `Verim_1.STOKKART` 4 `SatirVerNo`: her zaman
- 20. DELETE /entegrasyon/fatura/39: `Verim_1.rpr_DELETEDRECORDS` 1567 `DeletedDatetime`: her zaman
- 20. DELETE /entegrasyon/fatura/39: `Verim_1.rpr_DELETEDRECORDS` 1568 `DeletedDatetime`: her zaman
- 21. DELETE /entegrasyon/fatura/40: `Verim_1.CARIKART` 4 `SatirVerNo`: her zaman
- 21. DELETE /entegrasyon/fatura/40: `Verim_1.FATURA_DEL` 40 `SAAT`: her zaman
- 21. DELETE /entegrasyon/fatura/40: `Verim_1.FATURA_DEL` 40 `SatirVerNo`: her zaman
- 21. DELETE /entegrasyon/fatura/40: `Verim_1.FATURA_DEL` 40 `Fatura_UUID`: her zaman
- 21. DELETE /entegrasyon/fatura/40: `Verim_1.IRSALIYE_DEL` 1070 `SAAT`: her zaman
- 21. DELETE /entegrasyon/fatura/40: `Verim_1.SILINEN` 1320 `Saat`: her zaman
- 21. DELETE /entegrasyon/fatura/40: `Verim_1.STOKKART` 4 `SatirVerNo`: her zaman
- 21. DELETE /entegrasyon/fatura/40: `Verim_1.rpr_DELETEDRECORDS` 1569 `DeletedDatetime`: her zaman
- 21. DELETE /entegrasyon/fatura/40: `Verim_1.rpr_DELETEDRECORDS` 1570 `DeletedDatetime`: her zaman

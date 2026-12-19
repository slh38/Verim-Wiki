# Eşitlik testi: banka-1

- Zaman: 2026-12-19 15:45
- Sonuç: **ERP = API = Günlük (açıklanmamış fark yok)**
- Bilinçli/doğal farklar: 48

## A. ERP = API (adım adım veri farkı)

| Tablo | Durum | API (+ekle −sil ~değiş) | Fark |
|---|---|---|---|
| **1. POST /entegrasyon/banka/islem ↔ ERP adım 1** | | | |
| `Verim_1.BANKAISLEM` | ✅ | +1 -0 ~0 |  |
| `Verim_1.BANKAKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.CARIKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +1 -0 ~0 |  |
| **11. PATCH /entegrasyon/banka/islem/5 ↔ ERP adım 2** | | | |
| `Verim_1.BANKAISLEM` | ✅ | +0 -0 ~1 |  |
| `Verim_1.BANKAKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.CARIKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +0 -0 ~1 |  |
| **12. POST /entegrasyon/banka/islem ↔ ERP adım 3** | | | |
| `Verim_1.BANKAISLEM` | ✅ | +1 -0 ~0 |  |
| `Verim_1.BANKAKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.CARIKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +1 -0 ~0 |  |
| **13. DELETE /entegrasyon/banka/islem/6 ↔ ERP adım 4** | | | |
| `Verim_1.BANKAISLEM` | ✅ | +0 -1 ~0 |  |
| `Verim_1.BANKAISLEM_DEL` | ✅ | +1 -0 ~0 |  |
| `Verim_1.BANKAKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.CARIKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.SILINEN` | ✅ | +1 -0 ~0 |  |
| `Verim_1.rpr_DELETEDRECORDS` | ✅ | +2 -0 ~0 |  |
| **15. POST /entegrasyon/banka/virman ↔ ERP adım 5** | | | |
| `Verim_1.BANKAISLEM` | ✅ | +2 -0 ~0 |  |
| `Verim_1.BANKAKART` | ✅ | +0 -0 ~2 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +1 -0 ~0 |  |
| **23. DELETE /entegrasyon/banka/virman/7 ↔ ERP adım 6** | | | |
| `Verim_1.BANKAISLEM` | ✅ | +0 -2 ~0 |  |
| `Verim_1.BANKAISLEM_DEL` | ✅ | +2 -0 ~0 |  |
| `Verim_1.BANKAKART` | ✅ | +0 -0 ~2 |  |
| `Verim_1.SILINEN` | ✅ | +1 -0 ~0 |  |
| `Verim_1.rpr_DELETEDRECORDS` | ✅ | +6 -0 ~0 |  |
| **24. POST /entegrasyon/banka/islem ↔ ERP adım 7** | | | |
| `Verim_1.BANKAISLEM` | ✅ | +1 -0 ~0 |  |
| `Verim_1.BANKAKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +1 -0 ~0 |  |
| **25. POST /entegrasyon/banka/islem ↔ ERP adım 8** | | | |
| `Verim_1.BANKAISLEM` | ✅ | +1 -0 ~0 |  |
| `Verim_1.BANKAKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.CARIKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +1 -0 ~0 |  |
| **27. POST /entegrasyon/banka/islem ↔ ERP adım 9** | | | |
| `Verim_1.BANKAISLEM` | ✅ | +1 -0 ~0 |  |
| `Verim_1.BANKAKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.CARIKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +1 -0 ~0 |  |
| **28. POST /entegrasyon/banka/islem ↔ ERP adım 10** | | | |
| `Verim_1.BANKAISLEM` | ✅ | +1 -0 ~0 |  |
| `Verim_1.BANKAKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +1 -0 ~0 |  |

## B–E. Günlük, başarısızlık, tekrar, şema

| Kontrol | Durum | Ayrıntı |
|---|---|---|
| 1. POST /entegrasyon/banka/islem: HTTP 201 | ✅ | 201 |
| 1. POST /entegrasyon/banka/islem: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 1. POST /entegrasyon/banka/islem: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-banka-1-20261219154417-1 |
| 1. POST /entegrasyon/banka/islem: işlem adı BankaIslemEkle | ✅ | BankaIslemEkle |
| 1. POST /entegrasyon/banka/islem: şema sürümü kayıtlı (E) | ✅ | 97babeb118ef |
| 1. POST /entegrasyon/banka/islem: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 1. POST /entegrasyon/banka/islem: beklenen tablolar günlükte (BANKAISLEM) | ✅ |  |
| 1. POST /entegrasyon/banka/islem: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 1. POST /entegrasyon/banka/islem: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 201 evet |
| 1. POST /entegrasyon/banka/islem: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 2. POST /entegrasyon/banka/islem: HTTP 403 | ✅ | 403 |
| 2. POST /entegrasyon/banka/islem: ret nedeni 'BankaIslemleriEkleme' | ✅ | Bu işlem için 'BankaIslemleriEkleme' yetkisi gerekiyor. |
| 2. POST /entegrasyon/banka/islem: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 2. POST /entegrasyon/banka/islem: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 3. PATCH /entegrasyon/banka/islem/5: HTTP 403 | ✅ | 403 |
| 3. PATCH /entegrasyon/banka/islem/5: ret nedeni 'BankaIslemleriDegistirme' | ✅ | Bu işlem için 'BankaIslemleriDegistirme' yetkisi gerekiyor. |
| 3. PATCH /entegrasyon/banka/islem/5: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 3. PATCH /entegrasyon/banka/islem/5: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 4. DELETE /entegrasyon/banka/islem/5: HTTP 403 | ✅ | 403 |
| 4. DELETE /entegrasyon/banka/islem/5: ret nedeni 'BankaIslemleriSilme' | ✅ | Bu işlem için 'BankaIslemleriSilme' yetkisi gerekiyor. |
| 4. DELETE /entegrasyon/banka/islem/5: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 4. DELETE /entegrasyon/banka/islem/5: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 5. POST /entegrasyon/banka/islem: HTTP 400 | ✅ | 400 |
| 5. POST /entegrasyon/banka/islem: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 5. POST /entegrasyon/banka/islem: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 6. POST /entegrasyon/banka/islem: HTTP 400 | ✅ | 400 |
| 6. POST /entegrasyon/banka/islem: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 6. POST /entegrasyon/banka/islem: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 7. POST /entegrasyon/banka/islem: HTTP 400 | ✅ | 400 |
| 7. POST /entegrasyon/banka/islem: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 7. POST /entegrasyon/banka/islem: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 8. POST /entegrasyon/banka/islem: HTTP 400 | ✅ | 400 |
| 8. POST /entegrasyon/banka/islem: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 8. POST /entegrasyon/banka/islem: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 9. POST /entegrasyon/banka/islem: HTTP 404 | ✅ | 404 |
| 9. POST /entegrasyon/banka/islem: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 9. POST /entegrasyon/banka/islem: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(404, 'Reddedildi')] |
| 10. POST /entegrasyon/banka/islem: HTTP 404 | ✅ | 404 |
| 10. POST /entegrasyon/banka/islem: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 10. POST /entegrasyon/banka/islem: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(404, 'Reddedildi')] |
| 11. PATCH /entegrasyon/banka/islem/5: HTTP 200 | ✅ | 200 |
| 11. PATCH /entegrasyon/banka/islem/5: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 11. PATCH /entegrasyon/banka/islem/5: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-banka-1-20261219154417-11 |
| 11. PATCH /entegrasyon/banka/islem/5: işlem adı BankaIslemDuzenle | ✅ | BankaIslemDuzenle |
| 11. PATCH /entegrasyon/banka/islem/5: şema sürümü kayıtlı (E) | ✅ | ec33ea0a774f |
| 11. PATCH /entegrasyon/banka/islem/5: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 11. PATCH /entegrasyon/banka/islem/5: beklenen tablolar günlükte (BANKAISLEM) | ✅ |  |
| 11. PATCH /entegrasyon/banka/islem/5: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 11. PATCH /entegrasyon/banka/islem/5: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 200 evet |
| 11. PATCH /entegrasyon/banka/islem/5: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 12. POST /entegrasyon/banka/islem: HTTP 201 | ✅ | 201 |
| 12. POST /entegrasyon/banka/islem: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 12. POST /entegrasyon/banka/islem: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-banka-1-20261219154417-12 |
| 12. POST /entegrasyon/banka/islem: işlem adı BankaIslemEkle | ✅ | BankaIslemEkle |
| 12. POST /entegrasyon/banka/islem: şema sürümü kayıtlı (E) | ✅ | 97babeb118ef |
| 12. POST /entegrasyon/banka/islem: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 12. POST /entegrasyon/banka/islem: beklenen tablolar günlükte (BANKAISLEM) | ✅ |  |
| 12. POST /entegrasyon/banka/islem: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 12. POST /entegrasyon/banka/islem: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 201 evet |
| 12. POST /entegrasyon/banka/islem: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 13. DELETE /entegrasyon/banka/islem/6: HTTP 200 | ✅ | 200 |
| 13. DELETE /entegrasyon/banka/islem/6: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 13. DELETE /entegrasyon/banka/islem/6: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-banka-1-20261219154417-13 |
| 13. DELETE /entegrasyon/banka/islem/6: işlem adı BankaIslemSil | ✅ | BankaIslemSil |
| 13. DELETE /entegrasyon/banka/islem/6: şema sürümü kayıtlı (E) | ✅ | 18faa463cec2 |
| 13. DELETE /entegrasyon/banka/islem/6: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 13. DELETE /entegrasyon/banka/islem/6: beklenen tablolar günlükte (BANKAISLEM) | ✅ |  |
| 13. DELETE /entegrasyon/banka/islem/6: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 13. DELETE /entegrasyon/banka/islem/6: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 200 evet |
| 13. DELETE /entegrasyon/banka/islem/6: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 14. DELETE /entegrasyon/banka/islem/6: HTTP 404 | ✅ | 404 |
| 14. DELETE /entegrasyon/banka/islem/6: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 14. DELETE /entegrasyon/banka/islem/6: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(404, 'Reddedildi')] |
| 15. POST /entegrasyon/banka/virman: HTTP 201 | ✅ | 201 |
| 15. POST /entegrasyon/banka/virman: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 15. POST /entegrasyon/banka/virman: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-banka-1-20261219154417-15 |
| 15. POST /entegrasyon/banka/virman: işlem adı BankaVirmanEkle | ✅ | BankaVirmanEkle |
| 15. POST /entegrasyon/banka/virman: şema sürümü kayıtlı (E) | ✅ | f0b9a4e1b3de |
| 15. POST /entegrasyon/banka/virman: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 15. POST /entegrasyon/banka/virman: beklenen tablolar günlükte (BANKAISLEM) | ✅ |  |
| 15. POST /entegrasyon/banka/virman: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 15. POST /entegrasyon/banka/virman: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 201 evet |
| 15. POST /entegrasyon/banka/virman: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 16. POST /entegrasyon/banka/virman: HTTP 400 | ✅ | 400 |
| 16. POST /entegrasyon/banka/virman: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 16. POST /entegrasyon/banka/virman: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 17. POST /entegrasyon/banka/virman: HTTP 404 | ✅ | 404 |
| 17. POST /entegrasyon/banka/virman: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 17. POST /entegrasyon/banka/virman: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(404, 'Reddedildi')] |
| 18. POST /entegrasyon/banka/virman: HTTP 403 | ✅ | 403 |
| 18. POST /entegrasyon/banka/virman: ret nedeni 'BankaIslemleriEkleme' | ✅ | Bu işlem için 'BankaIslemleriEkleme' yetkisi gerekiyor. |
| 18. POST /entegrasyon/banka/virman: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 18. POST /entegrasyon/banka/virman: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 19. DELETE /entegrasyon/banka/virman/7: HTTP 403 | ✅ | 403 |
| 19. DELETE /entegrasyon/banka/virman/7: ret nedeni 'BankaIslemleriSilme' | ✅ | Bu işlem için 'BankaIslemleriSilme' yetkisi gerekiyor. |
| 19. DELETE /entegrasyon/banka/virman/7: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 19. DELETE /entegrasyon/banka/virman/7: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 20. DELETE /entegrasyon/banka/virman/8: HTTP 400 | ✅ | 400 |
| 20. DELETE /entegrasyon/banka/virman/8: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 20. DELETE /entegrasyon/banka/virman/8: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 21. DELETE /entegrasyon/banka/islem/7: HTTP 400 | ✅ | 400 |
| 21. DELETE /entegrasyon/banka/islem/7: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 21. DELETE /entegrasyon/banka/islem/7: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 22. PATCH /entegrasyon/banka/islem/7: HTTP 400 | ✅ | 400 |
| 22. PATCH /entegrasyon/banka/islem/7: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 22. PATCH /entegrasyon/banka/islem/7: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 23. DELETE /entegrasyon/banka/virman/7: HTTP 200 | ✅ | 200 |
| 23. DELETE /entegrasyon/banka/virman/7: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 23. DELETE /entegrasyon/banka/virman/7: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-banka-1-20261219154417-23 |
| 23. DELETE /entegrasyon/banka/virman/7: işlem adı BankaVirmanSil | ✅ | BankaVirmanSil |
| 23. DELETE /entegrasyon/banka/virman/7: şema sürümü kayıtlı (E) | ✅ | 18faa463cec2 |
| 23. DELETE /entegrasyon/banka/virman/7: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 23. DELETE /entegrasyon/banka/virman/7: beklenen tablolar günlükte (BANKAISLEM) | ✅ |  |
| 23. DELETE /entegrasyon/banka/virman/7: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 23. DELETE /entegrasyon/banka/virman/7: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 200 evet |
| 23. DELETE /entegrasyon/banka/virman/7: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 24. POST /entegrasyon/banka/islem: HTTP 201 | ✅ | 201 |
| 24. POST /entegrasyon/banka/islem: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 24. POST /entegrasyon/banka/islem: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-banka-1-20261219154417-24 |
| 24. POST /entegrasyon/banka/islem: işlem adı BankaIslemEkle | ✅ | BankaIslemEkle |
| 24. POST /entegrasyon/banka/islem: şema sürümü kayıtlı (E) | ✅ | 97babeb118ef |
| 24. POST /entegrasyon/banka/islem: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 24. POST /entegrasyon/banka/islem: beklenen tablolar günlükte (BANKAISLEM) | ✅ |  |
| 24. POST /entegrasyon/banka/islem: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 24. POST /entegrasyon/banka/islem: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 201 evet |
| 24. POST /entegrasyon/banka/islem: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 25. POST /entegrasyon/banka/islem: HTTP 201 | ✅ | 201 |
| 25. POST /entegrasyon/banka/islem: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 25. POST /entegrasyon/banka/islem: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-banka-1-20261219154417-25 |
| 25. POST /entegrasyon/banka/islem: işlem adı BankaIslemEkle | ✅ | BankaIslemEkle |
| 25. POST /entegrasyon/banka/islem: şema sürümü kayıtlı (E) | ✅ | 97babeb118ef |
| 25. POST /entegrasyon/banka/islem: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 25. POST /entegrasyon/banka/islem: beklenen tablolar günlükte (BANKAISLEM) | ✅ |  |
| 25. POST /entegrasyon/banka/islem: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 25. POST /entegrasyon/banka/islem: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 201 evet |
| 25. POST /entegrasyon/banka/islem: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 26. PATCH /entegrasyon/banka/islem/10: HTTP 400 | ✅ | 400 |
| 26. PATCH /entegrasyon/banka/islem/10: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 26. PATCH /entegrasyon/banka/islem/10: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 27. POST /entegrasyon/banka/islem: HTTP 201 | ✅ | 201 |
| 27. POST /entegrasyon/banka/islem: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 27. POST /entegrasyon/banka/islem: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-banka-1-20261219154417-27 |
| 27. POST /entegrasyon/banka/islem: işlem adı BankaIslemEkle | ✅ | BankaIslemEkle |
| 27. POST /entegrasyon/banka/islem: şema sürümü kayıtlı (E) | ✅ | 97babeb118ef |
| 27. POST /entegrasyon/banka/islem: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 27. POST /entegrasyon/banka/islem: beklenen tablolar günlükte (BANKAISLEM) | ✅ |  |
| 27. POST /entegrasyon/banka/islem: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 27. POST /entegrasyon/banka/islem: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 201 evet |
| 27. POST /entegrasyon/banka/islem: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 28. POST /entegrasyon/banka/islem: HTTP 201 | ✅ | 201 |
| 28. POST /entegrasyon/banka/islem: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 28. POST /entegrasyon/banka/islem: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-banka-1-20261219154417-28 |
| 28. POST /entegrasyon/banka/islem: işlem adı BankaIslemEkle | ✅ | BankaIslemEkle |
| 28. POST /entegrasyon/banka/islem: şema sürümü kayıtlı (E) | ✅ | 97babeb118ef |
| 28. POST /entegrasyon/banka/islem: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 28. POST /entegrasyon/banka/islem: beklenen tablolar günlükte (BANKAISLEM) | ✅ |  |
| 28. POST /entegrasyon/banka/islem: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 28. POST /entegrasyon/banka/islem: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 201 evet |
| 28. POST /entegrasyon/banka/islem: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 29. DELETE /entegrasyon/banka/islem/1: HTTP 400 | ✅ | 400 |
| 29. DELETE /entegrasyon/banka/islem/1: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 29. DELETE /entegrasyon/banka/islem/1: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| koşu boyunca işlem günlüğü satırı = başarılı istek sayısı (D) | ✅ | 10 satır, 10 başarılı istek |
| son istekten sonra gecikmeli veri yazımı yok | ✅ |  |
| istekler sırasında şema günlüğünde `Durdur` yok (E) | ✅ | 0 olay |

## Bilinçli ve doğal farklar (kurala göre dışlanan)

- 1. POST /entegrasyon/banka/islem: `Verim_1.BANKAISLEM` 5 `SAAT`: her zaman
- 1. POST /entegrasyon/banka/islem: `Verim_1.BANKAISLEM` 5 `BankaIslem_UUID`: her zaman
- 1. POST /entegrasyon/banka/islem: `Verim_1.CARIKART` 9 `SatirVerNo`: her zaman
- 1. POST /entegrasyon/banka/islem: `Verim_1.TABLODEGKISI` 2500 `EKLEMESAATI`: her zaman
- 11. PATCH /entegrasyon/banka/islem/5: `Verim_1.CARIKART` 9 `SatirVerNo`: her zaman
- 11. PATCH /entegrasyon/banka/islem/5: `Verim_1.TABLODEGKISI` 2500 `DEGISTIRMESAATI`: her zaman
- 12. POST /entegrasyon/banka/islem: `Verim_1.BANKAISLEM` 6 `SAAT`: her zaman
- 12. POST /entegrasyon/banka/islem: `Verim_1.BANKAISLEM` 6 `BankaIslem_UUID`: her zaman
- 12. POST /entegrasyon/banka/islem: `Verim_1.CARIKART` 4 `SatirVerNo`: her zaman
- 12. POST /entegrasyon/banka/islem: `Verim_1.TABLODEGKISI` 2501 `EKLEMESAATI`: her zaman
- 13. DELETE /entegrasyon/banka/islem/6: `Verim_1.BANKAISLEM_DEL` 6 `SAAT`: her zaman
- 13. DELETE /entegrasyon/banka/islem/6: `Verim_1.BANKAISLEM_DEL` 6 `BankaIslem_UUID`: her zaman
- 13. DELETE /entegrasyon/banka/islem/6: `Verim_1.CARIKART` 4 `SatirVerNo`: her zaman
- 13. DELETE /entegrasyon/banka/islem/6: `Verim_1.SILINEN` 1314 `Saat`: her zaman
- 13. DELETE /entegrasyon/banka/islem/6: `Verim_1.SILINEN` 1314 `IslemKodu`: program hatası: banka ekranından silmede SILINEN.IslemKodu'na banka işleminin değil, başka listede seçili kaydın kodu yazılıyor (demoda KS_Tahsil; müşterilerde FT_Alis, FT_Satis, CR_*, KS_*); API işlemin kendi kodunu yazar (yazma-banka.md, Silme)
- 13. DELETE /entegrasyon/banka/islem/6: `Verim_1.rpr_DELETEDRECORDS` 1556 `DeletedDatetime`: her zaman
- 13. DELETE /entegrasyon/banka/islem/6: `Verim_1.rpr_DELETEDRECORDS` 1557 `DeletedDatetime`: her zaman
- 15. POST /entegrasyon/banka/virman: `Verim_1.BANKAISLEM` 7 `SAAT`: her zaman
- 15. POST /entegrasyon/banka/virman: `Verim_1.BANKAISLEM` 7 `BankaIslem_UUID`: her zaman
- 15. POST /entegrasyon/banka/virman: `Verim_1.BANKAISLEM` 8 `SAAT`: her zaman
- 15. POST /entegrasyon/banka/virman: `Verim_1.BANKAISLEM` 8 `BankaIslem_UUID`: her zaman
- 15. POST /entegrasyon/banka/virman: `Verim_1.TABLODEGKISI` 2502 `EKLEMESAATI`: her zaman
- 23. DELETE /entegrasyon/banka/virman/7: `Verim_1.BANKAISLEM_DEL` 7 `SAAT`: her zaman
- 23. DELETE /entegrasyon/banka/virman/7: `Verim_1.BANKAISLEM_DEL` 7 `BankaIslem_UUID`: her zaman
- 23. DELETE /entegrasyon/banka/virman/7: `Verim_1.BANKAISLEM_DEL` 8 `SAAT`: her zaman
- 23. DELETE /entegrasyon/banka/virman/7: `Verim_1.BANKAISLEM_DEL` 8 `BankaIslem_UUID`: her zaman
- 23. DELETE /entegrasyon/banka/virman/7: `Verim_1.SILINEN` 1315 `Saat`: her zaman
- 23. DELETE /entegrasyon/banka/virman/7: `Verim_1.SILINEN` 1315 `IslemKodu`: program hatası: banka ekranından silmede SILINEN.IslemKodu'na banka işleminin değil, başka listede seçili kaydın kodu yazılıyor (demoda KS_Tahsil; müşterilerde FT_Alis, FT_Satis, CR_*, KS_*); API işlemin kendi kodunu yazar (yazma-banka.md, Silme)
- 23. DELETE /entegrasyon/banka/virman/7: `Verim_1.rpr_DELETEDRECORDS` 1558 `DeletedDatetime`: her zaman
- 23. DELETE /entegrasyon/banka/virman/7: `Verim_1.rpr_DELETEDRECORDS` 1559 `DeletedDatetime`: her zaman
- 23. DELETE /entegrasyon/banka/virman/7: `Verim_1.rpr_DELETEDRECORDS` 1560 `DeletedDatetime`: her zaman
- 23. DELETE /entegrasyon/banka/virman/7: `Verim_1.rpr_DELETEDRECORDS` 1561 `DeletedDatetime`: her zaman
- 23. DELETE /entegrasyon/banka/virman/7: `Verim_1.rpr_DELETEDRECORDS` 1562 `DeletedDatetime`: her zaman
- 23. DELETE /entegrasyon/banka/virman/7: `Verim_1.rpr_DELETEDRECORDS` 1563 `DeletedDatetime`: her zaman
- 24. POST /entegrasyon/banka/islem: `Verim_1.BANKAISLEM` 9 `SAAT`: her zaman
- 24. POST /entegrasyon/banka/islem: `Verim_1.BANKAISLEM` 9 `BankaIslem_UUID`: her zaman
- 24. POST /entegrasyon/banka/islem: `Verim_1.TABLODEGKISI` 2503 `EKLEMESAATI`: her zaman
- 25. POST /entegrasyon/banka/islem: `Verim_1.BANKAISLEM` 10 `SAAT`: her zaman
- 25. POST /entegrasyon/banka/islem: `Verim_1.BANKAISLEM` 10 `BankaIslem_UUID`: her zaman
- 25. POST /entegrasyon/banka/islem: `Verim_1.CARIKART` 9 `SatirVerNo`: her zaman
- 25. POST /entegrasyon/banka/islem: `Verim_1.TABLODEGKISI` 2504 `EKLEMESAATI`: her zaman
- 27. POST /entegrasyon/banka/islem: `Verim_1.BANKAISLEM` 11 `SAAT`: her zaman
- 27. POST /entegrasyon/banka/islem: `Verim_1.BANKAISLEM` 11 `BankaIslem_UUID`: her zaman
- 27. POST /entegrasyon/banka/islem: `Verim_1.CARIKART` 4 `SatirVerNo`: her zaman
- 27. POST /entegrasyon/banka/islem: `Verim_1.TABLODEGKISI` 2505 `EKLEMESAATI`: her zaman
- 28. POST /entegrasyon/banka/islem: `Verim_1.BANKAISLEM` 12 `SAAT`: her zaman
- 28. POST /entegrasyon/banka/islem: `Verim_1.BANKAISLEM` 12 `BankaIslem_UUID`: her zaman
- 28. POST /entegrasyon/banka/islem: `Verim_1.TABLODEGKISI` 2506 `EKLEMESAATI`: her zaman

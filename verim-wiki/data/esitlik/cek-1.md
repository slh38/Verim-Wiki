# Eşitlik testi: cek-1

- Zaman: 2026-12-19 17:29
- Sonuç: **ERP = API = Günlük (açıklanmamış fark yok)**
- Bilinçli/doğal farklar: 61

## A. ERP = API (adım adım veri farkı)

| Tablo | Durum | API (+ekle −sil ~değiş) | Fark |
|---|---|---|---|
| **1. POST /entegrasyon/cek/giris ↔ ERP adım 1** | | | |
| `Verim_1.CARIKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.CEKBORDRO` | ✅ | +1 -0 ~0 |  |
| `Verim_1.CEKBORDRODT` | ✅ | +2 -0 ~0 |  |
| `Verim_1.CEKKART` | ✅ | +2 -0 ~0 |  |
| `Verim_1.CEKKART_upt` | ✅ | +2 -0 ~0 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +1 -0 ~0 |  |
| `Verim_1.TMP` | ✅ | +0 -0 ~0 |  |
| **22. POST /entegrasyon/cek/cikis ↔ ERP adım 2** | | | |
| `Verim_1.CARIKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.CEKBORDRO` | ✅ | +1 -0 ~0 |  |
| `Verim_1.CEKBORDRODT` | ✅ | +2 -0 ~1 |  |
| `Verim_1.CEKKART` | ✅ | +1 -0 ~1 |  |
| `Verim_1.CEKKART_upt` | ✅ | +1 -0 ~1 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +1 -0 ~0 |  |
| `Verim_1.TMP` | ✅ | +0 -0 ~0 |  |
| **25. POST /entegrasyon/cek/bankaya-ver ↔ ERP adım 3** | | | |
| `Verim_1.CEKBORDRO` | ✅ | +1 -0 ~0 |  |
| `Verim_1.CEKBORDRODT` | ✅ | +1 -0 ~1 |  |
| `Verim_1.CEKKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.CEKKART_upt` | ✅ | +0 -0 ~1 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +1 -0 ~0 |  |
| **28. POST /entegrasyon/cek/tahsil ↔ ERP adım 4** | | | |
| `Verim_1.BANKAISLEM` | ✅ | +1 -0 ~0 |  |
| `Verim_1.BANKAKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.CEKBORDRO` | ✅ | +1 -0 ~0 |  |
| `Verim_1.CEKBORDRODT` | ✅ | +1 -0 ~1 |  |
| `Verim_1.CEKKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.CEKKART_upt` | ✅ | +0 -0 ~1 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +1 -0 ~0 |  |
| **30. POST /entegrasyon/cek/odeme ↔ ERP adım 5** | | | |
| `Verim_1.BANKAISLEM` | ✅ | +1 -0 ~0 |  |
| `Verim_1.BANKAKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.CEKBORDRO` | ✅ | +1 -0 ~0 |  |
| `Verim_1.CEKBORDRODT` | ✅ | +1 -0 ~1 |  |
| `Verim_1.CEKKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.CEKKART_upt` | ✅ | +0 -0 ~1 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +1 -0 ~0 |  |
| **31. POST /entegrasyon/senet/giris ↔ ERP adım 6** | | | |
| `Verim_1.CARIKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.CEKBORDRO` | ✅ | +1 -0 ~0 |  |
| `Verim_1.CEKBORDRODT` | ✅ | +1 -0 ~0 |  |
| `Verim_1.CEKKART` | ✅ | +1 -0 ~0 |  |
| `Verim_1.CEKKART_upt` | ✅ | +1 -0 ~0 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +1 -0 ~0 |  |
| `Verim_1.TMP` | ✅ | +0 -0 ~0 |  |
| **32. POST /entegrasyon/senet/cikis ↔ ERP adım 7** | | | |
| `Verim_1.CARIKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.CEKBORDRO` | ✅ | +1 -0 ~0 |  |
| `Verim_1.CEKBORDRODT` | ✅ | +1 -0 ~1 |  |
| `Verim_1.CEKKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.CEKKART_upt` | ✅ | +0 -0 ~1 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +1 -0 ~0 |  |
| **33. DELETE /entegrasyon/senet/bordro/71 ↔ ERP adım 8** | | | |
| `Verim_1.CARIKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.CEKBORDRO` | ✅ | +0 -1 ~0 |  |
| `Verim_1.CEKBORDRODT` | ✅ | +0 -1 ~1 |  |
| `Verim_1.CEKBORDRODT_DEL` | ✅ | +1 -0 ~0 |  |
| `Verim_1.CEKBORDRO_DEL` | ✅ | +1 -0 ~0 |  |
| `Verim_1.CEKKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.CEKKART_upt` | ✅ | +0 -0 ~1 |  |
| `Verim_1.SILINEN` | ✅ | +1 -0 ~0 |  |
| `Verim_1.rpr_DELETEDRECORDS` | ✅ | +1 -0 ~0 |  |
| **37. DELETE /entegrasyon/cek/bordro/69 ↔ ERP adım 9** | | | |
| `Verim_1.BANKAISLEM` | ✅ | +0 -1 ~0 |  |
| `Verim_1.BANKAISLEM_DEL` | ✅ | +1 -0 ~0 |  |
| `Verim_1.BANKAKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.CEKBORDRO` | ✅ | +0 -1 ~0 |  |
| `Verim_1.CEKBORDRODT` | ✅ | +0 -1 ~1 |  |
| `Verim_1.CEKBORDRODT_DEL` | ✅ | +1 -0 ~0 |  |
| `Verim_1.CEKBORDRO_DEL` | ✅ | +1 -0 ~0 |  |
| `Verim_1.CEKKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.CEKKART_upt` | ✅ | +0 -0 ~1 |  |
| `Verim_1.SILINEN` | ✅ | +1 -0 ~0 |  |
| `Verim_1.rpr_DELETEDRECORDS` | ✅ | +3 -0 ~0 |  |
| **39. DELETE /entegrasyon/senet/bordro/70 ↔ ERP adım 10** | | | |
| `Verim_1.CARIKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.CEKBORDRO` | ✅ | +0 -1 ~0 |  |
| `Verim_1.CEKBORDRODT` | ✅ | +0 -1 ~0 |  |
| `Verim_1.CEKBORDRODT_DEL` | ✅ | +1 -0 ~0 |  |
| `Verim_1.CEKBORDRO_DEL` | ✅ | +1 -0 ~0 |  |
| `Verim_1.CEKKART` | ✅ | +0 -1 ~0 |  |
| `Verim_1.CEKKART_DEL` | ✅ | +1 -0 ~0 |  |
| `Verim_1.SILINEN` | ✅ | +1 -0 ~0 |  |
| `Verim_1.rpr_DELETEDRECORDS` | ✅ | +1 -0 ~0 |  |

## B–E. Günlük, başarısızlık, tekrar, şema

| Kontrol | Durum | Ayrıntı |
|---|---|---|
| 1. POST /entegrasyon/cek/giris: HTTP 201 | ✅ | 201 |
| 1. POST /entegrasyon/cek/giris: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 1. POST /entegrasyon/cek/giris: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-cek-1-20261219172803-1 |
| 1. POST /entegrasyon/cek/giris: işlem adı CekBordroEkle | ✅ | CekBordroEkle |
| 1. POST /entegrasyon/cek/giris: şema sürümü kayıtlı (E) | ✅ | b629ca8ea4d2 |
| 1. POST /entegrasyon/cek/giris: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 1. POST /entegrasyon/cek/giris: beklenen tablolar günlükte (CEKBORDRO, CEKKART, CEKBORDRODT) | ✅ |  |
| 1. POST /entegrasyon/cek/giris: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 1. POST /entegrasyon/cek/giris: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 201 evet |
| 1. POST /entegrasyon/cek/giris: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 2. POST /entegrasyon/cek/giris: HTTP 403 | ✅ | 403 |
| 2. POST /entegrasyon/cek/giris: ret nedeni 'CekSenetEkleme' | ✅ | Bu işlem için 'CekSenetEkleme' yetkisi gerekiyor. |
| 2. POST /entegrasyon/cek/giris: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 2. POST /entegrasyon/cek/giris: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 3. POST /entegrasyon/senet/cikis: HTTP 403 | ✅ | 403 |
| 3. POST /entegrasyon/senet/cikis: ret nedeni 'CekSenetEkleme' | ✅ | Bu işlem için 'CekSenetEkleme' yetkisi gerekiyor. |
| 3. POST /entegrasyon/senet/cikis: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 3. POST /entegrasyon/senet/cikis: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 4. POST /entegrasyon/cek/bankaya-ver: HTTP 403 | ✅ | 403 |
| 4. POST /entegrasyon/cek/bankaya-ver: ret nedeni 'CekSenetEkleme' | ✅ | Bu işlem için 'CekSenetEkleme' yetkisi gerekiyor. |
| 4. POST /entegrasyon/cek/bankaya-ver: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 4. POST /entegrasyon/cek/bankaya-ver: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 5. POST /entegrasyon/cek/tahsil: HTTP 403 | ✅ | 403 |
| 5. POST /entegrasyon/cek/tahsil: ret nedeni 'CekTahsil' | ✅ | Bu işlem için 'CekTahsil' yetkisi gerekiyor. |
| 5. POST /entegrasyon/cek/tahsil: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 5. POST /entegrasyon/cek/tahsil: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 6. POST /entegrasyon/senet/tahsil: HTTP 403 | ✅ | 403 |
| 6. POST /entegrasyon/senet/tahsil: ret nedeni 'SenetTahsil' | ✅ | Bu işlem için 'SenetTahsil' yetkisi gerekiyor. |
| 6. POST /entegrasyon/senet/tahsil: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 6. POST /entegrasyon/senet/tahsil: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 7. POST /entegrasyon/cek/odeme: HTTP 403 | ✅ | 403 |
| 7. POST /entegrasyon/cek/odeme: ret nedeni 'CekOdeme' | ✅ | Bu işlem için 'CekOdeme' yetkisi gerekiyor. |
| 7. POST /entegrasyon/cek/odeme: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 7. POST /entegrasyon/cek/odeme: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 8. DELETE /entegrasyon/cek/bordro/65: HTTP 403 | ✅ | 403 |
| 8. DELETE /entegrasyon/cek/bordro/65: ret nedeni 'CekSenetSilme' | ✅ | Bu işlem için 'CekSenetSilme' yetkisi gerekiyor. |
| 8. DELETE /entegrasyon/cek/bordro/65: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 8. DELETE /entegrasyon/cek/bordro/65: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 9. POST /entegrasyon/cek/giris: HTTP 400 | ✅ | 400 |
| 9. POST /entegrasyon/cek/giris: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 9. POST /entegrasyon/cek/giris: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 10. POST /entegrasyon/cek/giris: HTTP 400 | ✅ | 400 |
| 10. POST /entegrasyon/cek/giris: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 10. POST /entegrasyon/cek/giris: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 11. POST /entegrasyon/cek/giris: HTTP 400 | ✅ | 400 |
| 11. POST /entegrasyon/cek/giris: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 11. POST /entegrasyon/cek/giris: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 12. POST /entegrasyon/cek/giris: HTTP 400 | ✅ | 400 |
| 12. POST /entegrasyon/cek/giris: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 12. POST /entegrasyon/cek/giris: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 13. POST /entegrasyon/cek/giris: HTTP 400 | ✅ | 400 |
| 13. POST /entegrasyon/cek/giris: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 13. POST /entegrasyon/cek/giris: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 14. POST /entegrasyon/cek/giris: HTTP 404 | ✅ | 404 |
| 14. POST /entegrasyon/cek/giris: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 14. POST /entegrasyon/cek/giris: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(404, 'Reddedildi')] |
| 15. POST /entegrasyon/cek/giris: HTTP 409 | ✅ | 409 |
| 15. POST /entegrasyon/cek/giris: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 15. POST /entegrasyon/cek/giris: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(409, 'Reddedildi')] |
| 16. POST /entegrasyon/cek/giris: HTTP 409 | ✅ | 409 |
| 16. POST /entegrasyon/cek/giris: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 16. POST /entegrasyon/cek/giris: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(409, 'Reddedildi')] |
| 17. POST /entegrasyon/cek/cikis: HTTP 404 | ✅ | 404 |
| 17. POST /entegrasyon/cek/cikis: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 17. POST /entegrasyon/cek/cikis: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(404, 'Reddedildi')] |
| 18. POST /entegrasyon/cek/cikis: HTTP 400 | ✅ | 400 |
| 18. POST /entegrasyon/cek/cikis: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 18. POST /entegrasyon/cek/cikis: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 19. POST /entegrasyon/senet/cikis: HTTP 400 | ✅ | 400 |
| 19. POST /entegrasyon/senet/cikis: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 19. POST /entegrasyon/senet/cikis: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 20. POST /entegrasyon/senet/cikis: HTTP 400 | ✅ | 400 |
| 20. POST /entegrasyon/senet/cikis: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 20. POST /entegrasyon/senet/cikis: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 21. POST /entegrasyon/cek/tahsil: HTTP 409 | ✅ | 409 |
| 21. POST /entegrasyon/cek/tahsil: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 21. POST /entegrasyon/cek/tahsil: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(409, 'Reddedildi')] |
| 22. POST /entegrasyon/cek/cikis: HTTP 201 | ✅ | 201 |
| 22. POST /entegrasyon/cek/cikis: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 22. POST /entegrasyon/cek/cikis: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-cek-1-20261219172803-22 |
| 22. POST /entegrasyon/cek/cikis: işlem adı CekBordroEkle | ✅ | CekBordroEkle |
| 22. POST /entegrasyon/cek/cikis: şema sürümü kayıtlı (E) | ✅ | b629ca8ea4d2 |
| 22. POST /entegrasyon/cek/cikis: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 22. POST /entegrasyon/cek/cikis: beklenen tablolar günlükte (CEKBORDRO, CEKKART, CEKBORDRODT) | ✅ |  |
| 22. POST /entegrasyon/cek/cikis: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 22. POST /entegrasyon/cek/cikis: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 201 evet |
| 22. POST /entegrasyon/cek/cikis: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 23. POST /entegrasyon/cek/cikis: HTTP 409 | ✅ | 409 |
| 23. POST /entegrasyon/cek/cikis: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 23. POST /entegrasyon/cek/cikis: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(409, 'Reddedildi')] |
| 24. POST /entegrasyon/cek/cikis: HTTP 409 | ✅ | 409 |
| 24. POST /entegrasyon/cek/cikis: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 24. POST /entegrasyon/cek/cikis: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(409, 'Reddedildi')] |
| 25. POST /entegrasyon/cek/bankaya-ver: HTTP 201 | ✅ | 201 |
| 25. POST /entegrasyon/cek/bankaya-ver: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 25. POST /entegrasyon/cek/bankaya-ver: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-cek-1-20261219172803-25 |
| 25. POST /entegrasyon/cek/bankaya-ver: işlem adı CekBordroEkle | ✅ | CekBordroEkle |
| 25. POST /entegrasyon/cek/bankaya-ver: şema sürümü kayıtlı (E) | ✅ | b629ca8ea4d2 |
| 25. POST /entegrasyon/cek/bankaya-ver: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 25. POST /entegrasyon/cek/bankaya-ver: beklenen tablolar günlükte (CEKBORDRO, CEKKART, CEKBORDRODT) | ✅ |  |
| 25. POST /entegrasyon/cek/bankaya-ver: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 25. POST /entegrasyon/cek/bankaya-ver: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 201 evet |
| 25. POST /entegrasyon/cek/bankaya-ver: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 26. POST /entegrasyon/cek/tahsil: HTTP 404 | ✅ | 404 |
| 26. POST /entegrasyon/cek/tahsil: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 26. POST /entegrasyon/cek/tahsil: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(404, 'Reddedildi')] |
| 27. POST /entegrasyon/cek/tahsil: HTTP 409 | ✅ | 409 |
| 27. POST /entegrasyon/cek/tahsil: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 27. POST /entegrasyon/cek/tahsil: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(409, 'Reddedildi')] |
| 28. POST /entegrasyon/cek/tahsil: HTTP 201 | ✅ | 201 |
| 28. POST /entegrasyon/cek/tahsil: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 28. POST /entegrasyon/cek/tahsil: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-cek-1-20261219172803-28 |
| 28. POST /entegrasyon/cek/tahsil: işlem adı CekBordroEkle | ✅ | CekBordroEkle |
| 28. POST /entegrasyon/cek/tahsil: şema sürümü kayıtlı (E) | ✅ | b629ca8ea4d2 |
| 28. POST /entegrasyon/cek/tahsil: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 28. POST /entegrasyon/cek/tahsil: beklenen tablolar günlükte (CEKBORDRO, CEKKART, CEKBORDRODT, BANKAISLEM) | ✅ |  |
| 28. POST /entegrasyon/cek/tahsil: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 28. POST /entegrasyon/cek/tahsil: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 201 evet |
| 28. POST /entegrasyon/cek/tahsil: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 29. POST /entegrasyon/cek/odeme: HTTP 409 | ✅ | 409 |
| 29. POST /entegrasyon/cek/odeme: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 29. POST /entegrasyon/cek/odeme: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(409, 'Reddedildi')] |
| 30. POST /entegrasyon/cek/odeme: HTTP 201 | ✅ | 201 |
| 30. POST /entegrasyon/cek/odeme: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 30. POST /entegrasyon/cek/odeme: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-cek-1-20261219172803-30 |
| 30. POST /entegrasyon/cek/odeme: işlem adı CekBordroEkle | ✅ | CekBordroEkle |
| 30. POST /entegrasyon/cek/odeme: şema sürümü kayıtlı (E) | ✅ | b629ca8ea4d2 |
| 30. POST /entegrasyon/cek/odeme: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 30. POST /entegrasyon/cek/odeme: beklenen tablolar günlükte (CEKBORDRO, CEKKART, CEKBORDRODT, BANKAISLEM) | ✅ |  |
| 30. POST /entegrasyon/cek/odeme: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 30. POST /entegrasyon/cek/odeme: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 201 evet |
| 30. POST /entegrasyon/cek/odeme: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 31. POST /entegrasyon/senet/giris: HTTP 201 | ✅ | 201 |
| 31. POST /entegrasyon/senet/giris: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 31. POST /entegrasyon/senet/giris: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-cek-1-20261219172803-31 |
| 31. POST /entegrasyon/senet/giris: işlem adı CekBordroEkle | ✅ | CekBordroEkle |
| 31. POST /entegrasyon/senet/giris: şema sürümü kayıtlı (E) | ✅ | b629ca8ea4d2 |
| 31. POST /entegrasyon/senet/giris: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 31. POST /entegrasyon/senet/giris: beklenen tablolar günlükte (CEKBORDRO, CEKKART, CEKBORDRODT) | ✅ |  |
| 31. POST /entegrasyon/senet/giris: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 31. POST /entegrasyon/senet/giris: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 201 evet |
| 31. POST /entegrasyon/senet/giris: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 32. POST /entegrasyon/senet/cikis: HTTP 201 | ✅ | 201 |
| 32. POST /entegrasyon/senet/cikis: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 32. POST /entegrasyon/senet/cikis: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-cek-1-20261219172803-32 |
| 32. POST /entegrasyon/senet/cikis: işlem adı CekBordroEkle | ✅ | CekBordroEkle |
| 32. POST /entegrasyon/senet/cikis: şema sürümü kayıtlı (E) | ✅ | b629ca8ea4d2 |
| 32. POST /entegrasyon/senet/cikis: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 32. POST /entegrasyon/senet/cikis: beklenen tablolar günlükte (CEKBORDRO, CEKKART, CEKBORDRODT) | ✅ |  |
| 32. POST /entegrasyon/senet/cikis: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 32. POST /entegrasyon/senet/cikis: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 201 evet |
| 32. POST /entegrasyon/senet/cikis: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 33. DELETE /entegrasyon/senet/bordro/71: HTTP 200 | ✅ | 200 |
| 33. DELETE /entegrasyon/senet/bordro/71: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 33. DELETE /entegrasyon/senet/bordro/71: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-cek-1-20261219172803-33 |
| 33. DELETE /entegrasyon/senet/bordro/71: işlem adı CekBordroSil | ✅ | CekBordroSil |
| 33. DELETE /entegrasyon/senet/bordro/71: şema sürümü kayıtlı (E) | ✅ | 21d414d71583 |
| 33. DELETE /entegrasyon/senet/bordro/71: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 33. DELETE /entegrasyon/senet/bordro/71: beklenen tablolar günlükte (CEKBORDRO, CEKKART, CEKBORDRODT) | ✅ |  |
| 33. DELETE /entegrasyon/senet/bordro/71: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 33. DELETE /entegrasyon/senet/bordro/71: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 200 evet |
| 33. DELETE /entegrasyon/senet/bordro/71: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 34. DELETE /entegrasyon/cek/bordro/65: HTTP 409 | ✅ | 409 |
| 34. DELETE /entegrasyon/cek/bordro/65: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 34. DELETE /entegrasyon/cek/bordro/65: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(409, 'Reddedildi')] |
| 35. DELETE /entegrasyon/cek/bordro/70: HTTP 400 | ✅ | 400 |
| 35. DELETE /entegrasyon/cek/bordro/70: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 35. DELETE /entegrasyon/cek/bordro/70: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 36. DELETE /entegrasyon/banka/islem/14: HTTP 400 | ✅ | 400 |
| 36. DELETE /entegrasyon/banka/islem/14: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 36. DELETE /entegrasyon/banka/islem/14: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 37. DELETE /entegrasyon/cek/bordro/69: HTTP 200 | ✅ | 200 |
| 37. DELETE /entegrasyon/cek/bordro/69: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 37. DELETE /entegrasyon/cek/bordro/69: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-cek-1-20261219172803-37 |
| 37. DELETE /entegrasyon/cek/bordro/69: işlem adı CekBordroSil | ✅ | CekBordroSil |
| 37. DELETE /entegrasyon/cek/bordro/69: şema sürümü kayıtlı (E) | ✅ | 21d414d71583 |
| 37. DELETE /entegrasyon/cek/bordro/69: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 37. DELETE /entegrasyon/cek/bordro/69: beklenen tablolar günlükte (CEKBORDRO, CEKKART, CEKBORDRODT, BANKAISLEM) | ✅ |  |
| 37. DELETE /entegrasyon/cek/bordro/69: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 37. DELETE /entegrasyon/cek/bordro/69: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 200 evet |
| 37. DELETE /entegrasyon/cek/bordro/69: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 38. DELETE /entegrasyon/cek/bordro/69: HTTP 404 | ✅ | 404 |
| 38. DELETE /entegrasyon/cek/bordro/69: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 38. DELETE /entegrasyon/cek/bordro/69: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(404, 'Reddedildi')] |
| 39. DELETE /entegrasyon/senet/bordro/70: HTTP 200 | ✅ | 200 |
| 39. DELETE /entegrasyon/senet/bordro/70: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 39. DELETE /entegrasyon/senet/bordro/70: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-cek-1-20261219172803-39 |
| 39. DELETE /entegrasyon/senet/bordro/70: işlem adı CekBordroSil | ✅ | CekBordroSil |
| 39. DELETE /entegrasyon/senet/bordro/70: şema sürümü kayıtlı (E) | ✅ | 21d414d71583 |
| 39. DELETE /entegrasyon/senet/bordro/70: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 39. DELETE /entegrasyon/senet/bordro/70: beklenen tablolar günlükte (CEKBORDRO, CEKKART, CEKBORDRODT) | ✅ |  |
| 39. DELETE /entegrasyon/senet/bordro/70: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 39. DELETE /entegrasyon/senet/bordro/70: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 200 evet |
| 39. DELETE /entegrasyon/senet/bordro/70: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| koşu boyunca işlem günlüğü satırı = başarılı istek sayısı (D) | ✅ | 10 satır, 10 başarılı istek |
| son istekten sonra gecikmeli veri yazımı yok | ✅ |  |
| istekler sırasında şema günlüğünde `Durdur` yok (E) | ✅ | 0 olay |

## Bilinçli ve doğal farklar (kurala göre dışlanan)

- 1. POST /entegrasyon/cek/giris: `Verim_1.CARIKART` 1 `SatirVerNo`: her zaman
- 1. POST /entegrasyon/cek/giris: `Verim_1.CEKBORDRO` 65 `SAAT`: her zaman
- 1. POST /entegrasyon/cek/giris: `Verim_1.CEKKART` 82 `TMP_Serino`: programın forma özgü geçici negatif numarası (TMP tablosu); trigger yeni kartı bununla bulur. Müşterilerde aynı numara eski kartlarda tekrarlanıyor; API satıra gerçek CekKart_FID yazar, geçici numara yazmaz (yazma-cek.md)
- 1. POST /entegrasyon/cek/giris: `Verim_1.CEKKART` 83 `TMP_Serino`: programın forma özgü geçici negatif numarası (TMP tablosu); trigger yeni kartı bununla bulur. Müşterilerde aynı numara eski kartlarda tekrarlanıyor; API satıra gerçek CekKart_FID yazar, geçici numara yazmaz (yazma-cek.md)
- 1. POST /entegrasyon/cek/giris: `Verim_1.CEKKART_upt` 82 `TMP_Serino`: CEKKART.TMP_Serino'nun güncelleme izindeki kopyası (yazma-cek.md)
- 1. POST /entegrasyon/cek/giris: `Verim_1.CEKKART_upt` 82 `UpdateDate`: TGR_CekKart_After_Update sunucu saati (her yazımda farklı)
- 1. POST /entegrasyon/cek/giris: `Verim_1.CEKKART_upt` 83 `TMP_Serino`: CEKKART.TMP_Serino'nun güncelleme izindeki kopyası (yazma-cek.md)
- 1. POST /entegrasyon/cek/giris: `Verim_1.CEKKART_upt` 83 `UpdateDate`: TGR_CekKart_After_Update sunucu saati (her yazımda farklı)
- 1. POST /entegrasyon/cek/giris: `Verim_1.TABLODEGKISI` 2515 `EKLEMESAATI`: her zaman
- 1. POST /entegrasyon/cek/giris: `Verim_1.TMP` yalnız ERP'de {"Belge": "Cek"}: çek/senet formunun geçici numara tablosu (yeni evrak başına bir satır, hiç silinmez); API geçici numara kullanmaz (yazma-cek.md)
- 1. POST /entegrasyon/cek/giris: `Verim_1.TMP` yalnız ERP'de {"Belge": "Cek"}: çek/senet formunun geçici numara tablosu (yeni evrak başına bir satır, hiç silinmez); API geçici numara kullanmaz (yazma-cek.md)
- 22. POST /entegrasyon/cek/cikis: `Verim_1.CARIKART` 4 `SatirVerNo`: her zaman
- 22. POST /entegrasyon/cek/cikis: `Verim_1.CEKBORDRO` 66 `SAAT`: her zaman
- 22. POST /entegrasyon/cek/cikis: `Verim_1.CEKKART` 84 `TMP_Serino`: programın forma özgü geçici negatif numarası (TMP tablosu); trigger yeni kartı bununla bulur. Müşterilerde aynı numara eski kartlarda tekrarlanıyor; API satıra gerçek CekKart_FID yazar, geçici numara yazmaz (yazma-cek.md)
- 22. POST /entegrasyon/cek/cikis: `Verim_1.CEKKART_upt` 84 `TMP_Serino`: CEKKART.TMP_Serino'nun güncelleme izindeki kopyası (yazma-cek.md)
- 22. POST /entegrasyon/cek/cikis: `Verim_1.CEKKART_upt` 84 `UpdateDate`: TGR_CekKart_After_Update sunucu saati (her yazımda farklı)
- 22. POST /entegrasyon/cek/cikis: `Verim_1.CEKKART_upt` 82 `UpdateDate`: TGR_CekKart_After_Update sunucu saati (her yazımda farklı)
- 22. POST /entegrasyon/cek/cikis: `Verim_1.TABLODEGKISI` 2516 `EKLEMESAATI`: her zaman
- 22. POST /entegrasyon/cek/cikis: `Verim_1.TMP` yalnız ERP'de {"Belge": "Cek"}: çek/senet formunun geçici numara tablosu (yeni evrak başına bir satır, hiç silinmez); API geçici numara kullanmaz (yazma-cek.md)
- 25. POST /entegrasyon/cek/bankaya-ver: `Verim_1.CEKBORDRO` 67 `SAAT`: her zaman
- 25. POST /entegrasyon/cek/bankaya-ver: `Verim_1.CEKKART_upt` 83 `UpdateDate`: TGR_CekKart_After_Update sunucu saati (her yazımda farklı)
- 25. POST /entegrasyon/cek/bankaya-ver: `Verim_1.TABLODEGKISI` 2517 `EKLEMESAATI`: her zaman
- 28. POST /entegrasyon/cek/tahsil: `Verim_1.BANKAISLEM` 13 `SAAT`: her zaman
- 28. POST /entegrasyon/cek/tahsil: `Verim_1.BANKAISLEM` 13 `BankaIslem_UUID`: her zaman
- 28. POST /entegrasyon/cek/tahsil: `Verim_1.CEKBORDRO` 68 `SAAT`: her zaman
- 28. POST /entegrasyon/cek/tahsil: `Verim_1.CEKKART_upt` 83 `UpdateDate`: TGR_CekKart_After_Update sunucu saati (her yazımda farklı)
- 28. POST /entegrasyon/cek/tahsil: `Verim_1.TABLODEGKISI` 2518 `EKLEMESAATI`: her zaman
- 30. POST /entegrasyon/cek/odeme: `Verim_1.BANKAISLEM` 14 `SAAT`: her zaman
- 30. POST /entegrasyon/cek/odeme: `Verim_1.BANKAISLEM` 14 `BankaIslem_UUID`: her zaman
- 30. POST /entegrasyon/cek/odeme: `Verim_1.CEKBORDRO` 69 `SAAT`: her zaman
- 30. POST /entegrasyon/cek/odeme: `Verim_1.CEKKART_upt` 84 `UpdateDate`: TGR_CekKart_After_Update sunucu saati (her yazımda farklı)
- 30. POST /entegrasyon/cek/odeme: `Verim_1.TABLODEGKISI` 2519 `EKLEMESAATI`: her zaman
- 31. POST /entegrasyon/senet/giris: `Verim_1.CARIKART` 9 `SatirVerNo`: her zaman
- 31. POST /entegrasyon/senet/giris: `Verim_1.CEKBORDRO` 70 `SAAT`: her zaman
- 31. POST /entegrasyon/senet/giris: `Verim_1.CEKKART` 85 `TMP_Serino`: programın forma özgü geçici negatif numarası (TMP tablosu); trigger yeni kartı bununla bulur. Müşterilerde aynı numara eski kartlarda tekrarlanıyor; API satıra gerçek CekKart_FID yazar, geçici numara yazmaz (yazma-cek.md)
- 31. POST /entegrasyon/senet/giris: `Verim_1.CEKKART_upt` 85 `TMP_Serino`: CEKKART.TMP_Serino'nun güncelleme izindeki kopyası (yazma-cek.md)
- 31. POST /entegrasyon/senet/giris: `Verim_1.CEKKART_upt` 85 `UpdateDate`: TGR_CekKart_After_Update sunucu saati (her yazımda farklı)
- 31. POST /entegrasyon/senet/giris: `Verim_1.TABLODEGKISI` 2520 `EKLEMESAATI`: her zaman
- 31. POST /entegrasyon/senet/giris: `Verim_1.TMP` yalnız ERP'de {"Belge": "Cek"}: çek/senet formunun geçici numara tablosu (yeni evrak başına bir satır, hiç silinmez); API geçici numara kullanmaz (yazma-cek.md)
- 32. POST /entegrasyon/senet/cikis: `Verim_1.CARIKART` 4 `SatirVerNo`: her zaman
- 32. POST /entegrasyon/senet/cikis: `Verim_1.CEKBORDRO` 71 `SAAT`: her zaman
- 32. POST /entegrasyon/senet/cikis: `Verim_1.CEKKART_upt` 85 `UpdateDate`: TGR_CekKart_After_Update sunucu saati (her yazımda farklı)
- 32. POST /entegrasyon/senet/cikis: `Verim_1.TABLODEGKISI` 2521 `EKLEMESAATI`: her zaman
- 33. DELETE /entegrasyon/senet/bordro/71: `Verim_1.CARIKART` 4 `SatirVerNo`: her zaman
- 33. DELETE /entegrasyon/senet/bordro/71: `Verim_1.CEKBORDRO_DEL` 71 `SAAT`: her zaman
- 33. DELETE /entegrasyon/senet/bordro/71: `Verim_1.CEKKART_upt` 85 `UpdateDate`: TGR_CekKart_After_Update sunucu saati (her yazımda farklı)
- 33. DELETE /entegrasyon/senet/bordro/71: `Verim_1.SILINEN` 1321 `Saat`: her zaman
- 33. DELETE /entegrasyon/senet/bordro/71: `Verim_1.rpr_DELETEDRECORDS` 1571 `DeletedDatetime`: her zaman
- 37. DELETE /entegrasyon/cek/bordro/69: `Verim_1.BANKAISLEM_DEL` 14 `SAAT`: her zaman
- 37. DELETE /entegrasyon/cek/bordro/69: `Verim_1.BANKAISLEM_DEL` 14 `BankaIslem_UUID`: her zaman
- 37. DELETE /entegrasyon/cek/bordro/69: `Verim_1.CEKBORDRO_DEL` 69 `SAAT`: her zaman
- 37. DELETE /entegrasyon/cek/bordro/69: `Verim_1.CEKKART_upt` 84 `UpdateDate`: TGR_CekKart_After_Update sunucu saati (her yazımda farklı)
- 37. DELETE /entegrasyon/cek/bordro/69: `Verim_1.SILINEN` 1322 `Saat`: her zaman
- 37. DELETE /entegrasyon/cek/bordro/69: `Verim_1.rpr_DELETEDRECORDS` 1572 `DeletedDatetime`: her zaman
- 37. DELETE /entegrasyon/cek/bordro/69: `Verim_1.rpr_DELETEDRECORDS` 1573 `DeletedDatetime`: her zaman
- 37. DELETE /entegrasyon/cek/bordro/69: `Verim_1.rpr_DELETEDRECORDS` 1574 `DeletedDatetime`: her zaman
- 39. DELETE /entegrasyon/senet/bordro/70: `Verim_1.CARIKART` 9 `SatirVerNo`: her zaman
- 39. DELETE /entegrasyon/senet/bordro/70: `Verim_1.CEKBORDRO_DEL` 70 `SAAT`: her zaman
- 39. DELETE /entegrasyon/senet/bordro/70: `Verim_1.CEKKART_DEL` 85 `TMP_Serino`: CEKKART.TMP_Serino'nun silme izindeki kopyası (yazma-cek.md)
- 39. DELETE /entegrasyon/senet/bordro/70: `Verim_1.SILINEN` 1323 `Saat`: her zaman
- 39. DELETE /entegrasyon/senet/bordro/70: `Verim_1.rpr_DELETEDRECORDS` 1575 `DeletedDatetime`: her zaman

# Eşitlik testi: stokbirim-1

- Zaman: 2026-12-14 15:26
- Sonuç: **ERP = API = Günlük (açıklanmamış fark yok)**
- Bilinçli/doğal farklar: 12

## A. ERP = API (adım adım veri farkı)

| Tablo | Durum | API (+ekle −sil ~değiş) | Fark |
|---|---|---|---|
| **4. POST /entegrasyon/stok/kart/5/birim ↔ ERP adım 1** | | | |
| `Verim_1.BIRIMTANIMDT` | ✅ | +1 -0 ~0 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +0 -0 ~1 |  |
| `Verim_1.rpr_DELETEDRECORDS` | ✅ | +0 -0 ~0 |  |
| **8. POST /entegrasyon/stok/liste ↔ ERP adım 2** | | | |
| `Verim_1.OZELLIST` | ✅ | +1 -0 ~0 |  |
| **11. PATCH /entegrasyon/stok/kart/5 ↔ ERP adım 3** | | | |
| `Verim_1.STOKKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +0 -0 ~1 |  |
| `Verim_1.rpr_DELETEDRECORDS` | ✅ | +0 -0 ~0 |  |
| **13. PATCH /entegrasyon/stok/kart/5 ↔ ERP adım 4** | | | |
| `Verim_1.STOKKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +0 -0 ~1 |  |
| `Verim_1.rpr_DELETEDRECORDS` | ✅ | +0 -0 ~0 |  |
| **15. PATCH /entegrasyon/stok/kart/5 ↔ ERP adım 5** | | | |
| `Verim_1.STOKKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +0 -0 ~1 |  |
| `Verim_1.rpr_DELETEDRECORDS` | ✅ | +0 -0 ~0 |  |

## B–E. Günlük, başarısızlık, tekrar, şema

| Kontrol | Durum | Ayrıntı |
|---|---|---|
| 1. POST /entegrasyon/stok/kart/5/birim: HTTP 403 | ✅ | 403 |
| 1. POST /entegrasyon/stok/kart/5/birim: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 1. POST /entegrasyon/stok/kart/5/birim: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 2. POST /entegrasyon/stok/kart/5/birim: HTTP 400 | ✅ | 400 |
| 2. POST /entegrasyon/stok/kart/5/birim: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 2. POST /entegrasyon/stok/kart/5/birim: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 3. POST /entegrasyon/stok/kart/5/birim: HTTP 409 | ✅ | 409 |
| 3. POST /entegrasyon/stok/kart/5/birim: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 3. POST /entegrasyon/stok/kart/5/birim: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(409, 'Reddedildi')] |
| 4. POST /entegrasyon/stok/kart/5/birim: HTTP 201 | ✅ | 201 |
| 4. POST /entegrasyon/stok/kart/5/birim: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 4. POST /entegrasyon/stok/kart/5/birim: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-stokbirim-1-20261214152537-4 |
| 4. POST /entegrasyon/stok/kart/5/birim: işlem adı StokBirimEkle | ✅ | StokBirimEkle |
| 4. POST /entegrasyon/stok/kart/5/birim: şema sürümü kayıtlı (E) | ✅ | a7e2635fc54d |
| 4. POST /entegrasyon/stok/kart/5/birim: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 4. POST /entegrasyon/stok/kart/5/birim: beklenen tablolar günlükte (BIRIMTANIMDT) | ✅ |  |
| 4. POST /entegrasyon/stok/kart/5/birim: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 4. POST /entegrasyon/stok/kart/5/birim: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 201 evet |
| 4. POST /entegrasyon/stok/kart/5/birim: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 5. POST /entegrasyon/stok/kart/5/birim: HTTP 409 | ✅ | 409 |
| 5. POST /entegrasyon/stok/kart/5/birim: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 5. POST /entegrasyon/stok/kart/5/birim: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(409, 'Reddedildi')] |
| 6. POST /entegrasyon/stok/liste: HTTP 400 | ✅ | 400 |
| 6. POST /entegrasyon/stok/liste: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 6. POST /entegrasyon/stok/liste: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 7. POST /entegrasyon/stok/liste: HTTP 403 | ✅ | 403 |
| 7. POST /entegrasyon/stok/liste: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 7. POST /entegrasyon/stok/liste: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 8. POST /entegrasyon/stok/liste: HTTP 201 | ✅ | 201 |
| 8. POST /entegrasyon/stok/liste: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 8. POST /entegrasyon/stok/liste: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-stokbirim-1-20261214152537-8 |
| 8. POST /entegrasyon/stok/liste: işlem adı StokListeDegeriEkle | ✅ | StokListeDegeriEkle |
| 8. POST /entegrasyon/stok/liste: şema sürümü kayıtlı (E) | ✅ | a20b23672f95 |
| 8. POST /entegrasyon/stok/liste: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 8. POST /entegrasyon/stok/liste: beklenen tablolar günlükte (OZELLIST) | ✅ |  |
| 8. POST /entegrasyon/stok/liste: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 8. POST /entegrasyon/stok/liste: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 201 evet |
| 8. POST /entegrasyon/stok/liste: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 9. PATCH /entegrasyon/stok/kart/5: HTTP 400 | ✅ | 400 |
| 9. PATCH /entegrasyon/stok/kart/5: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 9. PATCH /entegrasyon/stok/kart/5: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 10. PATCH /entegrasyon/stok/kart/5: HTTP 400 | ✅ | 400 |
| 10. PATCH /entegrasyon/stok/kart/5: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 10. PATCH /entegrasyon/stok/kart/5: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 11. PATCH /entegrasyon/stok/kart/5: HTTP 200 | ✅ | 200 |
| 11. PATCH /entegrasyon/stok/kart/5: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 11. PATCH /entegrasyon/stok/kart/5: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-stokbirim-1-20261214152537-11 |
| 11. PATCH /entegrasyon/stok/kart/5: işlem adı StokKartDuzenle | ✅ | StokKartDuzenle |
| 11. PATCH /entegrasyon/stok/kart/5: şema sürümü kayıtlı (E) | ✅ | a7e2635fc54d |
| 11. PATCH /entegrasyon/stok/kart/5: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 11. PATCH /entegrasyon/stok/kart/5: beklenen tablolar günlükte (STOKKART) | ✅ |  |
| 11. PATCH /entegrasyon/stok/kart/5: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 11. PATCH /entegrasyon/stok/kart/5: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 200 evet |
| 11. PATCH /entegrasyon/stok/kart/5: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 12. PATCH /entegrasyon/stok/kart/5: HTTP 400 | ✅ | 400 |
| 12. PATCH /entegrasyon/stok/kart/5: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 12. PATCH /entegrasyon/stok/kart/5: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 13. PATCH /entegrasyon/stok/kart/5: HTTP 200 | ✅ | 200 |
| 13. PATCH /entegrasyon/stok/kart/5: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 13. PATCH /entegrasyon/stok/kart/5: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-stokbirim-1-20261214152537-13 |
| 13. PATCH /entegrasyon/stok/kart/5: işlem adı StokKartDuzenle | ✅ | StokKartDuzenle |
| 13. PATCH /entegrasyon/stok/kart/5: şema sürümü kayıtlı (E) | ✅ | a7e2635fc54d |
| 13. PATCH /entegrasyon/stok/kart/5: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 13. PATCH /entegrasyon/stok/kart/5: beklenen tablolar günlükte (STOKKART) | ✅ |  |
| 13. PATCH /entegrasyon/stok/kart/5: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 13. PATCH /entegrasyon/stok/kart/5: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 200 evet |
| 13. PATCH /entegrasyon/stok/kart/5: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 14. PATCH /entegrasyon/stok/kart/5: HTTP 409 | ✅ | 409 |
| 14. PATCH /entegrasyon/stok/kart/5: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 14. PATCH /entegrasyon/stok/kart/5: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(409, 'Reddedildi')] |
| 15. PATCH /entegrasyon/stok/kart/5: HTTP 200 | ✅ | 200 |
| 15. PATCH /entegrasyon/stok/kart/5: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 15. PATCH /entegrasyon/stok/kart/5: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-stokbirim-1-20261214152537-15 |
| 15. PATCH /entegrasyon/stok/kart/5: işlem adı StokKartDuzenle | ✅ | StokKartDuzenle |
| 15. PATCH /entegrasyon/stok/kart/5: şema sürümü kayıtlı (E) | ✅ | a7e2635fc54d |
| 15. PATCH /entegrasyon/stok/kart/5: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 15. PATCH /entegrasyon/stok/kart/5: beklenen tablolar günlükte (STOKKART) | ✅ |  |
| 15. PATCH /entegrasyon/stok/kart/5: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 15. PATCH /entegrasyon/stok/kart/5: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 200 evet |
| 15. PATCH /entegrasyon/stok/kart/5: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 16. PATCH /entegrasyon/stok/kart/5: HTTP 400 | ✅ | 400 |
| 16. PATCH /entegrasyon/stok/kart/5: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 16. PATCH /entegrasyon/stok/kart/5: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 17. PATCH /entegrasyon/stok/kart/5: HTTP 400 | ✅ | 400 |
| 17. PATCH /entegrasyon/stok/kart/5: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 17. PATCH /entegrasyon/stok/kart/5: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 18. DELETE /entegrasyon/stok/kart/5: HTTP 400 | ✅ | 400 |
| 18. DELETE /entegrasyon/stok/kart/5: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 18. DELETE /entegrasyon/stok/kart/5: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 19. POST /entegrasyon/stok/kart: HTTP 400 | ✅ | 400 |
| 19. POST /entegrasyon/stok/kart: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 19. POST /entegrasyon/stok/kart: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 20. POST /entegrasyon/stok/liste: HTTP 400 | ✅ | 400 |
| 20. POST /entegrasyon/stok/liste: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 20. POST /entegrasyon/stok/liste: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 21. POST /entegrasyon/stok/kart/5/birim: HTTP 409 | ✅ | 409 |
| 21. POST /entegrasyon/stok/kart/5/birim: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 21. POST /entegrasyon/stok/kart/5/birim: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(409, 'Reddedildi')] |
| 22. POST /entegrasyon/stok/kart/5/birim: HTTP 400 | ✅ | 400 |
| 22. POST /entegrasyon/stok/kart/5/birim: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 22. POST /entegrasyon/stok/kart/5/birim: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 23. PATCH /entegrasyon/stok/kart/5: HTTP 200 | ✅ | 200 |
| 23. PATCH /entegrasyon/stok/kart/5: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 23. PATCH /entegrasyon/stok/kart/5: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-stokbirim-1-20261214152537-23 |
| 23. PATCH /entegrasyon/stok/kart/5: şema sürümü kayıtlı (E) | ✅ | a7e2635fc54d |
| 23. PATCH /entegrasyon/stok/kart/5: değişikliksiz istek veri değiştirmedi | ✅ |  |
| 23. PATCH /entegrasyon/stok/kart/5: günlükte değişiklik yok | ✅ | None |
| 23. PATCH /entegrasyon/stok/kart/5: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 200 evet |
| 23. PATCH /entegrasyon/stok/kart/5: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 24. POST /entegrasyon/stok/liste: HTTP 200 | ✅ | 200 |
| 24. POST /entegrasyon/stok/liste: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 24. POST /entegrasyon/stok/liste: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-stokbirim-1-20261214152537-24 |
| 24. POST /entegrasyon/stok/liste: şema sürümü kayıtlı (E) | ✅ | a20b23672f95 |
| 24. POST /entegrasyon/stok/liste: değişikliksiz istek veri değiştirmedi | ✅ |  |
| 24. POST /entegrasyon/stok/liste: günlükte değişiklik yok | ✅ | None |
| 24. POST /entegrasyon/stok/liste: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 200 evet |
| 24. POST /entegrasyon/stok/liste: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 25. DELETE /entegrasyon/stok/kart/5: HTTP 409 | ✅ | 409 |
| 25. DELETE /entegrasyon/stok/kart/5: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 25. DELETE /entegrasyon/stok/kart/5: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(409, 'Reddedildi')] |
| koşu boyunca işlem günlüğü satırı = başarılı istek sayısı (D) | ✅ | 7 satır, 7 başarılı istek |
| son istekten sonra gecikmeli veri yazımı yok | ✅ |  |
| istekler sırasında şema günlüğünde `Durdur` yok (E) | ✅ | 0 olay |

## Bilinçli ve doğal farklar (kurala göre dışlanan)

- 4. POST /entegrasyon/stok/kart/5/birim: `Verim_1.TABLODEGKISI` 2417 `DEGISTIRMESAATI`: her zaman
- 4. POST /entegrasyon/stok/kart/5/birim: `Verim_1.rpr_DELETEDRECORDS` yalnız ERP'de {"DeletedRecord_ID": null, "TableNameOfDeletedRecord": "STOKKARTETIKETDEGER", "isDeletedFromWeb": false}: program her kayıtta boş etiket temizliği DELETE'i çalıştırıyor (0 satır), trigger yine iz satırı yazıyor; API bu DELETE'i yapmıyor (yazma-stok.md reçete 1 adım 7)
- 11. PATCH /entegrasyon/stok/kart/5: `Verim_1.STOKKART` 5 `ENVANTEREDERI`: program her kayıtta yeniden yazıyor; API dokunmuyor (yazma-stok.md, varsayılan karar)
- 11. PATCH /entegrasyon/stok/kart/5: `Verim_1.STOKKART` 5 `SatirVerNo`: her zaman
- 11. PATCH /entegrasyon/stok/kart/5: `Verim_1.TABLODEGKISI` 2417 `DEGISTIRMESAATI`: her zaman
- 11. PATCH /entegrasyon/stok/kart/5: `Verim_1.rpr_DELETEDRECORDS` yalnız ERP'de {"DeletedRecord_ID": null, "TableNameOfDeletedRecord": "STOKKARTETIKETDEGER", "isDeletedFromWeb": false}: program her kayıtta boş etiket temizliği DELETE'i çalıştırıyor (0 satır), trigger yine iz satırı yazıyor; API bu DELETE'i yapmıyor (yazma-stok.md reçete 1 adım 7)
- 13. PATCH /entegrasyon/stok/kart/5: `Verim_1.STOKKART` 5 `SatirVerNo`: her zaman
- 13. PATCH /entegrasyon/stok/kart/5: `Verim_1.TABLODEGKISI` 2417 `DEGISTIRMESAATI`: her zaman
- 13. PATCH /entegrasyon/stok/kart/5: `Verim_1.rpr_DELETEDRECORDS` yalnız ERP'de {"DeletedRecord_ID": null, "TableNameOfDeletedRecord": "STOKKARTETIKETDEGER", "isDeletedFromWeb": false}: program her kayıtta boş etiket temizliği DELETE'i çalıştırıyor (0 satır), trigger yine iz satırı yazıyor; API bu DELETE'i yapmıyor (yazma-stok.md reçete 1 adım 7)
- 15. PATCH /entegrasyon/stok/kart/5: `Verim_1.STOKKART` 5 `SatirVerNo`: her zaman
- 15. PATCH /entegrasyon/stok/kart/5: `Verim_1.TABLODEGKISI` 2417 `DEGISTIRMESAATI`: her zaman
- 15. PATCH /entegrasyon/stok/kart/5: `Verim_1.rpr_DELETEDRECORDS` yalnız ERP'de {"DeletedRecord_ID": null, "TableNameOfDeletedRecord": "STOKKARTETIKETDEGER", "isDeletedFromWeb": false}: program her kayıtta boş etiket temizliği DELETE'i çalıştırıyor (0 satır), trigger yine iz satırı yazıyor; API bu DELETE'i yapmıyor (yazma-stok.md reçete 1 adım 7)

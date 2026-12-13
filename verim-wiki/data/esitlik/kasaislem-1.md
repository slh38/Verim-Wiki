# Eşitlik testi: kasaislem-1

- Zaman: 2026-12-13 20:00
- Sonuç: **ERP = API = Günlük (açıklanmamış fark yok)**
- Bilinçli/doğal farklar: 19

## A. ERP = API (adım adım veri farkı)

| Tablo | Durum | API (+ekle −sil ~değiş) | Fark |
|---|---|---|---|
| **1. POST /entegrasyon/kasa/islem ↔ ERP adım 1** | | | |
| `Verim_1.KASAISLEM` | ✅ | +1 -0 ~0 |  |
| `Verim_1.KASAKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +1 -0 ~0 |  |
| **2. POST /entegrasyon/kasa/islem ↔ ERP adım 2** | | | |
| `Verim_1.CARIKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.KASAISLEM` | ✅ | +1 -0 ~0 |  |
| `Verim_1.KASAKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +1 -0 ~0 |  |
| **3. PATCH /entegrasyon/kasa/islem/141 ↔ ERP adım 3** | | | |
| `Verim_1.CARIKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.KASAISLEM` | ✅ | +0 -0 ~1 |  |
| `Verim_1.KASAKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +0 -0 ~1 |  |
| **4. POST /entegrasyon/kasa/islem ↔ ERP adım 4** | | | |
| `Verim_1.CARIKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.KASAISLEM` | ✅ | +1 -0 ~0 |  |
| `Verim_1.KASAKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +1 -0 ~0 |  |
| **12. DELETE /entegrasyon/kasa/islem/142 ↔ ERP adım 5** | | | |
| `Verim_1.CARIKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.KASAISLEM` | ✅ | +0 -1 ~0 |  |
| `Verim_1.KASAISLEM_DEL` | ✅ | +1 -0 ~0 |  |
| `Verim_1.KASAKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.SILINEN` | ✅ | +1 -0 ~0 |  |
| `Verim_1.rpr_DELETEDRECORDS` | ✅ | +2 -0 ~0 |  |

## B–E. Günlük, başarısızlık, tekrar, şema

| Kontrol | Durum | Ayrıntı |
|---|---|---|
| 1. POST /entegrasyon/kasa/islem: HTTP 201 | ✅ | 201 |
| 1. POST /entegrasyon/kasa/islem: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 1. POST /entegrasyon/kasa/islem: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-kasaislem-1-20261213195921-1 |
| 1. POST /entegrasyon/kasa/islem: işlem adı KasaIslemEkle | ✅ | KasaIslemEkle |
| 1. POST /entegrasyon/kasa/islem: şema sürümü kayıtlı (E) | ✅ | 8f65f11c6372 |
| 1. POST /entegrasyon/kasa/islem: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 1. POST /entegrasyon/kasa/islem: beklenen tablolar günlükte (KASAISLEM) | ✅ |  |
| 1. POST /entegrasyon/kasa/islem: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 1. POST /entegrasyon/kasa/islem: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 201 evet |
| 1. POST /entegrasyon/kasa/islem: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 2. POST /entegrasyon/kasa/islem: HTTP 201 | ✅ | 201 |
| 2. POST /entegrasyon/kasa/islem: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 2. POST /entegrasyon/kasa/islem: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-kasaislem-1-20261213195921-2 |
| 2. POST /entegrasyon/kasa/islem: işlem adı KasaIslemEkle | ✅ | KasaIslemEkle |
| 2. POST /entegrasyon/kasa/islem: şema sürümü kayıtlı (E) | ✅ | 8f65f11c6372 |
| 2. POST /entegrasyon/kasa/islem: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 2. POST /entegrasyon/kasa/islem: beklenen tablolar günlükte (KASAISLEM) | ✅ |  |
| 2. POST /entegrasyon/kasa/islem: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 2. POST /entegrasyon/kasa/islem: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 201 evet |
| 2. POST /entegrasyon/kasa/islem: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 3. PATCH /entegrasyon/kasa/islem/141: HTTP 200 | ✅ | 200 |
| 3. PATCH /entegrasyon/kasa/islem/141: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 3. PATCH /entegrasyon/kasa/islem/141: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-kasaislem-1-20261213195921-3 |
| 3. PATCH /entegrasyon/kasa/islem/141: işlem adı KasaIslemDuzenle | ✅ | KasaIslemDuzenle |
| 3. PATCH /entegrasyon/kasa/islem/141: şema sürümü kayıtlı (E) | ✅ | f94196fc998f |
| 3. PATCH /entegrasyon/kasa/islem/141: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 3. PATCH /entegrasyon/kasa/islem/141: beklenen tablolar günlükte (KASAISLEM) | ✅ |  |
| 3. PATCH /entegrasyon/kasa/islem/141: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 3. PATCH /entegrasyon/kasa/islem/141: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 200 evet |
| 3. PATCH /entegrasyon/kasa/islem/141: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 4. POST /entegrasyon/kasa/islem: HTTP 201 | ✅ | 201 |
| 4. POST /entegrasyon/kasa/islem: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 4. POST /entegrasyon/kasa/islem: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-kasaislem-1-20261213195921-4 |
| 4. POST /entegrasyon/kasa/islem: işlem adı KasaIslemEkle | ✅ | KasaIslemEkle |
| 4. POST /entegrasyon/kasa/islem: şema sürümü kayıtlı (E) | ✅ | 8f65f11c6372 |
| 4. POST /entegrasyon/kasa/islem: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 4. POST /entegrasyon/kasa/islem: beklenen tablolar günlükte (KASAISLEM) | ✅ |  |
| 4. POST /entegrasyon/kasa/islem: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 4. POST /entegrasyon/kasa/islem: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 201 evet |
| 4. POST /entegrasyon/kasa/islem: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 5. POST /entegrasyon/kasa/islem: HTTP 403 | ✅ | 403 |
| 5. POST /entegrasyon/kasa/islem: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 5. POST /entegrasyon/kasa/islem: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 6. PATCH /entegrasyon/kasa/islem/141: HTTP 403 | ✅ | 403 |
| 6. PATCH /entegrasyon/kasa/islem/141: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 6. PATCH /entegrasyon/kasa/islem/141: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 7. DELETE /entegrasyon/kasa/islem/142: HTTP 403 | ✅ | 403 |
| 7. DELETE /entegrasyon/kasa/islem/142: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 7. DELETE /entegrasyon/kasa/islem/142: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 8. POST /entegrasyon/kasa/islem: HTTP 400 | ✅ | 400 |
| 8. POST /entegrasyon/kasa/islem: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 8. POST /entegrasyon/kasa/islem: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 9. POST /entegrasyon/kasa/islem: HTTP 400 | ✅ | 400 |
| 9. POST /entegrasyon/kasa/islem: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 9. POST /entegrasyon/kasa/islem: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 10. POST /entegrasyon/kasa/islem: HTTP 404 | ✅ | 404 |
| 10. POST /entegrasyon/kasa/islem: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 10. POST /entegrasyon/kasa/islem: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(404, 'Reddedildi')] |
| 11. DELETE /entegrasyon/kasa/islem/132: HTTP 400 | ✅ | 400 |
| 11. DELETE /entegrasyon/kasa/islem/132: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 11. DELETE /entegrasyon/kasa/islem/132: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 12. DELETE /entegrasyon/kasa/islem/142: HTTP 200 | ✅ | 200 |
| 12. DELETE /entegrasyon/kasa/islem/142: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 12. DELETE /entegrasyon/kasa/islem/142: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-kasaislem-1-20261213195921-12 |
| 12. DELETE /entegrasyon/kasa/islem/142: işlem adı KasaIslemSil | ✅ | KasaIslemSil |
| 12. DELETE /entegrasyon/kasa/islem/142: şema sürümü kayıtlı (E) | ✅ | 98be6b83c72c |
| 12. DELETE /entegrasyon/kasa/islem/142: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 12. DELETE /entegrasyon/kasa/islem/142: beklenen tablolar günlükte (KASAISLEM) | ✅ |  |
| 12. DELETE /entegrasyon/kasa/islem/142: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 12. DELETE /entegrasyon/kasa/islem/142: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 200 evet |
| 12. DELETE /entegrasyon/kasa/islem/142: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 13. DELETE /entegrasyon/kasa/islem/142: HTTP 404 | ✅ | 404 |
| 13. DELETE /entegrasyon/kasa/islem/142: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 13. DELETE /entegrasyon/kasa/islem/142: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(404, 'Reddedildi')] |
| koşu boyunca işlem günlüğü satırı = başarılı istek sayısı (D) | ✅ | 5 satır, 5 başarılı istek |
| son istekten sonra gecikmeli veri yazımı yok | ✅ |  |
| istekler sırasında şema günlüğünde `Durdur` yok (E) | ✅ | 0 olay |

## Bilinçli ve doğal farklar (kurala göre dışlanan)

- 1. POST /entegrasyon/kasa/islem: `Verim_1.KASAISLEM` 140 `SAAT`: her zaman
- 1. POST /entegrasyon/kasa/islem: `Verim_1.KASAISLEM` 140 `KasaIslem_UUID`: her zaman
- 1. POST /entegrasyon/kasa/islem: `Verim_1.TABLODEGKISI` 2427 `EKLEMESAATI`: her zaman
- 2. POST /entegrasyon/kasa/islem: `Verim_1.CARIKART` 4 `SatirVerNo`: her zaman
- 2. POST /entegrasyon/kasa/islem: `Verim_1.KASAISLEM` 141 `SAAT`: her zaman
- 2. POST /entegrasyon/kasa/islem: `Verim_1.KASAISLEM` 141 `KasaIslem_UUID`: her zaman
- 2. POST /entegrasyon/kasa/islem: `Verim_1.TABLODEGKISI` 2428 `EKLEMESAATI`: her zaman
- 3. PATCH /entegrasyon/kasa/islem/141: `Verim_1.CARIKART` 4 `SatirVerNo`: her zaman
- 3. PATCH /entegrasyon/kasa/islem/141: `Verim_1.TABLODEGKISI` 2428 `DEGISTIRMESAATI`: her zaman
- 4. POST /entegrasyon/kasa/islem: `Verim_1.CARIKART` 4 `SatirVerNo`: her zaman
- 4. POST /entegrasyon/kasa/islem: `Verim_1.KASAISLEM` 142 `SAAT`: her zaman
- 4. POST /entegrasyon/kasa/islem: `Verim_1.KASAISLEM` 142 `KasaIslem_UUID`: her zaman
- 4. POST /entegrasyon/kasa/islem: `Verim_1.TABLODEGKISI` 2429 `EKLEMESAATI`: her zaman
- 12. DELETE /entegrasyon/kasa/islem/142: `Verim_1.CARIKART` 4 `SatirVerNo`: her zaman
- 12. DELETE /entegrasyon/kasa/islem/142: `Verim_1.KASAISLEM_DEL` 142 `SAAT`: her zaman
- 12. DELETE /entegrasyon/kasa/islem/142: `Verim_1.KASAISLEM_DEL` 142 `KasaIslem_UUID`: her zaman
- 12. DELETE /entegrasyon/kasa/islem/142: `Verim_1.SILINEN` 1292 `Saat`: her zaman
- 12. DELETE /entegrasyon/kasa/islem/142: `Verim_1.rpr_DELETEDRECORDS` 1515 `DeletedDatetime`: her zaman
- 12. DELETE /entegrasyon/kasa/islem/142: `Verim_1.rpr_DELETEDRECORDS` 1516 `DeletedDatetime`: her zaman

# Eşitlik testi: kasafis-1

- Zaman: 2026-12-13 20:15
- Sonuç: **ERP = API = Günlük (açıklanmamış fark yok)**
- Bilinçli/doğal farklar: 30

## A. ERP = API (adım adım veri farkı)

| Tablo | Durum | API (+ekle −sil ~değiş) | Fark |
|---|---|---|---|
| **1. POST /entegrasyon/kasa/fis ↔ ERP adım 1** | | | |
| `Verim_1.CARIKART` | ✅ | +0 -0 ~2 |  |
| `Verim_1.KASAFISI` | ✅ | +1 -0 ~0 |  |
| `Verim_1.KASAISLEM` | ✅ | +2 -0 ~0 |  |
| `Verim_1.KASAKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +2 -0 ~0 |  |
| **7. DELETE /entegrasyon/kasa/fis/10 ↔ ERP adım 2** | | | |
| `Verim_1.CARIKART` | ✅ | +0 -0 ~2 |  |
| `Verim_1.KASAFISI` | ✅ | +0 -1 ~0 |  |
| `Verim_1.KASAISLEM` | ✅ | +0 -2 ~0 |  |
| `Verim_1.KASAISLEM_DEL` | ✅ | +2 -0 ~0 |  |
| `Verim_1.KASAKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.SILINEN` | ✅ | +2 -0 ~0 |  |
| `Verim_1.rpr_DELETEDRECORDS` | ✅ | +4 -0 ~0 |  |
| **9. POST /entegrasyon/kasa/fis ↔ ERP adım 3** | | | |
| `Verim_1.CARIKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.KASAFISI` | ✅ | +1 -0 ~0 |  |
| `Verim_1.KASAISLEM` | ✅ | +1 -0 ~0 |  |
| `Verim_1.KASAKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +1 -0 ~0 |  |
| **12. POST /entegrasyon/kasa/islem ↔ ERP adım 4** | | | |
| `Verim_1.CARIKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.INDMASHIZ` | ✅ | +0 -0 ~1 |  |
| `Verim_1.KASAISLEM` | ✅ | +1 -0 ~0 |  |
| `Verim_1.KASAKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +1 -0 ~0 |  |

## B–E. Günlük, başarısızlık, tekrar, şema

| Kontrol | Durum | Ayrıntı |
|---|---|---|
| 1. POST /entegrasyon/kasa/fis: HTTP 201 | ✅ | 201 |
| 1. POST /entegrasyon/kasa/fis: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 1. POST /entegrasyon/kasa/fis: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-kasafis-1-20261213201420-1 |
| 1. POST /entegrasyon/kasa/fis: işlem adı KasaFisEkle | ✅ | KasaFisEkle |
| 1. POST /entegrasyon/kasa/fis: şema sürümü kayıtlı (E) | ✅ | 83ad16c6d8ba |
| 1. POST /entegrasyon/kasa/fis: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 1. POST /entegrasyon/kasa/fis: beklenen tablolar günlükte (KASAFISI, KASAISLEM) | ✅ |  |
| 1. POST /entegrasyon/kasa/fis: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 1. POST /entegrasyon/kasa/fis: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 201 evet |
| 1. POST /entegrasyon/kasa/fis: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 2. POST /entegrasyon/kasa/fis: HTTP 403 | ✅ | 403 |
| 2. POST /entegrasyon/kasa/fis: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 2. POST /entegrasyon/kasa/fis: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 3. DELETE /entegrasyon/kasa/fis/10: HTTP 403 | ✅ | 403 |
| 3. DELETE /entegrasyon/kasa/fis/10: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 3. DELETE /entegrasyon/kasa/fis/10: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 4. POST /entegrasyon/kasa/fis: HTTP 400 | ✅ | 400 |
| 4. POST /entegrasyon/kasa/fis: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 4. POST /entegrasyon/kasa/fis: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 5. POST /entegrasyon/kasa/fis: HTTP 404 | ✅ | 404 |
| 5. POST /entegrasyon/kasa/fis: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 5. POST /entegrasyon/kasa/fis: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(404, 'Reddedildi')] |
| 6. DELETE /entegrasyon/kasa/fis/9: HTTP 400 | ✅ | 400 |
| 6. DELETE /entegrasyon/kasa/fis/9: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 6. DELETE /entegrasyon/kasa/fis/9: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 7. DELETE /entegrasyon/kasa/fis/10: HTTP 200 | ✅ | 200 |
| 7. DELETE /entegrasyon/kasa/fis/10: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 7. DELETE /entegrasyon/kasa/fis/10: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-kasafis-1-20261213201420-7 |
| 7. DELETE /entegrasyon/kasa/fis/10: işlem adı KasaFisSil | ✅ | KasaFisSil |
| 7. DELETE /entegrasyon/kasa/fis/10: şema sürümü kayıtlı (E) | ✅ | ff45fc7a3cb6 |
| 7. DELETE /entegrasyon/kasa/fis/10: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 7. DELETE /entegrasyon/kasa/fis/10: beklenen tablolar günlükte (KASAFISI, KASAISLEM) | ✅ |  |
| 7. DELETE /entegrasyon/kasa/fis/10: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 7. DELETE /entegrasyon/kasa/fis/10: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 200 evet |
| 7. DELETE /entegrasyon/kasa/fis/10: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 8. DELETE /entegrasyon/kasa/fis/10: HTTP 404 | ✅ | 404 |
| 8. DELETE /entegrasyon/kasa/fis/10: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 8. DELETE /entegrasyon/kasa/fis/10: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(404, 'Reddedildi')] |
| 9. POST /entegrasyon/kasa/fis: HTTP 201 | ✅ | 201 |
| 9. POST /entegrasyon/kasa/fis: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 9. POST /entegrasyon/kasa/fis: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-kasafis-1-20261213201420-9 |
| 9. POST /entegrasyon/kasa/fis: işlem adı KasaFisEkle | ✅ | KasaFisEkle |
| 9. POST /entegrasyon/kasa/fis: şema sürümü kayıtlı (E) | ✅ | 83ad16c6d8ba |
| 9. POST /entegrasyon/kasa/fis: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 9. POST /entegrasyon/kasa/fis: beklenen tablolar günlükte (KASAFISI, KASAISLEM) | ✅ |  |
| 9. POST /entegrasyon/kasa/fis: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 9. POST /entegrasyon/kasa/fis: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 201 evet |
| 9. POST /entegrasyon/kasa/fis: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 10. POST /entegrasyon/kasa/islem: HTTP 400 | ✅ | 400 |
| 10. POST /entegrasyon/kasa/islem: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 10. POST /entegrasyon/kasa/islem: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 11. POST /entegrasyon/kasa/islem: HTTP 404 | ✅ | 404 |
| 11. POST /entegrasyon/kasa/islem: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 11. POST /entegrasyon/kasa/islem: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(404, 'Reddedildi')] |
| 12. POST /entegrasyon/kasa/islem: HTTP 201 | ✅ | 201 |
| 12. POST /entegrasyon/kasa/islem: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 12. POST /entegrasyon/kasa/islem: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-kasafis-1-20261213201420-12 |
| 12. POST /entegrasyon/kasa/islem: işlem adı KasaIslemEkle | ✅ | KasaIslemEkle |
| 12. POST /entegrasyon/kasa/islem: şema sürümü kayıtlı (E) | ✅ | 8f65f11c6372 |
| 12. POST /entegrasyon/kasa/islem: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 12. POST /entegrasyon/kasa/islem: beklenen tablolar günlükte (KASAISLEM) | ✅ |  |
| 12. POST /entegrasyon/kasa/islem: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 12. POST /entegrasyon/kasa/islem: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 201 evet |
| 12. POST /entegrasyon/kasa/islem: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| koşu boyunca işlem günlüğü satırı = başarılı istek sayısı (D) | ✅ | 4 satır, 4 başarılı istek |
| son istekten sonra gecikmeli veri yazımı yok | ✅ |  |
| istekler sırasında şema günlüğünde `Durdur` yok (E) | ✅ | 0 olay |

## Bilinçli ve doğal farklar (kurala göre dışlanan)

- 1. POST /entegrasyon/kasa/fis: `Verim_1.CARIKART` 1 `SatirVerNo`: her zaman
- 1. POST /entegrasyon/kasa/fis: `Verim_1.CARIKART` 4 `SatirVerNo`: her zaman
- 1. POST /entegrasyon/kasa/fis: `Verim_1.KASAFISI` 10 `SAAT`: her zaman
- 1. POST /entegrasyon/kasa/fis: `Verim_1.KASAISLEM` 143 `SAAT`: her zaman
- 1. POST /entegrasyon/kasa/fis: `Verim_1.KASAISLEM` 143 `KasaIslem_UUID`: her zaman
- 1. POST /entegrasyon/kasa/fis: `Verim_1.KASAISLEM` 144 `SAAT`: her zaman
- 1. POST /entegrasyon/kasa/fis: `Verim_1.KASAISLEM` 144 `KasaIslem_UUID`: her zaman
- 1. POST /entegrasyon/kasa/fis: `Verim_1.TABLODEGKISI` 2430 `EKLEMESAATI`: her zaman
- 1. POST /entegrasyon/kasa/fis: `Verim_1.TABLODEGKISI` 2431 `EKLEMESAATI`: her zaman
- 7. DELETE /entegrasyon/kasa/fis/10: `Verim_1.CARIKART` 1 `SatirVerNo`: her zaman
- 7. DELETE /entegrasyon/kasa/fis/10: `Verim_1.CARIKART` 4 `SatirVerNo`: her zaman
- 7. DELETE /entegrasyon/kasa/fis/10: `Verim_1.KASAISLEM_DEL` 143 `SAAT`: her zaman
- 7. DELETE /entegrasyon/kasa/fis/10: `Verim_1.KASAISLEM_DEL` 143 `KasaIslem_UUID`: her zaman
- 7. DELETE /entegrasyon/kasa/fis/10: `Verim_1.KASAISLEM_DEL` 144 `SAAT`: her zaman
- 7. DELETE /entegrasyon/kasa/fis/10: `Verim_1.KASAISLEM_DEL` 144 `KasaIslem_UUID`: her zaman
- 7. DELETE /entegrasyon/kasa/fis/10: `Verim_1.SILINEN` 1293 `Saat`: her zaman
- 7. DELETE /entegrasyon/kasa/fis/10: `Verim_1.SILINEN` 1294 `Saat`: her zaman
- 7. DELETE /entegrasyon/kasa/fis/10: `Verim_1.rpr_DELETEDRECORDS` 1517 `DeletedDatetime`: her zaman
- 7. DELETE /entegrasyon/kasa/fis/10: `Verim_1.rpr_DELETEDRECORDS` 1518 `DeletedDatetime`: her zaman
- 7. DELETE /entegrasyon/kasa/fis/10: `Verim_1.rpr_DELETEDRECORDS` 1519 `DeletedDatetime`: her zaman
- 7. DELETE /entegrasyon/kasa/fis/10: `Verim_1.rpr_DELETEDRECORDS` 1520 `DeletedDatetime`: her zaman
- 9. POST /entegrasyon/kasa/fis: `Verim_1.CARIKART` 4 `SatirVerNo`: her zaman
- 9. POST /entegrasyon/kasa/fis: `Verim_1.KASAFISI` 11 `SAAT`: her zaman
- 9. POST /entegrasyon/kasa/fis: `Verim_1.KASAISLEM` 145 `SAAT`: her zaman
- 9. POST /entegrasyon/kasa/fis: `Verim_1.KASAISLEM` 145 `KasaIslem_UUID`: her zaman
- 9. POST /entegrasyon/kasa/fis: `Verim_1.TABLODEGKISI` 2432 `EKLEMESAATI`: her zaman
- 12. POST /entegrasyon/kasa/islem: `Verim_1.CARIKART` 4 `SatirVerNo`: her zaman
- 12. POST /entegrasyon/kasa/islem: `Verim_1.KASAISLEM` 146 `SAAT`: her zaman
- 12. POST /entegrasyon/kasa/islem: `Verim_1.KASAISLEM` 146 `KasaIslem_UUID`: her zaman
- 12. POST /entegrasyon/kasa/islem: `Verim_1.TABLODEGKISI` 2433 `EKLEMESAATI`: her zaman

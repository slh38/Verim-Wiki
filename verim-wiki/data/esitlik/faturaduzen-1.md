# Eşitlik testi: faturaduzen-1

- Zaman: 2026-12-14 11:44
- Sonuç: **ERP = API = Günlük (açıklanmamış fark yok)**
- Bilinçli/doğal farklar: 24

## A. ERP = API (adım adım veri farkı)

| Tablo | Durum | API (+ekle −sil ~değiş) | Fark |
|---|---|---|---|
| **8. PUT /entegrasyon/fatura/22 ↔ ERP adım 1** | | | |
| `Verim_1.CARIKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.FATURA` | ✅ | +0 -0 ~1 |  |
| `Verim_1.FATURADT` | ✅ | +0 -0 ~3 |  |
| `Verim_1.IRSALIYE` | ✅ | +0 -0 ~1 |  |
| `Verim_1.STOKKART` | ✅ | +0 -0 ~2 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +0 -0 ~1 |  |
| **9. PUT /entegrasyon/fatura/23 ↔ ERP adım 2** | | | |
| `Verim_1.CARIKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.FATURA` | ✅ | +0 -0 ~1 |  |
| `Verim_1.FATURADT` | ✅ | +0 -0 ~1 |  |
| `Verim_1.IRSALIYE` | ✅ | +0 -0 ~1 |  |
| `Verim_1.STOKKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +0 -0 ~1 |  |
| **12. DELETE /entegrasyon/fatura/26 ↔ ERP adım 3** | | | |
| `Verim_1.CARIKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.FATURA` | ✅ | +0 -1 ~0 |  |
| `Verim_1.FATURADT` | ✅ | +0 -1 ~0 |  |
| `Verim_1.FATURADT_DEL` | ✅ | +1 -0 ~0 |  |
| `Verim_1.FATURA_DEL` | ✅ | +1 -0 ~0 |  |
| `Verim_1.IRSALIYE` | ✅ | +0 -1 ~0 |  |
| `Verim_1.IRSALIYE_DEL` | ✅ | +1 -0 ~0 |  |
| `Verim_1.SILINEN` | ✅ | +1 -0 ~0 |  |
| `Verim_1.SIPARIS` | ✅ | +0 -0 ~1 |  |
| `Verim_1.SIPARISDT` | ✅ | +0 -0 ~1 |  |
| `Verim_1.STOKKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.rpr_DELETEDRECORDS` | ✅ | +2 -0 ~0 |  |
| **13. DELETE /entegrasyon/fatura/25 ↔ ERP adım 4** | | | |
| `Verim_1.CARIKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.FATURA` | ✅ | +0 -1 ~0 |  |
| `Verim_1.FATURADT` | ✅ | +0 -3 ~0 |  |
| `Verim_1.FATURADT_DEL` | ✅ | +3 -0 ~0 |  |
| `Verim_1.FATURA_DEL` | ✅ | +1 -0 ~0 |  |
| `Verim_1.IRSALIYE` | ✅ | +0 -1 ~0 |  |
| `Verim_1.IRSALIYE_DEL` | ✅ | +1 -0 ~0 |  |
| `Verim_1.SILINEN` | ✅ | +1 -0 ~0 |  |
| `Verim_1.STOKKART` | ✅ | +0 -0 ~2 |  |
| `Verim_1.rpr_DELETEDRECORDS` | ✅ | +4 -0 ~0 |  |

## B–E. Günlük, başarısızlık, tekrar, şema

| Kontrol | Durum | Ayrıntı |
|---|---|---|
| 1. PUT /entegrasyon/fatura/22: HTTP 403 | ✅ | 403 |
| 1. PUT /entegrasyon/fatura/22: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 1. PUT /entegrasyon/fatura/22: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 2. PUT /entegrasyon/fatura/999999: HTTP 404 | ✅ | 404 |
| 2. PUT /entegrasyon/fatura/999999: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 2. PUT /entegrasyon/fatura/999999: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(404, 'Reddedildi')] |
| 3. PUT /entegrasyon/fatura/22: HTTP 400 | ✅ | 400 |
| 3. PUT /entegrasyon/fatura/22: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 3. PUT /entegrasyon/fatura/22: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 4. PUT /entegrasyon/fatura/22: HTTP 400 | ✅ | 400 |
| 4. PUT /entegrasyon/fatura/22: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 4. PUT /entegrasyon/fatura/22: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 5. PUT /entegrasyon/fatura/25: HTTP 400 | ✅ | 400 |
| 5. PUT /entegrasyon/fatura/25: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 5. PUT /entegrasyon/fatura/25: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 6. PUT /entegrasyon/fatura/17: HTTP 409 | ✅ | 409 |
| 6. PUT /entegrasyon/fatura/17: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 6. PUT /entegrasyon/fatura/17: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(409, 'Reddedildi')] |
| 7. PUT /entegrasyon/fatura/26: HTTP 409 | ✅ | 409 |
| 7. PUT /entegrasyon/fatura/26: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 7. PUT /entegrasyon/fatura/26: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(409, 'Reddedildi')] |
| 8. PUT /entegrasyon/fatura/22: HTTP 200 | ✅ | 200 |
| 8. PUT /entegrasyon/fatura/22: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 8. PUT /entegrasyon/fatura/22: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-faturaduzen-1-20261214114319-8 |
| 8. PUT /entegrasyon/fatura/22: işlem adı FaturaDuzenle | ✅ | FaturaDuzenle |
| 8. PUT /entegrasyon/fatura/22: şema sürümü kayıtlı (E) | ✅ | 221cfb881cc3 |
| 8. PUT /entegrasyon/fatura/22: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 8. PUT /entegrasyon/fatura/22: beklenen tablolar günlükte (FATURA, FATURADT) | ✅ |  |
| 8. PUT /entegrasyon/fatura/22: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 8. PUT /entegrasyon/fatura/22: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 200 evet |
| 8. PUT /entegrasyon/fatura/22: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 9. PUT /entegrasyon/fatura/23: HTTP 200 | ✅ | 200 |
| 9. PUT /entegrasyon/fatura/23: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 9. PUT /entegrasyon/fatura/23: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-faturaduzen-1-20261214114319-9 |
| 9. PUT /entegrasyon/fatura/23: işlem adı FaturaDuzenle | ✅ | FaturaDuzenle |
| 9. PUT /entegrasyon/fatura/23: şema sürümü kayıtlı (E) | ✅ | 221cfb881cc3 |
| 9. PUT /entegrasyon/fatura/23: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 9. PUT /entegrasyon/fatura/23: beklenen tablolar günlükte (FATURA, FATURADT) | ✅ |  |
| 9. PUT /entegrasyon/fatura/23: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 9. PUT /entegrasyon/fatura/23: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 200 evet |
| 9. PUT /entegrasyon/fatura/23: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 10. DELETE /entegrasyon/fatura/26: HTTP 403 | ✅ | 403 |
| 10. DELETE /entegrasyon/fatura/26: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 10. DELETE /entegrasyon/fatura/26: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 11. DELETE /entegrasyon/fatura/17: HTTP 409 | ✅ | 409 |
| 11. DELETE /entegrasyon/fatura/17: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 11. DELETE /entegrasyon/fatura/17: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(409, 'Reddedildi')] |
| 12. DELETE /entegrasyon/fatura/26: HTTP 200 | ✅ | 200 |
| 12. DELETE /entegrasyon/fatura/26: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 12. DELETE /entegrasyon/fatura/26: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-faturaduzen-1-20261214114319-12 |
| 12. DELETE /entegrasyon/fatura/26: işlem adı FaturaSil | ✅ | FaturaSil |
| 12. DELETE /entegrasyon/fatura/26: şema sürümü kayıtlı (E) | ✅ | 8890555d85f2 |
| 12. DELETE /entegrasyon/fatura/26: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 12. DELETE /entegrasyon/fatura/26: beklenen tablolar günlükte (FATURA, FATURADT) | ✅ |  |
| 12. DELETE /entegrasyon/fatura/26: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 12. DELETE /entegrasyon/fatura/26: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 200 evet |
| 12. DELETE /entegrasyon/fatura/26: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 13. DELETE /entegrasyon/fatura/25: HTTP 200 | ✅ | 200 |
| 13. DELETE /entegrasyon/fatura/25: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 13. DELETE /entegrasyon/fatura/25: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-faturaduzen-1-20261214114319-13 |
| 13. DELETE /entegrasyon/fatura/25: işlem adı FaturaSil | ✅ | FaturaSil |
| 13. DELETE /entegrasyon/fatura/25: şema sürümü kayıtlı (E) | ✅ | 8890555d85f2 |
| 13. DELETE /entegrasyon/fatura/25: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 13. DELETE /entegrasyon/fatura/25: beklenen tablolar günlükte (FATURA, FATURADT) | ✅ |  |
| 13. DELETE /entegrasyon/fatura/25: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 13. DELETE /entegrasyon/fatura/25: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 200 evet |
| 13. DELETE /entegrasyon/fatura/25: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 14. DELETE /entegrasyon/fatura/25: HTTP 404 | ✅ | 404 |
| 14. DELETE /entegrasyon/fatura/25: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 14. DELETE /entegrasyon/fatura/25: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(404, 'Reddedildi')] |
| koşu boyunca işlem günlüğü satırı = başarılı istek sayısı (D) | ✅ | 4 satır, 4 başarılı istek |
| son istekten sonra gecikmeli veri yazımı yok | ✅ |  |
| istekler sırasında şema günlüğünde `Durdur` yok (E) | ✅ | 0 olay |

## Bilinçli ve doğal farklar (kurala göre dışlanan)

- 8. PUT /entegrasyon/fatura/22: `Verim_1.CARIKART` 4 `SatirVerNo`: her zaman
- 8. PUT /entegrasyon/fatura/22: `Verim_1.FATURA` 22 `SatirVerNo`: her zaman
- 8. PUT /entegrasyon/fatura/22: `Verim_1.STOKKART` 1 `SatirVerNo`: her zaman
- 8. PUT /entegrasyon/fatura/22: `Verim_1.STOKKART` 4 `SatirVerNo`: her zaman
- 8. PUT /entegrasyon/fatura/22: `Verim_1.TABLODEGKISI` 2453 `DEGISTIRMESAATI`: her zaman
- 9. PUT /entegrasyon/fatura/23: `Verim_1.CARIKART` 1 `SatirVerNo`: her zaman
- 9. PUT /entegrasyon/fatura/23: `Verim_1.FATURA` 23 `SatirVerNo`: her zaman
- 9. PUT /entegrasyon/fatura/23: `Verim_1.STOKKART` 1 `SatirVerNo`: her zaman
- 9. PUT /entegrasyon/fatura/23: `Verim_1.TABLODEGKISI` 2454 `DEGISTIRMESAATI`: her zaman
- 12. DELETE /entegrasyon/fatura/26: `Verim_1.CARIKART` 4 `SatirVerNo`: her zaman
- 12. DELETE /entegrasyon/fatura/26: `Verim_1.FATURA_DEL` 26 `SatirVerNo`: her zaman
- 12. DELETE /entegrasyon/fatura/26: `Verim_1.SILINEN` 1300 `Saat`: her zaman
- 12. DELETE /entegrasyon/fatura/26: `Verim_1.STOKKART` 1 `SatirVerNo`: her zaman
- 12. DELETE /entegrasyon/fatura/26: `Verim_1.rpr_DELETEDRECORDS` 1537 `DeletedDatetime`: her zaman
- 12. DELETE /entegrasyon/fatura/26: `Verim_1.rpr_DELETEDRECORDS` 1538 `DeletedDatetime`: her zaman
- 13. DELETE /entegrasyon/fatura/25: `Verim_1.CARIKART` 4 `SatirVerNo`: her zaman
- 13. DELETE /entegrasyon/fatura/25: `Verim_1.FATURA_DEL` 25 `SatirVerNo`: her zaman
- 13. DELETE /entegrasyon/fatura/25: `Verim_1.SILINEN` 1301 `Saat`: her zaman
- 13. DELETE /entegrasyon/fatura/25: `Verim_1.STOKKART` 1 `SatirVerNo`: her zaman
- 13. DELETE /entegrasyon/fatura/25: `Verim_1.STOKKART` 4 `SatirVerNo`: her zaman
- 13. DELETE /entegrasyon/fatura/25: `Verim_1.rpr_DELETEDRECORDS` 1539 `DeletedDatetime`: her zaman
- 13. DELETE /entegrasyon/fatura/25: `Verim_1.rpr_DELETEDRECORDS` 1540 `DeletedDatetime`: her zaman
- 13. DELETE /entegrasyon/fatura/25: `Verim_1.rpr_DELETEDRECORDS` 1541 `DeletedDatetime`: her zaman
- 13. DELETE /entegrasyon/fatura/25: `Verim_1.rpr_DELETEDRECORDS` 1542 `DeletedDatetime`: her zaman

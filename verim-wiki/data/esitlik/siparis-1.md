# Eşitlik testi: siparis-1

- Zaman: 2026-12-13 22:07
- Sonuç: **ERP = API = Günlük (açıklanmamış fark yok)**
- Bilinçli/doğal farklar: 19

## A. ERP = API (adım adım veri farkı)

| Tablo | Durum | API (+ekle −sil ~değiş) | Fark |
|---|---|---|---|
| **1. POST /entegrasyon/siparis ↔ ERP adım 1** | | | |
| `Verim_1.CARIKART` | ✅ | +0 -0 ~0 |  |
| `Verim_1.SIPARIS` | ✅ | +1 -0 ~0 |  |
| `Verim_1.SIPARISDT` | ✅ | +1 -0 ~0 |  |
| `Verim_1.STOKKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +1 -0 ~0 |  |
| **9. PUT /entegrasyon/siparis/1031 ↔ ERP adım 2** | | | |
| `Verim_1.SIPARIS` | ✅ | +0 -0 ~1 |  |
| `Verim_1.SIPARISDT` | ✅ | +0 -0 ~1 |  |
| `Verim_1.STOKKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +0 -0 ~1 |  |
| **13. DELETE /entegrasyon/siparis/1031 ↔ ERP adım 3** | | | |
| `Verim_1.SILINEN` | ✅ | +1 -0 ~0 |  |
| `Verim_1.SIPARIS` | ✅ | +0 -1 ~0 |  |
| `Verim_1.SIPARISDT` | ✅ | +0 -1 ~0 |  |
| `Verim_1.SIPARISDT_DEL` | ✅ | +1 -0 ~0 |  |
| `Verim_1.SIPARIS_DEL` | ✅ | +1 -0 ~0 |  |
| `Verim_1.STOKKART` | ✅ | +0 -0 ~1 |  |
| **15. POST /entegrasyon/siparis ↔ ERP adım 4** | | | |
| `Verim_1.CARIKART` | ✅ | +0 -0 ~0 |  |
| `Verim_1.SIPARIS` | ✅ | +1 -0 ~0 |  |
| `Verim_1.SIPARISDT` | ✅ | +1 -0 ~0 |  |
| `Verim_1.STOKKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +1 -0 ~0 |  |

## B–E. Günlük, başarısızlık, tekrar, şema

| Kontrol | Durum | Ayrıntı |
|---|---|---|
| 1. POST /entegrasyon/siparis: HTTP 201 | ✅ | 201 |
| 1. POST /entegrasyon/siparis: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 1. POST /entegrasyon/siparis: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-siparis-1-20261213220651-1 |
| 1. POST /entegrasyon/siparis: işlem adı SiparisEkle | ✅ | SiparisEkle |
| 1. POST /entegrasyon/siparis: şema sürümü kayıtlı (E) | ✅ | b44c8788a166 |
| 1. POST /entegrasyon/siparis: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 1. POST /entegrasyon/siparis: beklenen tablolar günlükte (SIPARIS, SIPARISDT) | ✅ |  |
| 1. POST /entegrasyon/siparis: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 1. POST /entegrasyon/siparis: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 201 evet |
| 1. POST /entegrasyon/siparis: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 2. POST /entegrasyon/siparis: HTTP 403 | ✅ | 403 |
| 2. POST /entegrasyon/siparis: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 2. POST /entegrasyon/siparis: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 3. DELETE /entegrasyon/siparis/1031: HTTP 403 | ✅ | 403 |
| 3. DELETE /entegrasyon/siparis/1031: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 3. DELETE /entegrasyon/siparis/1031: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 4. POST /entegrasyon/siparis: HTTP 400 | ✅ | 400 |
| 4. POST /entegrasyon/siparis: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 4. POST /entegrasyon/siparis: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 5. POST /entegrasyon/siparis: HTTP 400 | ✅ | 400 |
| 5. POST /entegrasyon/siparis: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 5. POST /entegrasyon/siparis: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 6. POST /entegrasyon/siparis: HTTP 400 | ✅ | 400 |
| 6. POST /entegrasyon/siparis: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 6. POST /entegrasyon/siparis: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 7. POST /entegrasyon/siparis: HTTP 404 | ✅ | 404 |
| 7. POST /entegrasyon/siparis: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 7. POST /entegrasyon/siparis: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(404, 'Reddedildi')] |
| 8. POST /entegrasyon/siparis: HTTP 400 | ✅ | 400 |
| 8. POST /entegrasyon/siparis: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 8. POST /entegrasyon/siparis: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 9. PUT /entegrasyon/siparis/1031: HTTP 200 | ✅ | 200 |
| 9. PUT /entegrasyon/siparis/1031: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 9. PUT /entegrasyon/siparis/1031: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-siparis-1-20261213220651-9 |
| 9. PUT /entegrasyon/siparis/1031: işlem adı SiparisDuzenle | ✅ | SiparisDuzenle |
| 9. PUT /entegrasyon/siparis/1031: şema sürümü kayıtlı (E) | ✅ | 59a43755ad14 |
| 9. PUT /entegrasyon/siparis/1031: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 9. PUT /entegrasyon/siparis/1031: beklenen tablolar günlükte (SIPARIS, SIPARISDT) | ✅ |  |
| 9. PUT /entegrasyon/siparis/1031: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 9. PUT /entegrasyon/siparis/1031: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 200 evet |
| 9. PUT /entegrasyon/siparis/1031: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 10. PUT /entegrasyon/siparis/1031: HTTP 403 | ✅ | 403 |
| 10. PUT /entegrasyon/siparis/1031: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 10. PUT /entegrasyon/siparis/1031: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 11. POST /entegrasyon/siparis: HTTP 400 | ✅ | 400 |
| 11. POST /entegrasyon/siparis: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 11. POST /entegrasyon/siparis: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 12. PUT /entegrasyon/siparis/1031: HTTP 400 | ✅ | 400 |
| 12. PUT /entegrasyon/siparis/1031: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 12. PUT /entegrasyon/siparis/1031: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 13. DELETE /entegrasyon/siparis/1031: HTTP 200 | ✅ | 200 |
| 13. DELETE /entegrasyon/siparis/1031: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 13. DELETE /entegrasyon/siparis/1031: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-siparis-1-20261213220651-13 |
| 13. DELETE /entegrasyon/siparis/1031: işlem adı SiparisSil | ✅ | SiparisSil |
| 13. DELETE /entegrasyon/siparis/1031: şema sürümü kayıtlı (E) | ✅ | 66c1b8b2d3d6 |
| 13. DELETE /entegrasyon/siparis/1031: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 13. DELETE /entegrasyon/siparis/1031: beklenen tablolar günlükte (SIPARIS, SIPARISDT) | ✅ |  |
| 13. DELETE /entegrasyon/siparis/1031: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 13. DELETE /entegrasyon/siparis/1031: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 200 evet |
| 13. DELETE /entegrasyon/siparis/1031: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 14. DELETE /entegrasyon/siparis/1031: HTTP 404 | ✅ | 404 |
| 14. DELETE /entegrasyon/siparis/1031: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 14. DELETE /entegrasyon/siparis/1031: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(404, 'Reddedildi')] |
| 15. POST /entegrasyon/siparis: HTTP 201 | ✅ | 201 |
| 15. POST /entegrasyon/siparis: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 15. POST /entegrasyon/siparis: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-siparis-1-20261213220651-15 |
| 15. POST /entegrasyon/siparis: işlem adı SiparisEkle | ✅ | SiparisEkle |
| 15. POST /entegrasyon/siparis: şema sürümü kayıtlı (E) | ✅ | b44c8788a166 |
| 15. POST /entegrasyon/siparis: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 15. POST /entegrasyon/siparis: beklenen tablolar günlükte (SIPARIS, SIPARISDT) | ✅ |  |
| 15. POST /entegrasyon/siparis: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 15. POST /entegrasyon/siparis: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 201 evet |
| 15. POST /entegrasyon/siparis: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| koşu boyunca işlem günlüğü satırı = başarılı istek sayısı (D) | ✅ | 4 satır, 4 başarılı istek |
| son istekten sonra gecikmeli veri yazımı yok | ✅ |  |
| istekler sırasında şema günlüğünde `Durdur` yok (E) | ✅ | 0 olay |

## Bilinçli ve doğal farklar (kurala göre dışlanan)

- 1. POST /entegrasyon/siparis: `Verim_1.CARIKART` 4 `SatirVerNo`: her zaman
- 1. POST /entegrasyon/siparis: `Verim_1.SIPARIS` 1031 `SAAT`: her zaman
- 1. POST /entegrasyon/siparis: `Verim_1.SIPARIS` 1031 `Siparis_UUID`: her zaman
- 1. POST /entegrasyon/siparis: `Verim_1.SIPARISDT` 7 `Siparis_UUID`: her zaman
- 1. POST /entegrasyon/siparis: `Verim_1.SIPARISDT` 7 `SiparisDT_UUID`: her zaman
- 1. POST /entegrasyon/siparis: `Verim_1.STOKKART` 1 `SatirVerNo`: her zaman
- 1. POST /entegrasyon/siparis: `Verim_1.TABLODEGKISI` 2439 `EKLEMESAATI`: her zaman
- 9. PUT /entegrasyon/siparis/1031: `Verim_1.STOKKART` 1 `SatirVerNo`: her zaman
- 9. PUT /entegrasyon/siparis/1031: `Verim_1.TABLODEGKISI` 2439 `DEGISTIRMESAATI`: her zaman
- 13. DELETE /entegrasyon/siparis/1031: `Verim_1.SILINEN` 1298 `Saat`: her zaman
- 13. DELETE /entegrasyon/siparis/1031: `Verim_1.SIPARIS_DEL` 1031 `SAAT`: her zaman
- 13. DELETE /entegrasyon/siparis/1031: `Verim_1.STOKKART` 1 `SatirVerNo`: her zaman
- 15. POST /entegrasyon/siparis: `Verim_1.CARIKART` 4 `SatirVerNo`: her zaman
- 15. POST /entegrasyon/siparis: `Verim_1.SIPARIS` 1032 `SAAT`: her zaman
- 15. POST /entegrasyon/siparis: `Verim_1.SIPARIS` 1032 `Siparis_UUID`: her zaman
- 15. POST /entegrasyon/siparis: `Verim_1.SIPARISDT` 8 `Siparis_UUID`: her zaman
- 15. POST /entegrasyon/siparis: `Verim_1.SIPARISDT` 8 `SiparisDT_UUID`: her zaman
- 15. POST /entegrasyon/siparis: `Verim_1.STOKKART` 4 `SatirVerNo`: her zaman
- 15. POST /entegrasyon/siparis: `Verim_1.TABLODEGKISI` 2440 `EKLEMESAATI`: her zaman

# Eşitlik testi: teklif-1

- Zaman: 2026-12-14 15:52
- Sonuç: **ERP = API = Günlük (açıklanmamış fark yok)**
- Bilinçli/doğal farklar: 18

## A. ERP = API (adım adım veri farkı)

| Tablo | Durum | API (+ekle −sil ~değiş) | Fark |
|---|---|---|---|
| **1. POST /entegrasyon/siparis ↔ ERP adım 1** | | | |
| `Verim_1.CARIKART` | ✅ | +0 -0 ~0 |  |
| `Verim_1.SIPARIS` | ✅ | +1 -0 ~0 |  |
| `Verim_1.SIPARISDT` | ✅ | +1 -0 ~0 |  |
| `Verim_1.STOKKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +1 -0 ~0 |  |
| **6. POST /entegrasyon/siparis/1033/siparise-donustur ↔ ERP adım 2** | | | |
| `Verim_1.SIPARIS` | ✅ | +0 -0 ~1 |  |
| `Verim_1.SIPARISDT` | ✅ | +0 -0 ~1 |  |
| `Verim_1.STOKKART` | ✅ | +0 -0 ~1 |  |
| **8. POST /entegrasyon/siparis ↔ ERP adım 3** | | | |
| `Verim_1.CARIKART` | ✅ | +0 -0 ~0 |  |
| `Verim_1.SIPARIS` | ✅ | +1 -0 ~0 |  |
| `Verim_1.SIPARISDT` | ✅ | +1 -0 ~0 |  |
| `Verim_1.STOKKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +1 -0 ~0 |  |
| **9. DELETE /entegrasyon/siparis/1034 ↔ ERP adım 4** | | | |
| `Verim_1.SILINEN` | ✅ | +1 -0 ~0 |  |
| `Verim_1.SIPARIS` | ✅ | +0 -1 ~0 |  |
| `Verim_1.SIPARISDT` | ✅ | +0 -1 ~0 |  |
| `Verim_1.SIPARISDT_DEL` | ✅ | +1 -0 ~0 |  |
| `Verim_1.SIPARIS_DEL` | ✅ | +1 -0 ~0 |  |
| `Verim_1.STOKKART` | ✅ | +0 -0 ~1 |  |

## B–E. Günlük, başarısızlık, tekrar, şema

| Kontrol | Durum | Ayrıntı |
|---|---|---|
| 1. POST /entegrasyon/siparis: HTTP 201 | ✅ | 201 |
| 1. POST /entegrasyon/siparis: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 1. POST /entegrasyon/siparis: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-teklif-1-20261213222118-1 |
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
| 3. POST /entegrasyon/siparis/1033/siparise-donustur: HTTP 403 | ✅ | 403 |
| 3. POST /entegrasyon/siparis/1033/siparise-donustur: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 3. POST /entegrasyon/siparis/1033/siparise-donustur: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 4. POST /entegrasyon/siparis/1027/siparise-donustur: HTTP 400 | ✅ | 400 |
| 4. POST /entegrasyon/siparis/1027/siparise-donustur: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 4. POST /entegrasyon/siparis/1027/siparise-donustur: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 5. POST /entegrasyon/siparis/99999/siparise-donustur: HTTP 404 | ✅ | 404 |
| 5. POST /entegrasyon/siparis/99999/siparise-donustur: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 5. POST /entegrasyon/siparis/99999/siparise-donustur: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(404, 'Reddedildi')] |
| 6. POST /entegrasyon/siparis/1033/siparise-donustur: HTTP 200 | ✅ | 200 |
| 6. POST /entegrasyon/siparis/1033/siparise-donustur: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 6. POST /entegrasyon/siparis/1033/siparise-donustur: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-teklif-1-20261213222118-6 |
| 6. POST /entegrasyon/siparis/1033/siparise-donustur: işlem adı SiparisDonustur | ✅ | SiparisDonustur |
| 6. POST /entegrasyon/siparis/1033/siparise-donustur: şema sürümü kayıtlı (E) | ✅ | 145bb82eb3d8 |
| 6. POST /entegrasyon/siparis/1033/siparise-donustur: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 6. POST /entegrasyon/siparis/1033/siparise-donustur: beklenen tablolar günlükte (SIPARIS, SIPARISDT) | ✅ |  |
| 6. POST /entegrasyon/siparis/1033/siparise-donustur: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 6. POST /entegrasyon/siparis/1033/siparise-donustur: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 200 evet |
| 6. POST /entegrasyon/siparis/1033/siparise-donustur: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 7. POST /entegrasyon/siparis/1033/siparise-donustur: HTTP 400 | ✅ | 400 |
| 7. POST /entegrasyon/siparis/1033/siparise-donustur: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 7. POST /entegrasyon/siparis/1033/siparise-donustur: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 8. POST /entegrasyon/siparis: HTTP 201 | ✅ | 201 |
| 8. POST /entegrasyon/siparis: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 8. POST /entegrasyon/siparis: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-teklif-1-20261213222118-8 |
| 8. POST /entegrasyon/siparis: işlem adı SiparisEkle | ✅ | SiparisEkle |
| 8. POST /entegrasyon/siparis: şema sürümü kayıtlı (E) | ✅ | b44c8788a166 |
| 8. POST /entegrasyon/siparis: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 8. POST /entegrasyon/siparis: beklenen tablolar günlükte (SIPARIS, SIPARISDT) | ✅ |  |
| 8. POST /entegrasyon/siparis: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 8. POST /entegrasyon/siparis: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 201 evet |
| 8. POST /entegrasyon/siparis: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 9. DELETE /entegrasyon/siparis/1034: HTTP 200 | ✅ | 200 |
| 9. DELETE /entegrasyon/siparis/1034: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 9. DELETE /entegrasyon/siparis/1034: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-teklif-1-20261213222118-9 |
| 9. DELETE /entegrasyon/siparis/1034: işlem adı SiparisSil | ✅ | SiparisSil |
| 9. DELETE /entegrasyon/siparis/1034: şema sürümü kayıtlı (E) | ✅ | 66c1b8b2d3d6 |
| 9. DELETE /entegrasyon/siparis/1034: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 9. DELETE /entegrasyon/siparis/1034: beklenen tablolar günlükte (SIPARIS, SIPARISDT) | ✅ |  |
| 9. DELETE /entegrasyon/siparis/1034: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 9. DELETE /entegrasyon/siparis/1034: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 200 evet |
| 9. DELETE /entegrasyon/siparis/1034: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| koşu boyunca işlem günlüğü satırı = başarılı istek sayısı (D) | ✅ | 4 satır, 4 başarılı istek |
| son istekten sonra gecikmeli veri yazımı yok | ✅ |  |
| istekler sırasında şema günlüğünde `Durdur` yok (E) | ✅ | 0 olay |

## Bilinçli ve doğal farklar (kurala göre dışlanan)

- 1. POST /entegrasyon/siparis: `Verim_1.CARIKART` 4 `SatirVerNo`: her zaman
- 1. POST /entegrasyon/siparis: `Verim_1.SIPARIS` 1033 `SAAT`: her zaman
- 1. POST /entegrasyon/siparis: `Verim_1.SIPARIS` 1033 `Siparis_UUID`: her zaman
- 1. POST /entegrasyon/siparis: `Verim_1.SIPARISDT` 9 `Siparis_UUID`: her zaman
- 1. POST /entegrasyon/siparis: `Verim_1.SIPARISDT` 9 `SiparisDT_UUID`: her zaman
- 1. POST /entegrasyon/siparis: `Verim_1.STOKKART` 1 `SatirVerNo`: her zaman
- 1. POST /entegrasyon/siparis: `Verim_1.TABLODEGKISI` 2441 `EKLEMESAATI`: her zaman
- 6. POST /entegrasyon/siparis/1033/siparise-donustur: `Verim_1.STOKKART` 1 `SatirVerNo`: her zaman
- 8. POST /entegrasyon/siparis: `Verim_1.CARIKART` 4 `SatirVerNo`: her zaman
- 8. POST /entegrasyon/siparis: `Verim_1.SIPARIS` 1034 `SAAT`: her zaman
- 8. POST /entegrasyon/siparis: `Verim_1.SIPARIS` 1034 `Siparis_UUID`: her zaman
- 8. POST /entegrasyon/siparis: `Verim_1.SIPARISDT` 10 `Siparis_UUID`: her zaman
- 8. POST /entegrasyon/siparis: `Verim_1.SIPARISDT` 10 `SiparisDT_UUID`: her zaman
- 8. POST /entegrasyon/siparis: `Verim_1.STOKKART` 1 `SatirVerNo`: her zaman
- 8. POST /entegrasyon/siparis: `Verim_1.TABLODEGKISI` 2442 `EKLEMESAATI`: her zaman
- 9. DELETE /entegrasyon/siparis/1034: `Verim_1.SILINEN` 1299 `Saat`: her zaman
- 9. DELETE /entegrasyon/siparis/1034: `Verim_1.SIPARIS_DEL` 1034 `SAAT`: her zaman
- 9. DELETE /entegrasyon/siparis/1034: `Verim_1.STOKKART` 1 `SatirVerNo`: her zaman

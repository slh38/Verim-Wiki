# Eşitlik testi: fisduzen-1

- Zaman: 2026-12-14 14:18
- Sonuç: **ERP = API = Günlük (açıklanmamış fark yok)**
- Bilinçli/doğal farklar: 11

## A. ERP = API (adım adım veri farkı)

| Tablo | Durum | API (+ekle −sil ~değiş) | Fark |
|---|---|---|---|
| **6. PUT /entegrasyon/stok/fis/38 ↔ ERP adım 1** | | | |
| `Verim_1.STOKFISI` | ✅ | +0 -0 ~1 |  |
| `Verim_1.STOKFISIDT` | ✅ | +0 -0 ~2 |  |
| `Verim_1.STOKKART` | ✅ | +0 -0 ~2 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +0 -0 ~1 |  |
| **8. DELETE /entegrasyon/stok/fis/39 ↔ ERP adım 2** | | | |
| `Verim_1.DEGISENSATIR` | ✅ | +2 -0 ~0 |  |
| `Verim_1.SILINEN` | ✅ | +1 -0 ~0 |  |
| `Verim_1.STOKFISI` | ✅ | +0 -1 ~0 |  |
| `Verim_1.STOKFISIDT` | ✅ | +0 -2 ~0 |  |
| `Verim_1.STOKFISIDT_DEL` | ✅ | +2 -0 ~0 |  |
| `Verim_1.STOKFISI_DEL` | ✅ | +1 -0 ~0 |  |
| `Verim_1.STOKKART` | ✅ | +0 -0 ~2 |  |
| **9. PUT /entegrasyon/stok/fis/30 ↔ ERP adım 3** | | | |
| `Verim_1.STOKFISI` | ✅ | +0 -0 ~1 |  |
| `Verim_1.STOKFISIDT` | ✅ | +0 -0 ~1 |  |
| `Verim_1.STOKKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +0 -0 ~1 |  |

## B–E. Günlük, başarısızlık, tekrar, şema

| Kontrol | Durum | Ayrıntı |
|---|---|---|
| 1. PUT /entegrasyon/stok/fis/38: HTTP 403 | ✅ | 403 |
| 1. PUT /entegrasyon/stok/fis/38: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 1. PUT /entegrasyon/stok/fis/38: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 2. PUT /entegrasyon/stok/fis/999999: HTTP 404 | ✅ | 404 |
| 2. PUT /entegrasyon/stok/fis/999999: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 2. PUT /entegrasyon/stok/fis/999999: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(404, 'Reddedildi')] |
| 3. PUT /entegrasyon/stok/fis/37: HTTP 400 | ✅ | 400 |
| 3. PUT /entegrasyon/stok/fis/37: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 3. PUT /entegrasyon/stok/fis/37: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 4. DELETE /entegrasyon/stok/fis/37: HTTP 400 | ✅ | 400 |
| 4. DELETE /entegrasyon/stok/fis/37: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 4. DELETE /entegrasyon/stok/fis/37: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 5. PUT /entegrasyon/stok/fis/38: HTTP 400 | ✅ | 400 |
| 5. PUT /entegrasyon/stok/fis/38: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 5. PUT /entegrasyon/stok/fis/38: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 6. PUT /entegrasyon/stok/fis/38: HTTP 200 | ✅ | 200 |
| 6. PUT /entegrasyon/stok/fis/38: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 6. PUT /entegrasyon/stok/fis/38: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-fisduzen-1-20261214141752-6 |
| 6. PUT /entegrasyon/stok/fis/38: işlem adı StokFisDuzenle | ✅ | StokFisDuzenle |
| 6. PUT /entegrasyon/stok/fis/38: şema sürümü kayıtlı (E) | ✅ | f393527b7e97 |
| 6. PUT /entegrasyon/stok/fis/38: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 6. PUT /entegrasyon/stok/fis/38: beklenen tablolar günlükte (STOKFISI, STOKFISIDT) | ✅ |  |
| 6. PUT /entegrasyon/stok/fis/38: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 6. PUT /entegrasyon/stok/fis/38: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 200 evet |
| 6. PUT /entegrasyon/stok/fis/38: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 7. DELETE /entegrasyon/stok/fis/39: HTTP 403 | ✅ | 403 |
| 7. DELETE /entegrasyon/stok/fis/39: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 7. DELETE /entegrasyon/stok/fis/39: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 8. DELETE /entegrasyon/stok/fis/39: HTTP 200 | ✅ | 200 |
| 8. DELETE /entegrasyon/stok/fis/39: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 8. DELETE /entegrasyon/stok/fis/39: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-fisduzen-1-20261214141752-8 |
| 8. DELETE /entegrasyon/stok/fis/39: işlem adı StokFisSil | ✅ | StokFisSil |
| 8. DELETE /entegrasyon/stok/fis/39: şema sürümü kayıtlı (E) | ✅ | 7caf67c487d8 |
| 8. DELETE /entegrasyon/stok/fis/39: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 8. DELETE /entegrasyon/stok/fis/39: beklenen tablolar günlükte (STOKFISI, STOKFISIDT) | ✅ |  |
| 8. DELETE /entegrasyon/stok/fis/39: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 8. DELETE /entegrasyon/stok/fis/39: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 200 evet |
| 8. DELETE /entegrasyon/stok/fis/39: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 9. PUT /entegrasyon/stok/fis/30: HTTP 200 | ✅ | 200 |
| 9. PUT /entegrasyon/stok/fis/30: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 9. PUT /entegrasyon/stok/fis/30: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-fisduzen-1-20261214141752-9 |
| 9. PUT /entegrasyon/stok/fis/30: işlem adı StokFisDuzenle | ✅ | StokFisDuzenle |
| 9. PUT /entegrasyon/stok/fis/30: şema sürümü kayıtlı (E) | ✅ | f393527b7e97 |
| 9. PUT /entegrasyon/stok/fis/30: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 9. PUT /entegrasyon/stok/fis/30: beklenen tablolar günlükte (STOKFISI, STOKFISIDT) | ✅ |  |
| 9. PUT /entegrasyon/stok/fis/30: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 9. PUT /entegrasyon/stok/fis/30: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 200 evet |
| 9. PUT /entegrasyon/stok/fis/30: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 10. DELETE /entegrasyon/stok/fis/39: HTTP 404 | ✅ | 404 |
| 10. DELETE /entegrasyon/stok/fis/39: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 10. DELETE /entegrasyon/stok/fis/39: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(404, 'Reddedildi')] |
| koşu boyunca işlem günlüğü satırı = başarılı istek sayısı (D) | ✅ | 3 satır, 3 başarılı istek |
| son istekten sonra gecikmeli veri yazımı yok | ✅ |  |
| istekler sırasında şema günlüğünde `Durdur` yok (E) | ✅ | 0 olay |

## Bilinçli ve doğal farklar (kurala göre dışlanan)

- 6. PUT /entegrasyon/stok/fis/38: `Verim_1.STOKKART` 4 `SatirVerNo`: her zaman
- 6. PUT /entegrasyon/stok/fis/38: `Verim_1.STOKKART` 5 `SatirVerNo`: her zaman
- 6. PUT /entegrasyon/stok/fis/38: `Verim_1.TABLODEGKISI` 2464 `DEGISTIRMESAATI`: her zaman
- 8. DELETE /entegrasyon/stok/fis/39: `Verim_1.SILINEN` 1303 `Saat`: her zaman
- 8. DELETE /entegrasyon/stok/fis/39: `Verim_1.STOKFISIDT_DEL` 41 `DeleteDateTime`: her zaman
- 8. DELETE /entegrasyon/stok/fis/39: `Verim_1.STOKFISIDT_DEL` 42 `DeleteDateTime`: her zaman
- 8. DELETE /entegrasyon/stok/fis/39: `Verim_1.STOKFISI_DEL` 39 `DeleteDateTime`: her zaman
- 8. DELETE /entegrasyon/stok/fis/39: `Verim_1.STOKKART` 4 `SatirVerNo`: her zaman
- 8. DELETE /entegrasyon/stok/fis/39: `Verim_1.STOKKART` 5 `SatirVerNo`: her zaman
- 9. PUT /entegrasyon/stok/fis/30: `Verim_1.STOKKART` 4 `SatirVerNo`: her zaman
- 9. PUT /entegrasyon/stok/fis/30: `Verim_1.TABLODEGKISI` 2371 `DEGISTIRMESAATI`: her zaman

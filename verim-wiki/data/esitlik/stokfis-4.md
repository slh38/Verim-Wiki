# Eşitlik testi: stokfis-4

- Zaman: 2026-12-14 17:11
- Sonuç: **ERP = API = Günlük (açıklanmamış fark yok)**
- Bilinçli/doğal farklar: 18

## A. ERP = API (adım adım veri farkı)

| Tablo | Durum | API (+ekle −sil ~değiş) | Fark |
|---|---|---|---|
| **7. POST /entegrasyon/stok/fis ↔ ERP adım 1** | | | |
| `Verim_1.STOKFISI` | ✅ | +1 -0 ~0 |  |
| `Verim_1.STOKFISIDT` | ✅ | +2 -0 ~0 |  |
| `Verim_1.STOKKART` | ✅ | +0 -0 ~2 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +1 -0 ~0 |  |
| **8. POST /entegrasyon/stok/fis ↔ ERP adım 2** | | | |
| `Verim_1.STOKFISI` | ✅ | +1 -0 ~0 |  |
| `Verim_1.STOKFISIDT` | ✅ | +2 -0 ~0 |  |
| `Verim_1.STOKKART` | ✅ | +0 -0 ~2 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +1 -0 ~0 |  |

## B–E. Günlük, başarısızlık, tekrar, şema

| Kontrol | Durum | Ayrıntı |
|---|---|---|
| 1. POST /entegrasyon/stok/fis: HTTP 403 | ✅ | 403 |
| 1. POST /entegrasyon/stok/fis: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 1. POST /entegrasyon/stok/fis: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 2. POST /entegrasyon/stok/fis: HTTP 400 | ✅ | 400 |
| 2. POST /entegrasyon/stok/fis: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 2. POST /entegrasyon/stok/fis: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 3. POST /entegrasyon/stok/fis: HTTP 403 | ✅ | 403 |
| 3. POST /entegrasyon/stok/fis: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 3. POST /entegrasyon/stok/fis: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 4. POST /entegrasyon/stok/fis: HTTP 404 | ✅ | 404 |
| 4. POST /entegrasyon/stok/fis: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 4. POST /entegrasyon/stok/fis: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(404, 'Reddedildi')] |
| 5. POST /entegrasyon/stok/fis: HTTP 400 | ✅ | 400 |
| 5. POST /entegrasyon/stok/fis: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 5. POST /entegrasyon/stok/fis: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 6. POST /entegrasyon/stok/fis: HTTP 400 | ✅ | 400 |
| 6. POST /entegrasyon/stok/fis: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 6. POST /entegrasyon/stok/fis: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 7. POST /entegrasyon/stok/fis: HTTP 201 | ✅ | 201 |
| 7. POST /entegrasyon/stok/fis: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 7. POST /entegrasyon/stok/fis: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-stokfis-4-20261214171038-7 |
| 7. POST /entegrasyon/stok/fis: işlem adı StokFisEkle | ✅ | StokFisEkle |
| 7. POST /entegrasyon/stok/fis: şema sürümü kayıtlı (E) | ✅ | c0593d5cdbe9 |
| 7. POST /entegrasyon/stok/fis: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 7. POST /entegrasyon/stok/fis: beklenen tablolar günlükte (STOKFISI, STOKFISIDT) | ✅ |  |
| 7. POST /entegrasyon/stok/fis: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 7. POST /entegrasyon/stok/fis: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 201 evet |
| 7. POST /entegrasyon/stok/fis: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 8. POST /entegrasyon/stok/fis: HTTP 201 | ✅ | 201 |
| 8. POST /entegrasyon/stok/fis: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 8. POST /entegrasyon/stok/fis: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-stokfis-4-20261214171038-8 |
| 8. POST /entegrasyon/stok/fis: işlem adı StokFisEkle | ✅ | StokFisEkle |
| 8. POST /entegrasyon/stok/fis: şema sürümü kayıtlı (E) | ✅ | c0593d5cdbe9 |
| 8. POST /entegrasyon/stok/fis: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 8. POST /entegrasyon/stok/fis: beklenen tablolar günlükte (STOKFISI, STOKFISIDT) | ✅ |  |
| 8. POST /entegrasyon/stok/fis: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 8. POST /entegrasyon/stok/fis: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 201 evet |
| 8. POST /entegrasyon/stok/fis: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| koşu boyunca işlem günlüğü satırı = başarılı istek sayısı (D) | ✅ | 2 satır, 2 başarılı istek |
| son istekten sonra gecikmeli veri yazımı yok | ✅ |  |
| istekler sırasında şema günlüğünde `Durdur` yok (E) | ✅ | 0 olay |

## Bilinçli ve doğal farklar (kurala göre dışlanan)

- 7. POST /entegrasyon/stok/fis: `Verim_1.STOKFISI` 46 `SAAT`: her zaman
- 7. POST /entegrasyon/stok/fis: `Verim_1.STOKFISI` 46 `StokFisi_UUID`: her zaman
- 7. POST /entegrasyon/stok/fis: `Verim_1.STOKFISIDT` 53 `StokFisiDT_UUID`: her zaman
- 7. POST /entegrasyon/stok/fis: `Verim_1.STOKFISIDT` 53 `StokFisi_UUID`: her zaman
- 7. POST /entegrasyon/stok/fis: `Verim_1.STOKFISIDT` 54 `StokFisiDT_UUID`: her zaman
- 7. POST /entegrasyon/stok/fis: `Verim_1.STOKFISIDT` 54 `StokFisi_UUID`: her zaman
- 7. POST /entegrasyon/stok/fis: `Verim_1.STOKKART` 4 `SatirVerNo`: her zaman
- 7. POST /entegrasyon/stok/fis: `Verim_1.STOKKART` 5 `SatirVerNo`: her zaman
- 7. POST /entegrasyon/stok/fis: `Verim_1.TABLODEGKISI` 2480 `EKLEMESAATI`: her zaman
- 8. POST /entegrasyon/stok/fis: `Verim_1.STOKFISI` 47 `SAAT`: her zaman
- 8. POST /entegrasyon/stok/fis: `Verim_1.STOKFISI` 47 `StokFisi_UUID`: her zaman
- 8. POST /entegrasyon/stok/fis: `Verim_1.STOKFISIDT` 55 `StokFisiDT_UUID`: her zaman
- 8. POST /entegrasyon/stok/fis: `Verim_1.STOKFISIDT` 55 `StokFisi_UUID`: her zaman
- 8. POST /entegrasyon/stok/fis: `Verim_1.STOKFISIDT` 56 `StokFisiDT_UUID`: her zaman
- 8. POST /entegrasyon/stok/fis: `Verim_1.STOKFISIDT` 56 `StokFisi_UUID`: her zaman
- 8. POST /entegrasyon/stok/fis: `Verim_1.STOKKART` 4 `SatirVerNo`: her zaman
- 8. POST /entegrasyon/stok/fis: `Verim_1.STOKKART` 5 `SatirVerNo`: her zaman
- 8. POST /entegrasyon/stok/fis: `Verim_1.TABLODEGKISI` 2481 `EKLEMESAATI`: her zaman

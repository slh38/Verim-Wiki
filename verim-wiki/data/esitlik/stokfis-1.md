# Eşitlik testi: stokfis-1

- Zaman: 2026-12-14 12:54
- Sonuç: **ERP = API = Günlük (açıklanmamış fark yok)**
- Bilinçli/doğal farklar: 19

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
| 7. POST /entegrasyon/stok/fis: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-stokfis-1-20261214125342-7 |
| 7. POST /entegrasyon/stok/fis: işlem adı StokFisEkle | ✅ | StokFisEkle |
| 7. POST /entegrasyon/stok/fis: şema sürümü kayıtlı (E) | ✅ | c0593d5cdbe9 |
| 7. POST /entegrasyon/stok/fis: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 7. POST /entegrasyon/stok/fis: beklenen tablolar günlükte (STOKFISI, STOKFISIDT) | ✅ |  |
| 7. POST /entegrasyon/stok/fis: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 7. POST /entegrasyon/stok/fis: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 201 evet |
| 7. POST /entegrasyon/stok/fis: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 8. POST /entegrasyon/stok/fis: HTTP 201 | ✅ | 201 |
| 8. POST /entegrasyon/stok/fis: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 8. POST /entegrasyon/stok/fis: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-stokfis-1-20261214125342-8 |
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

- 7. POST /entegrasyon/stok/fis: `Verim_1.STOKFISI` 38 `SAAT`: her zaman
- 7. POST /entegrasyon/stok/fis: `Verim_1.STOKFISI` 38 `StokFisi_UUID`: her zaman
- 7. POST /entegrasyon/stok/fis: `Verim_1.STOKFISIDT` 39 `StokFisiDT_UUID`: her zaman
- 7. POST /entegrasyon/stok/fis: `Verim_1.STOKFISIDT` 39 `StokFisi_UUID`: her zaman
- 7. POST /entegrasyon/stok/fis: `Verim_1.STOKFISIDT` 40 `StokFisiDT_UUID`: her zaman
- 7. POST /entegrasyon/stok/fis: `Verim_1.STOKFISIDT` 40 `StokFisi_UUID`: her zaman
- 7. POST /entegrasyon/stok/fis: `Verim_1.STOKKART` 4 `SatirVerNo`: her zaman
- 7. POST /entegrasyon/stok/fis: `Verim_1.STOKKART` 5 `SatirVerNo`: her zaman
- 7. POST /entegrasyon/stok/fis: `Verim_1.TABLODEGKISI` 2464 `EKLEMESAATI`: her zaman
- 8. POST /entegrasyon/stok/fis: `Verim_1.STOKFISI` 39 `SAAT`: her zaman
- 8. POST /entegrasyon/stok/fis: `Verim_1.STOKFISI` 39 `StokFisi_UUID`: her zaman
- 8. POST /entegrasyon/stok/fis: `Verim_1.STOKFISIDT` 41 `StokFisiDT_UUID`: her zaman
- 8. POST /entegrasyon/stok/fis: `Verim_1.STOKFISIDT` 41 `StokFisi_UUID`: her zaman
- 8. POST /entegrasyon/stok/fis: `Verim_1.STOKFISIDT` 42 `SEVIYE`: program tutarlı yazmıyor: sair çıkışta bazı satırlarda -1 (demoda fiş 31–33 fiyatlı, stokfis-1'de fiyatsız satır), diğerlerinde NULL (fiş 27 fiyatsız); anlamı bilinmiyor, ürün okumaz, API yazmaz (SIPARISDT.SEVIYE ile aynı; yazma-stok.md 2.4)
- 8. POST /entegrasyon/stok/fis: `Verim_1.STOKFISIDT` 42 `StokFisiDT_UUID`: her zaman
- 8. POST /entegrasyon/stok/fis: `Verim_1.STOKFISIDT` 42 `StokFisi_UUID`: her zaman
- 8. POST /entegrasyon/stok/fis: `Verim_1.STOKKART` 4 `SatirVerNo`: her zaman
- 8. POST /entegrasyon/stok/fis: `Verim_1.STOKKART` 5 `SatirVerNo`: her zaman
- 8. POST /entegrasyon/stok/fis: `Verim_1.TABLODEGKISI` 2465 `EKLEMESAATI`: her zaman

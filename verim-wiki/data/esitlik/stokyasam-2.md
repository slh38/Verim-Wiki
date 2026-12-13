# Eşitlik testi: stokyasam-2

- Zaman: 2026-12-13 13:32
- Sonuç: **ERP = API = Günlük (açıklanmamış fark yok)**
- Bilinçli/doğal farklar: 7

## A. ERP = API (adım adım veri farkı)

| Tablo | Durum | API (+ekle −sil ~değiş) | Fark |
|---|---|---|---|
| **1. POST /entegrasyon/stok/kart ↔ ERP adım 1** | | | |
| `Verim_1.STOKKART` | ✅ | +1 -0 ~0 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +1 -0 ~0 |  |
| `Verim_1.rpr_DELETEDRECORDS` | ✅ | +0 -0 ~0 |  |
| **4. PATCH /entegrasyon/stok/kart/7 ↔ ERP adım 2** | | | |
| `Verim_1.STOKKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +0 -0 ~1 |  |
| `Verim_1.rpr_DELETEDRECORDS` | ✅ | +0 -0 ~0 |  |
| **6. DELETE /entegrasyon/stok/kart/7 ↔ ERP adım 3** | | | |
| `Verim_1.SILINEN` | ✅ | +1 -0 ~0 |  |
| `Verim_1.STOKKART` | ✅ | +0 -1 ~0 |  |
| `Verim_1.rpr_DELETEDRECORDS` | ✅ | +2 -0 ~0 |  |

## B–E. Günlük, başarısızlık, tekrar, şema

| Kontrol | Durum | Ayrıntı |
|---|---|---|
| 1. POST /entegrasyon/stok/kart: HTTP 201 | ✅ | 201 |
| 1. POST /entegrasyon/stok/kart: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 1. POST /entegrasyon/stok/kart: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-stokyasam-2-20261213132856-1 |
| 1. POST /entegrasyon/stok/kart: işlem adı StokKartEkle | ✅ | StokKartEkle |
| 1. POST /entegrasyon/stok/kart: şema sürümü kayıtlı (E) | ✅ | f2886666d600 |
| 1. POST /entegrasyon/stok/kart: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 1. POST /entegrasyon/stok/kart: beklenen tablolar günlükte (STOKKART) | ✅ |  |
| 1. POST /entegrasyon/stok/kart: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 1. POST /entegrasyon/stok/kart: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 201 evet |
| 1. POST /entegrasyon/stok/kart: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 2. POST /entegrasyon/stok/kart: HTTP 409 | ✅ | 409 |
| 2. POST /entegrasyon/stok/kart: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 2. POST /entegrasyon/stok/kart: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(409, 'Reddedildi')] |
| 3. PATCH /entegrasyon/stok/kart/7: HTTP 409 | ✅ | 409 |
| 3. PATCH /entegrasyon/stok/kart/7: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 3. PATCH /entegrasyon/stok/kart/7: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(409, 'Reddedildi')] |
| 4. PATCH /entegrasyon/stok/kart/7: HTTP 200 | ✅ | 200 |
| 4. PATCH /entegrasyon/stok/kart/7: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 4. PATCH /entegrasyon/stok/kart/7: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-stokyasam-2-20261213132856-4 |
| 4. PATCH /entegrasyon/stok/kart/7: işlem adı StokKartDuzenle | ✅ | StokKartDuzenle |
| 4. PATCH /entegrasyon/stok/kart/7: şema sürümü kayıtlı (E) | ✅ | a7e2635fc54d |
| 4. PATCH /entegrasyon/stok/kart/7: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 4. PATCH /entegrasyon/stok/kart/7: beklenen tablolar günlükte (STOKKART) | ✅ |  |
| 4. PATCH /entegrasyon/stok/kart/7: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 4. PATCH /entegrasyon/stok/kart/7: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 200 evet |
| 4. PATCH /entegrasyon/stok/kart/7: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 5. DELETE /entegrasyon/stok/kart/7: HTTP 409 | ✅ | 409 |
| 5. DELETE /entegrasyon/stok/kart/7: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 5. DELETE /entegrasyon/stok/kart/7: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(409, 'Reddedildi')] |
| 6. DELETE /entegrasyon/stok/kart/7: HTTP 204 | ✅ | 204 |
| 6. DELETE /entegrasyon/stok/kart/7: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 6. DELETE /entegrasyon/stok/kart/7: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-stokyasam-2-20261213132856-6 |
| 6. DELETE /entegrasyon/stok/kart/7: işlem adı StokKartSil | ✅ | StokKartSil |
| 6. DELETE /entegrasyon/stok/kart/7: şema sürümü kayıtlı (E) | ✅ | 3373abf5f3d6 |
| 6. DELETE /entegrasyon/stok/kart/7: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 6. DELETE /entegrasyon/stok/kart/7: beklenen tablolar günlükte (STOKKART) | ✅ |  |
| 6. DELETE /entegrasyon/stok/kart/7: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 6. DELETE /entegrasyon/stok/kart/7: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 204 evet |
| 6. DELETE /entegrasyon/stok/kart/7: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 7. DELETE /entegrasyon/stok/kart/7: HTTP 404 | ✅ | 404 |
| 7. DELETE /entegrasyon/stok/kart/7: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 7. DELETE /entegrasyon/stok/kart/7: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(404, 'Reddedildi')] |
| koşu boyunca işlem günlüğü satırı = başarılı istek sayısı (D) | ✅ | 3 satır, 3 başarılı istek |
| istekler sırasında şema günlüğünde `Durdur` yok (E) | ✅ | 0 olay |

## Bilinçli ve doğal farklar (kurala göre dışlanan)

- 1. POST /entegrasyon/stok/kart: `Verim_1.STOKKART` 7 `SatirVerNo`: her zaman
- 1. POST /entegrasyon/stok/kart: `Verim_1.TABLODEGKISI` 2419 `EKLEMESAATI`: her zaman
- 1. POST /entegrasyon/stok/kart: `Verim_1.rpr_DELETEDRECORDS` yalnız ERP'de {"DeletedRecord_ID": null, "TableNameOfDeletedRecord": "STOKKARTETIKETDEGER", "isDeletedFromWeb": false}: program her kayıtta boş etiket temizliği DELETE'i çalıştırıyor (0 satır), trigger yine iz satırı yazıyor; API bu DELETE'i yapmıyor (yazma-stok.md reçete 1 adım 7)
- 4. PATCH /entegrasyon/stok/kart/7: `Verim_1.STOKKART` 7 `SatirVerNo`: her zaman
- 4. PATCH /entegrasyon/stok/kart/7: `Verim_1.TABLODEGKISI` 2419 `DEGISTIRMESAATI`: her zaman
- 4. PATCH /entegrasyon/stok/kart/7: `Verim_1.rpr_DELETEDRECORDS` yalnız ERP'de {"DeletedRecord_ID": null, "TableNameOfDeletedRecord": "STOKKARTETIKETDEGER", "isDeletedFromWeb": false}: program her kayıtta boş etiket temizliği DELETE'i çalıştırıyor (0 satır), trigger yine iz satırı yazıyor; API bu DELETE'i yapmıyor (yazma-stok.md reçete 1 adım 7)
- 6. DELETE /entegrasyon/stok/kart/7: `Verim_1.SILINEN` 1284 `Saat`: her zaman

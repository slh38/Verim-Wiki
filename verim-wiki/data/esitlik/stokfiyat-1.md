# Eşitlik testi: stokfiyat-1

- Zaman: 2026-12-14 12:22
- Sonuç: **ERP = API = Günlük (açıklanmamış fark yok)**
- Bilinçli/doğal farklar: 23

## A. ERP = API (adım adım veri farkı)

| Tablo | Durum | API (+ekle −sil ~değiş) | Fark |
|---|---|---|---|
| **5. PUT /entegrasyon/stok/kart/4/fiyat ↔ ERP adım 1** | | | |
| `Verim_1.FIYAT` | ✅ | +0 -0 ~1 |  |
| `Verim_1.FIYAT_UPT` | ✅ | +1 -0 ~0 |  |
| `Verim_1.STOKKART` | ✅ | +0 -0 ~0 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +0 -0 ~1 |  |
| `Verim_1.rpr_DELETEDRECORDS` | ✅ | +0 -0 ~0 |  |
| **6. PUT /entegrasyon/stok/kart/5/fiyat ↔ ERP adım 2** | | | |
| `Verim_1.FIYAT` | ✅ | +2 -0 ~0 |  |
| `Verim_1.STOKKART` | ✅ | +0 -0 ~0 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +0 -0 ~1 |  |
| `Verim_1.rpr_DELETEDRECORDS` | ✅ | +0 -0 ~0 |  |
| **11. POST /entegrasyon/stok/kart/5/barkod ↔ ERP adım 3** | | | |
| `Verim_1.BARKOD` | ✅ | +1 -0 ~0 |  |
| `Verim_1.STOKKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +0 -0 ~1 |  |
| `Verim_1.rpr_DELETEDRECORDS` | ✅ | +0 -0 ~0 |  |
| **14. DELETE /entegrasyon/stok/kart/4/barkod/5 ↔ ERP adım 4** | | | |
| `Verim_1.BARKOD` | ✅ | +0 -1 ~0 |  |
| `Verim_1.SILINEN` | ✅ | +1 -0 ~0 |  |
| `Verim_1.STOKKART` | ✅ | +0 -0 ~0 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +0 -0 ~1 |  |
| `Verim_1.rpr_DELETEDRECORDS` | ✅ | +0 -0 ~0 |  |

## B–E. Günlük, başarısızlık, tekrar, şema

| Kontrol | Durum | Ayrıntı |
|---|---|---|
| 1. PUT /entegrasyon/stok/kart/4/fiyat: HTTP 403 | ✅ | 403 |
| 1. PUT /entegrasyon/stok/kart/4/fiyat: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 1. PUT /entegrasyon/stok/kart/4/fiyat: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 2. PUT /entegrasyon/stok/kart/999999/fiyat: HTTP 404 | ✅ | 404 |
| 2. PUT /entegrasyon/stok/kart/999999/fiyat: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 2. PUT /entegrasyon/stok/kart/999999/fiyat: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(404, 'Reddedildi')] |
| 3. PUT /entegrasyon/stok/kart/4/fiyat: HTTP 400 | ✅ | 400 |
| 3. PUT /entegrasyon/stok/kart/4/fiyat: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 3. PUT /entegrasyon/stok/kart/4/fiyat: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 4. PUT /entegrasyon/stok/kart/4/fiyat: HTTP 400 | ✅ | 400 |
| 4. PUT /entegrasyon/stok/kart/4/fiyat: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 4. PUT /entegrasyon/stok/kart/4/fiyat: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 5. PUT /entegrasyon/stok/kart/4/fiyat: HTTP 200 | ✅ | 200 |
| 5. PUT /entegrasyon/stok/kart/4/fiyat: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 5. PUT /entegrasyon/stok/kart/4/fiyat: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-stokfiyat-1-20261214122124-5 |
| 5. PUT /entegrasyon/stok/kart/4/fiyat: işlem adı StokFiyatYaz | ✅ | StokFiyatYaz |
| 5. PUT /entegrasyon/stok/kart/4/fiyat: şema sürümü kayıtlı (E) | ✅ | 04736cab52e4 |
| 5. PUT /entegrasyon/stok/kart/4/fiyat: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 5. PUT /entegrasyon/stok/kart/4/fiyat: beklenen tablolar günlükte (FIYAT) | ✅ |  |
| 5. PUT /entegrasyon/stok/kart/4/fiyat: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 5. PUT /entegrasyon/stok/kart/4/fiyat: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 200 evet |
| 5. PUT /entegrasyon/stok/kart/4/fiyat: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 6. PUT /entegrasyon/stok/kart/5/fiyat: HTTP 200 | ✅ | 200 |
| 6. PUT /entegrasyon/stok/kart/5/fiyat: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 6. PUT /entegrasyon/stok/kart/5/fiyat: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-stokfiyat-1-20261214122124-6 |
| 6. PUT /entegrasyon/stok/kart/5/fiyat: işlem adı StokFiyatYaz | ✅ | StokFiyatYaz |
| 6. PUT /entegrasyon/stok/kart/5/fiyat: şema sürümü kayıtlı (E) | ✅ | 04736cab52e4 |
| 6. PUT /entegrasyon/stok/kart/5/fiyat: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 6. PUT /entegrasyon/stok/kart/5/fiyat: beklenen tablolar günlükte (FIYAT) | ✅ |  |
| 6. PUT /entegrasyon/stok/kart/5/fiyat: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 6. PUT /entegrasyon/stok/kart/5/fiyat: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 200 evet |
| 6. PUT /entegrasyon/stok/kart/5/fiyat: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 7. POST /entegrasyon/stok/kart/5/barkod: HTTP 400 | ✅ | 400 |
| 7. POST /entegrasyon/stok/kart/5/barkod: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 7. POST /entegrasyon/stok/kart/5/barkod: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 8. POST /entegrasyon/stok/kart/5/barkod: HTTP 400 | ✅ | 400 |
| 8. POST /entegrasyon/stok/kart/5/barkod: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 8. POST /entegrasyon/stok/kart/5/barkod: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 9. POST /entegrasyon/stok/kart/5/barkod: HTTP 400 | ✅ | 400 |
| 9. POST /entegrasyon/stok/kart/5/barkod: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 9. POST /entegrasyon/stok/kart/5/barkod: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 10. POST /entegrasyon/stok/kart/5/barkod: HTTP 409 | ✅ | 409 |
| 10. POST /entegrasyon/stok/kart/5/barkod: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 10. POST /entegrasyon/stok/kart/5/barkod: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(409, 'Reddedildi')] |
| 11. POST /entegrasyon/stok/kart/5/barkod: HTTP 201 | ✅ | 201 |
| 11. POST /entegrasyon/stok/kart/5/barkod: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 11. POST /entegrasyon/stok/kart/5/barkod: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-stokfiyat-1-20261214122124-11 |
| 11. POST /entegrasyon/stok/kart/5/barkod: işlem adı StokBarkodEkle | ✅ | StokBarkodEkle |
| 11. POST /entegrasyon/stok/kart/5/barkod: şema sürümü kayıtlı (E) | ✅ | d601b20852f7 |
| 11. POST /entegrasyon/stok/kart/5/barkod: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 11. POST /entegrasyon/stok/kart/5/barkod: beklenen tablolar günlükte (STOKKART, BARKOD) | ✅ |  |
| 11. POST /entegrasyon/stok/kart/5/barkod: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 11. POST /entegrasyon/stok/kart/5/barkod: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 201 evet |
| 11. POST /entegrasyon/stok/kart/5/barkod: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 12. POST /entegrasyon/stok/kart/4/barkod: HTTP 409 | ✅ | 409 |
| 12. POST /entegrasyon/stok/kart/4/barkod: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 12. POST /entegrasyon/stok/kart/4/barkod: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(409, 'Reddedildi')] |
| 13. DELETE /entegrasyon/stok/kart/5/barkod/6: HTTP 404 | ✅ | 404 |
| 13. DELETE /entegrasyon/stok/kart/5/barkod/6: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 13. DELETE /entegrasyon/stok/kart/5/barkod/6: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(404, 'Reddedildi')] |
| 14. DELETE /entegrasyon/stok/kart/4/barkod/5: HTTP 200 | ✅ | 200 |
| 14. DELETE /entegrasyon/stok/kart/4/barkod/5: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 14. DELETE /entegrasyon/stok/kart/4/barkod/5: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-stokfiyat-1-20261214122124-14 |
| 14. DELETE /entegrasyon/stok/kart/4/barkod/5: işlem adı StokBarkodSil | ✅ | StokBarkodSil |
| 14. DELETE /entegrasyon/stok/kart/4/barkod/5: şema sürümü kayıtlı (E) | ✅ | 1911d9125a25 |
| 14. DELETE /entegrasyon/stok/kart/4/barkod/5: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 14. DELETE /entegrasyon/stok/kart/4/barkod/5: beklenen tablolar günlükte (BARKOD) | ✅ |  |
| 14. DELETE /entegrasyon/stok/kart/4/barkod/5: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 14. DELETE /entegrasyon/stok/kart/4/barkod/5: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 200 evet |
| 14. DELETE /entegrasyon/stok/kart/4/barkod/5: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| koşu boyunca işlem günlüğü satırı = başarılı istek sayısı (D) | ✅ | 4 satır, 4 başarılı istek |
| son istekten sonra gecikmeli veri yazımı yok | ✅ |  |
| istekler sırasında şema günlüğünde `Durdur` yok (E) | ✅ | 0 olay |

## Bilinçli ve doğal farklar (kurala göre dışlanan)

- 5. PUT /entegrasyon/stok/kart/4/fiyat: `Verim_1.FIYAT` 1017 `DegismeZamani`: program fiyatın ekranda girildiği istemci saatini yazar; API kayıt anını (saniye) yazar (yazma-stok.md 10, 2.3)
- 5. PUT /entegrasyon/stok/kart/4/fiyat: `Verim_1.FIYAT` 1017 `SatirVerNo`: her zaman
- 5. PUT /entegrasyon/stok/kart/4/fiyat: `Verim_1.FIYAT_UPT` 2 `UpdateZamani`: TGR_FIYAT_After_Update sunucu saati (her yazımda farklı)
- 5. PUT /entegrasyon/stok/kart/4/fiyat: `Verim_1.STOKKART` 4 `ENVANTEREDERI`: program her kayıtta yeniden yazıyor; API dokunmuyor (yazma-stok.md, varsayılan karar)
- 5. PUT /entegrasyon/stok/kart/4/fiyat: `Verim_1.STOKKART` 4 `SatirVerNo`: her zaman
- 5. PUT /entegrasyon/stok/kart/4/fiyat: `Verim_1.TABLODEGKISI` 2365 `DEGISTIRMESAATI`: her zaman
- 5. PUT /entegrasyon/stok/kart/4/fiyat: `Verim_1.rpr_DELETEDRECORDS` yalnız ERP'de {"DeletedRecord_ID": null, "TableNameOfDeletedRecord": "STOKKARTETIKETDEGER", "isDeletedFromWeb": false}: program her kayıtta boş etiket temizliği DELETE'i çalıştırıyor (0 satır), trigger yine iz satırı yazıyor; API bu DELETE'i yapmıyor (yazma-stok.md reçete 1 adım 7)
- 6. PUT /entegrasyon/stok/kart/5/fiyat: `Verim_1.FIYAT` 1019 `DegismeZamani`: program fiyatın ekranda girildiği istemci saatini yazar; API kayıt anını (saniye) yazar (yazma-stok.md 10, 2.3)
- 6. PUT /entegrasyon/stok/kart/5/fiyat: `Verim_1.FIYAT` 1019 `SatirVerNo`: her zaman
- 6. PUT /entegrasyon/stok/kart/5/fiyat: `Verim_1.FIYAT` 1020 `DegismeZamani`: program fiyatın ekranda girildiği istemci saatini yazar; API kayıt anını (saniye) yazar (yazma-stok.md 10, 2.3)
- 6. PUT /entegrasyon/stok/kart/5/fiyat: `Verim_1.FIYAT` 1020 `SatirVerNo`: her zaman
- 6. PUT /entegrasyon/stok/kart/5/fiyat: `Verim_1.STOKKART` 5 `SatirVerNo`: her zaman
- 6. PUT /entegrasyon/stok/kart/5/fiyat: `Verim_1.TABLODEGKISI` 2417 `DEGISTIRMESAATI`: her zaman
- 6. PUT /entegrasyon/stok/kart/5/fiyat: `Verim_1.rpr_DELETEDRECORDS` yalnız ERP'de {"DeletedRecord_ID": null, "TableNameOfDeletedRecord": "STOKKARTETIKETDEGER", "isDeletedFromWeb": false}: program her kayıtta boş etiket temizliği DELETE'i çalıştırıyor (0 satır), trigger yine iz satırı yazıyor; API bu DELETE'i yapmıyor (yazma-stok.md reçete 1 adım 7)
- 11. POST /entegrasyon/stok/kart/5/barkod: `Verim_1.BARKOD` 8 `DegismeZamani`: program barkodun ekranda girildiği istemci saatini yazar; API kayıt anını (saniye) yazar (yazma-stok.md 11, 2.3)
- 11. POST /entegrasyon/stok/kart/5/barkod: `Verim_1.BARKOD` 8 `SatirVerNo`: her zaman
- 11. POST /entegrasyon/stok/kart/5/barkod: `Verim_1.STOKKART` 5 `SatirVerNo`: her zaman
- 11. POST /entegrasyon/stok/kart/5/barkod: `Verim_1.TABLODEGKISI` 2417 `DEGISTIRMESAATI`: her zaman
- 11. POST /entegrasyon/stok/kart/5/barkod: `Verim_1.rpr_DELETEDRECORDS` yalnız ERP'de {"DeletedRecord_ID": null, "TableNameOfDeletedRecord": "STOKKARTETIKETDEGER", "isDeletedFromWeb": false}: program her kayıtta boş etiket temizliği DELETE'i çalıştırıyor (0 satır), trigger yine iz satırı yazıyor; API bu DELETE'i yapmıyor (yazma-stok.md reçete 1 adım 7)
- 14. DELETE /entegrasyon/stok/kart/4/barkod/5: `Verim_1.SILINEN` 1302 `Saat`: her zaman
- 14. DELETE /entegrasyon/stok/kart/4/barkod/5: `Verim_1.STOKKART` 4 `SatirVerNo`: her zaman
- 14. DELETE /entegrasyon/stok/kart/4/barkod/5: `Verim_1.TABLODEGKISI` 2365 `DEGISTIRMESAATI`: her zaman
- 14. DELETE /entegrasyon/stok/kart/4/barkod/5: `Verim_1.rpr_DELETEDRECORDS` yalnız ERP'de {"DeletedRecord_ID": null, "TableNameOfDeletedRecord": "STOKKARTETIKETDEGER", "isDeletedFromWeb": false}: program her kayıtta boş etiket temizliği DELETE'i çalıştırıyor (0 satır), trigger yine iz satırı yazıyor; API bu DELETE'i yapmıyor (yazma-stok.md reçete 1 adım 7)

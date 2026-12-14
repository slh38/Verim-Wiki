# Eşitlik testi: sayim-1

- Zaman: 2026-12-14 14:53
- Sonuç: **ERP = API = Günlük (açıklanmamış fark yok)**
- Bilinçli/doğal farklar: 31

## A. ERP = API (adım adım veri farkı)

| Tablo | Durum | API (+ekle −sil ~değiş) | Fark |
|---|---|---|---|
| **5. POST /entegrasyon/stok/sayim ↔ ERP adım 1** | | | |
| `Verim_1.DEPOSAY` | ✅ | +1 -0 ~0 |  |
| `Verim_1.DEPOSAYDT` | ✅ | +2 -0 ~0 |  |
| **7. POST /entegrasyon/stok/sayim/5/aktar ↔ ERP adım 2** | | | |
| `Verim_1.DEPOSAY` | ✅ | +0 -0 ~1 |  |
| `Verim_1.STOKFISI` | ✅ | +1 -0 ~0 |  |
| `Verim_1.STOKFISIDT` | ✅ | +2 -0 ~0 |  |
| `Verim_1.STOKKART` | ✅ | +0 -0 ~2 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +1 -0 ~0 |  |
| **10. DELETE /entegrasyon/stok/fis/40 ↔ ERP adım 3** | | | |
| `Verim_1.DEGISENSATIR` | ✅ | +2 -0 ~0 |  |
| `Verim_1.DEPOSAY` | ✅ | +0 -0 ~1 |  |
| `Verim_1.SILINEN` | ✅ | +1 -0 ~0 |  |
| `Verim_1.STOKFISI` | ✅ | +0 -1 ~0 |  |
| `Verim_1.STOKFISIDT` | ✅ | +0 -2 ~0 |  |
| `Verim_1.STOKFISIDT_DEL` | ✅ | +2 -0 ~0 |  |
| `Verim_1.STOKFISI_DEL` | ✅ | +1 -0 ~0 |  |
| `Verim_1.STOKKART` | ✅ | +0 -0 ~2 |  |
| **12. DELETE /entegrasyon/stok/sayim/5 ↔ ERP adım 4** | | | |
| `Verim_1.DEPOSAY` | ✅ | +0 -1 ~0 |  |
| `Verim_1.DEPOSAYDT` | ✅ | +0 -2 ~0 |  |
| `Verim_1.SILINEN` | ✅ | +1 -0 ~0 |  |
| **15. POST /entegrasyon/stok/transfer ↔ ERP adım 5** | | | |
| `Verim_1.STOKFISI` | ✅ | +1 -0 ~0 |  |
| `Verim_1.STOKFISIDT` | ✅ | +2 -0 ~0 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +1 -0 ~0 |  |
| **17. DELETE /entegrasyon/stok/fis/41 ↔ ERP adım 6** | | | |
| `Verim_1.DEGISENSATIR` | ✅ | +4 -0 ~0 |  |
| `Verim_1.SILINEN` | ✅ | +1 -0 ~0 |  |
| `Verim_1.STOKFISI` | ✅ | +0 -1 ~0 |  |
| `Verim_1.STOKFISIDT` | ✅ | +0 -2 ~0 |  |
| `Verim_1.STOKFISIDT_DEL` | ✅ | +2 -0 ~0 |  |
| `Verim_1.STOKFISI_DEL` | ✅ | +1 -0 ~0 |  |

## B–E. Günlük, başarısızlık, tekrar, şema

| Kontrol | Durum | Ayrıntı |
|---|---|---|
| 1. POST /entegrasyon/stok/sayim: HTTP 403 | ✅ | 403 |
| 1. POST /entegrasyon/stok/sayim: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 1. POST /entegrasyon/stok/sayim: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 2. POST /entegrasyon/stok/sayim: HTTP 400 | ✅ | 400 |
| 2. POST /entegrasyon/stok/sayim: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 2. POST /entegrasyon/stok/sayim: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 3. POST /entegrasyon/stok/sayim: HTTP 400 | ✅ | 400 |
| 3. POST /entegrasyon/stok/sayim: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 3. POST /entegrasyon/stok/sayim: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 4. POST /entegrasyon/stok/sayim: HTTP 403 | ✅ | 403 |
| 4. POST /entegrasyon/stok/sayim: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 4. POST /entegrasyon/stok/sayim: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 5. POST /entegrasyon/stok/sayim: HTTP 201 | ✅ | 201 |
| 5. POST /entegrasyon/stok/sayim: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 5. POST /entegrasyon/stok/sayim: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-sayim-1-20261214145208-5 |
| 5. POST /entegrasyon/stok/sayim: işlem adı StokSayimEkle | ✅ | StokSayimEkle |
| 5. POST /entegrasyon/stok/sayim: şema sürümü kayıtlı (E) | ✅ | 7426973c843d |
| 5. POST /entegrasyon/stok/sayim: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 5. POST /entegrasyon/stok/sayim: beklenen tablolar günlükte (DEPOSAY, DEPOSAYDT) | ✅ |  |
| 5. POST /entegrasyon/stok/sayim: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 5. POST /entegrasyon/stok/sayim: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 201 evet |
| 5. POST /entegrasyon/stok/sayim: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 6. POST /entegrasyon/stok/sayim/5/aktar: HTTP 403 | ✅ | 403 |
| 6. POST /entegrasyon/stok/sayim/5/aktar: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 6. POST /entegrasyon/stok/sayim/5/aktar: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 7. POST /entegrasyon/stok/sayim/5/aktar: HTTP 201 | ✅ | 201 |
| 7. POST /entegrasyon/stok/sayim/5/aktar: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 7. POST /entegrasyon/stok/sayim/5/aktar: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-sayim-1-20261214145208-7 |
| 7. POST /entegrasyon/stok/sayim/5/aktar: işlem adı StokSayimAktar | ✅ | StokSayimAktar |
| 7. POST /entegrasyon/stok/sayim/5/aktar: şema sürümü kayıtlı (E) | ✅ | 1362560a0dd4 |
| 7. POST /entegrasyon/stok/sayim/5/aktar: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 7. POST /entegrasyon/stok/sayim/5/aktar: beklenen tablolar günlükte (STOKFISI, STOKFISIDT, DEPOSAY) | ✅ |  |
| 7. POST /entegrasyon/stok/sayim/5/aktar: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 7. POST /entegrasyon/stok/sayim/5/aktar: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 201 evet |
| 7. POST /entegrasyon/stok/sayim/5/aktar: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 8. POST /entegrasyon/stok/sayim/5/aktar: HTTP 409 | ✅ | 409 |
| 8. POST /entegrasyon/stok/sayim/5/aktar: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 8. POST /entegrasyon/stok/sayim/5/aktar: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(409, 'Reddedildi')] |
| 9. DELETE /entegrasyon/stok/sayim/5: HTTP 409 | ✅ | 409 |
| 9. DELETE /entegrasyon/stok/sayim/5: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 9. DELETE /entegrasyon/stok/sayim/5: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(409, 'Reddedildi')] |
| 10. DELETE /entegrasyon/stok/fis/40: HTTP 200 | ✅ | 200 |
| 10. DELETE /entegrasyon/stok/fis/40: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 10. DELETE /entegrasyon/stok/fis/40: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-sayim-1-20261214145208-10 |
| 10. DELETE /entegrasyon/stok/fis/40: işlem adı StokFisSil | ✅ | StokFisSil |
| 10. DELETE /entegrasyon/stok/fis/40: şema sürümü kayıtlı (E) | ✅ | 7caf67c487d8 |
| 10. DELETE /entegrasyon/stok/fis/40: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 10. DELETE /entegrasyon/stok/fis/40: beklenen tablolar günlükte (STOKFISI, STOKFISIDT, DEPOSAY) | ✅ |  |
| 10. DELETE /entegrasyon/stok/fis/40: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 10. DELETE /entegrasyon/stok/fis/40: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 200 evet |
| 10. DELETE /entegrasyon/stok/fis/40: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 11. DELETE /entegrasyon/stok/sayim/5: HTTP 403 | ✅ | 403 |
| 11. DELETE /entegrasyon/stok/sayim/5: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 11. DELETE /entegrasyon/stok/sayim/5: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 12. DELETE /entegrasyon/stok/sayim/5: HTTP 200 | ✅ | 200 |
| 12. DELETE /entegrasyon/stok/sayim/5: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 12. DELETE /entegrasyon/stok/sayim/5: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-sayim-1-20261214145208-12 |
| 12. DELETE /entegrasyon/stok/sayim/5: işlem adı StokSayimSil | ✅ | StokSayimSil |
| 12. DELETE /entegrasyon/stok/sayim/5: şema sürümü kayıtlı (E) | ✅ | 4e123b884a6d |
| 12. DELETE /entegrasyon/stok/sayim/5: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 12. DELETE /entegrasyon/stok/sayim/5: beklenen tablolar günlükte (DEPOSAY, DEPOSAYDT) | ✅ |  |
| 12. DELETE /entegrasyon/stok/sayim/5: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 12. DELETE /entegrasyon/stok/sayim/5: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 200 evet |
| 12. DELETE /entegrasyon/stok/sayim/5: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 13. POST /entegrasyon/stok/transfer: HTTP 400 | ✅ | 400 |
| 13. POST /entegrasyon/stok/transfer: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 13. POST /entegrasyon/stok/transfer: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 14. POST /entegrasyon/stok/transfer: HTTP 403 | ✅ | 403 |
| 14. POST /entegrasyon/stok/transfer: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 14. POST /entegrasyon/stok/transfer: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 15. POST /entegrasyon/stok/transfer: HTTP 201 | ✅ | 201 |
| 15. POST /entegrasyon/stok/transfer: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 15. POST /entegrasyon/stok/transfer: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-sayim-1-20261214145208-15 |
| 15. POST /entegrasyon/stok/transfer: işlem adı StokTransferEkle | ✅ | StokTransferEkle |
| 15. POST /entegrasyon/stok/transfer: şema sürümü kayıtlı (E) | ✅ | 238eebf0b29b |
| 15. POST /entegrasyon/stok/transfer: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 15. POST /entegrasyon/stok/transfer: beklenen tablolar günlükte (STOKFISI, STOKFISIDT) | ✅ |  |
| 15. POST /entegrasyon/stok/transfer: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 15. POST /entegrasyon/stok/transfer: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 201 evet |
| 15. POST /entegrasyon/stok/transfer: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 16. DELETE /entegrasyon/stok/fis/41: HTTP 403 | ✅ | 403 |
| 16. DELETE /entegrasyon/stok/fis/41: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 16. DELETE /entegrasyon/stok/fis/41: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 17. DELETE /entegrasyon/stok/fis/41: HTTP 200 | ✅ | 200 |
| 17. DELETE /entegrasyon/stok/fis/41: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 17. DELETE /entegrasyon/stok/fis/41: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-sayim-1-20261214145208-17 |
| 17. DELETE /entegrasyon/stok/fis/41: işlem adı StokFisSil | ✅ | StokFisSil |
| 17. DELETE /entegrasyon/stok/fis/41: şema sürümü kayıtlı (E) | ✅ | 7caf67c487d8 |
| 17. DELETE /entegrasyon/stok/fis/41: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 17. DELETE /entegrasyon/stok/fis/41: beklenen tablolar günlükte (STOKFISI, STOKFISIDT) | ✅ |  |
| 17. DELETE /entegrasyon/stok/fis/41: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 17. DELETE /entegrasyon/stok/fis/41: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 200 evet |
| 17. DELETE /entegrasyon/stok/fis/41: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 18. DELETE /entegrasyon/stok/sayim/5: HTTP 404 | ✅ | 404 |
| 18. DELETE /entegrasyon/stok/sayim/5: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 18. DELETE /entegrasyon/stok/sayim/5: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(404, 'Reddedildi')] |
| koşu boyunca işlem günlüğü satırı = başarılı istek sayısı (D) | ✅ | 6 satır, 6 başarılı istek |
| son istekten sonra gecikmeli veri yazımı yok | ✅ |  |
| istekler sırasında şema günlüğünde `Durdur` yok (E) | ✅ | 0 olay |

## Bilinçli ve doğal farklar (kurala göre dışlanan)

- 7. POST /entegrasyon/stok/sayim/5/aktar: `Verim_1.STOKFISI` 40 `SAAT`: her zaman
- 7. POST /entegrasyon/stok/sayim/5/aktar: `Verim_1.STOKFISI` 40 `StokFisi_UUID`: her zaman
- 7. POST /entegrasyon/stok/sayim/5/aktar: `Verim_1.STOKFISIDT` 43 `StokFisiDT_UUID`: her zaman
- 7. POST /entegrasyon/stok/sayim/5/aktar: `Verim_1.STOKFISIDT` 43 `StokFisi_UUID`: her zaman
- 7. POST /entegrasyon/stok/sayim/5/aktar: `Verim_1.STOKFISIDT` 44 `StokFisiDT_UUID`: her zaman
- 7. POST /entegrasyon/stok/sayim/5/aktar: `Verim_1.STOKFISIDT` 44 `StokFisi_UUID`: her zaman
- 7. POST /entegrasyon/stok/sayim/5/aktar: `Verim_1.STOKKART` 4 `SatirVerNo`: her zaman
- 7. POST /entegrasyon/stok/sayim/5/aktar: `Verim_1.STOKKART` 5 `SatirVerNo`: her zaman
- 7. POST /entegrasyon/stok/sayim/5/aktar: `Verim_1.TABLODEGKISI` 2466 `EKLEMESAATI`: her zaman
- 10. DELETE /entegrasyon/stok/fis/40: `Verim_1.DEPOSAY` 5 `StokFisi_FID`: program sayım fişi silinince sayımın StokFisi_FID'ini silinen fişte bırakır (E5); API NULL yapar, sayım yeniden aktarılabilir (proje sahibi kararı 2026-12-12, yazma-stok.md 15)
- 10. DELETE /entegrasyon/stok/fis/40: `Verim_1.SILINEN` 1304 `Saat`: her zaman
- 10. DELETE /entegrasyon/stok/fis/40: `Verim_1.STOKFISIDT_DEL` 43 `DeleteDateTime`: her zaman
- 10. DELETE /entegrasyon/stok/fis/40: `Verim_1.STOKFISIDT_DEL` 44 `DeleteDateTime`: her zaman
- 10. DELETE /entegrasyon/stok/fis/40: `Verim_1.STOKFISI_DEL` 40 `SAAT`: her zaman
- 10. DELETE /entegrasyon/stok/fis/40: `Verim_1.STOKFISI_DEL` 40 `DeleteDateTime`: her zaman
- 10. DELETE /entegrasyon/stok/fis/40: `Verim_1.STOKFISI_DEL` 40 `StokFisi_UUID`: her zaman
- 10. DELETE /entegrasyon/stok/fis/40: `Verim_1.STOKKART` 4 `SatirVerNo`: her zaman
- 10. DELETE /entegrasyon/stok/fis/40: `Verim_1.STOKKART` 5 `SatirVerNo`: her zaman
- 12. DELETE /entegrasyon/stok/sayim/5: `Verim_1.SILINEN` 1305 `Saat`: her zaman
- 15. POST /entegrasyon/stok/transfer: `Verim_1.STOKFISI` 41 `SAAT`: her zaman
- 15. POST /entegrasyon/stok/transfer: `Verim_1.STOKFISI` 41 `StokFisi_UUID`: her zaman
- 15. POST /entegrasyon/stok/transfer: `Verim_1.STOKFISIDT` 45 `StokFisiDT_UUID`: her zaman
- 15. POST /entegrasyon/stok/transfer: `Verim_1.STOKFISIDT` 45 `StokFisi_UUID`: her zaman
- 15. POST /entegrasyon/stok/transfer: `Verim_1.STOKFISIDT` 46 `StokFisiDT_UUID`: her zaman
- 15. POST /entegrasyon/stok/transfer: `Verim_1.TABLODEGKISI` 2467 `EKLEMESAATI`: her zaman
- 17. DELETE /entegrasyon/stok/fis/41: `Verim_1.SILINEN` 1306 `Saat`: her zaman
- 17. DELETE /entegrasyon/stok/fis/41: `Verim_1.STOKFISIDT_DEL` 45 `DeleteDateTime`: her zaman
- 17. DELETE /entegrasyon/stok/fis/41: `Verim_1.STOKFISIDT_DEL` 46 `DeleteDateTime`: her zaman
- 17. DELETE /entegrasyon/stok/fis/41: `Verim_1.STOKFISI_DEL` 41 `SAAT`: her zaman
- 17. DELETE /entegrasyon/stok/fis/41: `Verim_1.STOKFISI_DEL` 41 `DeleteDateTime`: her zaman
- 17. DELETE /entegrasyon/stok/fis/41: `Verim_1.STOKFISI_DEL` 41 `StokFisi_UUID`: her zaman

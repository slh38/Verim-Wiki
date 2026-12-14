# Eşitlik testi: siparisfatura-4

- Zaman: 2026-12-14 17:46
- Sonuç: **ERP = API = Günlük (açıklanmamış fark yok)**
- Bilinçli/doğal farklar: 55

## A. ERP = API (adım adım veri farkı)

| Tablo | Durum | API (+ekle −sil ~değiş) | Fark |
|---|---|---|---|
| **1. POST /entegrasyon/siparis ↔ ERP adım 1** | | | |
| `Verim_1.CARIKART` | ✅ | +0 -0 ~0 |  |
| `Verim_1.SIPARIS` | ✅ | +1 -0 ~0 |  |
| `Verim_1.SIPARISDT` | ✅ | +1 -0 ~0 |  |
| `Verim_1.STOKKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +1 -0 ~0 |  |
| **7. POST /entegrasyon/fatura ↔ ERP adım 2** | | | |
| `Verim_1.CARIKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.EDITTEMP` | ✅ | +0 -0 ~0 |  |
| `Verim_1.FATURA` | ✅ | +1 -0 ~0 |  |
| `Verim_1.FATURADT` | ✅ | +1 -0 ~0 |  |
| `Verim_1.IRSALIYE` | ✅ | +1 -0 ~0 |  |
| `Verim_1.SIPARIS` | ✅ | +0 -0 ~1 |  |
| `Verim_1.SIPARISDT` | ✅ | +0 -0 ~1 |  |
| `Verim_1.STOKKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +1 -0 ~0 |  |
| **9. POST /entegrasyon/siparis ↔ ERP adım 3** | | | |
| `Verim_1.CARIKART` | ✅ | +0 -0 ~0 |  |
| `Verim_1.SIPARIS` | ✅ | +1 -0 ~0 |  |
| `Verim_1.SIPARISDT` | ✅ | +1 -0 ~0 |  |
| `Verim_1.STOKKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +1 -0 ~0 |  |
| **10. POST /entegrasyon/fatura ↔ ERP adım 4** | | | |
| `Verim_1.CARIKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.EDITTEMP` | ✅ | +0 -0 ~0 |  |
| `Verim_1.FATURA` | ✅ | +1 -0 ~0 |  |
| `Verim_1.FATURADT` | ✅ | +1 -0 ~0 |  |
| `Verim_1.IRSALIYE` | ✅ | +1 -0 ~0 |  |
| `Verim_1.SIPARISDT` | ✅ | +0 -0 ~1 |  |
| `Verim_1.STOKKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +1 -0 ~0 |  |
| **13. POST /entegrasyon/fatura ↔ ERP adım 5** | | | |
| `Verim_1.CARIKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.EDITTEMP` | ✅ | +0 -0 ~0 |  |
| `Verim_1.FATURA` | ✅ | +1 -0 ~0 |  |
| `Verim_1.FATURADT` | ✅ | +1 -0 ~0 |  |
| `Verim_1.IRSALIYE` | ✅ | +1 -0 ~0 |  |
| `Verim_1.SIPARIS` | ✅ | +0 -0 ~1 |  |
| `Verim_1.SIPARISDT` | ✅ | +0 -0 ~1 |  |
| `Verim_1.STOKKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +1 -0 ~0 |  |

## B–E. Günlük, başarısızlık, tekrar, şema

| Kontrol | Durum | Ayrıntı |
|---|---|---|
| 1. POST /entegrasyon/siparis: HTTP 201 | ✅ | 201 |
| 1. POST /entegrasyon/siparis: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 1. POST /entegrasyon/siparis: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-siparisfatura-4-20261214174541-1 |
| 1. POST /entegrasyon/siparis: işlem adı SiparisEkle | ✅ | SiparisEkle |
| 1. POST /entegrasyon/siparis: şema sürümü kayıtlı (E) | ✅ | 564d57dd708b |
| 1. POST /entegrasyon/siparis: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 1. POST /entegrasyon/siparis: beklenen tablolar günlükte (SIPARIS, SIPARISDT) | ✅ |  |
| 1. POST /entegrasyon/siparis: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 1. POST /entegrasyon/siparis: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 201 evet |
| 1. POST /entegrasyon/siparis: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 2. POST /entegrasyon/fatura: HTTP 403 | ✅ | 403 |
| 2. POST /entegrasyon/fatura: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 2. POST /entegrasyon/fatura: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 3. POST /entegrasyon/fatura: HTTP 400 | ✅ | 400 |
| 3. POST /entegrasyon/fatura: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 3. POST /entegrasyon/fatura: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 4. POST /entegrasyon/fatura: HTTP 400 | ✅ | 400 |
| 4. POST /entegrasyon/fatura: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 4. POST /entegrasyon/fatura: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 5. POST /entegrasyon/fatura: HTTP 400 | ✅ | 400 |
| 5. POST /entegrasyon/fatura: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 5. POST /entegrasyon/fatura: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 6. POST /entegrasyon/fatura: HTTP 404 | ✅ | 404 |
| 6. POST /entegrasyon/fatura: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 6. POST /entegrasyon/fatura: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(404, 'Reddedildi')] |
| 7. POST /entegrasyon/fatura: HTTP 201 | ✅ | 201 |
| 7. POST /entegrasyon/fatura: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 7. POST /entegrasyon/fatura: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-siparisfatura-4-20261214174541-7 |
| 7. POST /entegrasyon/fatura: işlem adı FaturaEkle | ✅ | FaturaEkle |
| 7. POST /entegrasyon/fatura: şema sürümü kayıtlı (E) | ✅ | ee3e5ae69b33 |
| 7. POST /entegrasyon/fatura: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 7. POST /entegrasyon/fatura: beklenen tablolar günlükte (FATURA, FATURADT) | ✅ |  |
| 7. POST /entegrasyon/fatura: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 7. POST /entegrasyon/fatura: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 201 evet |
| 7. POST /entegrasyon/fatura: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 8. POST /entegrasyon/fatura: HTTP 409 | ✅ | 409 |
| 8. POST /entegrasyon/fatura: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 8. POST /entegrasyon/fatura: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(409, 'Reddedildi')] |
| 9. POST /entegrasyon/siparis: HTTP 201 | ✅ | 201 |
| 9. POST /entegrasyon/siparis: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 9. POST /entegrasyon/siparis: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-siparisfatura-4-20261214174541-9 |
| 9. POST /entegrasyon/siparis: işlem adı SiparisEkle | ✅ | SiparisEkle |
| 9. POST /entegrasyon/siparis: şema sürümü kayıtlı (E) | ✅ | 564d57dd708b |
| 9. POST /entegrasyon/siparis: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 9. POST /entegrasyon/siparis: beklenen tablolar günlükte (SIPARIS, SIPARISDT) | ✅ |  |
| 9. POST /entegrasyon/siparis: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 9. POST /entegrasyon/siparis: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 201 evet |
| 9. POST /entegrasyon/siparis: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 10. POST /entegrasyon/fatura: HTTP 201 | ✅ | 201 |
| 10. POST /entegrasyon/fatura: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 10. POST /entegrasyon/fatura: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-siparisfatura-4-20261214174541-10 |
| 10. POST /entegrasyon/fatura: işlem adı FaturaEkle | ✅ | FaturaEkle |
| 10. POST /entegrasyon/fatura: şema sürümü kayıtlı (E) | ✅ | ee3e5ae69b33 |
| 10. POST /entegrasyon/fatura: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 10. POST /entegrasyon/fatura: beklenen tablolar günlükte (FATURA, FATURADT) | ✅ |  |
| 10. POST /entegrasyon/fatura: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 10. POST /entegrasyon/fatura: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 201 evet |
| 10. POST /entegrasyon/fatura: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 11. POST /entegrasyon/fatura: HTTP 409 | ✅ | 409 |
| 11. POST /entegrasyon/fatura: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 11. POST /entegrasyon/fatura: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(409, 'Reddedildi')] |
| 12. POST /entegrasyon/fatura: HTTP 409 | ✅ | 409 |
| 12. POST /entegrasyon/fatura: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 12. POST /entegrasyon/fatura: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(409, 'Reddedildi')] |
| 13. POST /entegrasyon/fatura: HTTP 201 | ✅ | 201 |
| 13. POST /entegrasyon/fatura: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 13. POST /entegrasyon/fatura: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-siparisfatura-4-20261214174541-13 |
| 13. POST /entegrasyon/fatura: işlem adı FaturaEkle | ✅ | FaturaEkle |
| 13. POST /entegrasyon/fatura: şema sürümü kayıtlı (E) | ✅ | ee3e5ae69b33 |
| 13. POST /entegrasyon/fatura: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 13. POST /entegrasyon/fatura: beklenen tablolar günlükte (FATURA, FATURADT) | ✅ |  |
| 13. POST /entegrasyon/fatura: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 13. POST /entegrasyon/fatura: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 201 evet |
| 13. POST /entegrasyon/fatura: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| koşu boyunca işlem günlüğü satırı = başarılı istek sayısı (D) | ✅ | 5 satır, 5 başarılı istek |
| son istekten sonra gecikmeli veri yazımı yok | ✅ |  |
| istekler sırasında şema günlüğünde `Durdur` yok (E) | ✅ | 0 olay |

## Bilinçli ve doğal farklar (kurala göre dışlanan)

- 1. POST /entegrasyon/siparis: `Verim_1.CARIKART` 4 `SatirVerNo`: her zaman
- 1. POST /entegrasyon/siparis: `Verim_1.SIPARIS` 1051 `SAAT`: her zaman
- 1. POST /entegrasyon/siparis: `Verim_1.SIPARIS` 1051 `Siparis_UUID`: her zaman
- 1. POST /entegrasyon/siparis: `Verim_1.SIPARISDT` 31 `STOKDOVIZEDERI`: formun ekran yan etkisi: fiyat girildiği andaki miktar × fiyat (miktar önce girilirse brüt tutar); ürün okumaz, API birim fiyatı (2 hane) yazar (yazma-siparis.md, siparis-1)
- 1. POST /entegrasyon/siparis: `Verim_1.SIPARISDT` 31 `Siparis_UUID`: her zaman
- 1. POST /entegrasyon/siparis: `Verim_1.SIPARISDT` 31 `SiparisDT_UUID`: her zaman
- 1. POST /entegrasyon/siparis: `Verim_1.STOKKART` 1 `SatirVerNo`: her zaman
- 1. POST /entegrasyon/siparis: `Verim_1.TABLODEGKISI` 2495 `EKLEMESAATI`: her zaman
- 7. POST /entegrasyon/fatura: `Verim_1.CARIKART` 4 `SatirVerNo`: her zaman
- 7. POST /entegrasyon/fatura: `Verim_1.EDITTEMP` yalnız ERP'de {"Belge_FID": 34, "Kullanici_FID": 1, "TabloAdi": "FATURA"}: programın belge kilidi (form açılınca yazılır); ardışık girilen faturalarda kayıttan sonra silinmeden kalabiliyor (F10 izi, kdvdahil-1, faturayuvarlama-1; fatura-1 ve satisfatura'da kalmadı, nedeni bilinmiyor). API belge kilidi tutmaz (yazma-fatura.md F10)
- 7. POST /entegrasyon/fatura: `Verim_1.FATURA` 34 `SAAT`: her zaman
- 7. POST /entegrasyon/fatura: `Verim_1.FATURA` 34 `SatirVerNo`: her zaman
- 7. POST /entegrasyon/fatura: `Verim_1.FATURA` 34 `Fatura_UUID`: her zaman
- 7. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1086 `DeleteDateTime`: her zaman
- 7. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1086 `KimlikTmp`: formun satır başına verdiği geçici negatif sayaç (oturumda artar: izde -1…-3, fatura-1'de -15…-17); API satır sırasına göre -1, -2… yazar, okunmaz (yazma-fatura.md 6.1)
- 7. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1086 `FaturaDT_UUID`: her zaman
- 7. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1086 `Fatura_UUID`: her zaman
- 7. POST /entegrasyon/fatura: `Verim_1.IRSALIYE` 1064 `SAAT`: her zaman
- 7. POST /entegrasyon/fatura: `Verim_1.IRSALIYE` 1064 `Irsaliye_UUID`: her zaman
- 7. POST /entegrasyon/fatura: `Verim_1.STOKKART` 1 `SatirVerNo`: her zaman
- 7. POST /entegrasyon/fatura: `Verim_1.TABLODEGKISI` 2496 `EKLEMESAATI`: her zaman
- 9. POST /entegrasyon/siparis: `Verim_1.CARIKART` 4 `SatirVerNo`: her zaman
- 9. POST /entegrasyon/siparis: `Verim_1.SIPARIS` 1052 `SAAT`: her zaman
- 9. POST /entegrasyon/siparis: `Verim_1.SIPARIS` 1052 `Siparis_UUID`: her zaman
- 9. POST /entegrasyon/siparis: `Verim_1.SIPARISDT` 32 `STOKDOVIZEDERI`: formun ekran yan etkisi: fiyat girildiği andaki miktar × fiyat (miktar önce girilirse brüt tutar); ürün okumaz, API birim fiyatı (2 hane) yazar (yazma-siparis.md, siparis-1)
- 9. POST /entegrasyon/siparis: `Verim_1.SIPARISDT` 32 `Siparis_UUID`: her zaman
- 9. POST /entegrasyon/siparis: `Verim_1.SIPARISDT` 32 `SiparisDT_UUID`: her zaman
- 9. POST /entegrasyon/siparis: `Verim_1.STOKKART` 4 `SatirVerNo`: her zaman
- 9. POST /entegrasyon/siparis: `Verim_1.TABLODEGKISI` 2497 `EKLEMESAATI`: her zaman
- 10. POST /entegrasyon/fatura: `Verim_1.CARIKART` 4 `SatirVerNo`: her zaman
- 10. POST /entegrasyon/fatura: `Verim_1.EDITTEMP` yalnız ERP'de {"Belge_FID": 35, "Kullanici_FID": 1, "TabloAdi": "FATURA"}: programın belge kilidi (form açılınca yazılır); ardışık girilen faturalarda kayıttan sonra silinmeden kalabiliyor (F10 izi, kdvdahil-1, faturayuvarlama-1; fatura-1 ve satisfatura'da kalmadı, nedeni bilinmiyor). API belge kilidi tutmaz (yazma-fatura.md F10)
- 10. POST /entegrasyon/fatura: `Verim_1.FATURA` 35 `SAAT`: her zaman
- 10. POST /entegrasyon/fatura: `Verim_1.FATURA` 35 `SatirVerNo`: her zaman
- 10. POST /entegrasyon/fatura: `Verim_1.FATURA` 35 `Fatura_UUID`: her zaman
- 10. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1087 `DeleteDateTime`: her zaman
- 10. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1087 `KimlikTmp`: formun satır başına verdiği geçici negatif sayaç (oturumda artar: izde -1…-3, fatura-1'de -15…-17); API satır sırasına göre -1, -2… yazar, okunmaz (yazma-fatura.md 6.1)
- 10. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1087 `FaturaDT_UUID`: her zaman
- 10. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1087 `Fatura_UUID`: her zaman
- 10. POST /entegrasyon/fatura: `Verim_1.IRSALIYE` 1065 `SAAT`: her zaman
- 10. POST /entegrasyon/fatura: `Verim_1.IRSALIYE` 1065 `Irsaliye_UUID`: her zaman
- 10. POST /entegrasyon/fatura: `Verim_1.STOKKART` 4 `SatirVerNo`: her zaman
- 10. POST /entegrasyon/fatura: `Verim_1.TABLODEGKISI` 2498 `EKLEMESAATI`: her zaman
- 13. POST /entegrasyon/fatura: `Verim_1.CARIKART` 4 `SatirVerNo`: her zaman
- 13. POST /entegrasyon/fatura: `Verim_1.EDITTEMP` yalnız ERP'de {"Belge_FID": 36, "Kullanici_FID": 1, "TabloAdi": "FATURA"}: programın belge kilidi (form açılınca yazılır); ardışık girilen faturalarda kayıttan sonra silinmeden kalabiliyor (F10 izi, kdvdahil-1, faturayuvarlama-1; fatura-1 ve satisfatura'da kalmadı, nedeni bilinmiyor). API belge kilidi tutmaz (yazma-fatura.md F10)
- 13. POST /entegrasyon/fatura: `Verim_1.FATURA` 36 `SAAT`: her zaman
- 13. POST /entegrasyon/fatura: `Verim_1.FATURA` 36 `SatirVerNo`: her zaman
- 13. POST /entegrasyon/fatura: `Verim_1.FATURA` 36 `Fatura_UUID`: her zaman
- 13. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1088 `DeleteDateTime`: her zaman
- 13. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1088 `KimlikTmp`: formun satır başına verdiği geçici negatif sayaç (oturumda artar: izde -1…-3, fatura-1'de -15…-17); API satır sırasına göre -1, -2… yazar, okunmaz (yazma-fatura.md 6.1)
- 13. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1088 `FaturaDT_UUID`: her zaman
- 13. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1088 `Fatura_UUID`: her zaman
- 13. POST /entegrasyon/fatura: `Verim_1.IRSALIYE` 1066 `SAAT`: her zaman
- 13. POST /entegrasyon/fatura: `Verim_1.IRSALIYE` 1066 `Irsaliye_UUID`: her zaman
- 13. POST /entegrasyon/fatura: `Verim_1.STOKKART` 4 `SatirVerNo`: her zaman
- 13. POST /entegrasyon/fatura: `Verim_1.TABLODEGKISI` 2499 `EKLEMESAATI`: her zaman

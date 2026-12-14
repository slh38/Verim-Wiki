# Eşitlik testi: kdvdahil-2

- Zaman: 2026-12-14 10:26
- Sonuç: **ERP = API = Günlük (açıklanmamış fark yok)**
- Bilinçli/doğal farklar: 60

## A. ERP = API (adım adım veri farkı)

| Tablo | Durum | API (+ekle −sil ~değiş) | Fark |
|---|---|---|---|
| **1. POST /entegrasyon/fatura ↔ ERP adım 1** | | | |
| `Verim_1.CARIKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.EDITTEMP` | ✅ | +0 -0 ~0 |  |
| `Verim_1.FATURA` | ✅ | +1 -0 ~0 |  |
| `Verim_1.FATURADT` | ✅ | +2 -0 ~0 |  |
| `Verim_1.IRSALIYE` | ✅ | +1 -0 ~0 |  |
| `Verim_1.STOKKART` | ✅ | +0 -0 ~2 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +1 -0 ~0 |  |
| **2. POST /entegrasyon/fatura ↔ ERP adım 2** | | | |
| `Verim_1.CARIKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.EDITTEMP` | ✅ | +0 -0 ~0 |  |
| `Verim_1.FATURA` | ✅ | +1 -0 ~0 |  |
| `Verim_1.FATURADT` | ✅ | +3 -0 ~0 |  |
| `Verim_1.IRSALIYE` | ✅ | +1 -0 ~0 |  |
| `Verim_1.STOKKART` | ✅ | +0 -0 ~2 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +1 -0 ~0 |  |
| **3. POST /entegrasyon/siparis ↔ ERP adım 3** | | | |
| `Verim_1.CARIKART` | ✅ | +0 -0 ~0 |  |
| `Verim_1.SIPARIS` | ✅ | +1 -0 ~0 |  |
| `Verim_1.SIPARISDT` | ✅ | +2 -0 ~0 |  |
| `Verim_1.STOKKART` | ✅ | +0 -0 ~2 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +1 -0 ~0 |  |
| **5. POST /entegrasyon/siparis ↔ ERP adım 4** | | | |
| `Verim_1.CARIKART` | ✅ | +0 -0 ~0 |  |
| `Verim_1.SIPARIS` | ✅ | +1 -0 ~0 |  |
| `Verim_1.SIPARISDT` | ✅ | +1 -0 ~0 |  |
| `Verim_1.STOKKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +1 -0 ~0 |  |

## B–E. Günlük, başarısızlık, tekrar, şema

| Kontrol | Durum | Ayrıntı |
|---|---|---|
| 1. POST /entegrasyon/fatura: HTTP 201 | ✅ | 201 |
| 1. POST /entegrasyon/fatura: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 1. POST /entegrasyon/fatura: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-kdvdahil-2-20261214102525-1 |
| 1. POST /entegrasyon/fatura: işlem adı FaturaEkle | ✅ | FaturaEkle |
| 1. POST /entegrasyon/fatura: şema sürümü kayıtlı (E) | ✅ | b95e7eebb02e |
| 1. POST /entegrasyon/fatura: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 1. POST /entegrasyon/fatura: beklenen tablolar günlükte (FATURA, FATURADT) | ✅ |  |
| 1. POST /entegrasyon/fatura: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 1. POST /entegrasyon/fatura: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 201 evet |
| 1. POST /entegrasyon/fatura: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 2. POST /entegrasyon/fatura: HTTP 201 | ✅ | 201 |
| 2. POST /entegrasyon/fatura: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 2. POST /entegrasyon/fatura: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-kdvdahil-2-20261214102525-2 |
| 2. POST /entegrasyon/fatura: işlem adı FaturaEkle | ✅ | FaturaEkle |
| 2. POST /entegrasyon/fatura: şema sürümü kayıtlı (E) | ✅ | b95e7eebb02e |
| 2. POST /entegrasyon/fatura: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 2. POST /entegrasyon/fatura: beklenen tablolar günlükte (FATURA, FATURADT) | ✅ |  |
| 2. POST /entegrasyon/fatura: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 2. POST /entegrasyon/fatura: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 201 evet |
| 2. POST /entegrasyon/fatura: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 3. POST /entegrasyon/siparis: HTTP 201 | ✅ | 201 |
| 3. POST /entegrasyon/siparis: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 3. POST /entegrasyon/siparis: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-kdvdahil-2-20261214102525-3 |
| 3. POST /entegrasyon/siparis: işlem adı SiparisEkle | ✅ | SiparisEkle |
| 3. POST /entegrasyon/siparis: şema sürümü kayıtlı (E) | ✅ | 564d57dd708b |
| 3. POST /entegrasyon/siparis: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 3. POST /entegrasyon/siparis: beklenen tablolar günlükte (SIPARIS, SIPARISDT) | ✅ |  |
| 3. POST /entegrasyon/siparis: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 3. POST /entegrasyon/siparis: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 201 evet |
| 3. POST /entegrasyon/siparis: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 4. PUT /entegrasyon/siparis/1038: HTTP 400 | ✅ | 400 |
| 4. PUT /entegrasyon/siparis/1038: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 4. PUT /entegrasyon/siparis/1038: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 5. POST /entegrasyon/siparis: HTTP 201 | ✅ | 201 |
| 5. POST /entegrasyon/siparis: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 5. POST /entegrasyon/siparis: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-kdvdahil-2-20261214102525-5 |
| 5. POST /entegrasyon/siparis: işlem adı SiparisEkle | ✅ | SiparisEkle |
| 5. POST /entegrasyon/siparis: şema sürümü kayıtlı (E) | ✅ | 564d57dd708b |
| 5. POST /entegrasyon/siparis: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 5. POST /entegrasyon/siparis: beklenen tablolar günlükte (SIPARIS, SIPARISDT) | ✅ |  |
| 5. POST /entegrasyon/siparis: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 5. POST /entegrasyon/siparis: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 201 evet |
| 5. POST /entegrasyon/siparis: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| koşu boyunca işlem günlüğü satırı = başarılı istek sayısı (D) | ✅ | 4 satır, 4 başarılı istek |
| son istekten sonra gecikmeli veri yazımı yok | ✅ |  |
| istekler sırasında şema günlüğünde `Durdur` yok (E) | ✅ | 0 olay |

## Bilinçli ve doğal farklar (kurala göre dışlanan)

- 1. POST /entegrasyon/fatura: `Verim_1.CARIKART` 1 `SatirVerNo`: her zaman
- 1. POST /entegrasyon/fatura: `Verim_1.EDITTEMP` yalnız ERP'de {"Belge_FID": 24, "Kullanici_FID": 1, "TabloAdi": "FATURA"}: programın belge kilidi (form açılınca yazılır); ardışık girilen faturalarda kayıttan sonra silinmeden kalabiliyor (F10 izi, kdvdahil-1, faturayuvarlama-1; fatura-1 ve satisfatura'da kalmadı, nedeni bilinmiyor). API belge kilidi tutmaz (yazma-fatura.md F10)
- 1. POST /entegrasyon/fatura: `Verim_1.FATURA` 24 `SAAT`: her zaman
- 1. POST /entegrasyon/fatura: `Verim_1.FATURA` 24 `SatirVerNo`: her zaman
- 1. POST /entegrasyon/fatura: `Verim_1.FATURA` 24 `Fatura_UUID`: her zaman
- 1. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1070 `DeleteDateTime`: her zaman
- 1. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1070 `KimlikTmp`: formun satır başına verdiği geçici negatif sayaç (oturumda artar: izde -1…-3, fatura-1'de -15…-17); API satır sırasına göre -1, -2… yazar, okunmaz (yazma-fatura.md 6.1)
- 1. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1070 `FaturaDT_UUID`: her zaman
- 1. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1070 `Fatura_UUID`: her zaman
- 1. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1071 `DeleteDateTime`: her zaman
- 1. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1071 `KimlikTmp`: formun satır başına verdiği geçici negatif sayaç (oturumda artar: izde -1…-3, fatura-1'de -15…-17); API satır sırasına göre -1, -2… yazar, okunmaz (yazma-fatura.md 6.1)
- 1. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1071 `FaturaDT_UUID`: her zaman
- 1. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1071 `Fatura_UUID`: her zaman
- 1. POST /entegrasyon/fatura: `Verim_1.IRSALIYE` 1054 `SAAT`: her zaman
- 1. POST /entegrasyon/fatura: `Verim_1.IRSALIYE` 1054 `Irsaliye_UUID`: her zaman
- 1. POST /entegrasyon/fatura: `Verim_1.STOKKART` 1 `SatirVerNo`: her zaman
- 1. POST /entegrasyon/fatura: `Verim_1.STOKKART` 4 `SatirVerNo`: her zaman
- 1. POST /entegrasyon/fatura: `Verim_1.TABLODEGKISI` 2455 `EKLEMESAATI`: her zaman
- 2. POST /entegrasyon/fatura: `Verim_1.CARIKART` 4 `SatirVerNo`: her zaman
- 2. POST /entegrasyon/fatura: `Verim_1.EDITTEMP` yalnız ERP'de {"Belge_FID": 25, "Kullanici_FID": 1, "TabloAdi": "FATURA"}: programın belge kilidi (form açılınca yazılır); ardışık girilen faturalarda kayıttan sonra silinmeden kalabiliyor (F10 izi, kdvdahil-1, faturayuvarlama-1; fatura-1 ve satisfatura'da kalmadı, nedeni bilinmiyor). API belge kilidi tutmaz (yazma-fatura.md F10)
- 2. POST /entegrasyon/fatura: `Verim_1.FATURA` 25 `SAAT`: her zaman
- 2. POST /entegrasyon/fatura: `Verim_1.FATURA` 25 `SatirVerNo`: her zaman
- 2. POST /entegrasyon/fatura: `Verim_1.FATURA` 25 `Fatura_UUID`: her zaman
- 2. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1072 `DeleteDateTime`: her zaman
- 2. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1072 `KimlikTmp`: formun satır başına verdiği geçici negatif sayaç (oturumda artar: izde -1…-3, fatura-1'de -15…-17); API satır sırasına göre -1, -2… yazar, okunmaz (yazma-fatura.md 6.1)
- 2. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1072 `FaturaDT_UUID`: her zaman
- 2. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1072 `Fatura_UUID`: her zaman
- 2. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1073 `DeleteDateTime`: her zaman
- 2. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1073 `KimlikTmp`: formun satır başına verdiği geçici negatif sayaç (oturumda artar: izde -1…-3, fatura-1'de -15…-17); API satır sırasına göre -1, -2… yazar, okunmaz (yazma-fatura.md 6.1)
- 2. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1073 `FaturaDT_UUID`: her zaman
- 2. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1073 `Fatura_UUID`: her zaman
- 2. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1074 `DeleteDateTime`: her zaman
- 2. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1074 `KimlikTmp`: formun satır başına verdiği geçici negatif sayaç (oturumda artar: izde -1…-3, fatura-1'de -15…-17); API satır sırasına göre -1, -2… yazar, okunmaz (yazma-fatura.md 6.1)
- 2. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1074 `FaturaDT_UUID`: her zaman
- 2. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1074 `Fatura_UUID`: her zaman
- 2. POST /entegrasyon/fatura: `Verim_1.IRSALIYE` 1055 `SAAT`: her zaman
- 2. POST /entegrasyon/fatura: `Verim_1.IRSALIYE` 1055 `Irsaliye_UUID`: her zaman
- 2. POST /entegrasyon/fatura: `Verim_1.STOKKART` 1 `SatirVerNo`: her zaman
- 2. POST /entegrasyon/fatura: `Verim_1.STOKKART` 4 `SatirVerNo`: her zaman
- 2. POST /entegrasyon/fatura: `Verim_1.TABLODEGKISI` 2456 `EKLEMESAATI`: her zaman
- 3. POST /entegrasyon/siparis: `Verim_1.CARIKART` 4 `SatirVerNo`: her zaman
- 3. POST /entegrasyon/siparis: `Verim_1.SIPARIS` 1038 `SAAT`: her zaman
- 3. POST /entegrasyon/siparis: `Verim_1.SIPARIS` 1038 `Siparis_UUID`: her zaman
- 3. POST /entegrasyon/siparis: `Verim_1.SIPARISDT` 16 `STOKDOVIZEDERI`: formun ekran yan etkisi: fiyat girildiği andaki miktar × fiyat (miktar önce girilirse brüt tutar); ürün okumaz, API birim fiyatı (2 hane) yazar (yazma-siparis.md, siparis-1)
- 3. POST /entegrasyon/siparis: `Verim_1.SIPARISDT` 16 `Siparis_UUID`: her zaman
- 3. POST /entegrasyon/siparis: `Verim_1.SIPARISDT` 16 `SiparisDT_UUID`: her zaman
- 3. POST /entegrasyon/siparis: `Verim_1.SIPARISDT` 17 `STOKDOVIZEDERI`: formun ekran yan etkisi: fiyat girildiği andaki miktar × fiyat (miktar önce girilirse brüt tutar); ürün okumaz, API birim fiyatı (2 hane) yazar (yazma-siparis.md, siparis-1)
- 3. POST /entegrasyon/siparis: `Verim_1.SIPARISDT` 17 `Siparis_UUID`: her zaman
- 3. POST /entegrasyon/siparis: `Verim_1.SIPARISDT` 17 `SiparisDT_UUID`: her zaman
- 3. POST /entegrasyon/siparis: `Verim_1.STOKKART` 1 `SatirVerNo`: her zaman
- 3. POST /entegrasyon/siparis: `Verim_1.STOKKART` 4 `SatirVerNo`: her zaman
- 3. POST /entegrasyon/siparis: `Verim_1.TABLODEGKISI` 2457 `EKLEMESAATI`: her zaman
- 5. POST /entegrasyon/siparis: `Verim_1.CARIKART` 4 `SatirVerNo`: her zaman
- 5. POST /entegrasyon/siparis: `Verim_1.SIPARIS` 1039 `SAAT`: her zaman
- 5. POST /entegrasyon/siparis: `Verim_1.SIPARIS` 1039 `Siparis_UUID`: her zaman
- 5. POST /entegrasyon/siparis: `Verim_1.SIPARISDT` 18 `STOKDOVIZEDERI`: formun ekran yan etkisi: fiyat girildiği andaki miktar × fiyat (miktar önce girilirse brüt tutar); ürün okumaz, API birim fiyatı (2 hane) yazar (yazma-siparis.md, siparis-1)
- 5. POST /entegrasyon/siparis: `Verim_1.SIPARISDT` 18 `Siparis_UUID`: her zaman
- 5. POST /entegrasyon/siparis: `Verim_1.SIPARISDT` 18 `SiparisDT_UUID`: her zaman
- 5. POST /entegrasyon/siparis: `Verim_1.STOKKART` 4 `SatirVerNo`: her zaman
- 5. POST /entegrasyon/siparis: `Verim_1.TABLODEGKISI` 2458 `EKLEMESAATI`: her zaman

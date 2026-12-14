# Eşitlik testi: kdvdahil-1

- Zaman: 2026-12-14 10:08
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
| 1. POST /entegrasyon/fatura: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-kdvdahil-1-20261214100813-1 |
| 1. POST /entegrasyon/fatura: işlem adı FaturaEkle | ✅ | FaturaEkle |
| 1. POST /entegrasyon/fatura: şema sürümü kayıtlı (E) | ✅ | 56c5cbe9e76d |
| 1. POST /entegrasyon/fatura: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 1. POST /entegrasyon/fatura: beklenen tablolar günlükte (FATURA, FATURADT) | ✅ |  |
| 1. POST /entegrasyon/fatura: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 1. POST /entegrasyon/fatura: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 201 evet |
| 1. POST /entegrasyon/fatura: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 2. POST /entegrasyon/fatura: HTTP 201 | ✅ | 201 |
| 2. POST /entegrasyon/fatura: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 2. POST /entegrasyon/fatura: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-kdvdahil-1-20261214100813-2 |
| 2. POST /entegrasyon/fatura: işlem adı FaturaEkle | ✅ | FaturaEkle |
| 2. POST /entegrasyon/fatura: şema sürümü kayıtlı (E) | ✅ | 56c5cbe9e76d |
| 2. POST /entegrasyon/fatura: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 2. POST /entegrasyon/fatura: beklenen tablolar günlükte (FATURA, FATURADT) | ✅ |  |
| 2. POST /entegrasyon/fatura: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 2. POST /entegrasyon/fatura: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 201 evet |
| 2. POST /entegrasyon/fatura: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 3. POST /entegrasyon/siparis: HTTP 201 | ✅ | 201 |
| 3. POST /entegrasyon/siparis: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 3. POST /entegrasyon/siparis: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-kdvdahil-1-20261214100813-3 |
| 3. POST /entegrasyon/siparis: işlem adı SiparisEkle | ✅ | SiparisEkle |
| 3. POST /entegrasyon/siparis: şema sürümü kayıtlı (E) | ✅ | 564d57dd708b |
| 3. POST /entegrasyon/siparis: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 3. POST /entegrasyon/siparis: beklenen tablolar günlükte (SIPARIS, SIPARISDT) | ✅ |  |
| 3. POST /entegrasyon/siparis: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 3. POST /entegrasyon/siparis: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 201 evet |
| 3. POST /entegrasyon/siparis: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 4. PUT /entegrasyon/siparis/1036: HTTP 400 | ✅ | 400 |
| 4. PUT /entegrasyon/siparis/1036: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 4. PUT /entegrasyon/siparis/1036: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 5. POST /entegrasyon/siparis: HTTP 201 | ✅ | 201 |
| 5. POST /entegrasyon/siparis: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 5. POST /entegrasyon/siparis: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-kdvdahil-1-20261214100813-5 |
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
- 1. POST /entegrasyon/fatura: `Verim_1.EDITTEMP` yalnız ERP'de {"Belge_FID": 20, "Kullanici_FID": 1, "TabloAdi": "FATURA"}: programın belge kilidi (form açılınca yazılır); KDV dahil faturada kayıttan sonra silinmeden kalıyor (F10 izinde ve kdvdahil-1'de iki faturada, hariçte kalmıyor). API belge kilidi tutmaz (yazma-fatura.md F10)
- 1. POST /entegrasyon/fatura: `Verim_1.FATURA` 20 `SAAT`: her zaman
- 1. POST /entegrasyon/fatura: `Verim_1.FATURA` 20 `SatirVerNo`: her zaman
- 1. POST /entegrasyon/fatura: `Verim_1.FATURA` 20 `Fatura_UUID`: her zaman
- 1. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1061 `DeleteDateTime`: her zaman
- 1. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1061 `KimlikTmp`: formun satır başına verdiği geçici negatif sayaç (oturumda artar: izde -1…-3, fatura-1'de -15…-17); API satır sırasına göre -1, -2… yazar, okunmaz (yazma-fatura.md 6.1)
- 1. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1061 `FaturaDT_UUID`: her zaman
- 1. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1061 `Fatura_UUID`: her zaman
- 1. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1062 `DeleteDateTime`: her zaman
- 1. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1062 `KimlikTmp`: formun satır başına verdiği geçici negatif sayaç (oturumda artar: izde -1…-3, fatura-1'de -15…-17); API satır sırasına göre -1, -2… yazar, okunmaz (yazma-fatura.md 6.1)
- 1. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1062 `FaturaDT_UUID`: her zaman
- 1. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1062 `Fatura_UUID`: her zaman
- 1. POST /entegrasyon/fatura: `Verim_1.IRSALIYE` 1050 `SAAT`: her zaman
- 1. POST /entegrasyon/fatura: `Verim_1.IRSALIYE` 1050 `Irsaliye_UUID`: her zaman
- 1. POST /entegrasyon/fatura: `Verim_1.STOKKART` 1 `SatirVerNo`: her zaman
- 1. POST /entegrasyon/fatura: `Verim_1.STOKKART` 4 `SatirVerNo`: her zaman
- 1. POST /entegrasyon/fatura: `Verim_1.TABLODEGKISI` 2449 `EKLEMESAATI`: her zaman
- 2. POST /entegrasyon/fatura: `Verim_1.CARIKART` 4 `SatirVerNo`: her zaman
- 2. POST /entegrasyon/fatura: `Verim_1.EDITTEMP` yalnız ERP'de {"Belge_FID": 21, "Kullanici_FID": 1, "TabloAdi": "FATURA"}: programın belge kilidi (form açılınca yazılır); KDV dahil faturada kayıttan sonra silinmeden kalıyor (F10 izinde ve kdvdahil-1'de iki faturada, hariçte kalmıyor). API belge kilidi tutmaz (yazma-fatura.md F10)
- 2. POST /entegrasyon/fatura: `Verim_1.FATURA` 21 `SAAT`: her zaman
- 2. POST /entegrasyon/fatura: `Verim_1.FATURA` 21 `SatirVerNo`: her zaman
- 2. POST /entegrasyon/fatura: `Verim_1.FATURA` 21 `Fatura_UUID`: her zaman
- 2. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1063 `DeleteDateTime`: her zaman
- 2. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1063 `KimlikTmp`: formun satır başına verdiği geçici negatif sayaç (oturumda artar: izde -1…-3, fatura-1'de -15…-17); API satır sırasına göre -1, -2… yazar, okunmaz (yazma-fatura.md 6.1)
- 2. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1063 `FaturaDT_UUID`: her zaman
- 2. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1063 `Fatura_UUID`: her zaman
- 2. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1064 `DeleteDateTime`: her zaman
- 2. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1064 `KimlikTmp`: formun satır başına verdiği geçici negatif sayaç (oturumda artar: izde -1…-3, fatura-1'de -15…-17); API satır sırasına göre -1, -2… yazar, okunmaz (yazma-fatura.md 6.1)
- 2. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1064 `FaturaDT_UUID`: her zaman
- 2. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1064 `Fatura_UUID`: her zaman
- 2. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1065 `DeleteDateTime`: her zaman
- 2. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1065 `KimlikTmp`: formun satır başına verdiği geçici negatif sayaç (oturumda artar: izde -1…-3, fatura-1'de -15…-17); API satır sırasına göre -1, -2… yazar, okunmaz (yazma-fatura.md 6.1)
- 2. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1065 `FaturaDT_UUID`: her zaman
- 2. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1065 `Fatura_UUID`: her zaman
- 2. POST /entegrasyon/fatura: `Verim_1.IRSALIYE` 1051 `SAAT`: her zaman
- 2. POST /entegrasyon/fatura: `Verim_1.IRSALIYE` 1051 `Irsaliye_UUID`: her zaman
- 2. POST /entegrasyon/fatura: `Verim_1.STOKKART` 1 `SatirVerNo`: her zaman
- 2. POST /entegrasyon/fatura: `Verim_1.STOKKART` 4 `SatirVerNo`: her zaman
- 2. POST /entegrasyon/fatura: `Verim_1.TABLODEGKISI` 2450 `EKLEMESAATI`: her zaman
- 3. POST /entegrasyon/siparis: `Verim_1.CARIKART` 4 `SatirVerNo`: her zaman
- 3. POST /entegrasyon/siparis: `Verim_1.SIPARIS` 1036 `SAAT`: her zaman
- 3. POST /entegrasyon/siparis: `Verim_1.SIPARIS` 1036 `Siparis_UUID`: her zaman
- 3. POST /entegrasyon/siparis: `Verim_1.SIPARISDT` 13 `STOKDOVIZEDERI`: formun ekran yan etkisi: fiyat girildiği andaki miktar × fiyat (miktar önce girilirse brüt tutar); ürün okumaz, API birim fiyatı (2 hane) yazar (yazma-siparis.md, siparis-1)
- 3. POST /entegrasyon/siparis: `Verim_1.SIPARISDT` 13 `Siparis_UUID`: her zaman
- 3. POST /entegrasyon/siparis: `Verim_1.SIPARISDT` 13 `SiparisDT_UUID`: her zaman
- 3. POST /entegrasyon/siparis: `Verim_1.SIPARISDT` 14 `STOKDOVIZEDERI`: formun ekran yan etkisi: fiyat girildiği andaki miktar × fiyat (miktar önce girilirse brüt tutar); ürün okumaz, API birim fiyatı (2 hane) yazar (yazma-siparis.md, siparis-1)
- 3. POST /entegrasyon/siparis: `Verim_1.SIPARISDT` 14 `Siparis_UUID`: her zaman
- 3. POST /entegrasyon/siparis: `Verim_1.SIPARISDT` 14 `SiparisDT_UUID`: her zaman
- 3. POST /entegrasyon/siparis: `Verim_1.STOKKART` 1 `SatirVerNo`: her zaman
- 3. POST /entegrasyon/siparis: `Verim_1.STOKKART` 4 `SatirVerNo`: her zaman
- 3. POST /entegrasyon/siparis: `Verim_1.TABLODEGKISI` 2451 `EKLEMESAATI`: her zaman
- 5. POST /entegrasyon/siparis: `Verim_1.CARIKART` 4 `SatirVerNo`: her zaman
- 5. POST /entegrasyon/siparis: `Verim_1.SIPARIS` 1037 `SAAT`: her zaman
- 5. POST /entegrasyon/siparis: `Verim_1.SIPARIS` 1037 `Siparis_UUID`: her zaman
- 5. POST /entegrasyon/siparis: `Verim_1.SIPARISDT` 15 `STOKDOVIZEDERI`: formun ekran yan etkisi: fiyat girildiği andaki miktar × fiyat (miktar önce girilirse brüt tutar); ürün okumaz, API birim fiyatı (2 hane) yazar (yazma-siparis.md, siparis-1)
- 5. POST /entegrasyon/siparis: `Verim_1.SIPARISDT` 15 `Siparis_UUID`: her zaman
- 5. POST /entegrasyon/siparis: `Verim_1.SIPARISDT` 15 `SiparisDT_UUID`: her zaman
- 5. POST /entegrasyon/siparis: `Verim_1.STOKKART` 4 `SatirVerNo`: her zaman
- 5. POST /entegrasyon/siparis: `Verim_1.TABLODEGKISI` 2452 `EKLEMESAATI`: her zaman

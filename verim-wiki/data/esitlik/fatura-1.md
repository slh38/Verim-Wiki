# Eşitlik testi: fatura-1

- Zaman: 2026-12-13 23:39
- Sonuç: **ERP = API = Günlük (açıklanmamış fark yok)**
- Bilinçli/doğal farklar: 21

## A. ERP = API (adım adım veri farkı)

| Tablo | Durum | API (+ekle −sil ~değiş) | Fark |
|---|---|---|---|
| **5. POST /entegrasyon/fatura ↔ ERP adım 1** | | | |
| `Verim_1.CARIKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.FATURA` | ✅ | +1 -0 ~0 |  |
| `Verim_1.FATURADT` | ✅ | +3 -0 ~0 |  |
| `Verim_1.IRSALIYE` | ✅ | +1 -0 ~0 |  |
| `Verim_1.STOKKART` | ✅ | +0 -0 ~2 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +1 -0 ~0 |  |

## B–E. Günlük, başarısızlık, tekrar, şema

| Kontrol | Durum | Ayrıntı |
|---|---|---|
| 1. POST /entegrasyon/fatura: HTTP 403 | ✅ | 403 |
| 1. POST /entegrasyon/fatura: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 1. POST /entegrasyon/fatura: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 2. POST /entegrasyon/fatura: HTTP 404 | ✅ | 404 |
| 2. POST /entegrasyon/fatura: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 2. POST /entegrasyon/fatura: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(404, 'Reddedildi')] |
| 3. POST /entegrasyon/fatura: HTTP 400 | ✅ | 400 |
| 3. POST /entegrasyon/fatura: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 3. POST /entegrasyon/fatura: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 4. POST /entegrasyon/fatura: HTTP 400 | ✅ | 400 |
| 4. POST /entegrasyon/fatura: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 4. POST /entegrasyon/fatura: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 5. POST /entegrasyon/fatura: HTTP 201 | ✅ | 201 |
| 5. POST /entegrasyon/fatura: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 5. POST /entegrasyon/fatura: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-fatura-1-20261213232322-5 |
| 5. POST /entegrasyon/fatura: işlem adı FaturaEkle | ✅ | FaturaEkle |
| 5. POST /entegrasyon/fatura: şema sürümü kayıtlı (E) | ✅ | a485b7a93310 |
| 5. POST /entegrasyon/fatura: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 5. POST /entegrasyon/fatura: beklenen tablolar günlükte (FATURA, FATURADT) | ✅ |  |
| 5. POST /entegrasyon/fatura: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 5. POST /entegrasyon/fatura: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 201 evet |
| 5. POST /entegrasyon/fatura: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| koşu boyunca işlem günlüğü satırı = başarılı istek sayısı (D) | ✅ | 1 satır, 1 başarılı istek |
| son istekten sonra gecikmeli veri yazımı yok | ✅ |  |
| istekler sırasında şema günlüğünde `Durdur` yok (E) | ✅ | 0 olay |

## Bilinçli ve doğal farklar (kurala göre dışlanan)

- 5. POST /entegrasyon/fatura: `Verim_1.CARIKART` 4 `SatirVerNo`: her zaman
- 5. POST /entegrasyon/fatura: `Verim_1.FATURA` 16 `SAAT`: her zaman
- 5. POST /entegrasyon/fatura: `Verim_1.FATURA` 16 `SatirVerNo`: her zaman
- 5. POST /entegrasyon/fatura: `Verim_1.FATURA` 16 `Fatura_UUID`: her zaman
- 5. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1052 `DeleteDateTime`: her zaman
- 5. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1052 `KimlikTmp`: formun satır başına verdiği geçici negatif sayaç (oturumda artar: izde -1…-3, fatura-1'de -15…-17); API satır sırasına göre -1, -2… yazar, okunmaz (yazma-fatura.md 6.1)
- 5. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1052 `FaturaDT_UUID`: her zaman
- 5. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1052 `Fatura_UUID`: her zaman
- 5. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1053 `DeleteDateTime`: her zaman
- 5. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1053 `KimlikTmp`: formun satır başına verdiği geçici negatif sayaç (oturumda artar: izde -1…-3, fatura-1'de -15…-17); API satır sırasına göre -1, -2… yazar, okunmaz (yazma-fatura.md 6.1)
- 5. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1053 `FaturaDT_UUID`: her zaman
- 5. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1053 `Fatura_UUID`: her zaman
- 5. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1054 `DeleteDateTime`: her zaman
- 5. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1054 `KimlikTmp`: formun satır başına verdiği geçici negatif sayaç (oturumda artar: izde -1…-3, fatura-1'de -15…-17); API satır sırasına göre -1, -2… yazar, okunmaz (yazma-fatura.md 6.1)
- 5. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1054 `FaturaDT_UUID`: her zaman
- 5. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1054 `Fatura_UUID`: her zaman
- 5. POST /entegrasyon/fatura: `Verim_1.IRSALIYE` 1046 `SAAT`: her zaman
- 5. POST /entegrasyon/fatura: `Verim_1.IRSALIYE` 1046 `Irsaliye_UUID`: her zaman
- 5. POST /entegrasyon/fatura: `Verim_1.STOKKART` 1 `SatirVerNo`: her zaman
- 5. POST /entegrasyon/fatura: `Verim_1.STOKKART` 4 `SatirVerNo`: her zaman
- 5. POST /entegrasyon/fatura: `Verim_1.TABLODEGKISI` 2443 `EKLEMESAATI`: her zaman

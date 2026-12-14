# Eşitlik testi: faturayuvarlama-1

- Zaman: 2026-12-14 10:21
- Sonuç: **ERP = API = Günlük (açıklanmamış fark yok)**
- Bilinçli/doğal farklar: 35

## A. ERP = API (adım adım veri farkı)

| Tablo | Durum | API (+ekle −sil ~değiş) | Fark |
|---|---|---|---|
| **1. POST /entegrasyon/fatura ↔ ERP adım 1** | | | |
| `Verim_1.CARIKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.EDITTEMP` | ✅ | +0 -0 ~0 |  |
| `Verim_1.FATURA` | ✅ | +1 -0 ~0 |  |
| `Verim_1.FATURADT` | ✅ | +3 -0 ~0 |  |
| `Verim_1.IRSALIYE` | ✅ | +1 -0 ~0 |  |
| `Verim_1.STOKKART` | ✅ | +0 -0 ~2 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +1 -0 ~0 |  |
| **2. POST /entegrasyon/fatura ↔ ERP adım 2** | | | |
| `Verim_1.CARIKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.EDITTEMP` | ✅ | +0 -0 ~0 |  |
| `Verim_1.FATURA` | ✅ | +1 -0 ~0 |  |
| `Verim_1.FATURADT` | ✅ | +1 -0 ~0 |  |
| `Verim_1.IRSALIYE` | ✅ | +1 -0 ~0 |  |
| `Verim_1.STOKKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +1 -0 ~0 |  |

## B–E. Günlük, başarısızlık, tekrar, şema

| Kontrol | Durum | Ayrıntı |
|---|---|---|
| 1. POST /entegrasyon/fatura: HTTP 201 | ✅ | 201 |
| 1. POST /entegrasyon/fatura: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 1. POST /entegrasyon/fatura: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-faturayuvarlama-1-20261214102059-1 |
| 1. POST /entegrasyon/fatura: işlem adı FaturaEkle | ✅ | FaturaEkle |
| 1. POST /entegrasyon/fatura: şema sürümü kayıtlı (E) | ✅ | b95e7eebb02e |
| 1. POST /entegrasyon/fatura: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 1. POST /entegrasyon/fatura: beklenen tablolar günlükte (FATURA, FATURADT) | ✅ |  |
| 1. POST /entegrasyon/fatura: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 1. POST /entegrasyon/fatura: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 201 evet |
| 1. POST /entegrasyon/fatura: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 2. POST /entegrasyon/fatura: HTTP 201 | ✅ | 201 |
| 2. POST /entegrasyon/fatura: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 2. POST /entegrasyon/fatura: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-faturayuvarlama-1-20261214102059-2 |
| 2. POST /entegrasyon/fatura: işlem adı FaturaEkle | ✅ | FaturaEkle |
| 2. POST /entegrasyon/fatura: şema sürümü kayıtlı (E) | ✅ | b95e7eebb02e |
| 2. POST /entegrasyon/fatura: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 2. POST /entegrasyon/fatura: beklenen tablolar günlükte (FATURA, FATURADT) | ✅ |  |
| 2. POST /entegrasyon/fatura: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 2. POST /entegrasyon/fatura: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 201 evet |
| 2. POST /entegrasyon/fatura: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| koşu boyunca işlem günlüğü satırı = başarılı istek sayısı (D) | ✅ | 2 satır, 2 başarılı istek |
| istekler sırasında şema günlüğünde `Durdur` yok (E) | ✅ | 0 olay |

## Bilinçli ve doğal farklar (kurala göre dışlanan)

- 1. POST /entegrasyon/fatura: `Verim_1.CARIKART` 4 `SatirVerNo`: her zaman
- 1. POST /entegrasyon/fatura: `Verim_1.EDITTEMP` yalnız ERP'de {"Belge_FID": 22, "Kullanici_FID": 1, "TabloAdi": "FATURA"}: programın belge kilidi (form açılınca yazılır); ardışık girilen faturalarda kayıttan sonra silinmeden kalabiliyor (F10 izi, kdvdahil-1, faturayuvarlama-1; fatura-1 ve satisfatura'da kalmadı, nedeni bilinmiyor). API belge kilidi tutmaz (yazma-fatura.md F10)
- 1. POST /entegrasyon/fatura: `Verim_1.FATURA` 22 `SAAT`: her zaman
- 1. POST /entegrasyon/fatura: `Verim_1.FATURA` 22 `SatirVerNo`: her zaman
- 1. POST /entegrasyon/fatura: `Verim_1.FATURA` 22 `Fatura_UUID`: her zaman
- 1. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1066 `DeleteDateTime`: her zaman
- 1. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1066 `KimlikTmp`: formun satır başına verdiği geçici negatif sayaç (oturumda artar: izde -1…-3, fatura-1'de -15…-17); API satır sırasına göre -1, -2… yazar, okunmaz (yazma-fatura.md 6.1)
- 1. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1066 `FaturaDT_UUID`: her zaman
- 1. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1066 `Fatura_UUID`: her zaman
- 1. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1067 `DeleteDateTime`: her zaman
- 1. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1067 `KimlikTmp`: formun satır başına verdiği geçici negatif sayaç (oturumda artar: izde -1…-3, fatura-1'de -15…-17); API satır sırasına göre -1, -2… yazar, okunmaz (yazma-fatura.md 6.1)
- 1. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1067 `FaturaDT_UUID`: her zaman
- 1. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1067 `Fatura_UUID`: her zaman
- 1. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1068 `DeleteDateTime`: her zaman
- 1. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1068 `KimlikTmp`: formun satır başına verdiği geçici negatif sayaç (oturumda artar: izde -1…-3, fatura-1'de -15…-17); API satır sırasına göre -1, -2… yazar, okunmaz (yazma-fatura.md 6.1)
- 1. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1068 `FaturaDT_UUID`: her zaman
- 1. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1068 `Fatura_UUID`: her zaman
- 1. POST /entegrasyon/fatura: `Verim_1.IRSALIYE` 1052 `SAAT`: her zaman
- 1. POST /entegrasyon/fatura: `Verim_1.IRSALIYE` 1052 `Irsaliye_UUID`: her zaman
- 1. POST /entegrasyon/fatura: `Verim_1.STOKKART` 1 `SatirVerNo`: her zaman
- 1. POST /entegrasyon/fatura: `Verim_1.STOKKART` 4 `SatirVerNo`: her zaman
- 1. POST /entegrasyon/fatura: `Verim_1.TABLODEGKISI` 2453 `EKLEMESAATI`: her zaman
- 2. POST /entegrasyon/fatura: `Verim_1.CARIKART` 1 `SatirVerNo`: her zaman
- 2. POST /entegrasyon/fatura: `Verim_1.EDITTEMP` yalnız ERP'de {"Belge_FID": 23, "Kullanici_FID": 1, "TabloAdi": "FATURA"}: programın belge kilidi (form açılınca yazılır); ardışık girilen faturalarda kayıttan sonra silinmeden kalabiliyor (F10 izi, kdvdahil-1, faturayuvarlama-1; fatura-1 ve satisfatura'da kalmadı, nedeni bilinmiyor). API belge kilidi tutmaz (yazma-fatura.md F10)
- 2. POST /entegrasyon/fatura: `Verim_1.FATURA` 23 `SAAT`: her zaman
- 2. POST /entegrasyon/fatura: `Verim_1.FATURA` 23 `SatirVerNo`: her zaman
- 2. POST /entegrasyon/fatura: `Verim_1.FATURA` 23 `Fatura_UUID`: her zaman
- 2. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1069 `DeleteDateTime`: her zaman
- 2. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1069 `KimlikTmp`: formun satır başına verdiği geçici negatif sayaç (oturumda artar: izde -1…-3, fatura-1'de -15…-17); API satır sırasına göre -1, -2… yazar, okunmaz (yazma-fatura.md 6.1)
- 2. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1069 `FaturaDT_UUID`: her zaman
- 2. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1069 `Fatura_UUID`: her zaman
- 2. POST /entegrasyon/fatura: `Verim_1.IRSALIYE` 1053 `SAAT`: her zaman
- 2. POST /entegrasyon/fatura: `Verim_1.IRSALIYE` 1053 `Irsaliye_UUID`: her zaman
- 2. POST /entegrasyon/fatura: `Verim_1.STOKKART` 1 `SatirVerNo`: her zaman
- 2. POST /entegrasyon/fatura: `Verim_1.TABLODEGKISI` 2454 `EKLEMESAATI`: her zaman

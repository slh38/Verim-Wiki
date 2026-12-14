# Eşitlik testi: satisfatura-2

- Zaman: 2026-12-14 17:27
- Sonuç: **ERP = API = Günlük (açıklanmamış fark yok)**
- Bilinçli/doğal farklar: 18

## A. ERP = API (adım adım veri farkı)

| Tablo | Durum | API (+ekle −sil ~değiş) | Fark |
|---|---|---|---|
| **6. POST /entegrasyon/fatura ↔ ERP adım 1** | | | |
| `Verim_1.CARIKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.EDITTEMP` | ✅ | +0 -0 ~0 |  |
| `Verim_1.FATURA` | ✅ | +1 -0 ~0 |  |
| `Verim_1.FATURADT` | ✅ | +1 -0 ~0 |  |
| `Verim_1.IRSALIYE` | ✅ | +1 -0 ~0 |  |
| `Verim_1.KASAISLEM` | ✅ | +1 -0 ~0 |  |
| `Verim_1.KASAKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.STOKKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +2 -0 ~0 |  |

## B–E. Günlük, başarısızlık, tekrar, şema

| Kontrol | Durum | Ayrıntı |
|---|---|---|
| 1. POST /entegrasyon/fatura: HTTP 403 | ✅ | 403 |
| 1. POST /entegrasyon/fatura: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 1. POST /entegrasyon/fatura: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 2. POST /entegrasyon/fatura: HTTP 400 | ✅ | 400 |
| 2. POST /entegrasyon/fatura: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 2. POST /entegrasyon/fatura: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 3. POST /entegrasyon/fatura: HTTP 400 | ✅ | 400 |
| 3. POST /entegrasyon/fatura: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 3. POST /entegrasyon/fatura: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(400, 'Reddedildi')] |
| 4. POST /entegrasyon/fatura: HTTP 404 | ✅ | 404 |
| 4. POST /entegrasyon/fatura: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 4. POST /entegrasyon/fatura: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(404, 'Reddedildi')] |
| 5. POST /entegrasyon/fatura: HTTP 409 | ✅ | 409 |
| 5. POST /entegrasyon/fatura: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 5. POST /entegrasyon/fatura: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(409, 'Reddedildi')] |
| 6. POST /entegrasyon/fatura: HTTP 201 | ✅ | 201 |
| 6. POST /entegrasyon/fatura: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 6. POST /entegrasyon/fatura: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-satisfatura-2-20261214172555-6 |
| 6. POST /entegrasyon/fatura: işlem adı FaturaEkle | ✅ | FaturaEkle |
| 6. POST /entegrasyon/fatura: şema sürümü kayıtlı (E) | ✅ | ee3e5ae69b33 |
| 6. POST /entegrasyon/fatura: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 6. POST /entegrasyon/fatura: beklenen tablolar günlükte (FATURA, FATURADT, KASAISLEM) | ✅ |  |
| 6. POST /entegrasyon/fatura: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 6. POST /entegrasyon/fatura: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 201 evet |
| 6. POST /entegrasyon/fatura: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| koşu boyunca işlem günlüğü satırı = başarılı istek sayısı (D) | ✅ | 1 satır, 1 başarılı istek |
| son istekten sonra gecikmeli veri yazımı yok | ✅ |  |
| istekler sırasında şema günlüğünde `Durdur` yok (E) | ✅ | 0 olay |

## Bilinçli ve doğal farklar (kurala göre dışlanan)

- 6. POST /entegrasyon/fatura: `Verim_1.CARIKART` 1 `SatirVerNo`: her zaman
- 6. POST /entegrasyon/fatura: `Verim_1.EDITTEMP` yalnız ERP'de {"Belge_FID": 31, "Kullanici_FID": 1, "TabloAdi": "FATURA"}: programın belge kilidi (form açılınca yazılır); ardışık girilen faturalarda kayıttan sonra silinmeden kalabiliyor (F10 izi, kdvdahil-1, faturayuvarlama-1; fatura-1 ve satisfatura'da kalmadı, nedeni bilinmiyor). API belge kilidi tutmaz (yazma-fatura.md F10)
- 6. POST /entegrasyon/fatura: `Verim_1.FATURA` 31 `SAAT`: her zaman
- 6. POST /entegrasyon/fatura: `Verim_1.FATURA` 31 `SatirVerNo`: her zaman
- 6. POST /entegrasyon/fatura: `Verim_1.FATURA` 31 `Fatura_UUID`: her zaman
- 6. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1080 `KarDurum`: program satış satırında 'Maliyet fiyatına ya da daha düşük satırlar var' uyarısı çıktığında -2 yazar (satisfatura-2: kâr -60). Verim_21'de -2 çoğunlukla kâr ≤ 0 satış satırında, ama kâr ≤ 0 olup NULL kalan satırlar da var; -1'in anlamı bilinmiyor. Ürün okumaz, API yazmaz (varsayılan karar 2026-12-14, SEVIYE ile aynı yaklaşım)
- 6. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1080 `DeleteDateTime`: her zaman
- 6. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1080 `KimlikTmp`: formun satır başına verdiği geçici negatif sayaç (oturumda artar: izde -1…-3, fatura-1'de -15…-17); API satır sırasına göre -1, -2… yazar, okunmaz (yazma-fatura.md 6.1)
- 6. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1080 `FaturaDT_UUID`: her zaman
- 6. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1080 `Fatura_UUID`: her zaman
- 6. POST /entegrasyon/fatura: `Verim_1.IRSALIYE` 1061 `SAAT`: her zaman
- 6. POST /entegrasyon/fatura: `Verim_1.IRSALIYE` 1061 `Irsaliye_UUID`: her zaman
- 6. POST /entegrasyon/fatura: `Verim_1.KASAISLEM` 158 `SAAT`: her zaman
- 6. POST /entegrasyon/fatura: `Verim_1.KASAISLEM` 158 `KasaIslem_UUID`: her zaman
- 6. POST /entegrasyon/fatura: `Verim_1.KASAISLEM` 158 `Fatura_UUID`: her zaman
- 6. POST /entegrasyon/fatura: `Verim_1.STOKKART` 4 `SatirVerNo`: her zaman
- 6. POST /entegrasyon/fatura: `Verim_1.TABLODEGKISI` 2489 `EKLEMESAATI`: her zaman
- 6. POST /entegrasyon/fatura: `Verim_1.TABLODEGKISI` 2490 `EKLEMESAATI`: her zaman

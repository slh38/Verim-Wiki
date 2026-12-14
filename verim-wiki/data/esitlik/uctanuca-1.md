# Eşitlik testi: uctanuca-1

- Zaman: 2026-12-14 15:52
- Sonuç: **ERP = API = Günlük (açıklanmamış fark yok)**
- Bilinçli/doğal farklar: 48

## A. ERP = API (adım adım veri farkı)

| Tablo | Durum | API (+ekle −sil ~değiş) | Fark |
|---|---|---|---|
| **1. POST /entegrasyon/stok/kart ↔ ERP adım 1** | | | |
| `Verim_1.STOKKART` | ✅ | +1 -0 ~0 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +1 -0 ~0 |  |
| `Verim_1.rpr_DELETEDRECORDS` | ✅ | +0 -0 ~0 |  |
| **2. POST /entegrasyon/cari/kart ↔ ERP adım 2** | | | |
| `Verim_1.CARIKART` | ✅ | +1 -0 ~0 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +1 -0 ~0 |  |
| **3. POST /entegrasyon/siparis ↔ ERP adım 3** | | | |
| `Verim_1.CARIKART` | ✅ | +0 -0 ~0 |  |
| `Verim_1.SIPARIS` | ✅ | +1 -0 ~0 |  |
| `Verim_1.SIPARISDT` | ✅ | +1 -0 ~0 |  |
| `Verim_1.STOKKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +1 -0 ~0 |  |
| **5. POST /entegrasyon/fatura ↔ ERP adım 4** | | | |
| `Verim_1.CARIKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.EDITTEMP` | ✅ | +0 -0 ~0 |  |
| `Verim_1.FATURA` | ✅ | +1 -0 ~0 |  |
| `Verim_1.FATURADT` | ✅ | +1 -0 ~0 |  |
| `Verim_1.IRSALIYE` | ✅ | +1 -0 ~0 |  |
| `Verim_1.STOKKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +1 -0 ~0 |  |
| **6. POST /entegrasyon/fatura ↔ ERP adım 5** | | | |
| `Verim_1.CARIKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.EDITTEMP` | ✅ | +0 -0 ~0 |  |
| `Verim_1.FATURA` | ✅ | +1 -0 ~0 |  |
| `Verim_1.FATURADT` | ✅ | +1 -0 ~0 |  |
| `Verim_1.IRSALIYE` | ✅ | +1 -0 ~0 |  |
| `Verim_1.KASAISLEM` | ✅ | +1 -0 ~0 |  |
| `Verim_1.KASAKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.SIPARIS` | ✅ | +0 -0 ~1 |  |
| `Verim_1.SIPARISDT` | ✅ | +0 -0 ~1 |  |
| `Verim_1.STOKKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +2 -0 ~0 |  |
| **7. POST /entegrasyon/kasa/islem ↔ ERP adım 6** | | | |
| `Verim_1.CARIKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.KASAISLEM` | ✅ | +1 -0 ~0 |  |
| `Verim_1.KASAKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +1 -0 ~0 |  |

## B–E. Günlük, başarısızlık, tekrar, şema

| Kontrol | Durum | Ayrıntı |
|---|---|---|
| 1. POST /entegrasyon/stok/kart: HTTP 201 | ✅ | 201 |
| 1. POST /entegrasyon/stok/kart: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 1. POST /entegrasyon/stok/kart: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-uctanuca-1-20261214155150-1 |
| 1. POST /entegrasyon/stok/kart: işlem adı StokKartEkle | ✅ | StokKartEkle |
| 1. POST /entegrasyon/stok/kart: şema sürümü kayıtlı (E) | ✅ | f2886666d600 |
| 1. POST /entegrasyon/stok/kart: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 1. POST /entegrasyon/stok/kart: beklenen tablolar günlükte (STOKKART) | ✅ |  |
| 1. POST /entegrasyon/stok/kart: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 1. POST /entegrasyon/stok/kart: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 201 evet |
| 1. POST /entegrasyon/stok/kart: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 2. POST /entegrasyon/cari/kart: HTTP 201 | ✅ | 201 |
| 2. POST /entegrasyon/cari/kart: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 2. POST /entegrasyon/cari/kart: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-uctanuca-1-20261214155150-2 |
| 2. POST /entegrasyon/cari/kart: işlem adı CariKartEkle | ✅ | CariKartEkle |
| 2. POST /entegrasyon/cari/kart: şema sürümü kayıtlı (E) | ✅ | 4f25c379a12d |
| 2. POST /entegrasyon/cari/kart: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 2. POST /entegrasyon/cari/kart: beklenen tablolar günlükte (CARIKART) | ✅ |  |
| 2. POST /entegrasyon/cari/kart: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 2. POST /entegrasyon/cari/kart: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 201 evet |
| 2. POST /entegrasyon/cari/kart: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 3. POST /entegrasyon/siparis: HTTP 201 | ✅ | 201 |
| 3. POST /entegrasyon/siparis: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 3. POST /entegrasyon/siparis: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-uctanuca-1-20261214155150-3 |
| 3. POST /entegrasyon/siparis: işlem adı SiparisEkle | ✅ | SiparisEkle |
| 3. POST /entegrasyon/siparis: şema sürümü kayıtlı (E) | ✅ | 564d57dd708b |
| 3. POST /entegrasyon/siparis: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 3. POST /entegrasyon/siparis: beklenen tablolar günlükte (SIPARIS, SIPARISDT) | ✅ |  |
| 3. POST /entegrasyon/siparis: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 3. POST /entegrasyon/siparis: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 201 evet |
| 3. POST /entegrasyon/siparis: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 4. POST /entegrasyon/fatura: HTTP 409 | ✅ | 409 |
| 4. POST /entegrasyon/fatura: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 4. POST /entegrasyon/fatura: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(409, 'Reddedildi')] |
| 5. POST /entegrasyon/fatura: HTTP 201 | ✅ | 201 |
| 5. POST /entegrasyon/fatura: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 5. POST /entegrasyon/fatura: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-uctanuca-1-20261214155150-5 |
| 5. POST /entegrasyon/fatura: işlem adı FaturaEkle | ✅ | FaturaEkle |
| 5. POST /entegrasyon/fatura: şema sürümü kayıtlı (E) | ✅ | ee3e5ae69b33 |
| 5. POST /entegrasyon/fatura: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 5. POST /entegrasyon/fatura: beklenen tablolar günlükte (FATURA, FATURADT) | ✅ |  |
| 5. POST /entegrasyon/fatura: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 5. POST /entegrasyon/fatura: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 201 evet |
| 5. POST /entegrasyon/fatura: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 6. POST /entegrasyon/fatura: HTTP 201 | ✅ | 201 |
| 6. POST /entegrasyon/fatura: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 6. POST /entegrasyon/fatura: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-uctanuca-1-20261214155150-6 |
| 6. POST /entegrasyon/fatura: işlem adı FaturaEkle | ✅ | FaturaEkle |
| 6. POST /entegrasyon/fatura: şema sürümü kayıtlı (E) | ✅ | ee3e5ae69b33 |
| 6. POST /entegrasyon/fatura: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 6. POST /entegrasyon/fatura: beklenen tablolar günlükte (FATURA, FATURADT, KASAISLEM) | ✅ |  |
| 6. POST /entegrasyon/fatura: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 6. POST /entegrasyon/fatura: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 201 evet |
| 6. POST /entegrasyon/fatura: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 7. POST /entegrasyon/kasa/islem: HTTP 201 | ✅ | 201 |
| 7. POST /entegrasyon/kasa/islem: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 7. POST /entegrasyon/kasa/islem: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-uctanuca-1-20261214155150-7 |
| 7. POST /entegrasyon/kasa/islem: işlem adı KasaIslemEkle | ✅ | KasaIslemEkle |
| 7. POST /entegrasyon/kasa/islem: şema sürümü kayıtlı (E) | ✅ | 8f65f11c6372 |
| 7. POST /entegrasyon/kasa/islem: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 7. POST /entegrasyon/kasa/islem: beklenen tablolar günlükte (KASAISLEM) | ✅ |  |
| 7. POST /entegrasyon/kasa/islem: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 7. POST /entegrasyon/kasa/islem: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 201 evet |
| 7. POST /entegrasyon/kasa/islem: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| koşu boyunca işlem günlüğü satırı = başarılı istek sayısı (D) | ✅ | 6 satır, 6 başarılı istek |
| son istekten sonra gecikmeli veri yazımı yok | ✅ |  |
| istekler sırasında şema günlüğünde `Durdur` yok (E) | ✅ | 0 olay |

## Bilinçli ve doğal farklar (kurala göre dışlanan)

- 1. POST /entegrasyon/stok/kart: `Verim_1.STOKKART` 9 `SatirVerNo`: her zaman
- 1. POST /entegrasyon/stok/kart: `Verim_1.TABLODEGKISI` 2468 `EKLEMESAATI`: her zaman
- 1. POST /entegrasyon/stok/kart: `Verim_1.rpr_DELETEDRECORDS` yalnız ERP'de {"DeletedRecord_ID": null, "TableNameOfDeletedRecord": "STOKKARTETIKETDEGER", "isDeletedFromWeb": false}: program her kayıtta boş etiket temizliği DELETE'i çalıştırıyor (0 satır), trigger yine iz satırı yazıyor; API bu DELETE'i yapmıyor (yazma-stok.md reçete 1 adım 7)
- 2. POST /entegrasyon/cari/kart: `Verim_1.CARIKART` 9 `SatirVerNo`: her zaman
- 2. POST /entegrasyon/cari/kart: `Verim_1.TABLODEGKISI` 2469 `EKLEMESAATI`: her zaman
- 3. POST /entegrasyon/siparis: `Verim_1.CARIKART` 9 `SatirVerNo`: her zaman
- 3. POST /entegrasyon/siparis: `Verim_1.SIPARIS` 1042 `SAAT`: her zaman
- 3. POST /entegrasyon/siparis: `Verim_1.SIPARIS` 1042 `Siparis_UUID`: her zaman
- 3. POST /entegrasyon/siparis: `Verim_1.SIPARISDT` 21 `STOKDOVIZEDERI`: formun ekran yan etkisi; ürün okumaz, API birim fiyatı yazar (siparisfatura kuralı)
- 3. POST /entegrasyon/siparis: `Verim_1.SIPARISDT` 21 `SEVIYE`: program tutarlı yazmıyor; ürün okumaz, API yazmaz (siparisfatura kuralı)
- 3. POST /entegrasyon/siparis: `Verim_1.SIPARISDT` 21 `Siparis_UUID`: her zaman
- 3. POST /entegrasyon/siparis: `Verim_1.SIPARISDT` 21 `SiparisDT_UUID`: her zaman
- 3. POST /entegrasyon/siparis: `Verim_1.STOKKART` 9 `SatirVerNo`: her zaman
- 3. POST /entegrasyon/siparis: `Verim_1.TABLODEGKISI` 2470 `EKLEMESAATI`: her zaman
- 5. POST /entegrasyon/fatura: `Verim_1.CARIKART` 4 `SatirVerNo`: her zaman
- 5. POST /entegrasyon/fatura: `Verim_1.EDITTEMP` yalnız ERP'de {"Belge_FID": 29, "Kullanici_FID": 1, "TabloAdi": "FATURA"}: programın belge kilidi (form açılınca yazılır); ardışık girilen faturalarda kayıttan sonra silinmeden kalabiliyor (F10 izi, kdvdahil-1, faturayuvarlama-1; fatura-1 ve satisfatura'da kalmadı, nedeni bilinmiyor). API belge kilidi tutmaz (yazma-fatura.md F10)
- 5. POST /entegrasyon/fatura: `Verim_1.FATURA` 29 `SAAT`: her zaman
- 5. POST /entegrasyon/fatura: `Verim_1.FATURA` 29 `SatirVerNo`: her zaman
- 5. POST /entegrasyon/fatura: `Verim_1.FATURA` 29 `Fatura_UUID`: her zaman
- 5. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1078 `DeleteDateTime`: her zaman
- 5. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1078 `KimlikTmp`: formun satır başına verdiği geçici negatif sayaç (oturumda artar: izde -1…-3, fatura-1'de -15…-17); API satır sırasına göre -1, -2… yazar, okunmaz (yazma-fatura.md 6.1)
- 5. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1078 `FaturaDT_UUID`: her zaman
- 5. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1078 `Fatura_UUID`: her zaman
- 5. POST /entegrasyon/fatura: `Verim_1.IRSALIYE` 1059 `SAAT`: her zaman
- 5. POST /entegrasyon/fatura: `Verim_1.IRSALIYE` 1059 `Irsaliye_UUID`: her zaman
- 5. POST /entegrasyon/fatura: `Verim_1.STOKKART` 9 `SatirVerNo`: her zaman
- 5. POST /entegrasyon/fatura: `Verim_1.TABLODEGKISI` 2471 `EKLEMESAATI`: her zaman
- 6. POST /entegrasyon/fatura: `Verim_1.CARIKART` 9 `SatirVerNo`: her zaman
- 6. POST /entegrasyon/fatura: `Verim_1.EDITTEMP` yalnız ERP'de {"Belge_FID": 30, "Kullanici_FID": 1, "TabloAdi": "FATURA"}: programın belge kilidi (form açılınca yazılır); ardışık girilen faturalarda kayıttan sonra silinmeden kalabiliyor (F10 izi, kdvdahil-1, faturayuvarlama-1; fatura-1 ve satisfatura'da kalmadı, nedeni bilinmiyor). API belge kilidi tutmaz (yazma-fatura.md F10)
- 6. POST /entegrasyon/fatura: `Verim_1.FATURA` 30 `SAAT`: her zaman
- 6. POST /entegrasyon/fatura: `Verim_1.FATURA` 30 `SatirVerNo`: her zaman
- 6. POST /entegrasyon/fatura: `Verim_1.FATURA` 30 `Fatura_UUID`: her zaman
- 6. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1079 `DeleteDateTime`: her zaman
- 6. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1079 `KimlikTmp`: formun satır başına verdiği geçici negatif sayaç (oturumda artar: izde -1…-3, fatura-1'de -15…-17); API satır sırasına göre -1, -2… yazar, okunmaz (yazma-fatura.md 6.1)
- 6. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1079 `FaturaDT_UUID`: her zaman
- 6. POST /entegrasyon/fatura: `Verim_1.FATURADT` 1079 `Fatura_UUID`: her zaman
- 6. POST /entegrasyon/fatura: `Verim_1.IRSALIYE` 1060 `SAAT`: her zaman
- 6. POST /entegrasyon/fatura: `Verim_1.IRSALIYE` 1060 `Irsaliye_UUID`: her zaman
- 6. POST /entegrasyon/fatura: `Verim_1.KASAISLEM` 156 `SAAT`: her zaman
- 6. POST /entegrasyon/fatura: `Verim_1.KASAISLEM` 156 `KasaIslem_UUID`: her zaman
- 6. POST /entegrasyon/fatura: `Verim_1.KASAISLEM` 156 `Fatura_UUID`: her zaman
- 6. POST /entegrasyon/fatura: `Verim_1.STOKKART` 9 `SatirVerNo`: her zaman
- 6. POST /entegrasyon/fatura: `Verim_1.TABLODEGKISI` 2472 `EKLEMESAATI`: her zaman
- 6. POST /entegrasyon/fatura: `Verim_1.TABLODEGKISI` 2473 `EKLEMESAATI`: her zaman
- 7. POST /entegrasyon/kasa/islem: `Verim_1.CARIKART` 4 `SatirVerNo`: her zaman
- 7. POST /entegrasyon/kasa/islem: `Verim_1.KASAISLEM` 157 `SAAT`: her zaman
- 7. POST /entegrasyon/kasa/islem: `Verim_1.KASAISLEM` 157 `KasaIslem_UUID`: her zaman
- 7. POST /entegrasyon/kasa/islem: `Verim_1.TABLODEGKISI` 2474 `EKLEMESAATI`: her zaman

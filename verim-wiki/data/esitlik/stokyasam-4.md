# Eşitlik testi: stokyasam-4

- Zaman: 2026-12-14 17:03
- Sonuç: **ERP = API = Günlük (açıklanmamış fark yok)**
- Bilinçli/doğal farklar: 8

## A. ERP = API (adım adım veri farkı)

| Tablo | Durum | API (+ekle −sil ~değiş) | Fark |
|---|---|---|---|
| **1. POST /entegrasyon/stok/kart ↔ ERP adım 1** | | | |
| `VerimSQL.KULLANICIYETKI` | ✅ | +0 -0 ~0 |  |
| `Verim_1.STOKKART` | ✅ | +1 -0 ~0 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +1 -0 ~0 |  |
| `Verim_1.rpr_DELETEDRECORDS` | ✅ | +0 -0 ~0 |  |
| **7. PATCH /entegrasyon/stok/kart/10 ↔ ERP adım 2** | | | |
| `Verim_1.STOKKART` | ✅ | +0 -0 ~1 |  |
| `Verim_1.TABLODEGKISI` | ✅ | +0 -0 ~1 |  |
| `Verim_1.rpr_DELETEDRECORDS` | ✅ | +0 -0 ~0 |  |
| **9. DELETE /entegrasyon/stok/kart/10 ↔ ERP adım 3** | | | |
| `Verim_1.SILINEN` | ✅ | +1 -0 ~0 |  |
| `Verim_1.STOKKART` | ✅ | +0 -1 ~0 |  |
| `Verim_1.rpr_DELETEDRECORDS` | ✅ | +2 -0 ~0 |  |

## B–E. Günlük, başarısızlık, tekrar, şema

| Kontrol | Durum | Ayrıntı |
|---|---|---|
| 1. POST /entegrasyon/stok/kart: HTTP 201 | ✅ | 201 |
| 1. POST /entegrasyon/stok/kart: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 1. POST /entegrasyon/stok/kart: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-stokyasam-4-20261214170225-1 |
| 1. POST /entegrasyon/stok/kart: işlem adı StokKartEkle | ✅ | StokKartEkle |
| 1. POST /entegrasyon/stok/kart: şema sürümü kayıtlı (E) | ✅ | f2886666d600 |
| 1. POST /entegrasyon/stok/kart: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 1. POST /entegrasyon/stok/kart: beklenen tablolar günlükte (STOKKART) | ✅ |  |
| 1. POST /entegrasyon/stok/kart: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 1. POST /entegrasyon/stok/kart: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 201 evet |
| 1. POST /entegrasyon/stok/kart: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 2. POST /entegrasyon/stok/kart: HTTP 403 | ✅ | 403 |
| 2. POST /entegrasyon/stok/kart: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 2. POST /entegrasyon/stok/kart: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 3. PATCH /entegrasyon/stok/kart/10: HTTP 403 | ✅ | 403 |
| 3. PATCH /entegrasyon/stok/kart/10: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 3. PATCH /entegrasyon/stok/kart/10: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 4. DELETE /entegrasyon/stok/kart/10: HTTP 403 | ✅ | 403 |
| 4. DELETE /entegrasyon/stok/kart/10: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 4. DELETE /entegrasyon/stok/kart/10: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 5. POST /entegrasyon/stok/kart: HTTP 409 | ✅ | 409 |
| 5. POST /entegrasyon/stok/kart: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 5. POST /entegrasyon/stok/kart: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(409, 'Reddedildi')] |
| 6. PATCH /entegrasyon/stok/kart/10: HTTP 409 | ✅ | 409 |
| 6. PATCH /entegrasyon/stok/kart/10: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 6. PATCH /entegrasyon/stok/kart/10: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(409, 'Reddedildi')] |
| 7. PATCH /entegrasyon/stok/kart/10: HTTP 200 | ✅ | 200 |
| 7. PATCH /entegrasyon/stok/kart/10: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 7. PATCH /entegrasyon/stok/kart/10: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-stokyasam-4-20261214170225-7 |
| 7. PATCH /entegrasyon/stok/kart/10: işlem adı StokKartDuzenle | ✅ | StokKartDuzenle |
| 7. PATCH /entegrasyon/stok/kart/10: şema sürümü kayıtlı (E) | ✅ | a7e2635fc54d |
| 7. PATCH /entegrasyon/stok/kart/10: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 7. PATCH /entegrasyon/stok/kart/10: beklenen tablolar günlükte (STOKKART) | ✅ |  |
| 7. PATCH /entegrasyon/stok/kart/10: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 7. PATCH /entegrasyon/stok/kart/10: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 200 evet |
| 7. PATCH /entegrasyon/stok/kart/10: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 8. DELETE /entegrasyon/stok/kart/10: HTTP 409 | ✅ | 409 |
| 8. DELETE /entegrasyon/stok/kart/10: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 8. DELETE /entegrasyon/stok/kart/10: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(409, 'Reddedildi')] |
| 9. DELETE /entegrasyon/stok/kart/10: HTTP 204 | ✅ | 204 |
| 9. DELETE /entegrasyon/stok/kart/10: işlem günlüğünde tek satır, hata günlüğünde yok | ✅ | işlem 1, hata 0 |
| 9. DELETE /entegrasyon/stok/kart/10: günlük satırında tekrar anahtarı bu isteğin | ✅ | esitlik-stokyasam-4-20261214170225-9 |
| 9. DELETE /entegrasyon/stok/kart/10: işlem adı StokKartSil | ✅ | StokKartSil |
| 9. DELETE /entegrasyon/stok/kart/10: şema sürümü kayıtlı (E) | ✅ | 974e397d9d3d |
| 9. DELETE /entegrasyon/stok/kart/10: günlükteki her değişiklik veritabanında, değerler aynı (B) | ✅ |  |
| 9. DELETE /entegrasyon/stok/kart/10: beklenen tablolar günlükte (STOKKART) | ✅ |  |
| 9. DELETE /entegrasyon/stok/kart/10: veritabanındaki her değişen satır günlükte (B) | ✅ |  |
| 9. DELETE /entegrasyon/stok/kart/10: tekrar → aynı yanıt, `Tekrar-Cevabi: evet` (D) | ✅ | 204 evet |
| 9. DELETE /entegrasyon/stok/kart/10: tekrar veri değiştirmedi, yeni işlem günlüğü yok (D) | ✅ | fark yok; anahtarla 1, tekrarın kayıt no'suyla 0 satır |
| 10. DELETE /entegrasyon/stok/kart/10: HTTP 404 | ✅ | 404 |
| 10. DELETE /entegrasyon/stok/kart/10: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 10. DELETE /entegrasyon/stok/kart/10: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(404, 'Reddedildi')] |
| koşu boyunca işlem günlüğü satırı = başarılı istek sayısı (D) | ✅ | 3 satır, 3 başarılı istek |
| son istekten sonra gecikmeli veri yazımı yok | ✅ |  |
| istekler sırasında şema günlüğünde `Durdur` yok (E) | ✅ | 0 olay |

## Bilinçli ve doğal farklar (kurala göre dışlanan)

- 1. POST /entegrasyon/stok/kart: `VerimSQL.KULLANICIYETKI` 3823 `YetkiKodu`: stok kartı formu açılınca program UPDATE KULLANICIYETKI SET YetkiKodu='StokFiyatIsleme' WHERE YetkiKodu='StokMaliyetiIzleme' çalıştırır (yetki.md açık soru 1); API VerimSQL'e yazmaz. stokyasam-4'te görüldü: kullanıcı 4'ün 'Yetki Güncelle' ile açılan satırlarında StokMaliyetiIzleme vardı
- 1. POST /entegrasyon/stok/kart: `Verim_1.STOKKART` 10 `SatirVerNo`: her zaman
- 1. POST /entegrasyon/stok/kart: `Verim_1.TABLODEGKISI` 2475 `EKLEMESAATI`: her zaman
- 1. POST /entegrasyon/stok/kart: `Verim_1.rpr_DELETEDRECORDS` yalnız ERP'de {"DeletedRecord_ID": null, "TableNameOfDeletedRecord": "STOKKARTETIKETDEGER", "isDeletedFromWeb": false}: program her kayıtta boş etiket temizliği DELETE'i çalıştırıyor (0 satır), trigger yine iz satırı yazıyor; API bu DELETE'i yapmıyor (yazma-stok.md reçete 1 adım 7)
- 7. PATCH /entegrasyon/stok/kart/10: `Verim_1.STOKKART` 10 `SatirVerNo`: her zaman
- 7. PATCH /entegrasyon/stok/kart/10: `Verim_1.TABLODEGKISI` 2475 `DEGISTIRMESAATI`: her zaman
- 7. PATCH /entegrasyon/stok/kart/10: `Verim_1.rpr_DELETEDRECORDS` yalnız ERP'de {"DeletedRecord_ID": null, "TableNameOfDeletedRecord": "STOKKARTETIKETDEGER", "isDeletedFromWeb": false}: program her kayıtta boş etiket temizliği DELETE'i çalıştırıyor (0 satır), trigger yine iz satırı yazıyor; API bu DELETE'i yapmıyor (yazma-stok.md reçete 1 adım 7)
- 9. DELETE /entegrasyon/stok/kart/10: `Verim_1.SILINEN` 1307 `Saat`: her zaman

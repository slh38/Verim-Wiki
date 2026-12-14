# Eşitlik testi: yetki-1

- Zaman: 2026-12-14 16:36
- Sonuç: **ERP = API = Günlük (açıklanmamış fark yok)**
- Bilinçli/doğal farklar: 0

## A. ERP = API (adım adım veri farkı)

| Tablo | Durum | API (+ekle −sil ~değiş) | Fark |
|---|---|---|---|

## B–E. Günlük, başarısızlık, tekrar, şema

| Kontrol | Durum | Ayrıntı |
|---|---|---|
| 1. POST /entegrasyon/stok/kart: HTTP 403 | ✅ | 403 |
| 1. POST /entegrasyon/stok/kart: ret nedeni 'StokEkleme' | ✅ | Bu işlem için 'StokEkleme' yetkisi gerekiyor. |
| 1. POST /entegrasyon/stok/kart: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 1. POST /entegrasyon/stok/kart: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 2. PATCH /entegrasyon/stok/kart/5: HTTP 403 | ✅ | 403 |
| 2. PATCH /entegrasyon/stok/kart/5: ret nedeni 'StokDegistirme' | ✅ | Bu işlem için 'StokDegistirme' yetkisi gerekiyor. |
| 2. PATCH /entegrasyon/stok/kart/5: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 2. PATCH /entegrasyon/stok/kart/5: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 3. DELETE /entegrasyon/stok/kart/9: HTTP 403 | ✅ | 403 |
| 3. DELETE /entegrasyon/stok/kart/9: ret nedeni 'StokSilme' | ✅ | Bu işlem için 'StokSilme' yetkisi gerekiyor. |
| 3. DELETE /entegrasyon/stok/kart/9: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 3. DELETE /entegrasyon/stok/kart/9: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 4. POST /entegrasyon/stok/kart/5/birim: HTTP 403 | ✅ | 403 |
| 4. POST /entegrasyon/stok/kart/5/birim: ret nedeni 'StokDegistirme' | ✅ | Bu işlem için 'StokDegistirme' yetkisi gerekiyor. |
| 4. POST /entegrasyon/stok/kart/5/birim: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 4. POST /entegrasyon/stok/kart/5/birim: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 5. PUT /entegrasyon/stok/kart/4/fiyat: HTTP 403 | ✅ | 403 |
| 5. PUT /entegrasyon/stok/kart/4/fiyat: ret nedeni 'StokDegistirme' | ✅ | Bu işlem için 'StokDegistirme' yetkisi gerekiyor. |
| 5. PUT /entegrasyon/stok/kart/4/fiyat: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 5. PUT /entegrasyon/stok/kart/4/fiyat: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 6. POST /entegrasyon/stok/kart/5/barkod: HTTP 403 | ✅ | 403 |
| 6. POST /entegrasyon/stok/kart/5/barkod: ret nedeni 'StokDegistirme' | ✅ | Bu işlem için 'StokDegistirme' yetkisi gerekiyor. |
| 6. POST /entegrasyon/stok/kart/5/barkod: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 6. POST /entegrasyon/stok/kart/5/barkod: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 7. DELETE /entegrasyon/stok/kart/5/barkod/8: HTTP 403 | ✅ | 403 |
| 7. DELETE /entegrasyon/stok/kart/5/barkod/8: ret nedeni 'StokDegistirme' | ✅ | Bu işlem için 'StokDegistirme' yetkisi gerekiyor. |
| 7. DELETE /entegrasyon/stok/kart/5/barkod/8: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 7. DELETE /entegrasyon/stok/kart/5/barkod/8: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 8. POST /entegrasyon/stok/liste: HTTP 403 | ✅ | 403 |
| 8. POST /entegrasyon/stok/liste: ret nedeni 'StokEkleme' | ✅ | Bu işlem için 'StokEkleme' yetkisi gerekiyor. |
| 8. POST /entegrasyon/stok/liste: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 8. POST /entegrasyon/stok/liste: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 9. POST /entegrasyon/stok/fis: HTTP 403 | ✅ | 403 |
| 9. POST /entegrasyon/stok/fis: ret nedeni 'ST_SairGirisEkleme' | ✅ | Bu işlem için 'ST_SairGirisEkleme' yetkisi gerekiyor. |
| 9. POST /entegrasyon/stok/fis: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 9. POST /entegrasyon/stok/fis: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 10. POST /entegrasyon/stok/fis: HTTP 403 | ✅ | 403 |
| 10. POST /entegrasyon/stok/fis: ret nedeni 'ST_SairCikisEkleme' | ✅ | Bu işlem için 'ST_SairCikisEkleme' yetkisi gerekiyor. |
| 10. POST /entegrasyon/stok/fis: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 10. POST /entegrasyon/stok/fis: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 11. PUT /entegrasyon/stok/fis/38: HTTP 403 | ✅ | 403 |
| 11. PUT /entegrasyon/stok/fis/38: ret nedeni 'ST_SairGirisDegistirme' | ✅ | Bu işlem için 'ST_SairGirisDegistirme' yetkisi gerekiyor. |
| 11. PUT /entegrasyon/stok/fis/38: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 11. PUT /entegrasyon/stok/fis/38: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 12. DELETE /entegrasyon/stok/fis/34: HTTP 403 | ✅ | 403 |
| 12. DELETE /entegrasyon/stok/fis/34: ret nedeni 'ST_SairGirisSilme' | ✅ | Bu işlem için 'ST_SairGirisSilme' yetkisi gerekiyor. |
| 12. DELETE /entegrasyon/stok/fis/34: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 12. DELETE /entegrasyon/stok/fis/34: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 13. POST /entegrasyon/stok/sayim: HTTP 403 | ✅ | 403 |
| 13. POST /entegrasyon/stok/sayim: ret nedeni 'ST_MalSayimiEkleme' | ✅ | Bu işlem için 'ST_MalSayimiEkleme' yetkisi gerekiyor. |
| 13. POST /entegrasyon/stok/sayim: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 13. POST /entegrasyon/stok/sayim: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 14. POST /entegrasyon/stok/sayim/3/aktar: HTTP 403 | ✅ | 403 |
| 14. POST /entegrasyon/stok/sayim/3/aktar: ret nedeni 'ST_MalSayimiEkleme' | ✅ | Bu işlem için 'ST_MalSayimiEkleme' yetkisi gerekiyor. |
| 14. POST /entegrasyon/stok/sayim/3/aktar: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 14. POST /entegrasyon/stok/sayim/3/aktar: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 15. DELETE /entegrasyon/stok/sayim/3: HTTP 403 | ✅ | 403 |
| 15. DELETE /entegrasyon/stok/sayim/3: ret nedeni 'ST_MalSayimiSilme' | ✅ | Bu işlem için 'ST_MalSayimiSilme' yetkisi gerekiyor. |
| 15. DELETE /entegrasyon/stok/sayim/3: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 15. DELETE /entegrasyon/stok/sayim/3: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 16. POST /entegrasyon/stok/transfer: HTTP 403 | ✅ | 403 |
| 16. POST /entegrasyon/stok/transfer: ret nedeni 'ST_DepoTransferiEkleme' | ✅ | Bu işlem için 'ST_DepoTransferiEkleme' yetkisi gerekiyor. |
| 16. POST /entegrasyon/stok/transfer: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 16. POST /entegrasyon/stok/transfer: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 17. POST /entegrasyon/cari/kart: HTTP 403 | ✅ | 403 |
| 17. POST /entegrasyon/cari/kart: ret nedeni 'CariEkleme' | ✅ | Bu işlem için 'CariEkleme' yetkisi gerekiyor. |
| 17. POST /entegrasyon/cari/kart: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 17. POST /entegrasyon/cari/kart: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 18. PATCH /entegrasyon/cari/kart/9: HTTP 403 | ✅ | 403 |
| 18. PATCH /entegrasyon/cari/kart/9: ret nedeni 'CariDegistirme' | ✅ | Bu işlem için 'CariDegistirme' yetkisi gerekiyor. |
| 18. PATCH /entegrasyon/cari/kart/9: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 18. PATCH /entegrasyon/cari/kart/9: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 19. DELETE /entegrasyon/cari/kart/9: HTTP 403 | ✅ | 403 |
| 19. DELETE /entegrasyon/cari/kart/9: ret nedeni 'CariSilme' | ✅ | Bu işlem için 'CariSilme' yetkisi gerekiyor. |
| 19. DELETE /entegrasyon/cari/kart/9: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 19. DELETE /entegrasyon/cari/kart/9: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 20. POST /entegrasyon/cari/kart/9/acilis: HTTP 403 | ✅ | 403 |
| 20. POST /entegrasyon/cari/kart/9/acilis: ret nedeni 'CariFisleriEkleme' | ✅ | Bu işlem için 'CariFisleriEkleme' yetkisi gerekiyor. |
| 20. POST /entegrasyon/cari/kart/9/acilis: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 20. POST /entegrasyon/cari/kart/9/acilis: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 21. DELETE /entegrasyon/cari/acilis/1024: HTTP 403 | ✅ | 403 |
| 21. DELETE /entegrasyon/cari/acilis/1024: ret nedeni 'CariFisleriSilme' | ✅ | Bu işlem için 'CariFisleriSilme' yetkisi gerekiyor. |
| 21. DELETE /entegrasyon/cari/acilis/1024: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 21. DELETE /entegrasyon/cari/acilis/1024: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 22. POST /entegrasyon/kasa/islem: HTTP 403 | ✅ | 403 |
| 22. POST /entegrasyon/kasa/islem: ret nedeni 'KasaIslemleriEkleme' | ✅ | Bu işlem için 'KasaIslemleriEkleme' yetkisi gerekiyor. |
| 22. POST /entegrasyon/kasa/islem: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 22. POST /entegrasyon/kasa/islem: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 23. PATCH /entegrasyon/kasa/islem/156: HTTP 403 | ✅ | 403 |
| 23. PATCH /entegrasyon/kasa/islem/156: ret nedeni 'KasaIslemleriDegistirme' | ✅ | Bu işlem için 'KasaIslemleriDegistirme' yetkisi gerekiyor. |
| 23. PATCH /entegrasyon/kasa/islem/156: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 23. PATCH /entegrasyon/kasa/islem/156: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 24. DELETE /entegrasyon/kasa/islem/157: HTTP 403 | ✅ | 403 |
| 24. DELETE /entegrasyon/kasa/islem/157: ret nedeni 'KasaIslemleriSilme' | ✅ | Bu işlem için 'KasaIslemleriSilme' yetkisi gerekiyor. |
| 24. DELETE /entegrasyon/kasa/islem/157: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 24. DELETE /entegrasyon/kasa/islem/157: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 25. POST /entegrasyon/kasa/fis: HTTP 403 | ✅ | 403 |
| 25. POST /entegrasyon/kasa/fis: ret nedeni 'KasaIslemleriEkleme' | ✅ | Bu işlem için 'KasaIslemleriEkleme' yetkisi gerekiyor. |
| 25. POST /entegrasyon/kasa/fis: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 25. POST /entegrasyon/kasa/fis: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 26. DELETE /entegrasyon/kasa/fis/11: HTTP 403 | ✅ | 403 |
| 26. DELETE /entegrasyon/kasa/fis/11: ret nedeni 'KasaIslemleriSilme' | ✅ | Bu işlem için 'KasaIslemleriSilme' yetkisi gerekiyor. |
| 26. DELETE /entegrasyon/kasa/fis/11: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 26. DELETE /entegrasyon/kasa/fis/11: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 27. POST /entegrasyon/kasa/virman: HTTP 403 | ✅ | 403 |
| 27. POST /entegrasyon/kasa/virman: ret nedeni 'KasaIslemleriEkleme' | ✅ | Bu işlem için 'KasaIslemleriEkleme' yetkisi gerekiyor. |
| 27. POST /entegrasyon/kasa/virman: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 27. POST /entegrasyon/kasa/virman: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 28. DELETE /entegrasyon/kasa/virman/99999: HTTP 403 | ✅ | 403 |
| 28. DELETE /entegrasyon/kasa/virman/99999: ret nedeni 'KasaIslemleriSilme' | ✅ | Bu işlem için 'KasaIslemleriSilme' yetkisi gerekiyor. |
| 28. DELETE /entegrasyon/kasa/virman/99999: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 28. DELETE /entegrasyon/kasa/virman/99999: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 29. POST /entegrasyon/kasa/banka: HTTP 403 | ✅ | 403 |
| 29. POST /entegrasyon/kasa/banka: ret nedeni 'KasaIslemleriEkleme' | ✅ | Bu işlem için 'KasaIslemleriEkleme' yetkisi gerekiyor. |
| 29. POST /entegrasyon/kasa/banka: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 29. POST /entegrasyon/kasa/banka: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 30. DELETE /entegrasyon/kasa/banka/132: HTTP 403 | ✅ | 403 |
| 30. DELETE /entegrasyon/kasa/banka/132: ret nedeni 'KasaIslemleriSilme' | ✅ | Bu işlem için 'KasaIslemleriSilme' yetkisi gerekiyor. |
| 30. DELETE /entegrasyon/kasa/banka/132: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 30. DELETE /entegrasyon/kasa/banka/132: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 31. POST /entegrasyon/kasa/doviz: HTTP 403 | ✅ | 403 |
| 31. POST /entegrasyon/kasa/doviz: ret nedeni 'KasaIslemleriEkleme' | ✅ | Bu işlem için 'KasaIslemleriEkleme' yetkisi gerekiyor. |
| 31. POST /entegrasyon/kasa/doviz: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 31. POST /entegrasyon/kasa/doviz: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 32. GET /entegrasyon/kasa/kur: HTTP 403 | ✅ | 403 |
| 32. GET /entegrasyon/kasa/kur: ret nedeni 'KasaIslemleriEkleme' | ✅ | Bu işlem için 'KasaIslemleriEkleme' yetkisi gerekiyor. |
| 32. GET /entegrasyon/kasa/kur: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 32. GET /entegrasyon/kasa/kur: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 33. DELETE /entegrasyon/kasa/doviz/153: HTTP 403 | ✅ | 403 |
| 33. DELETE /entegrasyon/kasa/doviz/153: ret nedeni 'KasaIslemleriSilme' | ✅ | Bu işlem için 'KasaIslemleriSilme' yetkisi gerekiyor. |
| 33. DELETE /entegrasyon/kasa/doviz/153: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 33. DELETE /entegrasyon/kasa/doviz/153: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 34. POST /entegrasyon/siparis: HTTP 403 | ✅ | 403 |
| 34. POST /entegrasyon/siparis: ret nedeni 'SP_AlinanSiparisEkleme' | ✅ | Bu işlem için 'SP_AlinanSiparisEkleme' yetkisi gerekiyor. |
| 34. POST /entegrasyon/siparis: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 34. POST /entegrasyon/siparis: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 35. POST /entegrasyon/siparis: HTTP 403 | ✅ | 403 |
| 35. POST /entegrasyon/siparis: ret nedeni 'SP_VerilenTeklifEkleme' | ✅ | Bu işlem için 'SP_VerilenTeklifEkleme' yetkisi gerekiyor. |
| 35. POST /entegrasyon/siparis: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 35. POST /entegrasyon/siparis: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 36. PUT /entegrasyon/siparis/1040: HTTP 403 | ✅ | 403 |
| 36. PUT /entegrasyon/siparis/1040: ret nedeni 'SP_AlinanSiparisDegistirme' | ✅ | Bu işlem için 'SP_AlinanSiparisDegistirme' yetkisi gerekiyor. |
| 36. PUT /entegrasyon/siparis/1040: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 36. PUT /entegrasyon/siparis/1040: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 37. DELETE /entegrasyon/siparis/1040: HTTP 403 | ✅ | 403 |
| 37. DELETE /entegrasyon/siparis/1040: ret nedeni 'SP_AlinanSiparisSilme' | ✅ | Bu işlem için 'SP_AlinanSiparisSilme' yetkisi gerekiyor. |
| 37. DELETE /entegrasyon/siparis/1040: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 37. DELETE /entegrasyon/siparis/1040: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 38. POST /entegrasyon/siparis/1033/siparise-donustur: HTTP 403 | ✅ | 403 |
| 38. POST /entegrasyon/siparis/1033/siparise-donustur: ret nedeni 'SP_AlinanSiparisEkleme' | ✅ | Bu işlem için 'SP_AlinanSiparisEkleme' yetkisi gerekiyor. |
| 38. POST /entegrasyon/siparis/1033/siparise-donustur: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 38. POST /entegrasyon/siparis/1033/siparise-donustur: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 39. POST /entegrasyon/siparis/1040/iptal: HTTP 403 | ✅ | 403 |
| 39. POST /entegrasyon/siparis/1040/iptal: ret nedeni 'SP_AlinanSiparisDegistirme' | ✅ | Bu işlem için 'SP_AlinanSiparisDegistirme' yetkisi gerekiyor. |
| 39. POST /entegrasyon/siparis/1040/iptal: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 39. POST /entegrasyon/siparis/1040/iptal: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 40. POST /entegrasyon/fatura: HTTP 403 | ✅ | 403 |
| 40. POST /entegrasyon/fatura: ret nedeni 'FT_AlisEkleme' | ✅ | Bu işlem için 'FT_AlisEkleme' yetkisi gerekiyor. |
| 40. POST /entegrasyon/fatura: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 40. POST /entegrasyon/fatura: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 41. POST /entegrasyon/fatura: HTTP 403 | ✅ | 403 |
| 41. POST /entegrasyon/fatura: ret nedeni 'FT_SatisEkleme' | ✅ | Bu işlem için 'FT_SatisEkleme' yetkisi gerekiyor. |
| 41. POST /entegrasyon/fatura: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 41. POST /entegrasyon/fatura: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 42. PUT /entegrasyon/fatura/29: HTTP 403 | ✅ | 403 |
| 42. PUT /entegrasyon/fatura/29: ret nedeni 'FT_AlisDegistirme' | ✅ | Bu işlem için 'FT_AlisDegistirme' yetkisi gerekiyor. |
| 42. PUT /entegrasyon/fatura/29: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 42. PUT /entegrasyon/fatura/29: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 43. DELETE /entegrasyon/fatura/30: HTTP 403 | ✅ | 403 |
| 43. DELETE /entegrasyon/fatura/30: ret nedeni 'FT_AlisSilme' | ✅ | Bu işlem için 'FT_AlisSilme' yetkisi gerekiyor. |
| 43. DELETE /entegrasyon/fatura/30: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 43. DELETE /entegrasyon/fatura/30: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 44. POST /entegrasyon/fatura: HTTP 403 | ✅ | 403 |
| 44. POST /entegrasyon/fatura: ret nedeni 'Depo 2' | ✅ | Bu işlem için 'Depo 2' yetkisi gerekiyor. |
| 44. POST /entegrasyon/fatura: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 44. POST /entegrasyon/fatura: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 45. POST /entegrasyon/siparis: HTTP 403 | ✅ | 403 |
| 45. POST /entegrasyon/siparis: ret nedeni 'Depo 2' | ✅ | Bu işlem için 'Depo 2' yetkisi gerekiyor. |
| 45. POST /entegrasyon/siparis: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 45. POST /entegrasyon/siparis: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 46. POST /entegrasyon/stok/fis: HTTP 403 | ✅ | 403 |
| 46. POST /entegrasyon/stok/fis: ret nedeni 'Depo 2' | ✅ | Bu işlem için 'Depo 2' yetkisi gerekiyor. |
| 46. POST /entegrasyon/stok/fis: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 46. POST /entegrasyon/stok/fis: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 47. POST /entegrasyon/stok/sayim: HTTP 403 | ✅ | 403 |
| 47. POST /entegrasyon/stok/sayim: ret nedeni 'Depo 2' | ✅ | Bu işlem için 'Depo 2' yetkisi gerekiyor. |
| 47. POST /entegrasyon/stok/sayim: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 47. POST /entegrasyon/stok/sayim: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 48. POST /entegrasyon/stok/transfer: HTTP 403 | ✅ | 403 |
| 48. POST /entegrasyon/stok/transfer: ret nedeni 'Depo 2' | ✅ | Bu işlem için 'Depo 2' yetkisi gerekiyor. |
| 48. POST /entegrasyon/stok/transfer: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 48. POST /entegrasyon/stok/transfer: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 49. POST /entegrasyon/stok/transfer: HTTP 403 | ✅ | 403 |
| 49. POST /entegrasyon/stok/transfer: ret nedeni 'Depo 2' | ✅ | Bu işlem için 'Depo 2' yetkisi gerekiyor. |
| 49. POST /entegrasyon/stok/transfer: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 49. POST /entegrasyon/stok/transfer: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 50. POST /entegrasyon/siparis: HTTP 403 | ✅ | 403 |
| 50. POST /entegrasyon/siparis: ret nedeni 'Depo 2' | ✅ | Bu işlem için 'Depo 2' yetkisi gerekiyor. |
| 50. POST /entegrasyon/siparis: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 50. POST /entegrasyon/siparis: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 51. POST /entegrasyon/fatura: HTTP 403 | ✅ | 403 |
| 51. POST /entegrasyon/fatura: ret nedeni 'KasaIslemleriEkleme' | ✅ | Bu işlem için 'KasaIslemleriEkleme' yetkisi gerekiyor. |
| 51. POST /entegrasyon/fatura: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 51. POST /entegrasyon/fatura: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 52. PUT /entegrasyon/fatura/99999: HTTP 403 | ✅ | 403 |
| 52. PUT /entegrasyon/fatura/99999: ret nedeni 'FT_AlisDegistirme' | ✅ | Bu işlem için 'FT_AlisDegistirme' yetkisi gerekiyor. |
| 52. PUT /entegrasyon/fatura/99999: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 52. PUT /entegrasyon/fatura/99999: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 53. DELETE /entegrasyon/siparis/99999: HTTP 403 | ✅ | 403 |
| 53. DELETE /entegrasyon/siparis/99999: ret nedeni 'SP_AlinanSiparisSilme' | ✅ | Bu işlem için 'SP_AlinanSiparisSilme' yetkisi gerekiyor. |
| 53. DELETE /entegrasyon/siparis/99999: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 53. DELETE /entegrasyon/siparis/99999: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| 54. DELETE /entegrasyon/stok/fis/99999: HTTP 403 | ✅ | 403 |
| 54. DELETE /entegrasyon/stok/fis/99999: ret nedeni 'ST_SairGirisSilme' | ✅ | Bu işlem için 'ST_SairGirisSilme' yetkisi gerekiyor. |
| 54. DELETE /entegrasyon/stok/fis/99999: başarısız istek veri değiştirmedi (C) | ✅ |  |
| 54. DELETE /entegrasyon/stok/fis/99999: işlem günlüğünde yok, hata günlüğünde var (C) | ✅ | işlem 0, hata [(403, 'Reddedildi')] |
| koşu boyunca işlem günlüğü satırı = başarılı istek sayısı (D) | ✅ | 0 satır, 0 başarılı istek |
| son istekten sonra gecikmeli veri yazımı yok | ✅ |  |
| istekler sırasında şema günlüğünde `Durdur` yok (E) | ✅ | 0 olay |


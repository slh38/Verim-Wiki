# Performans koşusu A4312

- API: http://localhost:5090 (yazma-test), veritabanı test_Verim_1, günlük test_VerimApi
- Zaman: 2026-12-14 16:50

## 1. Tek istek süreleri (sıralı, ısınmadan sonra)

| İşlem | n | Başarılı | İstemci ms (medyan / en çok) | Transaction ms (medyan / en çok) | SQL komutu |
|---|---:|---:|---:|---:|---:|
| Stok kartı ekle | 10 | 10 | 2 / 4 | 1 / 2 | 11 |
| Cari kart ekle | 10 | 10 | 2 / 3 | 0 / 1 | 8 |
| Kasa tahsil | 10 | 10 | 3 / 3 | 1 / 2 | 10 |
| Stok fişi (2 satır) | 10 | 10 | 7 / 8 | 5 / 6 | 16 |
| Sipariş (2 satır) | 10 | 10 | 12 / 43 | 10 / 40 | 17 |
| Alış faturası (2 satır) | 10 | 10 | 7 / 8 | 6 / 6 | 20 |
| Satış faturası nakit (2 satır) | 10 | 10 | 9 / 10 | 7 / 8 | 30 |
| Stok fişi (100 satır) | 3 | 3 | 199 / 201 | 196 / 198 | 213 |
| Sipariş (100 satır) | 3 | 3 | 490 / 501 | 487 / 498 | 214 |
| Alış faturası (100 satır) | 3 | 3 | 210 / 221 | 207 / 218 | 315 |

## 2. Eşzamanlı istekler

| Senaryo | Sonuç | Beklenen | Tutarlılık (doğrudan SQL) | Karar |
|---|---|---|---|---|
| 10 alış faturası aynı anda (seri no) | 201 × 10 | 10 × 201, numaralar tekil | 10 farklı numara / 10 | ✅ |
| 10 kasa tahsili aynı anda (kasa toplamı) | 201 × 10 | 10 × 201, GIREN +70 | GIREN +70.000000 | ✅ |
| Aynı sipariş satırı (4) için 5 × 2 fatura aynı anda | 201 × 2, 409 × 3 | 2 × 201, 3 × 409 | faturalanan 4.000000, KARSILANAN 4.000000, KALAN 0.000000, SP_Karsilandi | ✅ |
| Aynı stok kodu 5 kart aynı anda | 201 × 1, 409 × 4 | 1 × 201, 4 × 409 | 1 kart | ✅ |
| Aynı kart aynı sürümle 5 düzenleme aynı anda | 200 × 1, 409 × 4 | 1 × 200, 4 × 409 | ad: AYNI KOD 1 | ✅ |
| Aynı cari kodu 5 kart aynı anda | 201 × 1, 409 × 4 | 1 × 201, 4 × 409 | 1 kart | ✅ |
| Aynı stok fişini 5 kez silme aynı anda | 200 × 1, 404 × 4 | 1 × 200, 4 × 404 | 0 satır kaldı | ✅ |
| 15 karışık belge (fatura, sipariş, fiş; aynı 3 stok ters sırada) aynı anda | 201 × 15 | 15 × 201, kilitlenme yok | — | ✅ |


---
ozet: Fatura dökümü/yazdırma ve fatura raporlarının view'ı — başlığı cari il/ilçe, özel kodlar, grup ve KDV oranlarına göre ayrılmış KDV toplamlarıyla birlikte verir.
durum: taslak
tanim_hash: 49a231738a
---

## İçerik

FATURA başlığı + CARIKART (IL, ILCE) + OZELLIST (fatura özel kodu, cari özel kodları 1–3, grup) + işlem açıklaması. Ayrıca alt sorgularla **KDV oranına göre ayrılmış toplamlar**: `KDV1`, `KDV8`, `KDV10`, `KDV18`, `KDV20`.

## Dikkat

KDV kırılımları sabit oranlarla (1, 8, 10, 18, 20) yazılmış. Bunların dışındaki bir oran (ör. %0 istisna, ileride değişecek oranlar) kırılımlarda görünmez. Genel amaçlı raporlarda KDV'yi FATURADT'den `GROUP BY KDV` ile hesaplamak daha güvenlidir.

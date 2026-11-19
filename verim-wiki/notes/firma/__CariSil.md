---
ozet: Cari kartı güvenli silme SP'si — carinin 20'den fazla hareket tablosunda kullanılıp kullanılmadığını kontrol eder, kullanılmıyorsa siler ve silme kaydı tutar.
durum: taslak
tanim_hash: 66e567d3ed
---

Parametreler: `@Kullanici_Id`, `@CariKart_Id`.

Kontrol edilen tablolar: BANKAISLEM, KASAISLEM, FATURA, SIPARIS, IRSALIYE, CEKKART, CEKBORDRO, DEKONTISL, TAKSITPLANI, POSTAHSIL, POSHAREKET, KASAFISI, BANKAFISI, CARIBANKA, SPSEVKIYAT, FASON, `__FASON`, `__REZERVASYON`, BAKIMONARIM…

- Kullanılıyorsa: silmez, kullanıldığı tablonun adını döndürür.
- Kullanılmıyorsa: `DELETE CARIKART` (→ `TGR_CARIKART_After_Delete` adres ve özel fiyatları siler), `__SILINENKAYITLAR`'a (tablo, ID, kullanıcı, tarih, saat) yazar, `SELECT 'OK' AS Sonuc` döner.

API'de cari silme bu SP ile yapılmalıdır.

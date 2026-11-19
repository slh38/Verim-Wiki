---
ozet: Stok kartı güvenli silme SP'si — stoğun üretim, reçete, fatura, sipariş, stok fişi, alt stok vb. 30'dan fazla tabloda kullanılıp kullanılmadığını kontrol eder; kullanılmıyorsa barkodlarıyla birlikte siler.
durum: taslak
tanim_hash: 0e660564b4
---

Parametreler: `@Kullanici_Id`, `@StokKart_Id`.

Kontrol: `__URETIM`, `__URETIMDT`, `__URETIMRCT`, `__URETIMRCTDT`, ALTSTOK, ALTSTOKMAMUL, ALTSTOKRECETE, ALTSTOKSIPARIS, ALTSTOKURETIM, AVANTAJLIURUN, BAKIMMALZEME, FATURADT, SIPARISDT, STOKFISIDT…

- Kullanılıyorsa: silmez, tablo adını döndürür.
- Değilse: BARKOD ve STOKKART silinir (→ `TGR_STOKKART_InsteadOf_Delete` FIYAT/STOKBOYUT/TAKIMURUN'u, `__STOKKART_Delete` pazar yeri eşleştirmelerini siler), `__SILINENKAYITLAR`'a yazar, `'OK'` döner.

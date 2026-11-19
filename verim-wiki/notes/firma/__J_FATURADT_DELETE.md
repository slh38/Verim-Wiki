---
ozet: Silinen fatura satırına bağlı müstahsil lokasyon/stok fişlerini, takım detaylarını, sipariş rezervlerini ve sevkiyat barkodlarını temizler.
durum: taslak
tanim_hash: bd7149966c
---

## Ne yapar

1. **Müstahsil makbuzu satırı:** Satırın `LOKASYON` değerine bağlı `STOKFISIDT` (LOKASYON), `STOKFISI` (IRSALIYENO = lokasyon) ve `LOKASYON` kaydını siler. Mezbahada her hayvan/parti alımı bir lokasyon olarak açılıyor; makbuz silinince bu kayıtlar da gider.
2. **Alış faturası / satış iadesi / IR_Alis / IR_SatisIade satırı:** Bağlı `STOKFISIDT` ve `__FATURATAKIMDT` kayıtlarını siler.
3. **Sipariş bağlantılı satır:** `__REZERVSTOK`'ta sevk edilen miktarı geri alır (takım ürünse bileşen birim çarpanlarıyla).
4. `__TABLOSEVKBARKOD` (TabloAdi='FATURA') ve bağlı `SEVKIYATBARKOD` kayıtlarını siler.

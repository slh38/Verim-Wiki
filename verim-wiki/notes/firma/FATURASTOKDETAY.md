---
ozet: Fatura satırına bağlı ek bilgi/konu satırları (ör. ürün teknik detayı); UUID üzerinden satıra otomatik bağlanır.
durum: taslak
---

Kolonlar: `Fatura_FID`, `FaturaDT_FID`, `FaturaTakimDT_FID`, `Konu`, `Aciklama`, `FaturaDT_UUID`. INSERT'te FaturaDT_FID boşsa `TGR_FATURASTOKDETAY_After_Insert` UUID ile bağlar; satır silinince `TGR_FaturaDT_InsteadOf_Delete` siler. İncelenen DB'lerin hiçbirinde veri yok.

Restoranda ürün opsiyonları için kullanılan tablo bu değil, **`__FATURASTOKDETAYI`** (sonda I).

---
ozet: Yeni faturanın ACIKLAMA3 değerini, ilk satırının geldiği siparişin ACIKLAMA3 alanına kopyalar.
durum: taslak
tanim_hash: 820b4b915c
---

Faturanın ilk satırının `SiparisDT_FID`'sinden siparişi bulur ve `SIPARIS.ACIKLAMA3 = FATURA.ACIKLAMA3` yapar (ACIKLAMA3 boş değilse).

**Not:** Trigger fatura INSERT anında çalışır; satırlar genelde sonra eklendiği için çoğu durumda sipariş bulunamaz ve etkisiz kalır.

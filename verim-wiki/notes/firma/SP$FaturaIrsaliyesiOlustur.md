---
ozet: Bir faturanın otomatik irsaliyesi yoksa oluşturur (SP$GetLastSeriNo ile numara verir) ve satırlarını ona bağlar.
durum: taslak
tanim_hash: 6587b3443c
---

Parametre: `@fatura_ID`. FT→IR işlem kodu eşlemesi `TGR_FaturaDT_After_Insert` ile aynıdır. Fatura başlığından kopyalanarak IRSALIYE eklenir. Çağıran: `SP$FisStokToplamlari` (fatura modu).

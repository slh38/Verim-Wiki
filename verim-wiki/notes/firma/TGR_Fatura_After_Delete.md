---
ozet: Silinen faturayı cari bakiyeden düşer, FATURA_DEL'e arşivler, muhasebe/proje kayıtlarını siler ve satırsız kalan irsaliyeleri temizler.
durum: taslak
tanim_hash: b9c43cbbe7
---

## Ne yapar

1. `DELETE FROM IRSALIYE WHERE NOT EXISTS (FATURADT satırı)` — **satırı kalmamış BÜTÜN irsaliyeleri siler** (yalnızca bu faturanınkileri değil).
2. Bu faturaya bağlı irsaliyelerde `Fatura_FID = NULL`, `DRM = ''` yapar (irsaliye tekrar "faturalanmamış" olur).
3. Faturada hâlâ satır varsa `IS_IRSALIYEDEN = 0` olanların `Fatura_FID`'sini NULL yapar.
4. Cari bakiyesinden fatura tutarlarını düşer, SONISLEMTRH'yi yeniler.
5. `FATURA_DEL`'e silinen başlığın kopyasını yazar.
6. `MUHHAREKET` (IslemKodu FT_%, Belge_FID) ve `BAGLIPROJEDT` kayıtlarını siler.
7. `rpr_DELETEDRECORDS`'a (ID, 'FATURA') ekler — senkron/aktarım uygulamaları silinen kaydı buradan öğrenir.

## Dikkat

- 1. adım global bir temizliktir; başka süreçlerin geçici olarak satırsız bıraktığı irsaliyeleri de siler.
- `TGR_Fatura_InsteadOf_Delete` önce çalışır ve satırları zaten siler/ayırır.

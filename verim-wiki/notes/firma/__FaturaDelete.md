---
ozet: Tek bir faturayı siler; bütün temizlik işi FATURA trigger'larına bırakılır.
durum: taslak
tanim_hash: d0479abcf7
---

`DELETE FATURA WITH (READPAST) WHERE Fatura_ID = @FaturaID`. Satırların silinmesi/irsaliyeye dönmesi, cari bakiye düşümü ve arşivleme `TGR_Fatura_InsteadOf_Delete`, `TGR_Fatura_After_Delete`, `__J_FATURA_DELETE` tarafından yapılır.

**Not:** `READPAST` kilitli satırı atlar; fatura başka bir oturumda kilitliyse **hata vermeden hiçbir şey silinmez**.

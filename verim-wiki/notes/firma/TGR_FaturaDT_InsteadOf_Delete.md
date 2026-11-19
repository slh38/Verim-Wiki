---
ozet: Fatura satırı silinmeden önce ona bağlı alt stok, seri, lot, e-fatura vergi, ihracat ve muhasebe kayıtlarını siler; sonra satırı siler.
durum: taslak
tanim_hash: d70671c018
---

Cursor ile **her silinen satır için** sırayla siler:

`ALTSTOK` → `SERIHRKT` → `FATURASTOKDETAY` → (TakimUrun=1 ise) `STOKFISI` → `LOTHAREKET` → `EFATURAVERGI` → `IHRACATSTOK` → **`FATURADT`** → `MUHHAREKET` (IslemKodu FT_%, BelgeDT_FID).

Çok satırlı DELETE'i doğru işler (cursor). Asıl silme bu trigger içinde yapıldığı için after-delete trigger'ları (`TGR_FaturaDT_After_Delete`, `FaturaDTAfterDelete`, `__J_FATURADT_DELETE`) her satır için ayrı tetiklenir.

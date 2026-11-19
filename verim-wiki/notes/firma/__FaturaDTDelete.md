---
ozet: Tek bir fatura satırını ve ona bağlı alt stok, hızlı üretim kaydı, stok fişleri ve fatura stok detaylarını siler.
durum: taslak
tanim_hash: b2727e2771
---

Sırayla:

1. `FATURADT` (READPAST) — trigger'lar zinciri çalışır.
2. `ALTSTOK` (FaturaDT_FID).
3. `__URETIM` (OZELKOD = satır ID'si) — hızlı üretim kaydı.
4. `STOKFISI` (BELGENO = satır ID'si) — satıra bağlı üretim/stok fişleri (döngüyle).
5. `__FATURASTOKDETAYI` (restoran ürün opsiyonları).

**Not:** Satır ID'si `__URETIM.OZELKOD` ve `STOKFISI.BELGENO` alanlarında metin olarak saklanıyor (bağlantı FK değil, metin eşleşmesi).

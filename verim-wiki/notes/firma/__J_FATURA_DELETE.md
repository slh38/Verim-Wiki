---
ozet: Silinen faturaya bağlı stok fişlerini ve satış faturasının otomatik 'Fire Fişi'ni siler.
durum: taslak
tanim_hash: df1a4a211c
---

- Satış faturasıysa `ACIKLAMA = '<FATURANO> nolu Fatura için Fire Fişi'` olan STOKFISI'yi siler (GeraPOS'un lokasyon stoğu yetmediğinde açtığı fire fişi).
- `STOKFISI.Fatura_FID = silinen fatura` olan tüm stok fişlerini döngüyle siler (hızlı üretim, takım ürün fişleri).

**Not:** `__FaturaWebIslemleri` fire fişini `'<FATURANO> nolu için Fire Fişi'` metniyle açıyor ("Fatura" kelimesi yok); bu trigger o metinle eşleşmez, yani web'den açılan fire fişleri bu yoldan silinmez.

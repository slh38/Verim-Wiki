---
ozet: Bir satış faturasındaki reçeteli ürünler için üretim çıkış ve üretim giriş stok fişlerini oluşturur (satış anında hammaddeyi düşüp mamulü üretir).
durum: taslak
tanim_hash: 80994d82fb
---

Parametre: `@fatura_ID`.

1. `__CikisStokFisiKaydet` → `ST_UretimCikis` fişi (hammadde çıkışı).
2. Faturanın her satırı için `__GirisStokFisiKaydet` → `ST_UretimGiris` fişi + `__GirisStokFisiDTKaydet` (mamul girişi), `__TekliCikisStokFisiDTKaydet` (reçete bileşenlerinin çıkışı).
3. Son olarak `__CikisStokFisiDTKaydet`.

Restoranda reçeteli ürünün (ör. döner porsiyonu) satışında hammadde stoğunun düşülmesini sağlar. Alış tarafındaki karşılığı: `__AlisFaturasiGirisCikislariniYap`.

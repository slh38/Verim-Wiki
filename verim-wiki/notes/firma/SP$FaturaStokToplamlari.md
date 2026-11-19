---
ozet: Bir faturadaki stokların toplamlarını (giren, çıkan, alış miktarı, döviz maliyeti, konsinye, kalite, son alış/satış tarihi ve fiyatı) FATURADT + STOKFISIDT hareketlerinden sıfırdan yeniden hesaplar.
durum: taslak
tanim_hash: d245c8eb0c
---

Parametre: `@fatura_ID`. CTE'lerle faturadaki stokların tüm hareketlerini (FATURADT ∪ STOKFISIDT, depo transferi hariç) toplar ve STOKKART'a yazar. Trigger'ların biriktirdiği farkların bozulduğu durumlar için **doğru toplamı** üretir.

Sadece **V1 ve V8**'de var (daha yeni Verim sürümü). Tüm değişen satırlar için toplu karşılığı: `SP$DegisenFaturaStokToplamlari`.

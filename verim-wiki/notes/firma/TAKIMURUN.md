---
ozet: Takım (set/paket) ürün bileşenleri — bir takım stoğunun hangi alt stoklardan, hangi miktarda ve birim fiyatla oluştuğu.
durum: taslak
kolonlar:
  StokKart_FID:
    genel: Bileşen stoğu → STOKKART.
  StokKart2_FID:
    genel: Takım (üst) stok → STOKKART. Trigger bu stoğun TakimUrun bitini 1 yapar.
  Miktar:
    genel: Takımdaki bileşen miktarı.
  Birimi:
    genel: Birim.
  RefCarpan:
    genel: Ana birim çarpanı.
  BirimFiyat:
    genel: Bileşenin takım içindeki birim fiyatı (FIYAT değişince TGR_FIYAT_After_Update günceller).
  ToplamFiyat:
    genel: Miktar × BirimFiyat.
  FiyatGrubu_FID:
    genel: Fiyat grubu.
---

## Yan etkiler

- `TGR_TAKIMURUN_After_InsertUpdate` (tüm DB'ler) ve **aynı içerikli** `TGR_TAKIMURUN_After_Insert&Update` (Altıntabak, V2): takım stoğu için `FIYAT`'a `AutoCreated = 1` toplam fiyat satırı açar/günceller, `STOKKART.TakimUrun = 1` yapar. **Altıntabak ve V2'de iki trigger birlikte var** — aynı işi iki kez yapıyor olabilir.
- `TGR_TAKIMURUN_InsteadOf_Update`: UPDATE'i satır satır uygular.
- `TGR_TAKIMURUN_After_Delete`: AutoCreated fiyatı siler.

Takım fiyatı: `FN$TakimUrunFiyatHesapla(@stok)`; bileşen listesi: `__TakimStoklariniGetir`. Faturada takım satırının bileşen çıkışları `__FATURATAKIMDT` / STOKFISI'de.

---
ozet: Birim setindeki birimler, ana birime çarpanları ve e-Fatura (UN/ECE) birim kodları.
durum: taslak
kolonlar:
  BirimTanim_FID:
    genel: Birim seti → BIRIMTANIM.
  BIRIM:
    genel: Birim adı (Adet, Kg, Koli, Palet…).
  CARPAN:
    genel: Ana birime çarpan (Koli = 10 Adet → 10).
  RefCarpan:
    genel: Referans çarpan (hesaplanan/yüksek hassasiyet).
  EFaturaBirimi:
    genel: "e-Fatura birim kodu (UN/ECE Rec 20): C62 = adet, KGM = kg, MTR = metre, PA = paket, PF = palet, NIU, TNE = ton."
  StokKart_FID:
    genel: Stoğa özel birim tanımı (doluysa sadece o stok için geçerli).
  Guncel:
    genel: "'+' = güncel kayıt."
  EN:
    genel: Ölçü (en) — ebatlı ürün.
---

e-Fatura/e-Arşiv XML'inde satır birimi bu tablodaki `EFaturaBirimi`'nden gelir (yoksa 'C62'). Stoğa özel çarpan istisnaları `BIRIMCARPAN` tablosunda (değişince FIYAT.AnaBirimCarpani güncellenir).

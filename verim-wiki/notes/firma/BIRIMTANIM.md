---
ozet: Birim seti başlığı (ör. 'Adet', 'Kg', 'Koli-Adet') — bir stoğun kullanabileceği birimlerin grubu; birimler ve çarpanları BIRIMTANIMDT'de.
durum: taslak
kolonlar:
  BirimTanimKodu:
    genel: Set kodu.
  BirimTanimAdi:
    genel: Set adı.
---

STOKKART.BirimTanim_FID ile bağlanır. Set özeti: `FN$BirimSeti`, `FN$BirimSetiOzeti`; stoğun birimleri: `FN$StokBirimGetir(@stok)`, `View_STOKBIRIMLERI`.

---
ozet: Fiyat listeleri (satış fiyatı, alış fiyatı, kanal fiyatları, KDV dahil/hariç listeler) — FIYAT satırları bir fiyat grubuna aittir.
durum: taslak
kolonlar:
  FiyatGrubu_ID:
    genel: Birincil anahtar.
  Tanim:
    genel: Liste adı.
    sektor:
      eticaret: "Kanal listeleri: 'EPTT Satış Fiyatı', 'IdefixFiyati', 'AmazonFiyati', Trendyol, Hepsiburada…"
      restoran: "'Satış Fiyatı', 'Alış Fiyatı'."
      siparis: "'KDV DAHİL', 'KDV HARİÇ'."
  Aciklama:
    genel: Açıklama.
  FiyatTurKodu:
    genel: "'Satis_Fiyati' / 'Alis_Fiyati'."
  KdvDurumKodu:
    genel: "'Kdv_Dahil' / 'Kdv_Haric'."
  SiraNo:
    genel: Sıra (FIYAT.FiyatGrubuSiraNo'ya kopyalanır).
  ListelemeSirasi:
    genel: Ekranda listeleme sırası.
---

Varsayılan satış listesi `SECENEK.FiyatGrubu_FID`; carinin listesi `CARIKART.FiyatGrubu_FID`. E-ticarette Verim fiyat grubu ↔ web sitesi fiyat alanı eşlemesi `__FIYATGRUPLARI` (VerimFiyat ↔ ProFiyat) tablosunda.

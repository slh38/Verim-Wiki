---
ozet: "🟧 Stok kartının e-ticaret ek bilgileri — rozetler (hızlı kargo, aynı gün teslim, indirimli, yeni ürün…), desi/kg, stokta yoksa sat, site özel kategorileri. Tüm pazar yeri görünümleri desiyi buradan okur."
durum: taslak
kolonlar:
  ID:
    genel: Birincil anahtar.
  StokKart_FID:
    genel: Stok kartı (kart başına bir satır).
  Desi:
    genel: "Desi (hacimsel ağırlık) — __TY dimensionalWeight, __HB, __TICIMAX (yoksa 1), __HbExcelYapisiOlustur. V21 %45."
  HizliKargo:
    genel: "Hızlı kargo rozeti (V21 %34). __TICIMAX'ta 'UcretsizKargo' olarak gönderiliyor."
  AyniGunTeslim:
    genel: Aynı gün teslim rozeti (%32).
  IndirimliUrun:
    genel: İndirimli ürün rozeti.
  FirsatUrunu:
    genel: Fırsat ürünü.
  SokFiyatliUrun:
    genel: Şok fiyatlı ürün.
  EnUcuzUrun:
    genel: En ucuz ürün.
  OzelUrun:
    genel: Özel ürün.
  SinirliSayidaUrun:
    genel: Sınırlı sayıda.
  YeniUrun:
    genel: Yeni ürün (%8).
  HediyeliUrun:
    genel: Hediyeli ürün.
  StoktaYoksaSat:
    genel: Stok yokken de satışa açık (ön sipariş).
  OzelKategori_FID:
    genel: Site özel kategorisi 1–4 (OzelKategori2..4_FID ile).
  EskiOzelKategori_FID:
    genel: Önceki özel kategori (değişiklik takibi).
  UrunKg:
    genel: Ürün ağırlığı (kg).
  BirlestirmeAdedi:
    genel: Kargoda birleştirilebilecek adet.
  BirlestirilmisDesi:
    genel: Birleştirilmiş paketin desisi.
  BirlestirilmisKg:
    genel: Birleştirilmiş paketin ağırlığı.
kaynaklar:
  - __TY, __HB, __TICIMAX, __Products, __HbExcelYapisiOlustur
  - "profil: V21 39.724, V1 181, V3 2 satır"
---

---
ozet: POS yazdırma yönlendirmesi — hangi kullanıcı/firma için hangi belge türünün (adisyon, hesap, mutfak fişi, Z raporu, etiket) hangi yazıcıya hangi FastReport şablonuyla basılacağı; mutfak fişleri kategoriye göre yazıcıya dağıtılır.
durum: taslak
kolonlar:
  RAPOR_ID:
    genel: Kayıt ID'si.
  YAZICIADI:
    genel: Windows yazıcı adı.
    sektor:
      restoran: "Mutfak istasyonları: 'SALATA', 'IZGARA', 'CORBA', 'KASA'."
      eticaret: "Fiş yazıcıları ('FİŞ', 'YAKUT_FIS…')."
  SABLONADI:
    genel: "FastReport şablon dosyası (.frx): 'HesapGonder.frx', 'Adis_Hesap_Yazdır2', 'Hizli_Satis_1.frx', 'Z-Rapor.frx', '30x40.frx' (etiket)."
  ISLEMTIPI:
    genel: "Belge türü: 'Kategoriye Özel' (mutfak fişi), 'Hesap Yazdır', 'Satış', 'Borç', 'Raporlar', 'Fiyat Etiketi', 'Raf Etiketi'."
  KATEGORI_FID:
    genel: "'Kategoriye Özel' yazdırmada hangi kategorinin ürünleri bu yazıcıya gider → STOKKATEGORI."
  KATEGORI3_FID:
    genel: Aynı amaçla 3. kategori (Altıntabak'ta %88 bununla eşleştirilmiş).
  Kullanici_FID:
    genel: Kullanıcı (her POS kullanıcısı/terminali için ayrı ayar).
  Firma_FID:
    genel: Firma.
---

Altıntabak'ta 1.162 satır — kullanıcı × kategori × yazıcı kombinasyonları. Köken: 🟧.

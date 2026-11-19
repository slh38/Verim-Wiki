---
ozet: Restoran fatura satırına (FATURADT) eklenen ürün opsiyonları ve notlar — 'Soğansız', 'Acılı', 'Kaşarlı' gibi seçimler, ek/indirimli fiyatlarıyla; ayrıca serbest satır notu.
durum: taslak
kolonlar:
  FaturaDT_FID:
    genel: Opsiyonun ait olduğu fatura satırı → FATURADT.
  FaturaStokDetaySablonDT_FID:
    genel: Seçilen opsiyon → __FATURASTOKDETAYSABLONDT. -1 = süre/oturum ek ücreti (__GeraPOSTetikleme).
  FaturaStokDetaySablonFiyati:
    genel: Opsiyonun fiyat etkisi (+ ek ücret, − indirim; ör. -20).
  FaturaStokDetayAciklama:
    genel: Serbest satır notu.
    sektor:
      restoran: "GeraPOS web satışında TVP'deki OZELKOD3 (garson adı) buraya yazılıyor; 'Tek Seferlik İlave oturum ücreti'."
      siparis: "'KAMPANYA', 'KOD-1' gibi notlar."
---

Opsiyon tanımları: şablon `__FATURASTOKDETAYSABLONU` → seçenekler `__FATURASTOKDETAYSABLONDT` → stoğa bağlama `__STOKFATURASABLONU` (stok × seçenek × fiyat). Sepetteki seçimler önce `__SEPETDETAY`'da tutulur, fatura kesilince buraya kopyalanır (`__FaturaWebIslemleri`). Satır açıklaması da 'Ürün - opsiyon1- opsiyon2' olarak güncellenir.

Altıntabak'ta 78.589 kayıt. Köken: 🟧. Çekirdekteki benzer adlı `FATURASTOKDETAY` (sonda I yok) farklı ve boş bir tablodur.

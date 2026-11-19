---
ozet: "İşlem kodu sözlüğü (200 kod): her belge türünün kodu (FT_Satis, KS_Tahsil, CK_CekGiris, MH_MahsupFisi…), Türkçe açıklaması ve grubu. Firma veritabanlarındaki ISLEMKODU kolonlarının anlamı buradan okunur; V21'de 38 nesne VerimSQL.dbo.ISLEMKODU'na çapraz başvuru yapıyor (ekstreler, View_* listeleri)."
durum: taslak
kolonlar:
  IslemKodu:
    genel: "Sayısal/kısa kod (kullanılmıyor gibi; firma tabloları ReferansAdi değerini tutar)."
  ReferansAdi:
    genel: "Asıl kod: firma tablolarındaki ISLEMKODU değeri ('FT_Satis', 'KS_BankayaYatan'). Ayrıca durum kodları ('IptalEdildi', 'Tamamlandi', 'Kdv_Dahil')."
  Aciklama:
    genel: "Türkçe ad ('Satış Faturası', 'Çek Ödeme'); view'lar bunu ISLEMTIPI olarak döner."
  GorunenAciklama_1:
    genel: "Ekranda görünen ad (veride Aciklama ile aynı)."
  Grubu:
    genel: "Belge grubu: Fatura, KasaIslemi, BankaIslemi, CekSenet, CariFisleri, SiparisDurumu…"
  BelgeSerisi:
    genel: "Bu tür için belge serisi tutulur mu (BELGESERISI)."
  Secim:
    genel: Seçim listelerinde göster.
  Muhasebe:
    genel: Muhasebeleştirilebilir tür.
kaynaklar:
  - "profil: yerel ve test 200 satır, aynı içerik"
  - "local-verim21 şema: 38 nesnede VerimSQL.dbo.ISLEMKODU başvurusu"
---

## Not

İşlem kodları firma veritabanlarına kopyalanmıyor, her sorgu VerimSQL'den okuyor. API ve raporlar için:

- Tür filtrelerinde `ReferansAdi`'nı kullanın, metin açıklamayı değil (bkz. finanstaki 'Odeme' / 'Ödeme' tutarsızlığı).
- Firma veritabanı başka bir sunucuya taşınırsa çapraz veritabanı başvuruları (`VerimSQL.dbo.ISLEMKODU`) kırılır; aynı sunucuda VerimSQL bulunmalı.

---
ozet: "🟧 İş emrinin hammadde satırları (emir açılınca reçeteden kopyalanır): stok/hizmet/alt reçete, miktar, birim, fiyat, ölçü değerleri. __UretimGirisCikisYap her bildirimde bu satırlardan orantılı çıkış yazar. Elitra 465.395, Brango 13.678, adım 882."
durum: taslak
kolonlar:
  UretimDT_ID:
    genel: Birincil anahtar.
  Uretim_FID:
    genel: İş emri.
  SATIRTURU:
    genel: "'Stok', 'Recete', 'Açıklama' (çıkışa girmez)."
  StokKart_FID:
    genel: Hammadde.
  UretimRct_FID:
    genel: Alt reçete satırıysa reçete.
  HAMMDKODU:
    genel: Hammadde kodu (kopya).
  HAMMDADI:
    genel: Hammadde adı (kopya).
  MIKTARI:
    genel: Emir için toplam tüketim (reçete × emir miktarı).
  BIRIMMIKTARI:
    genel: Birim başına tüketim.
  URETIMCARPANI:
    genel: "Emir miktarı; çıkış = MIKTARI ÷ URETIMCARPANI × bildirilen."
  PLANLANANMIKTAR:
    genel: Planlanan tüketim.
  BIRIMFIYATI:
    genel: Birim fiyat.
  TOPLAMFIYATI:
    genel: Toplam.
  Depolar_FID:
    genel: Çıkış deposu.
  RECETESATIRI:
    genel: "'+' = reçeteden gelen satır."
  ACIKLAMA:
    genel: Parça açıklaması.
  Deger1:
    genel: Satırın ölçü değerleri (Deger1-4).
  GOSTERIM:
    genel: Ekranda göster.
  SATIR:
    genel: Satır no.
kaynaklar:
  - "__UretimIcinCikisDTInsert, __TGR_URETIMDT_InsteadOf_Delete, __GERAPOSURETIMKAYDET"
  - "profil: Elitra, Brango, adım"
---

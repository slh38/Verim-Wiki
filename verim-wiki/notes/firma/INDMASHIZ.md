---
ozet: İndirim / Masraf / Hizmet kartları — stok olmayan fatura satırları (hizmet bedeli, komisyon, kira, fiyat farkı, rapor ücreti…) için kart ve bakiye.
durum: taslak
kolonlar:
  KODU:
    genel: Kart kodu.
  ACIKLAMA:
    genel: Ad (Fiyat Farkı, KOMİSYON GELİRLERİ, KİRA, RAPOR ÜCRETİ…).
  TURU:
    genel: "'Hizmet', 'Masraf', 'Muhtelif', 'Iskonto'."
  KDV:
    genel: KDV oranı.
  BIRIMI:
    genel: Birim.
  BIRIMFIYATI:
    genel: Varsayılan birim fiyat.
  TEVKIFAT:
    genel: Tevkifatlı hizmet.
  EFaturaBirimi:
    genel: e-Fatura birim kodu (C62, NIU, TNE…).
  Grubu_FID:
    genel: "Grup → OZELLIST (TURU='IndMasHiz_Grubu_FID')."
  BORC:
    genel: Toplam borç — FATURADT trigger'ları (alış, satış iadesi) artırır.
  ALACAK:
    genel: Toplam alacak — satış, alış iadesi satırları artırır.
  BAKIYEBORC:
    genel: Hesaplanan borç bakiyesi.
  BAKIYEALACAK:
    genel: Hesaplanan alacak bakiyesi.
  DOVIZTURU:
    genel: Döviz.
---

FATURADT satırında `TURU <> 'Stok'` ve `IndMasHiz_FID` dolu olur. Muhasebe bağlantısı (`AlisHesapPlani_FID`, `SatisHesapPlani_FID`…) `View_INDMASHIZ`'de. Hareketleri: `FN$DigerKartHareketleri(@id)`.

Mezbahada hizmet kartları kesim bedeli gibi kalemler için kullanılıyor.

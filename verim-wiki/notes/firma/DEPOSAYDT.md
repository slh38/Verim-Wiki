---
ozet: Depo sayım satırları — stok başına sayılan miktar, sayım anındaki mevcut, fark ve değerler. GeraPOSWeb her okutmada satır ekler; aynı stok birden çok satırda olabilir.
durum: taslak
kolonlar:
  DepoSayDT_ID:
    genel: Birincil anahtar.
  DepoSay_FID:
    genel: Başlık → DEPOSAY.
  Depolar_FID:
    genel: Depo (başlıktan kopya).
  StokKart_FID:
    genel: Sayılan stok.
  STOKADI:
    genel: Stok adı (kopya).
  STOKKODU:
    genel: Stok kodu (kopya).
  BARKOD:
    genel: Okutulan barkod (V21 %83).
  SAYILAN:
    genel: "Sayılan miktar (satır biriminde). GeraPOSWeb'de her okutma +1 ya da 'miktar*barkod' biçiminde."
  SAYIMMEVCUDU:
    genel: "Sayılan miktar × birim çarpanı (ana birimde)."
  MEVCUT:
    genel: "Sayım anındaki sistem mevcudu (V21'de yalnız %4 dolu — GeraPOSWeb yazmıyor)."
  FARK:
    genel: "Sayılan − mevcut (V21 %18). Stoğa aktarımda kullanılan değer, muhtemelen."
  BIRIMFIYAT:
    genel: Birim fiyat (V21 %87).
  SONSATISFIYATI:
    genel: Son satış fiyatı.
  MEVCUTEDERI:
    genel: Mevcut × fiyat.
  SAYIMEDERI:
    genel: Sayılan × fiyat.
  SATISEDERI:
    genel: Sayılan × satış fiyatı.
  BIRIMI:
    genel: Satır birimi.
  REFCARP:
    genel: Birim çarpanı.
  ANABIRIM:
    genel: Ana birim.
  ANABIRIMFIYAT:
    genel: Ana birim fiyatı.
  BIRIMFARK:
    genel: Fark (satır biriminde).
  BOYUT1_FID:
    genel: "Varyant boyut 1 (beden/renk) — V21 %87."
  BOYUT2_FID:
    genel: Varyant boyut 2.
  BoyutAdresi:
    genel: Varyant adresi (boyut kombinasyonu kodu).
  SATIR:
    genel: "Satır sırası. GeraPOSWeb biçimi '0-00001' (String.Format '{0,4:00000}'); '0-0001' biçimi masaüstü olabilir."
  TARIH:
    genel: Sayım tarihi (başlıktan).
  LOKASYON:
    genel: Lokasyon (boş).
  PARABIRIMI:
    genel: Para birimi.
  STOKDOVIZI:
    genel: Stok dövizi.
  KDV:
    genel: KDV oranı.
kaynaklar:
  - "GeraPOSWeb: Pages/Joker/Depo/DepoSayim.razor"
  - __DepoSayimTekrarlanan, TGR_DEPOSAY_After_Delete, __STOKSIL
---

## Not

Aynı stok birden fazla satırda olabilir (her okutma ayrı satır ya da aynı satırın miktarı artırılır). Toplamak için `StokKart_FID` (+ `BOYUT1_FID`, `BOYUT2_FID`) bazında `SUM(SAYIMMEVCUDU)` kullanın; 🟧 `__DepoSayimTekrarlanan` de bunu yapar.

Stok silinirken 🟧 `__STOKSIL` bu tabloyu kontrol eder (sayımda geçen stok silinmez, muhtemelen).

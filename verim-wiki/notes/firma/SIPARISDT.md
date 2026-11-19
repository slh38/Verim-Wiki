---
ozet: Sipariş/teklif satırları — miktar, karşılanan/kalan/bekleyen miktarlar, satır durumu; faturalanınca FATURADT.SiparisDT_FID ile karşılanır ve STOKKART rezerv/beklenen toplamlarını besler.
durum: taslak
kolonlar:
  SiparisDT_ID:
    genel: Birincil anahtar. FATURADT.SiparisDT_FID, SEVKIYATBARKOD, __REZERVSTOK, ALTSTOKSIPARIS buraya bakar.
  Siparis_FID:
    genel: Başlık → SIPARIS.
  StokKart_FID:
    genel: Stok.
  MIKTARI:
    genel: Sipariş miktarı (satır biriminde).
  GIRENMIKTAR:
    genel: Verilen sipariş miktarı (ana birim).
  CIKANMIKTAR:
    genel: Alınan sipariş miktarı (ana birim).
  KARSILANAN:
    genel: Fatura/irsaliye ile karşılanan miktar (SP$SiparisDurumuAyarla_SiparisSatirinaGore FATURADT'den hesaplar).
  KALAN:
    genel: Karşılanmamış miktar (hesaplanan). REZERVMIKAR = Σ KALAN × REFCARP (alınan siparişler).
  BEKLEYENMIKTAR:
    genel: Bekleyen miktar (hesaplanan).
  HAZIRMIKTAR:
    genel: Ürün toplamada hazırlanan miktar — sevkiyat barkodlarından (barkodun 13–19. karakterleri miktar) hesaplanır.
  PaketAdedi:
    genel: Hazırlanan koli/paket sayısı (SEVKIYATBARKOD sayısı).
  SevkBekleyenMiktar:
    genel: Sevk bekleyen miktar.
  KalanTedarikMiktari:
    genel: Tedarik edilmesi gereken kalan miktar.
  SiparisBekleyenTedarikMiktari:
    genel: Tedarik siparişi verilmesi bekleyen miktar.
  DURUMKODU:
    genel: Satır durumu (SP_Bekliyor, SP_Hazir, SP_Hazirlaniyor, SP_Karsilandi, SP_IptalEdildi, SP_OnayBekliyor…).
  DURUMU:
    genel: Durum metni (DURUMKODU ile senkron olmayabilir).
  UrunToplamaOnay:
    genel: Ürün toplama onayı verildi (__UrunToplamaOnayiVer).
  URETICIKODU:
    genel: "Çekirdekte üretici kodu; __SevkiyatOnayiVer '1' yazar = sevkiyat onayı verildi işareti."
  WebTeklif_ID:
    genel: "Ad yanıltıcı — __REZERV* trigger'ları rezerv tamam ise 1, değilse 0 yazar (hazır bayrağı)."
  TESLIMTARIHI:
    genel: Satır termin tarihi.
    sektor:
      mezbaha: "Hayvan ön listesinde hayvanın **doğum tarihi** (__Hayvan_Onliste_HayvanSiparisDetayYaz). Aynı satırda EKALAN1 = hayvan sahibi, EKALAN2 = sahibinin TC kimlik no, EKACIKLAMA = hayvan türü, URETICIKODU = 'Analiz Takip' (36 ay ve üstü), LOKASYON = kulak no."
  BARKOD:
    genel: Satılan barkod (e-ticarette pazar yeri barkodu).
  OZELKOD:
    genel: Satır özel kodu (e-ticarette pazar yeri kodu).
  EKACIKLAMA:
    genel: Ek açıklama.
    sektor:
      eticaret: "Varyant ('Beden - 4yaş')."
      toptan: "Ödeme şartı ('90GÜN ÇEK', 'K.K TKST')."
  EKALAN1:
    genel: Ek alan 1.
    sektor:
      eticaret: Pazar yeri sipariş no / beden.
      siparis: "GeraPOSWeb '1' yazar."
  EKALAN2:
    genel: Ek alan 2.
    sektor:
      eticaret: Pazar yeri satır/ürün kodu (HBV…).
  AGIRLIK:
    genel: Ağırlık.
    sektor:
      toptan: "Gramaj ('155GR/MT', '840 GR') — %56."
  WebSiparisNo:
    genel: Web sipariş no ('False' gibi anlamsız değerler var).
  TMP_Serino:
    genel: Geçici negatif kimlik (masaüstü kayıt).
  SEVIYE:
    genel: Takım/alt satır seviyesi.
  Siparis_UUID:
    genel: Başlık UUID'si.
  SiparisDT_UUID:
    genel: Satır UUID'si.
---

## Yan etkiler

| Olay | Trigger | Etki |
|---|---|---|
| INSERT | `TGR_SiparisDT_After_Insert` | Stoğun REZERVMIKAR (alınan) ve BEKLENENSIPARIS (verilen) toplamlarını yeniden hesaplar; `SP$SiparisDurumuAyarla_SiparisSatirinaGore` |
| UPDATE | `TGR_SiparisDT_After_Update` | Satırların KALAN toplamına göre başlık DURUMKODU'nu (Karşılandı / Bekliyor / Kısmi…) ayarlar; rezerv/beklenen toplamları |
| DELETE | `TGR_SiparisDT_InsteadOf_Delete` | ALTSTOKSIPARIS, SIPARISSTOKDETAY, SPRLOTHAREKET, SIPARISTAKIMDT, SEVKIYATBARKOD, SPSEVKIYATDT kayıtlarını siler, sonra satırı |
| DELETE | `TGR_SiparisDT_After_Delete` | Rezerv/beklenen toplamları, başlık durumu |
| DELETE | `__SIPARISDT_DEL` | Verilen siparişte __REZERVSTOK bekleyen miktarını geri alır; toplu üretim kaydını siler |

Alınan siparişlerin karşılanması: `FATURADT.SiparisDT_FID` dolu satırlar faturalanınca FATURADT trigger'ı `SP$SiparisDurumuAyarla_SiparisSatirinaGore`'yi çağırır → KARSILANAN güncellenir.

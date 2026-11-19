---
ozet: "🟧 Marka kartı (web/pazar yeri için) — Verim'deki marka özel kodunun (OZELLIST, STOKKART.Markasi_FID) web karşılığı: açıklama, SEO, görsel, Ticimax/Woo marka ID'leri."
durum: taslak
kolonlar:
  ID:
    genel: Birincil anahtar.
  OzelList_Id:
    genel: "Verim marka kaydı → OZELLIST (STOKKART.Markasi_FID ile eşleşir). Pazar yeri görünümleri bu kolonla bağlanır."
  MarKName:
    genel: Marka adı.
  Title:
    genel: SEO başlığı.
  Desc:
    genel: SEO açıklaması.
  Keywords:
    genel: SEO anahtar kelimeleri.
  SearchKeywords:
    genel: Site içi arama anahtar kelimeleri.
  Details:
    genel: Marka açıklaması (uzun metin).
  Details2:
    genel: Ek açıklama.
  Image:
    genel: Marka görseli yolu.
  IsActive:
    genel: Sitede aktif.
  MarkId:
    genel: Eski web sitesindeki marka ID'si (__Products görünümü).
  TicimaxMarkaId:
    genel: Ticimax marka ID'si (%99).
  WooMarkaId:
    genel: WooCommerce marka ID'si.
kaynaklar:
  - __MARKA_Delete2, __TICIMAX, __WOO, __HB, __Products
  - "profil: V21 454, V1 15, V3 2 satır"
---

## Bilinen sorunlar

1. 🟧 `__MARKA_Delete2`: bir marka satırı silinince **aynı `OzelList_Id`'li tüm** satırları siler (yinelenen kayıt temizliği; tek satır varsayar).

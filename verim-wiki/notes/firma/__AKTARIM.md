---
ozet: "🟧 Pazar yeri / web senkron kuyruğu: kart (stok) ID'si, kanal (TRENDYOL, HB, ticimax, woo, proticaret…), işlem (insert/update/delete), öncelik, işlendi işareti. Stok, fiyat ve pazar yeri eşleme tablolarındaki trigger'lar yazar; dış entegrasyon servisi okuyup Aktarim = 1 yapar. Kuyruğun işlendiği tek DB V21 (64.994 satır, %98'i işlenmiş)."
durum: taslak
kolonlar:
  Id:
    genel: Birincil anahtar.
  Kart_Id:
    genel: "Değişen kartın ID'si (çoğunlukla StokKart_ID)."
  Tur:
    genel: "Hedef kanal: TRENDYOL, HB, ticimax (V21); woo, ticimax, proticaret (diğerleri)."
  Durum:
    genel: "'insert' / 'update' / 'delete'."
  Oncelik:
    genel: "Öncelik (1, 2, 9; düşük sayı önce olabilir)."
  Aktarim:
    genel: "1 = servis işledi. V21'de %98 dolu; diğer DB'lerde hiç işlenmemiş (servis yalnız V21'de çalışıyor)."
kaynaklar:
  - "Yazanlar: __AMAZON_STOKKART_*, __EPTT_STOK_*, __TY_STOK_*, __HB_STOK_*, __WOO_STOKKART_*, __N11_*, FIYAT trigger'ları"
  - "profil: V21 64.994, Altın 60, V1 55, V2 62, V3 22, V8 2"
---

## Not

Ayrıntılı akış: [Stok → senkron kuyruğu](../../../akislar/stok.md) ve [Pazar yeri](../../../akislar/pazaryeri.md). V21 dışındaki DB'lerde birkaç düzine işlenmemiş satır var. Bu satırlar trigger'ların e-ticaret kullanılmayan müşterilerde de kuyruk yazdığını gösteriyor (woo/ticimax/proticaret).

**API için:** Kuyruğu mevcut servisle çakışmamak için yalnız okuyun. Yeni bir tüketici eklenecekse `Aktarim` yerine ayrı bir işlendi kolonu ya da tablo kullanın.

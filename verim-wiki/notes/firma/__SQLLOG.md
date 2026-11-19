---
ozet: "🟧 Yerel prosedürlerin adım adım metin günlüğü (sorgu adı, mesaj, zaman). Neredeyse tamamı __FaturaIslemleri'nden: her POS satışı birkaç satır yazıyor. Altın'da 7.584.648 satır (2023-02 → 2026-11, günde yaklaşık 5.500), V21'de 263.153."
durum: taslak
kolonlar:
  Id:
    genel: Birincil anahtar.
  SorguAdi:
    genel: "Yazan prosedür (__FaturaIslemleri; Altın'da ayrıca __FaturaWebType / __FaturaDetayWebType 45'er, V21'de __HizliUretim 195)."
  Loglar:
    genel: "Mesaj ('Vardiya bilgisi alindi. Vardiya ID: …', 'Irsaliye guncellendi. Irsaliye ID: …', 'Havale kaydedildi…'); web prosedürlerinde gelen tablo parametrelerinin XML'i."
  TarihSaat:
    genel: Kayıt zamanı (varsayılan değerle dolar).
kaynaklar:
  - "__FaturaIslemleri, __FaturaWebIslemleri, __SiparisWebIslemleri, __HizliUretim"
  - "Altın ve V21'de salt okuma sorgusu (SorguAdi dağılımı, tarih aralığı)"
---

## Not

İşlem takibi için yararlı ama temizlenmiyor. Altın'da tablo, satış tablolarından çok daha büyük. Günlükler aynı transaction içinde yazıldığı için hata olunca geri alınıyor; yani yalnız başarılı işlemlerin izi kalıyor, hatalar `__SQLHATALARI`'nda. Web prosedürlerinin yazdığı XML, müşteri bilgisi de içerebilir.

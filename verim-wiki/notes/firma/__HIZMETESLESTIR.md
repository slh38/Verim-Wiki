---
ozet: "🟧 Gelen fatura satırı adı → masraf/hizmet kartı (INDMASHIZ) eşleme sözlüğü. Pazar yeri komisyon, kargo, reklam faturaları ve gider faturaları içeri alınırken satır metni bu tabloyla bir masraf/hizmet kartına bağlanıyor (muhtemelen gelen e-Fatura aktarımı). Yalnız V21'de (1.331 satır)."
durum: taslak
kolonlar:
  ID:
    genel: Birincil anahtar.
  HizmetAdi:
    genel: "Gelen faturadaki satır metni, tam olarak ('<sipariş no> - MP Teslimat İşlem Bedeli', '- - Kargo Faturası', '602.001.000026 - DIGER GELIRLER EKSIK FATURA', ürün adları). Aynı hizmetin her sipariş numarası ayrı satır."
  HizmetKart_FID:
    genel: "INDMASHIZ.IndMasHiz_ID (katalogda hedef çözülmemişti; V21'de birleştirme sorgusuyla doğrulandı). En çok: 2 MUTFAK MASRAFI (357), 1 KARGO BEDELİ (258), 2042 Kargo Bedeli (183), 10 İnternet reklam (98), 1033 'Sipariş No:' (96)."
kaynaklar:
  - "V21'de salt okuma sorgusu: __HIZMETESLESTIR ⋈ INDMASHIZ (tüm FID'ler eşleşiyor; STOKKART ile eşleşmiyor)"
sorular:
  - "__HIZMETESLESTIR'i hangi uygulama yazıp okuyor (gelen e-Fatura aktarımı mı)? Veritabanında ve GeraPOSWeb'de kullanan kod yok. [veri karşılaştırması]"
  - "Eşleşmede metin birebir mi aranıyor? Sipariş numarası içeren satırlar her seferinde yeni kayıt açıyor gibi."
---

## Not

Veritabanında okuyan/yazan nesne yok; GeraPOSWeb kaynak kodunda da geçmiyor. Kayıtlar dış bir aktarım aracından geliyor. Gıda ürün adlarının 'MUTFAK MASRAFI'na eşlenmesi ofis mutfak alımlarının gider olarak işlendiğini gösteriyor. Pazar yeri hizmet satırları ise komisyon ve kargo masraf kartlarına bağlanıyor.

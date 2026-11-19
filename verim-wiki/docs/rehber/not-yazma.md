# Not yazma kuralları

Her nesnenin açıklaması `notes/<firma|sistem>/<NESNE_ADI>.md` dosyasında tutulur. Dosya adı nesne adıdır; harf, rakam, `_`, `$` ve `-` dışındaki karakterler `_` olur (ör. `TGR_TAKIMURUN_After_Insert&Update` → `TGR_TAKIMURUN_After_Insert_Update.md`).

Üretici (`tools/build_wiki.py`) bu notu otomatik sayfanın üstüne birleştirir. **`docs/ref/` altındaki dosyalar her üretimde silinip yeniden yazılır; oraya elle yazılan her şey kaybolur.**

## Şablon

```markdown
---
ozet: Satış/alış faturalarının satır (kalem) kayıtları.          # tek cümle, listelerde görünür
durum: taslak            # taslak | incelendi | onaylandi
tanim_hash: 1a2b3c4d5e   # açıklamanın yazıldığı SQL tanımının hash'i (SP/view/trigger/fonksiyon için)
modul: fatura            # (isteğe bağlı) config/moduller.yaml'daki atamayı ezer
kolonlar:
  OZELKOD3:
    genel: Satır bazlı serbest kod.
    sektor:
      restoran: Adisyon notu (ör. "az pişmiş").
      mezbaha: Hayvan küpe numarası.
  Miktar2:
    genel: İkinci miktar; mezbahada canlı ağırlık (kg).
sorular:
  - EKALAN1 restoranlarda hangi ekrandan dolduruluyor?
kaynaklar:
  - __FaturaInsert SP tanımı
  - GeraPOSWeb FaturaRepository.cs
---

Serbest Markdown gövde: amaç, iş kuralları, trigger yan etkileri, dikkat edilecekler, örnek sorgular.
```

## Kurallar

1. **Kanıta dayan.** Her iddia SP/view tanımına, profildeki gerçek değerlere ya da kullanıcı onayına dayanmalı. Tahminler "muhtemelen" diye açıkça belirtilmeli ve `durum: taslak` kalmalı.
2. **`tanim_hash` yaz.** SP, view, trigger ve fonksiyonlarda, açıklamanın yazıldığı tanımın hash'i sayfanın "Veritabanlarındaki durumu" bölümünde ya da `data/catalog/firma.json` → `tanim_hashleri` içinde bulunur. Tanım değişince sayfada ⚠️ uyarısı çıkar.
3. **Sektör farkını `kolonlar.<KOLON>.sektor` altına yaz.** Anahtarlar `config/sources.json`'daki `sektor` değerleridir: `restoran`, `mezbaha`, `eticaret`, `toptan`, `siparis`.
4. **Kişisel veri yazma.** Örnek değer olarak gerçek müşteri adı, telefon veya TC numarası kullanma.
5. **Kısa ve net yaz.** Özet tek cümle olsun; ayrıntılar gövdeye.
6. Durumu **`onaylandi`** yapma yetkisi işi bilen kişidedir (proje sahibi).

## Modül açıklamaları

Modül sayfasının üst kısmına metin eklemek için: `notes/firma/_moduller/<modul_kodu>.md`.

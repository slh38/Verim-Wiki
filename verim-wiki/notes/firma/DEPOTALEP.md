---
ozet: Depolar arası malzeme talebi başlığı (çıkan depo → giren depo). Talep, onay ve gerçekleşen toplamları satır trigger'larıyla tutulur; gerçekleşme ST_DepoTransferi stok fişinin DepoTalepDT_FID'li satırlarıyla olur.
durum: taslak
kolonlar:
  DepoTalep_ID:
    genel: Birincil anahtar.
  TalepNo:
    genel: "Talep numarası ('00001'…)."
  Tarih:
    genel: Talep tarihi.
  CikanDepolar_FID:
    genel: Malın çıkacağı depo.
  GirenDepolar_FID:
    genel: Malın gireceği (talep eden) depo.
  TalepMiktari:
    genel: "Satırların talep toplamı — TGR_DEPOTALEPDT_After_Insert/Update artımlı yazar."
  OnayMiktari:
    genel: Satırların onay toplamı (trigger).
  Gerceklesen:
    genel: "Satırların gerçekleşen toplamı (trigger). decimal(18,0): kesirli miktar yuvarlanır."
  Kalan:
    genel: "Kalan miktar (talep − gerçekleşen). Trigger'lar yazmıyor; uygulama yazıyor (V1 %100, V8 yalnız %20 dolu) → güncel olmayabilir, API'de TalepMiktari − Gerceklesen hesaplayın. V8'de negatif değer var (-3): talepten fazla transfer."
  Onaylama:
    genel: "Depo onayı bayrağı (View_DEPOTALEP 'DepoONAY'). Hiçbir veritabanında dolu değil."
  StokFisi_FID:
    genel: "Talebi karşılayan transfer fişi (View_DEPOTALEP 'SUBEONAY'). Hiçbir veritabanında dolu değil — bağ satır düzeyinde (STOKFISIDT.DepoTalepDT_FID)."
  GirisOnayi:
    genel: Giren depo onayı. Boş.
  Plasiyer_FID:
    genel: Talep eden plasiyer. Boş.
  DepoTalep_UUID:
    genel: İç benzersiz kimlik (V1'de dolu, V8'de boş).
sorular:
  - "V8'de DepoTalep.Kalan negatif (-3): talepten fazla transfer bilerek mi yapılıyor, yoksa hata mı?"
kaynaklar:
  - TGR_DEPOTALEPDT_After_Insert, TGR_DEPOTALEPDT_After_Update, TGR_STOKFISIDT_After_Insert
  - "profil: V1 2 talep / 12 satır; V8 10 talep / 15 satır; V8 STOKFISI.ACIKLAMA 'Depo Talep Transferi'"
---

## Akış

```mermaid
flowchart LR
  T[DEPOTALEP + DEPOTALEPDT<br>TalepMiktari] -->|onay| O[OnayMiktari]
  O -->|transfer fişi| S[STOKFISI ST_DepoTransferi<br>'Depo Talep Transferi']
  S -->|STOKFISIDT.DepoTalepDT_FID<br>TGR_STOKFISIDT_After_Insert| G[DEPOTALEPDT.Gerceklesen]
  G -->|TGR_DEPOTALEPDT_After_Update| H[DEPOTALEP toplamları]
```

Kullanım: V1 (sipariş) ve V8 (toptan). V8'de transfer fişlerinin açıklaması 'Depo Talep Transferi'.

## Bilinen sorunlar

1. Başlık toplamları **artımlı** tutulur ve DEPOTALEPDT'de DELETE trigger'ı yok → satır silinirse başlık toplamı düşmez.
2. Trigger'lar tek satır varsayar (`WHERE DepoTalep_ID = (SELECT DepoTalep_FID FROM inserted)` çok satırda hata verir).
3. Başlıkta `Gerceklesen` decimal(18,0), satırda decimal(18,6) → kesirli (Kg) miktarlar başlıkta yuvarlanır.

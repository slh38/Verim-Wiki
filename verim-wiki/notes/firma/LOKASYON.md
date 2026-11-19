---
ozet: Depo içi lokasyon (raf/göz) tanımı. Çekirdekte raf kodu; yerel geliştirmede başka amaçla kullanılıyor — mezbahada hayvan kulak numarası, üretimde reçete numarası.
durum: taslak
kolonlar:
  Lokasyon_ID:
    genel: Birincil anahtar (LOKASYONDETAY.Lokasyon_FID).
  Depolar_FID:
    genel: Lokasyonun deposu.
  LOKASYON:
    genel: "Lokasyon kodu (varchar(20)). FATURADT/STOKFISIDT/LOTHAREKET/SERIHRKT.LOKASYON ile metin olarak eşleşir (ID ile değil). Boş eklenirse 🟧 __LOKASYONINSERT 'E'+ID yazar."
    sektor:
      mezbaha: "Hayvanın kulak (küpe) numarası: 'OBBKK…', 'WBKN…' (8 hane). Aynı değer müstahsil makbuzu satırında (FATURADT.LOKASYON), kesim stok fişinde (STOKFISI.IRSALIYENO) ve satırlarında (STOKFISIDT.LOKASYON) geçer."
      toptan: "Üretim reçetesi numarası ('2') — 🟧 __URETIMGIRISCIKISYAP reçete ID'siyle lokasyon açar."
  ACIKLAMA:
    genel: "Açıklama; boşsa 🟧 __LOKASYONINSERT LOKASYON değerini kopyalar."
    sektor:
      mezbaha: Kulak numarasıyla aynı.
      toptan: "Reçetenin ilk 10 hammaddesi ('/Özellik: <hammadde>' biçiminde)."
sorular:
  - "[veri karşılaştırması] 'WBKN…' de kulak numarası mı (farklı ülke/menşe öneki)? Mezbahada LOKASYON kaydını hangi ekran açıyor?"
kaynaklar:
  - "proje sahibi: 'OBBKK…' kulak numarası olarak kullanılıyor"
  - __LOKASYONINSERT, __URETIMGIRISCIKISYAP, __J_FATURADT_DELETE, __J_TAKIMLISIPARISDT
  - "profil: V3 7 kayıt (OBBKK/WBKN), V8 1 kayıt ('2')"
---

## Kullanım

Çekirdekte LOKASYON depo içi adres (raf) içindir; hareket satırlarındaki `LOKASYON` metni ile eşleşir ve `FN$LokasyonStokMevcudu` lokasyon bazında mevcut verir. Veride bu çekirdek kullanım **hiç görülmüyor**; iki yerel kullanım var:

| Sektör | LOKASYON değeri | Yazan |
|---|---|---|
| Mezbaha (V3) | Hayvan kulak numarası | Hayvan alışı: müstahsil makbuzu (`FT_Mustahsil`) / alış faturası satırı (ekran). V3'te FATURADT.LOKASYON 10 satırda dolu (OBBKK 4, WBKN 6); alış satırı sayısı da 10 (7 müstahsil + 3 alış) |
| Toptan/üretim (V8) | Üretim reçetesi ID'si | 🟧 `__URETIMGIRISCIKISYAP` (+ LOKASYONDETAY'a reçete hammaddeleri) |

Başka tablolarda aynı kolon adı başka anlam taşır: restoranda `FATURADT.LOKASYON = 'İmha Et'` (iade satırı işlemi), mezbahada `STOKFISIDT.LOKASYON = 'PB-<parti>-<n>-<m>'` (kesim partisi `__URETIM.PARTINO` ile başlayan parça kodu, muhtemelen).

## Yan etkiler

| Olay | Nesne | Etki |
|---|---|---|
| INSERT | `__LOKASYONINSERT` 🟧 | LOKASYON boşsa 'E'+ID, ACIKLAMA boşsa LOKASYON yazar |
| FATURADT DELETE | `__J_FATURADT_DELETE` 🟧 | Silinen satır 'Müstahsil Makbuzu' ise o kulak numaralı **tüm** STOKFISIDT, STOKFISI (`IRSALIYENO`) ve LOKASYON kayıtlarını siler |

## Bilinen sorunlar

1. `__J_FATURADT_DELETE` silmeyi yalnız metne göre yapar (depo, tarih, fatura kontrolü yok): aynı kulak numarası ikinci kez kullanılmışsa eski kesim fişleri de silinir.
2. `__LOKASYONINSERT` tek satır varsayar.

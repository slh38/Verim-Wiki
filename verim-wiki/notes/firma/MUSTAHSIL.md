---
ozet: "Çekirdek: müstahsil makbuzu kesintileri (stopaj, SSDF, Bağ-Kur, borsa oranları ve tutarları, matrah); fatura başına bir satır. V3'te 2.230 satır ama yalnız 14 fatura var: en az 2.216 satır silinmiş faturaya bakıyor. Tutarlar hep 0. Altın'da 1 satır (matrah dolu). VIEW_BABS okur."
durum: taslak
kolonlar:
  Mustahsil_ID:
    genel: Birincil anahtar.
  Fatura_FID:
    genel: "Müstahsil makbuzu → FATURA. V3'te 2.230 farklı değer, FATURA'da 14 satır: fatura silinince bu satır silinmiyor."
  STOPAJORANI:
    genel: Gelir vergisi stopaj oranı (V3'te hep boş).
  SSDFORANI:
    genel: SSDF (Destekleme ve Fiyat İstikrar Fonu) kesinti oranı.
  BAGKURORANI:
    genel: Bağ-Kur kesinti oranı.
  BORSAORANI:
    genel: Borsa tescil ücreti oranı.
  STOPAJ:
    genel: Stopaj tutarı (V3'te hep 0).
  SSDF:
    genel: SSDF tutarı.
  BAGKUR:
    genel: Bağ-Kur tutarı.
  BORSA:
    genel: Borsa tutarı.
  MATRAHI:
    genel: Kesinti matrahı (V3'te 0, Altın'daki tek satırda dolu).
sorular:
  - "[veri karşılaştırması] MUSTAHSIL satırını Verim masaüstü mü yazıyor? Mezbaha müşterisinde (emin helal) kesinti oranları dolu mu?"
kaynaklar:
  - "profil: V3 2.230 satır (Fatura_FID 2.230 farklı, min 2 – max 8.092), FATURA 14 satır; Altın 1 satır"
  - "katalog: yazan SQL nesnesi yok (masaüstü uygulaması yazıyor olmalı); okuyan VIEW_BABS"
---

## Not

`MUSTAHSILPM` (müstahsil makbuzu kişi/kalem kaydı: TC no, baba adı, doğum yeri, stopaj/borsa/Bağ-Kur) bütün kaynaklarda boş. Mezbaha akışı müstahsil makbuzunu 🟧 `__Hayvan_*` prosedürleriyle `FATURA`/`FATURADT` üzerinden yürütüyor (bkz. [Mezbaha akışı](../../../akislar/mezbaha.md)).

**API için:** Kesinti tutarları bu tablodan okunamaz (hep 0). Yetim satırlar yüzünden `FATURA` ile `INNER JOIN` yapılmalı.

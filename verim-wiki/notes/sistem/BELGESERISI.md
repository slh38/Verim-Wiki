---
ozet: "Belge seri numarası tanımı: firma × kullanıcı × işlem kodu başına bir seri öneki (SeriTipi, ör. 'FTS000002/'). Belge no bunun sonuna sayaç eklenerek üretilir. Yerel 11.355, test 2.671 satır. 🟧 __GeraBelgeSerisiOlustur, __BELGESERISISABLON'daki 121 tür için eksik serileri açar."
durum: taslak
kolonlar:
  BelgeSerisi_ID:
    genel: Birincil anahtar.
  Firma_FID:
    genel: Firma (FIRMA.Firma_ID).
  Kullanici_FID:
    genel: Kullanıcı; seriler kullanıcıya özel.
  Grubu:
    genel: "İşlem grubu (ISLEMKODU.Grubu)."
  IslemKodu:
    genel: Belge türü (ISLEMKODU.ReferansAdi).
  SeriTipi:
    genel: "Seri öneki. Elle girilenler serbest ('FTS000002/', 'FIS…/'); __GeraBelgeSerisiOlustur'un açtıkları: işlem kodunun büyük harfleri + sıfır dolgu + '/' (toplam 10 karakter; MH_TahsilFisi → 'MHTF00000/'). Yerelde %20 dolu, testte %86."
  Uzunluk:
    genel: Numara uzunluğu (çoğunlukla boş; 16).
kaynaklar:
  - "__GeraBelgeSerisiOlustur, __BuyukHarfler, __BELGESERISISABLON; firma DB: __BelgeSerisiOlustur, __BAKIMONARIMFATURALANDIR"
  - "profil: yerel 11.355, test 2.671"
---

## Not

Yerelde serilerin çoğu (%80) boş öneklidir: kayıt her kullanıcı × firma × tür için açılmış ama seri girilmemiş. Bu durumda belge numarasını masaüstü uygulamanın kendi kuralı üretiyor olmalı. Firma başına seri 121 tür × kullanıcı sayısı kadar büyür (yeni yıl firması açıldıkça çoğalır).

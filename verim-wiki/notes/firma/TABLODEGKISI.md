---
ozet: "Kayıt düzeyinde ekleme/değiştirme izi: hangi tablo (DOSYAADI), hangi kayıt (Tablo_FID), ekleyen kullanıcı ve zaman, son değiştiren kullanıcı ve zaman, onaylayan. Belge başına tek satır. V21 104.885, Altın 118.641, V2 111.113, V8 6.568, V1 196."
durum: taslak
kolonlar:
  TabloDegKisi_ID:
    genel: Birincil anahtar.
  DOSYAADI:
    genel: "Tablo adı (FATURA, FATURADT, IRSALIYE, BANKAISLEM, KASAISLEM, DEKONTISL, STOKKART, CARIKART, SIPARIS…). Büyük/küçük harf tutarsız ('Kasaislem' ve 'KASAISLEM')."
  Tablo_FID:
    genel: Kaydın birincil anahtarı.
  EKLEMETARIHI:
    genel: Ekleme tarihi.
  EKLEMESAATI:
    genel: Ekleme saati.
  EK_KULLANICI_ID:
    genel: Ekleyen kullanıcı (VerimSQL.KULLANICI).
  EK_KULLANICIADI:
    genel: Ekleyenin adı (kopya, maskeli).
  DE_KULLANICI_ID:
    genel: Son değiştiren kullanıcı.
  DE_KULLANICIADI:
    genel: Son değiştirenin adı.
  DEGISMETARIHI:
    genel: Son değişiklik tarihi.
  DEGISTIRMESAATI:
    genel: Son değişiklik saati.
  ONAYLAYAN:
    genel: "Onaylayan kullanıcı adı (yalnız V3, V8'de birkaç satır)."
  ONAYTARIHI:
    genel: Onay tarihi.
  ONAY:
    genel: Onay işareti.
  EBelgeGonderenKullanici_FID:
    genel: e-Belgeyi gönderen kullanıcı (V21 %1,9).
kaynaklar:
  - "Yazanlar: masaüstü uygulama ve 🟧 __FaturaIslemleri, __FaturaWebIslemleri, __BankaIslemAl, __BAKIMONARIMFATURALANDIR…; okuyan View_TABLODEGKISI"
  - "profil: 6 DB"
---

## Not

Yalnız son değişikliği tutar, değişiklik geçmişini tutmaz. Silinen kayıtların izi burada kalır; silme bilgisi `rpr_DELETEDRECORDS` ve `_DEL` tablolarındadır. 🟧 prosedürler `UPDATE TABLODEGKISI WITH(READPAST)` kullanıyor: satır kilitliyse güncelleme sessizce atlanır.

**API için:** Kayıt ekleyen/değiştiren API de buraya satır yazmalı. Yoksa masaüstündeki "kim ekledi" bilgisi boş kalır.

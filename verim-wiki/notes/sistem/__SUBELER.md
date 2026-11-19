---
ozet: "🟧 Şube tanımı (IP, port, SQL kullanıcı/parola, merkez mi) — merkez ↔ şube veri aktarımı için tasarlanmış. Yeni şube eklenince __SubeAfterInsert, __YeniSubeAktarimOlustur ile ilk şubenin aktarım listesini (__SUBEBILGI) yeni şubeye kopyalar. Yalnız yerel VerimSQL'de var ve boş: kullanılmıyor."
durum: taslak
kolonlar:
  Sube_Id:
    genel: Birincil anahtar.
  SubeAdi:
    genel: Şube adı.
  SubeIp:
    genel: Şube SQL sunucusu IP'si.
  SubePort:
    genel: Port.
  SQLUser:
    genel: Şube SQL kullanıcısı (kimlik bilgisi).
  SQLPassword:
    genel: Şube SQL parolası (açık metin kimlik bilgisi).
  InstanceName:
    genel: SQL instance adı.
  MerkezMi:
    genel: Merkez şube işareti.
  Firma_FID:
    genel: Firma.
  Aktif:
    genel: Aktif.
kaynaklar:
  - "__SubeAfterInsert, __YeniSubeAktarimOlustur; VerimSQL sys.columns"
---

## Not

`__YeniSubeAktarimOlustur` en küçük `Sube_FID`'li şubenin `__SUBEBILGI` satırlarını (tablo adı, merkez kayıt ID'si, işlem kodu) yeni şube için `Durumu = 0` (aktarılmadı) olarak kopyalıyor. Trigger tek satır varsayıyor. Restoran şubeleri arası senkron için düşünülmüş ama kullanılmamış. Firma veritabanlarındaki `SUBELER` / `SUBEYETKI` ile ayrı bir yapı.

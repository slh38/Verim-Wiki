---
ozet: "Kullanıcı oturum süresi kaydı (bilgisayar adı, başlama/bitiş, çalışma süresi). Yerel VerimSQL'de 🟧 __ZAMANINSERT / __ZAMANUPDATE INSTEAD OF trigger'ları her ekleme ve güncellemeyi yutuyor: kayıt tutulmuyor. Test sunucusunda bu trigger'lar yok, 32 kayıt var."
durum: taslak
kolonlar:
  ClientName:
    genel: "Bilgisayar adı (profilde maskeli)."
  BaslamaZamani:
    genel: Oturum başlangıcı.
  BitisZamani:
    genel: Oturum sonu.
  CalismaSuresi:
    genel: "Süre (testte 0,01 ile 446 arası değerler; birimi muhtemelen saat)."
  UserName:
    genel: Kullanıcı adı.
kaynaklar:
  - "__ZAMANINSERT, __ZAMANUPDATE (yalnız yerel VerimSQL)"
  - "profil: yerel 3, test 32"
---

## Not

Tabloda birincil anahtar yok. Yerel VerimSQL'deki iki trigger, INSERT ve UPDATE yerine anlamsız bir `UPDATE … SET CalismaSuresi = NULL WHERE CalismaSuresi IS NULL` çalıştırıyor. Bu yüzden yeni kayıt eklenemiyor, mevcutlar güncellenemiyor. Yerel geliştirici süre kaydını bu yolla **bilerek kapatmış** olmalı (muhtemelen masaüstü uygulamanın bu tabloya yazarken hata vermesini ya da yavaşlamasını önlemek için). `KULLANICIZAMANI2` eski kopya (13 satır).

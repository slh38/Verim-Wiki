---
ozet: "🟧 GeraPOSWeb API'sinin Serilog günlüğü (MSSqlServer sink; appsettings.json tableName = '__APILogs'): mesaj, şablon, seviye, zaman, istisna, özellikler. Altın 719, V3 75, V2 25, V1 24."
durum: taslak
kolonlar:
  Id:
    genel: Birincil anahtar.
  Message:
    genel: Biçimlendirilmiş mesaj.
  MessageTemplate:
    genel: Serilog mesaj şablonu.
  Level:
    genel: "'Warning' / 'Error' (Information yazılmıyor)."
  TimeStamp:
    genel: Zaman.
  Exception:
    genel: İstisna metni (yığın izi).
  Properties:
    genel: Serilog özellikleri (XML).
kaynaklar:
  - "_ref GeraPOSWeb.API/appsettings.json (Serilog MSSqlServer tableName)"
  - "Altın'da salt okuma sorgusu: seviye × şablon dağılımı (2023-10 → 2026-11)"
---

## Not

Altın'daki kayıtların çoğu uygulama açılış uyarıları: veri koruma anahtarları kalıcı değil (`No XML encryptor configured`, `Using an in-memory repository`), HTTPS yönlendirme portu yok, decimal kolon tipi belirtilmemiş. Bu yüzden API her yeniden başladığında oturum ve anahtarlar sıfırlanıyor olabilir. Hata kayıtları: işlenmemiş istek istisnaları (24), sorgu sonucu istisnaları (20, 8 Eylül 2026), kayıt hataları (2023).

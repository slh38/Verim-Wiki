@AGENTS.md

## Claude'a özel notlar

- Kullanıcıyla Türkçe konuş. Kullanıcı projenin sahibidir ve iş bilgisini (sektöre göre kolon anlamları vb.) o bilir. Veriden çıkarılamayan anlamları tahmin etme; `sorular:` alanına yaz ve toplu olarak sor.
- Belgeleme sırasında tek seferde bir modül üzerinde çalış. Her modülün sonunda `tools/Update-Wiki.ps1 -SkipExtract` çalıştır ve üretilen sayfalardan birini kontrol et.
- Çok sayıda nesneyi paralel belgelemek için çoklu ajan (workflow) kullanmadan önce kullanıcıdan onay al (maliyet).
- Uzun komutları (`mkdocs serve`, tüm veritabanlarından çıkarım) arka planda çalıştır.
- Ürün kodu (`verim-rapor/`) üzerinde çalışırken onun kurallarına da uy: `verim-rapor/AGENTS.md`. İki repo ayrı commit'lenir.

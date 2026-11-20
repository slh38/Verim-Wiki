# GEMINI.md

Bu projede yapay zeka ajanları için bütün kurallar tek dosyada: **AGENTS.md**. Her işe başlamadan önce onu oku.

@AGENTS.md

## Özet (Verim-Wiki)

Verim ERP veritabanlarının bilgi tabanı (şema belgeleri, notlar, modül planları, SQL doğrulamaları). Ürün kodu ayrı repoda (`verim-rapor/`, kendi AGENTS.md).

- Veritabanlarına yalnız okuma: SELECT ve sistem katalogları. INSERT/UPDATE/DELETE/DDL yok, SP çalıştırılmaz (tanımı okunur).
- Parola, bağlantı dizesi ve kişisel veri (müşteri/cari adı, TC/VKN, telefon, adres) hiçbir dosyaya ve commit'e yazılmaz. `_ref/` ve `VerimSQL.FIRMA` parolaları kopyalanmaz.
- Kolon adı anlamı garanti etmez: veriye ve onu yazan koda bak; kanıtsız anlam "muhtemelen" / `durum: taslak`.
- `verim-wiki/docs/ref/` elle düzenlenmez; değişiklik `notes/`, `config/`, `tools/` üzerinden.
- SQL 2014 uyumu: STRING_AGG, STRING_SPLIT, OPENJSON, JSON_VALUE, TRIM, CONCAT_WS yok.
- Belirsiz iş kuralını yorumlama, proje sahibine sor. Dil Türkçe.
- `yerel-eski-gecmis` dalı asla gönderilmez; commit/push yalnız proje sahibi isteyince.

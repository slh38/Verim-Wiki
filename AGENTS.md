# AGENTS.md — SQL-API projesi için yapay zeka rehberi

Bu dosya, bu repoda çalışan **her yapay zeka ajanı** için ortak kurallardır (Claude, Codex, Copilot, Cursor…).

## Proje

Bu repo (**Verim-Wiki**) Verim ERP veritabanlarının (SQL Server) bilgi tabanıdır: nesne nesne, kolon kolon belgeler, modül planları (`verim-wiki/docs/api/`), kararlar, SQL doğrulamaları ve yedek karşılaştırma araçları.

- **Ürünler ayrı repolarda** ve bu wiki'yi kaynak olarak kullanır. Rapor ürünü (API + web + kurulum): **Verim-Rapor**, yerelde `verim-rapor/` (bu repoya girmez, `.gitignore`'da). İleride entegrasyon, POS (Pavo/GeraPOS), pazar yeri ve e-Fatura ürünleri de aynı düzende.
- **Wiki'deki bilgiye dayanmadan ürün kodu yazma.** Modül döngüsü: veri kontrolü ve plan wiki'de (`docs/api/<modul>.md`), kod ürün reposunda, SQL karşılaştırması tekrar wiki'de.
- Müşteri verisinden türeyen her şey (şema dökümü, profil, katalog, karşılaştırma raporları) yalnız bu repoda kalır; ürün reposuna kopyalanmaz.

## Klasörler

| Yol | İçerik | Elle düzenlenir mi? |
|---|---|---|
| `verim-wiki/config/sources.json` | Belgelenen veritabanları (parola içermez) | Evet |
| `verim-wiki/config/moduller.yaml` | Nesne → modül eşleme kuralları | Evet |
| `verim-wiki/tools/` | Çıkarım, profil ve üretim scriptleri | Evet |
| `verim-wiki/data/raw/<kaynak>/schema.json` | Ham şema dökümü (nesneler, kolonlar, tanımlar, bağımlılıklar) | **Hayır** (script) |
| `verim-wiki/data/profile/<kaynak>.json` | Kolon doluluk ve değer istatistikleri (maskeli) | **Hayır** (script) |
| `verim-wiki/data/catalog/firma.json`, `sistem.json` | **Makine okunur birleşik katalog: önce buraya bak** | **Hayır** (script) |
| `verim-wiki/notes/<firma\|sistem>/<NESNE>.md` | **Bilgi katmanı:** açıklamalar, sektöre göre kolon anlamları | **Evet: belgeleme burada yapılır** |
| `verim-wiki/docs/ref/` | Üretilmiş wiki sayfaları | **Asla** (her üretimde silinir) |
| `verim-wiki/docs/` (ref dışı) | Rehber, iş akışları, inceleme raporları | Evet |
| `_ref/` | Mevcut GeraPOSWeb API kaynak kodu (salt okunur referans) | **Hayır.** Git dışı, canlı parolalar içerir |
| `verim-rapor/` | **Ayrı repo** (Verim-Rapor): rapor API'si, web arayüzü, kurulum paketi. Kendi `AGENTS.md`'si var | Evet, ama orada commit'lenir |
| `scriptler/` | Müşteri destek betikleri (ör. e-fatura birim düzeltme) | Evet |

## Bir nesne hakkında bilgi ararken

1. `verim-wiki/data/catalog/firma.json` → `nesneler["FATURA"]`: modül, özet, kolonlar, yazanlar/okuyanlar, `_FID` referansları, hangi DB'de kaç satır.
2. Ayrıntı için `verim-wiki/docs/ref/firma/<tür>/<AD>.md`: doluluk yüzdeleri, sektöre göre değer örnekleri, SQL tanımı.
3. SQL tanımının tam metni: `verim-wiki/data/raw/<kaynak>/schema.json` → `objects[].definition`.

## Belgeleme iş akışı

1. Nesnenin sayfasını oku: tanım, yazdığı/okuduğu tablolar, doluluk, değer örnekleri. SQL tanımı ve müşteriler arası sürüm farkı için: `verim-wiki/.venv/Scripts/python.exe -I verim-wiki/tools/show_def.py <AD> [--diff]` (çıktıdaki baskın hash = `tanim_hash`). Örnek olarak bitmiş modül: Fatura (`notes/firma/FATURA.md`, `docs/akislar/fatura.md`).
   Kolonların sektörlere göre doluluk ve değerleri: `.venv/Scripts/python.exe -I tools/col_summary.py <TABLO> [--dolu]`.
2. Önemli nesneler için `verim-wiki/notes/firma/<AD>.md` dosyasını `verim-wiki/notes/README.md`'deki şablonla yaz/güncelle (`ozet`, `durum: taslak`, `tanim_hash`, `kolonlar.<KOLON>.sektor`, gövde). Küçük/boş nesneler için **toplu not**: `notes/firma/_toplu/<modul>.yaml` (`AD: {ozet, durum, modul?}`), ardından `tools/fill_hashes.py` eksik `tanim_hash`'leri doldurur. Ayrı dosya varsa toplu nottan önceliklidir.
3. `tools/check_notes.py` (YAML doğrulama; `--duzelt` sadece ön bilgideki tırnak sorunlarını düzeltir), ardından `verim-wiki/tools/Update-Wiki.ps1 -SkipExtract` ile sayfaları üret ve kontrol et. Notları LF satır sonuyla yaz.
4. Modül modül ilerle; sıra ve ilerleme için `verim-wiki/docs/ref/durum.md`'ye bak.

## İki köken: Verim çekirdek ve `__` yerel geliştirme

- Adı **`__` ile başlayan** her nesne (tablo, trigger, SP, view, fonksiyon) **yerel yazılımcının eklentisidir**; diğerleri Verim ERP çekirdeğidir.
- **Çekirdek nispeten doğru çalışır; `__` nesneler çekirdeği tetiklediği için hatalı olabilir** (bazıları bilinerek arızalı ama kullanımda).
- Verim'de olmayan ihtiyaçlar (ör. restoran) için ya `__` tablo eklenmiş ya da **çekirdek tabloların boş kolonları başka amaçla doldurulmuş** → aynı kolon sektöre göre farklı veri taşır.
- Belgelerken: her bulguda kökeni belirt; `__` nesnenin davranışını çekirdekle karşılaştır; çekirdek tablodaki bir kolonun yerel kullanımını `kolonlar.<KOLON>.sektor` altına yaz. Katalogda `koken` alanı, sitede [Köken haritası](verim-wiki/docs/ref/firma/koken.md) ve `docs/rehber/mimari.md` → "İki köken".

## Bilinmeyen alanlar: veriden çıkarım yöntemi

Verim şeması ve uygulamaları zamanla "günü kurtaracak" biçimde büyümüş; **kolon adları anlamı garanti etmez** (ör. `FATURA.PerFatura_FID` = masa, `FIYAT.KdvDurumu` = fiyat etiketi, `STOKKART.OZELKOD3` = POS buton rengi). İş tarafı da bazı alanları bilmiyor. Bu yüzden:

1. Adına değil, **veriye ve onu yazan koda** bak: `col_summary.py` (sektöre göre değerler), `show_def.py` + katalogdaki `yazanlar` (hangi SP/trigger yazıyor), GeraPOSWeb kaynak kodu (`_ref/`).
2. Hâlâ belirsizse notta açıkça **"bilinmiyor"** yaz, `sorular:` listesine `[veri karşılaştırması]` etiketiyle ekle ve API'de o alanı kullanma.
3. Proje sahibi aynı müşterinin **farklı zamanlardaki yedeklerini** verecek. İki yedek arasında değişen kayıtlar (yeni fatura, güncellenen kart, `__AKTARIM.Aktarim` 0→1…) hangi işlemin hangi kolonu yazdığını gösterir; belirsiz alanlar bu karşılaştırmayla kapatılır. İki yedek yerelde ayrı adla restore edilir, ardından `verim-wiki/.venv/Scripts/python.exe -I verim-wiki/tools/compare_snapshots.py <eski_db> <yeni_db> <ad>` → `data/compare/<ad>.json`. Örnek rapor: `docs/inceleme/03-zaman-karsilastirmasi.md`.
4. Bir anlam kanıtla doğrulanınca `kolonlar.<KOLON>` açıklamasını güncelle ve kaynağını (`kaynaklar:`) yaz. Proje sahibinin sözlü teyidi de kaynak sayılır ("proje sahibi: …").
5. Bazı yapılar bilinerek hatalı (ölü trigger, yutulan hatalar, global silmeler). Bunları **düzeltme önerisi olarak not et**, veritabanında değiştirme.

## Kesin kurallar

1. **Veritabanlarına sadece okuma.** `SELECT` ve sistem katalogları dışında hiçbir sorgu (INSERT/UPDATE/DELETE/DDL, SP çalıştırma) yok. SP'ler yan etkili olabilir; **SP'yi çalıştırarak anlamaya çalışma, tanımını oku.**
2. **Parola yazma.** Test sunucusu parolası `VERIM_TEST_SQL_PASSWORD` ortam değişkeninden okunur; hiçbir dosyaya, nota veya commit'e yazılmaz. `_ref/` içindeki bağlantı bilgilerini hiçbir yere kopyalama.
3. **Kişisel veri yazma.** Notlarda gerçek müşteri adı, telefon, TC/VKN, adres kullanma. Profil dosyaları maskelidir; maskeyi açmaya çalışma.
4. **Kanıta dayan.** Her açıklama SQL tanımına, profil verisine ya da kullanıcı onayına dayansın. Tahmin ise "muhtemelen" de ve `durum: taslak` bırak. `onaylandi` durumunu sadece proje sahibi verir.
5. **`docs/ref/`'i elle düzenleme**; değişiklik `notes/`, `config/` ya da `tools/` üzerinden yapılır.
6. **SQL 2014 uyumu:** Önerilen sorgularda `STRING_AGG`, `STRING_SPLIT`, `OPENJSON`, `JSON_VALUE`, `TRIM`, `CONCAT_WS` kullanma.
7. Dil: Belgeler **Türkçe** yazılır. Nesne ve kolon adları olduğu gibi (büyük/küçük harf korunarak) kullanılır.

## Ortam

- Windows 10, PowerShell 5.1. Python 3.12 sanal ortamı: `verim-wiki/.venv` (mkdocs-material, pyodbc, pyyaml).
- Yerel SQL Server 2025 (`.`; Windows kimlik doğrulama): `VerimSQL`, `Verim_21`, `Verim_1-altın` restore edilmiş. Kasım 2026'da gelen müşteriler müşteri önekiyle restore edildi (`adim_*`, `brango_*`, `elitra_*`, `zelmira_*`, `dbmobilya_*`; her biri kendi `<önek>_VerimSQL`'i ile). Wiki kaynağı olanlar `config/sources.json`'da; diğerleri nokta kontrol için. Orijinal yedekler `Desktop\sqldata\<müşteri>\` altında. SQL Server servisi Masaüstü'nü okuyamaz: restore edilecek yedeği önce `C:\DATA\<müşteri>\` klasörüne kopyala, restore'dan sonra kopyayı sil (2026-11-19'da bütün kopyalar silindi, `C:\DATA` boş). Restore'dan önce disk alanına bak: dosyalar yedekteki boyutla (log dahil) açılır; tıpış tıpış `Verim_21` logu 239 GB.
- Çok firmalı yapı: bir `Verim_<Firma_ID>` = şirket × mali yıl; aynı yılda birden çok firma olabilir (`VerimSQL.FIRMA`).
- Test sunucusu `192.168.1.171,555` (SQL 2014 Express, `sa`): `VerimSQL`, `Verim_1`, `Verim_2`, `Verim_3`, `Verim_8`.
- Site: `cd verim-wiki; .venv\Scripts\mkdocs.exe serve` → http://127.0.0.1:8000

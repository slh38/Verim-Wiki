# AGENTS.md: Verim-Wiki için yapay zeka rehberi

Bu dosya bu repoda çalışan **her yapay zeka ajanı** için tek ve ortak kaynaktır (Claude, Codex, Copilot, Cursor, Gemini…). Araca özel dosyalar (`CLAUDE.md`, `GEMINI.md`, `.github/copilot-instructions.md`, `.cursor/rules/`) yalnız buraya yönlendirir. Kural eklenecekse **buraya** eklenir.

## Proje

Bu repo (**Verim-Wiki**, GitHub `slh38/Verim-Wiki`, özel) Verim ERP veritabanlarının (SQL Server) **bilgi tabanıdır**: nesne nesne, kolon kolon belgeler, modül planları, kararlar, SQL doğrulamaları ve yedek karşılaştırma araçları.

- **Ürünler ayrı repolarda** ve bu wiki'yi kaynak olarak kullanır:
  - **Verim-Rapor** (GitHub `slh38/Verim-Rapor`, özel): rapor API'si + web arayüzü + müşteri kurulum paketi. Yerelde bu klasörün içinde `verim-rapor/` (bu repoya girmez, `.gitignore`'da). Kendi `AGENTS.md`'si var.
  - İleride entegrasyon, POS (Pavo/GeraPOS), pazar yeri ve e-Fatura ürünleri de aynı düzende: ayrı repo, aynı wiki.
- **Wiki'deki bilgiye dayanmadan ürün kodu yazma.**
- **Müşteri verisinden türeyen her şey** (şema dökümü, profil, katalog, karşılaştırma raporları, modül planlarındaki sayılar) yalnız bu repoda kalır; ürün reposuna kopyalanmaz.

## İki repo birlikte nasıl çalışır (modül döngüsü)

| Adım | Nerede | Çıktı |
|---|---|---|
| 1. Veri kontrolü | Wiki | Modül tabloları bütün yedeklerde: doluluk, sektöre göre anlam, yazan trigger/SP |
| 2. Plan | Wiki: `verim-wiki/docs/api/<modul>.md` | Uç noktalar, okunacak tablolar, yetki kodu, varsayılan kararlar, açık sorular |
| 3. Kod | Ürün: `verim-rapor/` | API ucu + ekran |
| 4. SQL karşılaştırması | Wiki | API sonucu doğrudan SQL ya da bağımsız hesapla karşılaştırılır; sonuç modül sayfasına yazılır ("40/40", "62/62" gibi) |
| 5. Belge | Wiki: modül sayfası, `docs/api/index.md` yol haritası | Kurallar, bulgular, bilinen sınırlar |

Kararlar ve yol haritası: `verim-wiki/docs/api/index.md` (K1, K2… numaralı kararlar).

**Yazma (CRUD) döngüsü** ayrıdır: ERP'de izleme (XE izi + görüntü farkı) → reçete (`docs/api/yazma-<modul>.md`) → Codex denetimi → kod (`verim-rapor/`) → **kanıt standardı** (`docs/api/yazma-dogrulama.md`: ERP = API = Günlük, `tools/esitlik.py`) → belgeler. Süreç `docs/api/yazma-sureci.md`, sıra ve durum `docs/api/yazma-plan.md`, günlük `docs/api/yazma-gunluk.md`.

## Klasörler

| Yol | İçerik | Elle düzenlenir mi? |
|---|---|---|
| `verim-wiki/config/sources.json` | Belgelenen veritabanları (parola içermez) | Evet |
| `verim-wiki/config/moduller.yaml` | Nesne → modül eşleme kuralları | Evet |
| `verim-wiki/tools/` | Çıkarım, profil, karşılaştırma ve üretim scriptleri | Evet |
| `verim-wiki/data/raw/<kaynak>/schema.json` | Ham şema dökümü (nesneler, kolonlar, tanımlar, bağımlılıklar) | **Hayır** (script) |
| `verim-wiki/data/profile/<kaynak>.json` | Kolon doluluk ve değer istatistikleri (maskeli) | **Hayır** (script) |
| `verim-wiki/data/catalog/firma.json`, `sistem.json` | **Makine okunur birleşik katalog: önce buraya bak** | **Hayır** (script) |
| `verim-wiki/notes/<firma\|sistem>/<NESNE>.md` | **Bilgi katmanı:** açıklamalar, sektöre göre kolon anlamları | **Evet: belgeleme burada yapılır** |
| `verim-wiki/docs/ref/` | Üretilmiş wiki sayfaları | **Asla** (her üretimde silinir) |
| `verim-wiki/docs/api/` | Ürün modül planları, kararlar, SQL doğrulamaları, yazma reçeteleri (`yazma-*.md`) | Evet |
| `verim-wiki/config/esitlik_kurallari.yaml`, `config/esitlik_vakalari/` | Eşitlik testinin bilinçli fark kuralları (gerekçeli) ve vakaları | Evet |
| `verim-wiki/data/esitlik/` | Eşitlik raporları (`<vaka>-<n>.md`) ve API istek kayıtları | **Hayır** (`esitlik.py`) |
| `verim-wiki/data/demo-anlik/` | Demo/test kopyası anlık görüntüleri (gz) | **Hayır** (script) |
| `verim-wiki/data/performans/` | Yazma API'si performans ve eşzamanlılık raporları | **Hayır** (`performans.py`) |
| `verim-wiki/data/denetim/` | Codex denetim çıktıları ve gönderilen istemler | **Hayır** (`codex_denetim.py`) |
| `verim-wiki/docs/` (diğer) | Rehber, iş akışları (`akislar/`), inceleme raporları | Evet |
| `scriptler/` | Müşteri destek betikleri (ör. e-fatura birim düzeltme) | Evet |
| `_ref/` | Mevcut GeraPOSWeb API kaynak kodu (salt okunur referans) | **Hayır.** Git dışı, canlı parolalar içerir |
| `verim-rapor/` | **Ayrı repo** (Verim-Rapor) | Orada commit'lenir |

## Bir nesne hakkında bilgi ararken

1. `verim-wiki/data/catalog/firma.json` → `nesneler["FATURA"]`: modül, özet, kolonlar, yazanlar/okuyanlar, `_FID` referansları, hangi DB'de kaç satır.
2. Ayrıntı için `verim-wiki/docs/ref/firma/<tür>/<AD>.md`: doluluk yüzdeleri, sektöre göre değer örnekleri, SQL tanımı.
3. SQL tanımının tam metni: `verim-wiki/data/raw/<kaynak>/schema.json` → `objects[].definition`.
4. İş akışı (ör. fatura, üretim, finans): `verim-wiki/docs/akislar/<konu>.md`. Ürünün o modülü nasıl okuduğu: `verim-wiki/docs/api/<modul>.md`.

## Belgeleme iş akışı

1. Nesnenin sayfasını oku: tanım, yazdığı/okuduğu tablolar, doluluk, değer örnekleri. SQL tanımı ve müşteriler arası sürüm farkı için: `verim-wiki/.venv/Scripts/python.exe -I verim-wiki/tools/show_def.py <AD> [--diff]` (çıktıdaki baskın hash = `tanim_hash`). Örnek olarak bitmiş modül: Fatura (`notes/firma/FATURA.md`, `docs/akislar/fatura.md`).
   Kolonların sektörlere göre doluluk ve değerleri: `.venv/Scripts/python.exe -I tools/col_summary.py <TABLO> [--dolu]`.
2. Önemli nesneler için `verim-wiki/notes/firma/<AD>.md` dosyasını `verim-wiki/notes/README.md`'deki şablonla yaz/güncelle (`ozet`, `durum: taslak`, `tanim_hash`, `kolonlar.<KOLON>.sektor`, gövde). Küçük/boş nesneler için **toplu not**: `notes/firma/_toplu/<modul>.yaml` (`AD: {ozet, durum, modul?}`), ardından `tools/fill_hashes.py` eksik `tanim_hash`'leri doldurur. Ayrı dosya varsa toplu nottan önceliklidir.
3. `tools/check_notes.py` (YAML doğrulama; `--duzelt` sadece ön bilgideki tırnak sorunlarını düzeltir), ardından `verim-wiki/tools/Update-Wiki.ps1 -SkipExtract` ile sayfaları üret ve kontrol et. Notları LF satır sonuyla yaz.
4. Modül modül ilerle; sıra ve ilerleme için `verim-wiki/docs/ref/durum.md`'ye bak.

## İki köken: Verim çekirdek ve `__` yerel geliştirme

- Adı **`__` ile başlayan** her nesne (tablo, trigger, SP, view, fonksiyon) proje sahibinin şirketinin yerel yapısıdır (DevExpress "Joker" üretim yazılımı vb. bunları kullanır); diğerleri Verim ERP çekirdeğidir.
- **Çekirdek nispeten doğru çalışır; `__` nesneler çekirdeği tetiklediği için hatalı olabilir** (bazıları bilinerek arızalı ama kullanımda).
- Verim'de olmayan ihtiyaçlar (ör. restoran) için ya `__` tablo eklenmiş ya da **çekirdek tabloların boş kolonları başka amaçla doldurulmuş** → aynı kolon sektöre göre farklı veri taşır.
- Belgelerken: her bulguda kökeni belirt; `__` nesnenin davranışını çekirdekle karşılaştır; çekirdek tablodaki bir kolonun yerel kullanımını `kolonlar.<KOLON>.sektor` altına yaz. Katalogda `koken` alanı, sitede [Köken haritası](verim-wiki/docs/ref/firma/koken.md) ve `docs/rehber/mimari.md` → "İki köken".
- Yeni ürünlerde (ör. üretim v2) `__` nesneleri mümkünse kullanılmaz; kendi veritabanı ve API'si hedeflenir (`docs/api/uretim-ek-db.md`).

## Bilinmeyen alanlar: veriden çıkarım yöntemi

Verim şeması ve uygulamaları zamanla "günü kurtaracak" biçimde büyümüş; **kolon adları anlamı garanti etmez** (ör. `FATURA.PerFatura_FID` = masa, `FIYAT.KdvDurumu` = fiyat etiketi, `STOKKART.OZELKOD3` = POS buton rengi, `STOKKART.ORTMALIYET` = hareketli değil dönem alış ortalaması). İş tarafı da bazı alanları bilmiyor. Bu yüzden:

1. Adına değil, **veriye ve onu yazan koda** bak: `col_summary.py` (sektöre göre değerler), `show_def.py` + katalogdaki `yazanlar` (hangi SP/trigger yazıyor), GeraPOSWeb kaynak kodu (`_ref/`).
2. Hâlâ belirsizse notta açıkça **"bilinmiyor"** yaz, `sorular:` listesine `[veri karşılaştırması]` etiketiyle ekle ve üründe o alanı kullanma.
3. Proje sahibi aynı müşterinin **farklı zamanlardaki yedeklerini** verecek. İki yedek arasında değişen kayıtlar (yeni fatura, güncellenen kart, `__AKTARIM.Aktarim` 0→1…) hangi işlemin hangi kolonu yazdığını gösterir; belirsiz alanlar bu karşılaştırmayla kapatılır. İki yedek yerelde ayrı adla restore edilir, ardından `verim-wiki/.venv/Scripts/python.exe -I verim-wiki/tools/compare_snapshots.py <eski_db> <yeni_db> <ad>` → `data/compare/<ad>.json`. Örnek rapor: `docs/inceleme/03-zaman-karsilastirmasi.md`.
4. Bir anlam kanıtla doğrulanınca `kolonlar.<KOLON>` açıklamasını güncelle ve kaynağını (`kaynaklar:`) yaz. Proje sahibinin sözlü teyidi de kaynak sayılır ("proje sahibi: …").
5. Bazı yapılar bilinerek hatalı (ölü trigger, yutulan hatalar, global silmeler). Bunları **düzeltme önerisi olarak not et**, veritabanında değiştirme.

## SQL doğrulaması (ürün sonuçlarını kanıtlama)

- Her ürün raporu, aynı soruyu **doğrudan SQL** (ya da ayrı yazılmış bağımsız hesap) ile cevaplayıp karşılaştırılır; birden çok müşteride. Fark çıkarsa önce sebebi bulunur (iptal, iade, birim, döviz, yetim kayıt…), sonra kod ya da belge düzeltilir.
- Karşılaştırma betikleri geçici dosyalarda tutulabilir; **sonuç ve kural** modül sayfasına yazılır.
- Verim'in kendi hesap alanları (`ORTMALIYET`, `FIFOMALIYETI`, `DVRMALIYETI`, kart toplamları) her zaman güvenilir değildir; kullanmadan önce veriyle sınanır.

## Kesin kurallar

1. **Veritabanlarına sadece okuma.** `SELECT` ve sistem katalogları dışında hiçbir sorgu (INSERT/UPDATE/DELETE/DDL, SP çalıştırma) yok. SP'ler yan etkili olabilir; **SP'yi çalıştırarak anlamaya çalışma, tanımını oku.** (İstisna: proje sahibinin açıkça onayladığı ayrı yazma test kopyaları: `PC\MASTER` üzerinde `test_Verim_1`, `test_VerimSQL` (yalnız `esitlik.py hazirla` demo yedeğinden açar) ve günlük `test_VerimApi`. Demo `Verim_1`/`VerimSQL` yalnız ERP ekranından değişir.)
2. **Parola yazma.** Test sunucusu parolası `VERIM_TEST_SQL_PASSWORD` ortam değişkeninden okunur; hiçbir dosyaya, nota veya commit'e yazılmaz. `_ref/` içindeki bağlantı bilgilerini ve `VerimSQL.FIRMA`'daki e-Fatura/SMTP parolalarını hiçbir yere kopyalama.
3. **Kişisel veri yazma.** Notlarda gerçek müşteri/cari adı, telefon, TC/VKN, adres kullanma. Profil dosyaları maskelidir; maskeyi açmaya çalışma.
4. **Kanıta dayan.** Her açıklama SQL tanımına, profil verisine ya da kullanıcı onayına dayansın. Tahmin ise "muhtemelen" de ve `durum: taslak` bırak. `onaylandi` durumunu sadece proje sahibi verir.
5. **Belirsiz ifadeyi yorumlama, sor.** Proje sahibinin sözünden emin değilsen belgeye ya da koda yazmadan önce sor. İş bilgisi (sektöre göre anlam) proje sahibindedir.
6. **`docs/ref/`'i elle düzenleme**; değişiklik `notes/`, `config/` ya da `tools/` üzerinden yapılır.
7. **SQL 2014 uyumu:** Önerilen sorgularda `STRING_AGG`, `STRING_SPLIT`, `OPENJSON`, `JSON_VALUE`, `TRIM`, `CONCAT_WS` kullanma.
8. Dil: Belgeler ve proje sahibiyle konuşma **Türkçe**. Nesne ve kolon adları olduğu gibi (büyük/küçük harf korunarak) kullanılır.

## Git ve gönderme

- Commit ve push yalnız proje sahibi istediğinde.
- Göndermeden önce: (1) değişiklikleri parola, bağlantı dizesi, token için tara; (2) kişisel veri (müşteri/cari adı) için tara; (3) `git merge-base --is-ancestor 6e09920 main` **1** dönmeli (eski geçmiş `main`'de olmamalı).
- **`yerel-eski-gecmis` dalı asla gönderilmez** (eski geçmişte kimlik bilgisi var).
- Uzak depo adı `github`. İki repo ayrı commit'lenir ve ayrı gönderilir; ürün kodu değişikliği wiki reposuna girmez.

## Ortam

- Windows 10, PowerShell 5.1 (Git Bash da var). Python 3.12 sanal ortamı: `verim-wiki/.venv` (mkdocs-material, pyodbc, pyyaml); betikleri `-I` ile çalıştır.
- Yerel SQL Server 2025 (`.`; Windows kimlik doğrulama): `VerimSQL`, `Verim_21`, `Verim_1-altın` restore edilmiş. Kasım 2026'da gelen müşteriler müşteri önekiyle restore edildi (`adim_*`, `brango_*`, `elitra_*`, `zelmira_*`, `dbmobilya_*`; her biri kendi `<önek>_VerimSQL`'i ile). Wiki kaynağı olanlar `config/sources.json`'da; diğerleri nokta kontrol için. Orijinal yedekler `Desktop\sqldata\<müşteri>\` altında. SQL Server servisi Masaüstü'nü okuyamaz: restore edilecek yedeği önce `C:\DATA\<müşteri>\` klasörüne kopyala, restore'dan sonra kopyayı sil. Restore'dan önce disk alanına bak: dosyalar yedekteki boyutla (log dahil) açılır; tıpış tıpış `Verim_21` logu 239 GB.
- Çok firmalı yapı: bir `Verim_<Firma_ID>` = şirket × mali yıl; aynı yılda birden çok firma olabilir (`VerimSQL.FIRMA`).
- Test sunucusu `192.168.1.171,555` (SQL 2014 Express, `sa`): `VerimSQL`, `Verim_1`, `Verim_2`, `Verim_3`, `Verim_8`.
- Wiki sitesi: `cd verim-wiki; .venv\Scripts\mkdocs.exe serve` → http://127.0.0.1:8000
- Ürünü geliştirme sunucuları (ayrıntı `verim-rapor/AGENTS.md`): tıpış 5080, Brango 5081, Elitra 5082, Mezbaha (emin helal, `eminhelal_*`) 5083.
- Yazma geliştirmesi: Fornext Master demo sunucusu `PC\MASTER` (`Verim_1`, `VerimSQL`, lisans 26.12.2026'da biter); API `yazma-test` profili 5090.
- Bu bilgisayardaki test kurulumları (Windows hizmeti, ağdan erişilir): tıpış 8443, Elitra 8444, Mezbaha 8445.

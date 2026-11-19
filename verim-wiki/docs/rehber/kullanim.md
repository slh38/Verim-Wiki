# Bu wiki nasıl kullanılır

## Siteyi açmak

```bash
cd C:\Users\USER\Desktop\SQL-API\verim-wiki
.venv\Scripts\mkdocs.exe serve
```

Tarayıcıda: <http://127.0.0.1:8000>

## Veritabanlarından yeniden üretmek (şema değiştiğinde ya da yeni yedek geldiğinde)

1. Yeni kaynağı `config/sources.json` → `databases` listesine ekleyin (`key`, `kisa`, `server`, `db`, `rol`, `sektor`, `musteri`).
2. Test sunucusu parolasını ortam değişkenine verin (dosyaya yazılmaz):
   ```powershell
   $env:VERIM_TEST_SQL_PASSWORD = '...'
   ```
3. Şemayı çıkarın (sadece okuma yapar):
   ```powershell
   .\tools\Export-VerimSchema.ps1                    # hepsi
   .\tools\Export-VerimSchema.ps1 -Keys test-verim3  # tek kaynak
   ```
4. Kolon profillerini çıkarın:
   ```powershell
   .\.venv\Scripts\python.exe -I tools\profile_columns.py
   ```
5. Sayfaları üretin:
   ```powershell
   .\.venv\Scripts\python.exe -I tools\build_wiki.py
   ```
6. [Durum](../ref/durum.md) sayfasında "Şema değişiklik geçmişi" ve "Gözden geçirilmesi gerekenler" bölümlerine bakın.

## Sayfa yapısı

Her **tablo** sayfasında:

- **Kolonlar**: Tip, null olup olamayacağı, açıklama ve her veritabanındaki doluluk yüzdesi. **Kalın** = %50 ve üzeri, `·` = hiç kullanılmıyor, `–` = o veritabanında kolon yok.
- **İlişkiler**: Tanımlı foreign key'ler ve `_FID` kolonlarının hangi tabloya baktığı. Her eşlemenin yanında kaynağı yazar: _SQL kodundan_ (kanıtlı) veya _ad kuralından tahmin_.
- **Trigger'lar**, **yazan/okuyan nesneler**, **indeksler**.
- **Değer örnekleri**: Her kolonun her sektördeki en sık değerleri (kişisel veriler maskeli).

Her **SP / view / trigger / fonksiyon** sayfasında:

- Parametreler, yazdığı ve okuduğu tablolar (kolon bazında), çağırdığı ve onu çağıran nesneler.
- Hangi veritabanında hangi tanım sürümünün olduğu (A, B, …) ve SQL tanımının kendisi.

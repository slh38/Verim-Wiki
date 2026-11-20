# Verim Rapor: müşteri kurulumu

Rapor uygulaması müşterinin Verim SQL Server'ına **yalnız okuma** izniyle bağlanır ve aynı sunucuda Windows hizmeti olarak çalışır. Kullanıcılar tarayıcıdan `https://<sunucu>:8443` adresiyle girer.

## Gerekenler

- Verim'in SQL Server'ının bulunduğu Windows sunucu ya da ana bilgisayar (SQL Server 2014 ve üstü).
- O makinede yönetici hesabı.
- SQL'de kullanıcı açabilecek yetki: kurulumu yapan Windows hesabı SQL yöneticisi olmalı ya da `sa` parolası bilinmeli.
- .NET kurmak gerekmez; paket kendi içinde çalışır.

## Kurulum

1. Paketi (`VerimRapor-<tarih>.zip`) sunucuda bir klasöre açın.
2. PowerShell'i **yönetici olarak** açın ve o klasöre geçin.
3. Çalıştırın:

   ```powershell
   powershell -ExecutionPolicy Bypass -File .\Kur.ps1 -SqlSunucu ".\SQLEXPRESS"
   ```

   - `-SqlSunucu`: Verim'in SQL örneği. SSMS'te bağlandığınız adı yazın (ör. `SUNUCU\JOKER`).
   - SQL'e `sa` ile bağlanmak için `-SqlYonetici sa` ekleyin; parola ekranda sorulur ve hiçbir yere yazılmaz.
   - Port: varsayılan 8443. Değiştirmek için `-Port 9443`.
4. Betik sonunda "Kurulum tamam" ve adresi yazar.

## Kurulumun yaptıkları

| Ne | Nerede |
|---|---|
| Uygulama dosyaları | `C:\Program Files\VerimRapor` |
| Ayarlar (SQL bağlantısı, oturum anahtarı, HTTPS) | `C:\ProgramData\VerimRapor\ayarlar.json`. Yalnız yöneticiler ve hizmet okuyabilir. |
| Loglar (30 gün) | `C:\ProgramData\VerimRapor\logs` |
| Windows hizmeti | `VerimRapor` ("Verim Rapor"). Hesabı `NT SERVICE\VerimRapor`. Gecikmeli otomatik başlar; çökerse 1 dakika sonra yeniden başlar. |
| SQL kullanıcısı | `verim_rapor`. Yalnız `CONNECT ANY DATABASE` ve `SELECT ALL USER SECURABLES` izinleri var: bütün veritabanlarını okur, hiçbir şey yazamaz. Yeni yıl veritabanları da kendiliğinden okunur. `VerimSQL.FIRMA` tablosunun parola içeren kolonları (e-Fatura, SMTP, bağlantı) bu kullanıcıya kapalıdır. |
| HTTPS sertifikası | Yerel Makine > Kişisel deposu, adı "VerimRapor", 5 yıllık. |
| Güvenlik duvarı | "Verim Rapor" kuralı: TCP 8443, yalnız etki alanı ve özel ağ. |

## Güncelleme

Yeni paketi açıp aynı komutu çalıştırın. Hizmet durdurulur, dosyalar yenilenir ve hizmet yeniden başlar. SQL parolası, oturum anahtarı ve sertifika korunur, kullanıcıların oturumu düşmez.

## Tarayıcı uyarısı

Sertifika kuruluma özel üretildiği için tarayıcılar ilk girişte "güvenli değil" uyarısı verir. Kaldırmak için her istemci bilgisayarda:

1. `C:\Program Files\VerimRapor\VerimRapor-sertifika.cer` dosyasını kopyalayın.
2. Dosyaya çift tıklayın, "Sertifika Yükle" > "Yerel Makine" seçin.
3. Depo olarak "Güvenilen Kök Sertifika Yetkilileri"ni seçin.

Etki alanı varsa sertifika Grup İlkesi ile de dağıtılabilir.

## Firma ve yıl

Uygulama firmaları Verim'in firma listesinden (`VerimSQL.FIRMA`) kendisi bulur. Listeye girmesi için firmanın arşivlenmemiş olması ve veritabanının (`Verim_<id>`) bu SQL sunucusunda bulunması gerekir. Yeni yıl açıldığında en geç 10 dakika içinde giriş ekranında görünür.

Kullanıcı yalnız Verim'de yetkili olduğu firmalara girebilir.

## Sorun giderme

| Belirti | Bakılacak yer |
|---|---|
| Kurulum "yanıt vermiyor" ile bitti | `C:\ProgramData\VerimRapor\logs\api-<tarih>.json` ve Olay Görüntüleyicisi > Windows Günlükleri > Uygulama |
| Giriş ekranında firma yok | SQL kullanıcısının izni, `-VeritabaniKalibi` (veritabanı adı `Verim_<id>` değilse) |
| Başka bilgisayardan açılmıyor | Güvenlik duvarı kuralı; ağ profili "Ortak" ise kural geçerli olmaz |
| Hata ekranında "Kayıt no" | Bu numarayla logda arayın; isteği yapan kullanıcı, firma ve SQL hatası orada |

## Kaldırma

```powershell
powershell -ExecutionPolicy Bypass -File .\Kaldir.ps1            # hizmet, dosyalar, güvenlik duvarı
powershell -ExecutionPolicy Bypass -File .\Kaldir.ps1 -Tamamen   # + ayarlar, loglar, sertifika
```

SQL kullanıcısı SSMS'te elle silinir: `DROP LOGIN [verim_rapor]`.

# Sistem veritabanı (VerimSQL): firma, kullanıcı, yetki

!!! warning "Durum: taslak"
    SQL tanımlarına, profil verisine (yerel ve test VerimSQL), yerel VerimSQL'de salt okuma sorgularına ve GeraPOSWeb kaynak koduna dayanır; proje sahibi onayı bekliyor. Kimlik bilgisi kolonlarının değerleri okunmadı.

## Yapı

```mermaid
flowchart LR
  K[KULLANICI] --> FY[FIRMAYETKISI<br>kullanıcı × firma]
  FY --> F[FIRMA<br>Firma_ID = şirket × mali yıl]
  F -->|Verim_Firma_ID| DB[(Firma veritabanı<br>Verim_21 = 2026)]
  K --> KY[KULLANICIYETKI<br>kullanıcı × firma × ~730 yetki]
  YS[YETKISABLONU] -->|SP$YetkiGuncelle| KY
  K --> KV[KULLANICIVARSAYILAN<br>kasa, depo, plasiyer, perakende cari]
  K --> DY[DEPOYETKISI / SUBEYETKI / FILTREYETKI]
  K --> BS[BELGESERISI<br>firma × kullanıcı × işlem kodu]
  DB -.->|VerimSQL.dbo.ISLEMKODU<br>38 nesne| IK[ISLEMKODU]
```

| Konu | Tablolar |
|---|---|
| Firma ve dönem | [FIRMA](../ref/sistem/tablolar/FIRMA.md) |
| Kullanıcı ve giriş | [KULLANICI](../ref/sistem/tablolar/KULLANICI.md), KULLANICIVARSAYILAN, 🟧 `__ParoladanFirmaVeKullaniciIDGetir` |
| Yetki | FIRMAYETKISI, [KULLANICIYETKI](../ref/sistem/tablolar/KULLANICIYETKI.md), YETKISABLONU, DEPOYETKISI, SUBEYETKI, FILTREYETKI, 🟧 `__ASAMAYETKI` |
| Belge numarası | [BELGESERISI](../ref/sistem/tablolar/BELGESERISI.md), 🟧 `__BELGESERISISABLON`, `__GeraBelgeSerisiOlustur` |
| Sözlükler | [ISLEMKODU](../ref/sistem/tablolar/ISLEMKODU.md), DOVIZLER, MRKZKURU, DIL, e-Fatura kod listeleri (bkz. [e-Fatura](efatura.md)) |
| Arayüz | BASLIK, ALANADI, CEVIRI, MESAJBOX (çeviriler); FORMBOYUTU, GRIDBOY, TEMARENGI, KOSULLUBICIM, SUZPLAN (kullanıcı tercihleri) |
| Rapor ve döküm | RAPORMENU (.fr3), RAPORLAR (SQL rapor), DOKUMTSR (.frx yazdırma tasarımları), BUGUN (açılış panosu) |
| Muhasebe şablonları | HESAPPLANISABLON, BILANCOSABLON, GELIRTABLOSU, MUHSABLON, MUHBAGGRUBU |
| Lisans | ETIKET (paketler), MUSTERI |
| 🟧 Şube aktarımı | [__SUBELER](../ref/sistem/tablolar/__SUBELER.md), `__SUBEBILGI` (boş, kullanılmıyor) |

## Firma = şirket × mali yıl

Yerel VerimSQL'de 2020'den bu yana her yıl ayrı bir firma satırı var. 2026 için Firma_ID 21, veritabanı `Verim_21`; 2025 için Firma_ID 20, `Verim_20`. `BASLAMATARIHI` / `BITISTARIHI` yılı sınırlıyor, `LISTNO` en yeni yılı listenin başına koyuyor. Yıl başında bakiyeler açılış kayıtlarıyla yeni veritabanına devrediliyor (bkz. [Finans](finans.md)).

**Bir yılda birden çok firma olabilir.** Yeni gelen yedeklerde elitra mobilya 2026 için dört firma tutuyor (biri e-Faturasız, biri e-Faturalı), brango çelik kapı ise on. Yani `Firma_ID` yalnız yılı değil, şirket ya da defter ayrımını da taşıyor.

**API için sonuç:** Bir müşterinin çok yıllık raporu birden fazla veritabanına bağlanmayı gerektirir. Hangi yılın hangi veritabanı olduğu `FIRMA`'dan okunur.

## Giriş ve yetki

- **Giriş:** GeraPOSWeb kullanıcı adı + parolayla giriyor. Ayrıca yalnız parolayla kullanıcı bulan bir yol var (🟧 `__ParoladanFirmaVeKullaniciIDGetir`, GeraPOS PIN girişi). Parola açık metin, en çok 10 karakter. Kullanıcı, `FIRMAYETKISI`'nde yetkili olduğu ilk firmaya düşer.
- **Ekran ve işlem yetkileri:** `YETKISABLONU`'ndaki ağaç (`96.13.07` gibi sıralar) her kullanıcı × firma için `KULLANICIYETKI`'ye kopyalanıyor. Yerelde 78 bin satır var. Yeni yetkiler **izinli** olarak ekleniyor.
- **Veri kısıtları:**
  - `DEPOYETKISI`: hangi depoyu görebilir.
  - `SUBEYETKI`: hangi şubeyi görebilir.
  - `FILTREYETKI`: liste başına SQL filtresi, ör. kullanıcı yalnız belirli özel kodlu cariyi görür.
- **Varsayılanlar:** `KULLANICIVARSAYILAN` kullanıcının kasasını, deposunu, plasiyerini ve perakende carisini tutar. Firma veritabanında 🟧 `__BAKIMONARIMFATURALANDIR` da okur.

## Sürüm farkı (yerel ↔ test)

- **Yalnız yerelde:** 🟧 şube aktarımı tabloları, `KULLANICIZAMANI`'yı kapatan trigger'lar, `AKTARIM`, `RTBASLIK`, `KOSULLUBICIM`.
- **Yalnız testte:** `MUSTERI`, `CHARLIST`, 🟧 `__ASAMAYETKI`, `ViewProcGuncel`.
- **Yetki şablonu:** Yerelde 730, testte 906 yetki var. Program sürümleri farklı.

## Bilinen sorunlar (düzeltme önerisi — veritabanında değiştirilmez)

1. **Açık metin kimlik bilgileri:**
   - `KULLANICI.PAROLA`;
   - `FIRMA` içinde veritabanı, e-Fatura ve SMTP parolası, ÜTS anahtarı;
   - `__SUBELER.SQLPassword`, `FTPUSER.Pass`, `ETicaretEntegrasyon.APISecret`.
2. **Yalnız parolayla giriş:** Kullanıcı adı sorulmuyor; aynı parolalı iki kullanıcıdan ilki girer.
3. **Yeni yetkiler herkese açık:** `SP$YetkiGuncelle` ve `__KullaniciYetkileriniDuzenle` eksik yetkiyi `Yetki = 1` ile ekliyor.
4. **Çift yetki temizliği eksik:** `__COKLAMISYETKITEMIZLE` her çalıştırmada grup başına yalnız bir kopya siliyor.
5. **Oturum kaydı kapalı:** Yerelde 🟧 `__ZAMANINSERT` / `__ZAMANUPDATE`, `KULLANICIZAMANI`'ya yazmayı tamamen engelliyor (bilerek kapatılmış görünüyor).
6. **Yanlış veritabanında nesne:** 🟧 `__HbExcelYapisiOlustur` firma tablolarını okuduğu hâlde VerimSQL'de de oluşturulmuş; orada çalışmaz.
7. **Yanıltıcı kolon adı:** `FIRMA.DatabaseName` veritabanı adı değil, sunucu adı tutuyor.
8. **Sunucu bağımlılığı:** Firma veritabanları 38 nesnede `VerimSQL.dbo.ISLEMKODU`'na çapraz başvuruyor; VerimSQL aynı sunucuda olmalı.

## API için öneriler

- Kimlik doğrulamayı yeni API kendi tablosunda, parola özetiyle (hash) yapsın. Verim kullanıcısıyla eşlemeyi `Kullanici_ID` üzerinden kursun.
- Yetkileri okurken `KULLANICIYETKI` (kullanıcı × firma × `YetkiSirasi`) ile `DEPOYETKISI`, `SUBEYETKI` ve `FILTREYETKI`'yi birlikte uygulayın.
- `FIRMA`'nın kimlik bilgisi kolonlarını hiçbir uç noktada döndürmeyin.
- Yıl seçimi için `FIRMA.BASLAMATARIHI`/`BITISTARIHI` → `Verim_<Firma_ID>` eşlemesini kullanın.

## Açık sorular

- Yeni yıl firması ve devir nasıl yapılıyor (masaüstü uygulama mı)? Devirde `KULLANICIYETKI` ve `BELGESERISI` de mi kopyalanıyor?
- `KULLANICI.PAROLA2` ve `FIRMA.HostName`, `MensupKey` ne için?
- `KULLANICIZAMANI` neden kapatıldı?
- `ETIKET` A0-A40 kodları lisans/menü kodları mı?

# Giriş ve yetki (yeni API)

> Durum: taslak, 2026-11-18. Kaynak: yerel `VerimSQL` (tıpış tıpış, **Nisan 2026 yedeği**; canlıda kullanıcı ve yetkiler değişmiş olabilir). Yalnız `SELECT`; parola değerleri okunmadı.
> İlgili notlar: [KULLANICI](../ref/sistem/tablolar/KULLANICI.md), [KULLANICIYETKI](../ref/sistem/tablolar/KULLANICIYETKI.md).

## Verim'de kullanıcı ve yetki nasıl tutuluyor

| Tablo (VerimSQL) | Ne tutar | tıpış tıpış, firma 21 (2026) |
|---|---|---|
| `KULLANICI` | Kullanıcı adı, **açık metin parola** (en çok 10 karakter), birkaç genel bayrak (`MALIYETGIZLE`, `FIYATDEGISTIRME`, `ONAYLAMA`…) | 13 kullanıcı; adlar ve parolalar birbirinden farklı, boş parola yok. Bayraklar çoğunda boş (NULL) |
| `FIRMAYETKISI` | Kullanıcı × firma (mali yıl) erişimi | 10 kullanıcı yetkili |
| `KULLANICIYETKI` | Kullanıcı × firma × yetki kodu (`YETKISABLONU`'ndaki ~730 yetki), `Yetki` bit | Kullanıcı başına 643–730 satır; kapalı yetki 0–522 arası (bir kullanıcı çok kısıtlı) |
| `YETKISABLONU` | Yetki ağacı: `04 STOK` → `04.01 StokIzleme`, `04.09 StokMaliyetiIzleme`… | 23 üst grup |
| `DEPOYETKISI` | Kullanıcı × firma × depo | 3 depo, 10 kullanıcının hepsi hepsine yetkili |
| `SUBEYETKI` | Kullanıcı × firma × şube (e-ticarette şube = satış kanalı) | 17 şube, 101 satırın 72'si izinli |
| `FILTREYETKI` | Kullanıcıya özel liste filtresi: view adı + **SQL ifadesi** (`(Sube_FID='3')`, `(CARITURU<>'Özel')`), `TURU` 'Yetki' / 'Varsayilan', kayıt limiti | 32 satır, 10 kullanıcı |
| `RAPORYETKI` | Rapor bazlı yetki | Boş (kullanılmıyor) |

Stok modülünü ilgilendiren yetki kodları:

| Kod | Anlam | Firma 21 |
|---|---|---|
| `StokIzleme` (04.01) | Stok kartlarını görme | 10/10 izinli |
| `StokHareketleriIzleme` (04.05) | Stok hareketleri | 10/10 |
| `StokMaliyetiIzleme` (04.09), `MaliyetIzleme` (00.01) + `KULLANICI.MALIYETGIZLE` | Maliyet/alış fiyatı görme | `MaliyetIzleme` 1 kullanıcıda kapalı |
| `Fiyat Gor` (99.02.01.07) | Fiyat görme (GeraPOS) | 10/10 |
| `GenelRaporlar` (00.03) | Rapor menüsü | 1 kullanıcıda kapalı |
| `StokEkleme`/`StokDegistirme`/`StokSilme`/`StokFiyatIsleme` | Yazma işleri (entegrasyon aşamasında) | |

## Tasarım (öneri)

1. **Giriş:** Kullanıcı adı + parola, `VerimSQL.KULLANICI`'ya karşı kontrol edilir; kullanıcı masaüstündeki bilgileriyle girer, ayrı kullanıcı listesi açılmaz. Verim'in parola saklama biçimini değiştiremeyiz (açık metin); API tarafında:
    - Yalnız HTTPS; parola hiçbir loga yazılmaz.
    - Hatalı denemede kilitleme / yavaşlatma (rate limit).
    - Başarılı girişte kısa ömürlü token (ör. 8 saat) + yenileme. Token'da: `Kullanici_ID`, firma (21), yetki sürümü.
    - Yalnız parolayla giriş (GeraPOS PIN usulü) **yapılmaz**.
2. **Firma/yıl:** İlk sürümde yalnız firma 21 (2026). `FIRMAYETKISI.Yetkisi = 1` değilse giriş reddedilir. Firma → veritabanı eşlemesi API ayarında tutulur.
3. **Modül yetkisi:** Her uç noktanın bir yetki kodu var (ör. `GET /rapor/stok` → `StokIzleme`). Kullanıcının yetkileri girişte bir kez okunur ve bellekte tutulur (5 dk); her istekte veritabanına gidilmez.
4. **Alan yetkisi:** `MaliyetIzleme`/`StokMaliyetiIzleme` kapalıysa ya da `MALIYETGIZLE = 1` ise maliyet ve alış fiyatı kolonları yanıttan çıkarılır.
5. **Depo ve şube süzgeci:** Stok miktarları yalnız `DEPOYETKISI.Yetkisi = 1` depolar için; satış raporları `SUBEYETKI` şubeleri için.
6. **`FILTREYETKI`:** İfadeler masaüstündeki view'lar için yazılmış serbest SQL parçaları; olduğu gibi çalıştırmak güvenli değil. İlk sürümde uygulanmaz; stok listelerinde 'Yetki' türünde kayıt yok. Fatura/cari modülünde bilinen kalıplar (`Sube_FID`, `CARITURU`) parametreli süzgece çevrilir.
7. **Hata takibi:** Her istek bir kayıt numarası (`traceId`) alır; yetki reddi dahil her hata kullanıcı, uç nokta ve SQL hatasıyla birlikte merkezi loga yazılır. Kullanıcıya yalnız kısa mesaj ve kayıt numarası döner.

## Yazma yetkisi: programın davranışı (demo denemesi, 2026-12-12)

> Kaynak: Fornext Master demo (`PC\MASTER`, VerimSQL), XE izleme + iki oturumla deneme (master ve kısıtlı "Hızlı Satış" kullanıcısı). Denemedeki yetki değişiklikleri geri alındı.

### Kod düzeni

- Her işlem kodunun alt kodları: `<IslemKodu>{Izleme, Ekleme, Degistirme, Silme, Onay, OnayKaldir}`. Fatura ek olarak `BirimFiyat`, `Notu`, `FaturaNo`, `Iptal`; irsaliye `Notu`, `IrsaliyeNo`; sipariş `Faturala`, `SevkEt`.
- Gruplar `YETKISABLONU.YetkiGrubu` ile: `00 GENEL` … `05 FATURA` (`05.02` = `FT_Satis`) … `09 SIPARIS`, `99 GeraPOS`.

### Gözlenen davranış

| Konu | Program | Kanıt |
|---|---|---|
| Ne zaman okunur | `Select YetkiKodu,Yetki From KULLANICIYETKI Where Kullanici_FID, Firma_FID` **yalnız girişte**. Yetki penceresinde kayıttan sonra yalnız oturumdaki kullanıcının yetkisi yeniden okunur; başka kullanıcının açık oturumu değişikliği **yeniden girişe kadar görmez** | iz35/iz36; "Sil" yeniden girişten sonra etkinleşti |
| Kapalı yetki | Düğme ve menü pasif: `FT_SatisSilme=0` → "Sil (Ctrl+Del)" gri; `FT_SatisDegistirme=0` → fatura açılır ama Kaydet pasif, satırlar salt okunur. Uyarı mesajı yok | Ekran |
| **Kullanıcıda satırı olmayan kod** | **İzinli sayılır.** `FT_SatisIptal` hiçbir kullanıcıda yok; Hızlı Satış (değiştirme yetkisi kapalıyken bile) "Fatura İptal"i açabildi, "emin misiniz?" sorusu geldi (Hayır denildi) | Ekran + `KULLANICIYETKI` |
| Yeni kullanıcı (2026-12-13) | Kullanıcılar ekranından açılan kullanıcıya (`Yetkisiz Test`, demo) program **hiç** `KULLANICIYETKI` satırı yazmadı: ne kayıtta, ne firma işaretlenince, ne yetki penceresinde Kaydet'te, ne kullanıcının ilk girişinde. Yetki ağacı boş görünür, kapatılacak bir şey yoktur → kullanıcı fiilen her şeye izinli. `SP$YetkiGuncelle` yalnız en az bir satırı olan kullanıcıyı tamamlar. Yetki ağacında işaret satır seçilip boşluk tuşuyla değişir | Demo ekranı + `KULLANICIYETKI` |
| Ağaç ve eksik kodlar | Yetki ağacı `YETKISABLONU`'ndan değil, **kullanıcının kendi satırlarından** kurulur. Şablonda olup kullanıcıda olmayan ~250 kod (ör. bütün `KS_*` tür kodları, `FT_*Iptal`, `FT_*FaturaNo`, `SP_*Faturala/SevkEt`) ekranda görünmez, kapatılamaz → fiilen hep açık | Yetki penceresi yalnız `KULLANICIYETKI` + `YETKISABLONU` okur |
| Kayıt | Değişen her satır için `UPDATE KULLANICIYETKI SET Yetki=@ WHERE <bütün kolonlar, eski Yetki dahil>` (iyimser kilit). Ağaçta yalnız seçilen/açılan üst düğümler de değişmeden (1→1) yazılır. Üst düğüm kapatılınca alt düğümleri de kapanır | iz34, iz36 |
| Bayat grup | 29 satırın `YetkiGrubu`'su şablondan farklı (ör. `FT_SatisBirimFiyat` ekranda `FT_SatisDegistirme` altında değil `FT_Satis` altında); üst düğüm kapatılınca bunlar da beraber kapanabiliyor | Ekran + şablon karşılaştırması |
| Çift satır | Şablonda 8 kod çift; kullanıcıda `Siparis Iptal`, `StokFiyatIsleme` çift | Sorgu |
| Depo | Form açılışında `DEPOLAR Where Depolar_ID in (Select Depolar_FID From VerimSQL.dbo.DEPOYETKISI Where Yetkisi=1 and Kullanici_FID and Firma_FID)`; şube için aynısı `SUBEYETKI` ile. Yeni depo açılınca bütün kullanıcılara `DEPOYETKISI(Yetkisi=1)` eklenir | İz |
| Belge serisi | Form açılışında `BELGESERISI Where Kullanici_FID, Firma_FID, IslemKodu` → `SeriTipi`. **Seri kullanıcıya göre:** demoda master'ın 122 işleminde "FİS0000000/" var, Hızlı Satış'ta fatura serisi boş (yalnız cari kod önekleri `AS`, `PR`) | İz + sorgu |
| Varsayılanlar | `KULLANICIVARSAYILAN` (kasa, depo, plasiyer, şube, perakende cari, en çok iskonto oranı/tutarı, e-belge serileri) girişte okunur | İz |
| Liste süzgeci | `FILTREYETKI Turu='Yetki'/'Varsayilan'` her liste açılışında okunur (demoda boş) | İz |

### Yazma API'si için öneri (1. madde karar: K14; diğerleri öneri)

1. **Satır yoksa (K14, proje sahibi 2026-12-12):** program gibi **izinli**. Bu, rapor API'sindeki "satır yoksa kapalı" kuralının tersi; yazma uçlarında ayrı kural olur. **Uygulandı (2026-12-14):** `KullaniciYetkileri.YazmaVar` / `.YazmaYetki("Kod")`; kanıt [`yetki-1`](yazma-dogrulama.md).
2. **Ne zaman okunur:** API yetkiyi her istekte (ya da kısa önbellekle) okur; değişiklik programdan **daha erken** geçerli olur. Bilinçli fark: güvenlik açısından daha sıkı.
3. **Ret:** 403 + kapanan yetki kodu (`FT_SatisSilme` gibi). Program mesaj göstermediği için metin API'de yazılır.
4. **Belge numarası:** Seri, isteği yapan kullanıcının `BELGESERISI` kaydından alınır; seri boşsa program ne yapıyorsa o (henüz denenmedi: Hızlı Satış ile yeni fatura).
5. **Depo:** `DEPOYETKISI.Yetkisi=1` olmayan depoya yazma reddedilir; satırı hiç olmayan depo da (programın depo listesi gibi; Codex `yetki-yazma-1` K1, 2026-12-14). Kullanıcının hiç depo satırı yoksa bütün depolar açık (varsayılan; program bu durumda boş liste gösterir, sınanmadı). Fatura satır deposu ve bağlı sipariş satırı deposu da denetlenir. Nakit kapatmalı satış faturası ayrıca `KasaIslemleriEkleme` ister (varsayılan karar).
6. **Çift satır:** Herhangi biri kapalıysa kapalı (rapor API'siyle aynı).

## Güvenlik notları

- `VerimSQL.FIRMA`'da veritabanı ve e-Fatura/SMTP parolaları açık duruyor (`Password`, `EFaturaPassword`, `EArsivSMTPParola`). API'nin SQL kullanıcısı bu kolonları okuyamamalı (kolon bazında `DENY SELECT`) ya da yalnız gereken kolonlara izinli bir view'dan okumalı.
- API'nin VerimSQL'e erişimi salt-okur olmalı; kullanıcı/yetki yönetimi Verim masaüstünde kalır.

## Açık sorular

1. **Çift yetki satırları:** `StokFiyatIsleme` firma 21'de 10 kullanıcı için 20 satır (çift kayıt, bkz. `__COKLAMISYETKITEMIZLE`). Çiftlerden biri izinli biri kapalıysa masaüstü hangisine bakıyor? **API'de uygulanan varsayılan (2026-11-19):** herhangi biri kapalıysa kapalı; satır yoksa kapalı.
    **Kaynak bulundu (2026-11-26, demo izlemesi):** Fornext Master stok kartının fiyat sekmesi açılınca `UPDATE KULLANICIYETKI SET YetkiKodu = 'StokFiyatIsleme' WHERE YetkiKodu = 'StokMaliyetiIzleme'` çalıştırıyor; eski `StokMaliyetiIzleme` satırları mevcut `StokFiyatIsleme` satırlarının yanına çift olarak düşüyor. Ayrıntı: [Stok yazma reçeteleri](yazma-stok.md). Çiftlerde hangisinin geçerli olduğu hâlâ açık.
2. `KULLANICI.PAROLA2` ne için kullanılıyor (onay parolası mı)?
3. Rapor ekranları için Verim'deki `GenelRaporlar` yeterli mi, yoksa rapor bazlı yetki mi istenir (`RAPORYETKI` boş)?
4. Canlı VerimSQL'e API hangi sunucudan erişecek? (Yerel kopya Nisan 2026 tarihli.)

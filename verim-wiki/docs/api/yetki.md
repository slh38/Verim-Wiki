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

## Güvenlik notları

- `VerimSQL.FIRMA`'da veritabanı ve e-Fatura/SMTP parolaları açık duruyor (`Password`, `EFaturaPassword`, `EArsivSMTPParola`). API'nin SQL kullanıcısı bu kolonları okuyamamalı (kolon bazında `DENY SELECT`) ya da yalnız gereken kolonlara izinli bir view'dan okumalı.
- API'nin VerimSQL'e erişimi salt-okur olmalı; kullanıcı/yetki yönetimi Verim masaüstünde kalır.

## Açık sorular

1. **Çift yetki satırları:** `StokFiyatIsleme` firma 21'de 10 kullanıcı için 20 satır (çift kayıt, bkz. `__COKLAMISYETKITEMIZLE`). Çiftlerden biri izinli biri kapalıysa masaüstü hangisine bakıyor? **API'de uygulanan varsayılan (2026-11-19):** herhangi biri kapalıysa kapalı; satır yoksa kapalı.
2. `KULLANICI.PAROLA2` ne için kullanılıyor (onay parolası mı)?
3. Rapor ekranları için Verim'deki `GenelRaporlar` yeterli mi, yoksa rapor bazlı yetki mi istenir (`RAPORYETKI` boş)?
4. Canlı VerimSQL'e API hangi sunucudan erişecek? (Yerel kopya Nisan 2026 tarihli.)

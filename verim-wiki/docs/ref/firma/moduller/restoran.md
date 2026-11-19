# Modül: Restoran / POS / Yazarkasa

!!! info "Modül özeti"
    🟧 Neredeyse tamamı yerel geliştirme (`__`). Masalar, sepet, ürün opsiyonları, vardiya, mutfak yazıcı yönlendirmesi, Pavo/Hugin yazarkasa eşleşmeleri ve adisyon kapatma SP'leri. **Adisyon ayrı tablo değil, açık satış faturasıdır** (ACIKLAMA4='AdisyonFisi', KAPATMA='-', PerFatura_FID=masa).
    Uçtan uca anlatım: **[Restoran / POS akışı](../../../akislar/restoran.md)**.


## Tablolar (30)

| | Köken | Ad | Özet | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| ✏️ | 🟦 | [POMPALAR](../tablolar/POMPALAR.md) | Akaryakıt pompa tanımları (akaryakıt istasyonu POS'u için, eski). Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [POMPARPR](../tablolar/POMPARPR.md) | Pompa raporu çalışma tablosu. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [RTLGRUP](../tablolar/RTLGRUP.md) | Perakende (retail) POS ekranı buton grupları — grup adı ve ızgara boyutu (satır × sütun). Sadece V21'de. | 5 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟧 | [__ARAYANLAR](../tablolar/__ARAYANLAR.md) | Paket servis çağrı kaydı (arayan numara / caller ID). Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__DEPARTMANLAR](../tablolar/__DEPARTMANLAR.md) | Restoran bölümleri (salon, kat, bahçe, paket) — masalar bir departmana bağlıdır. | 0 | 4 | 1 | 1 | 1 | 1 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__FATURASTOKDETAYI](../tablolar/__FATURASTOKDETAYI.md) | Restoran fatura satırına (FATURADT) eklenen ürün opsiyonları ve notlar — 'Soğansız', 'Acılı', 'Kaşarlı' gibi seçimler, ek/indirimli fiyatlar | 0 | 78.589 | 10 | 8.748 | 0 | 2 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__FATURASTOKDETAYSABLONDT](../tablolar/__FATURASTOKDETAYSABLONDT.md) | Opsiyon şablonunun seçenekleri ('Soğansız', 'Acılı', 'Kaşarlı'…) ve varsayılan ek fiyatları. | 0 | 84 | 0 | 16 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__FATURASTOKDETAYSABLONU](../tablolar/__FATURASTOKDETAYSABLONU.md) | Ürün opsiyon şablonları (ör. 'Yemek Arkası', 'Kaşarlı', 'Kilo', içecek seçimi). | 0 | 27 | 0 | 16 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__HUGINBANKALISTESI](../tablolar/__HUGINBANKALISTESI.md) | Hugin yazarkasa POS'unun banka kodu listesi (48 banka) ve Verim BANKAKART eşleşmesi (__GeraPOSHuginBankaEsitle doldurur). | 48 | 48 | 48 | 48 | 0 | 0 | 0 | 0 | 0 | – | 48 |
| ✏️ | 🟧 | [__KULLANICIDEPARTMANYETKISI](../tablolar/__KULLANICIDEPARTMANYETKISI.md) | Kullanıcının (garson/kasiyer) hangi restoran bölümlerinin masalarını görebileceği. | 0 | 68 | 3 | 6 | 1 | 2 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__KULLANICIKATEGORI](../tablolar/__KULLANICIKATEGORI.md) | Kullanıcının POS'ta hangi stok kategorilerini görebileceği/satabileceği (Yetki bit). | 0 | 270 | 40 | 350 | 0 | 1 | 1 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__MASALAR](../tablolar/__MASALAR.md) | Restoran masaları (ve paket servis 'masaları') — departmana (salon/kat/paket) bağlı; masanın dolu olup olmadığı bu tabloda değil, açık adisy | 0 | 66 | 25 | 60 | 4 | 10 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__OPERATOR](../tablolar/__OPERATOR.md) | POS operatörleri (ad, admin) — sadece V1'de. | 0 | 0 | 4 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__PAVOSECENEKLER](../tablolar/__PAVOSECENEKLER.md) | Pavo (Android ÖKC / yazarkasa POS) entegrasyon ayarları. | 0 | 2 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__PAVOSEYYAR](../tablolar/__PAVOSEYYAR.md) | Eşleştirilmiş Pavo cihazları — seri no, pairing ID/kodu, cihaz parmak izi. | 0 | 2 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__REZERVASYON](../tablolar/__REZERVASYON.md) | Masa rezervasyonları. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__SECIMYAZDIR](../tablolar/__SECIMYAZDIR.md) | Seçilen sipariş satırlarının toplu yazdırma işi (başlık, tarih). | 0 | 0 | 1 | 0 | 6 | 0 | 0 | 0 | 1 | – | 1 |
| ✏️ | 🟧 | [__SECIMYAZDIRDT](../tablolar/__SECIMYAZDIRDT.md) | Toplu yazdırma işinin sipariş satırları (SiparisDT_FID). | 0 | 0 | 1 | 0 | 90 | 0 | 0 | 0 | 3 | – | 5 |
| ✏️ | 🟧 | [__SEPET](../tablolar/__SEPET.md) | Aktif sepet — kullanıcının (ve masa varsa masanın) faturaya dönüşmemiş ürünleri. Fatura/sipariş kesilince satırlar silinir ve __SEPET_DEL'e  | 0 | 0 | 935 | 0 | 38 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__SEPETDETAY](../tablolar/__SEPETDETAY.md) | Sepet satırının seçilen opsiyonları (StokDetay_FID → __STOKFATURASABLONU / __FATURASTOKDETAYSABLONDT, opsiyon fiyatı). Silinince __SEPETDETA | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__SEPETDETAY_DEL](../tablolar/__SEPETDETAY_DEL.md) | Kapanmış sepet satırlarının opsiyon arşivi — fatura satırı açıklaması ve __FATURASTOKDETAYI buradan üretilir. | 0 | 57 | 0 | 818 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__SEPET_DEL](../tablolar/__SEPET_DEL.md) | Kapanmış (faturaya dönüşmüş ya da silinmiş) sepet satırlarının arşivi — __FaturaWebIslemleri opsiyonları buradan (Sepet_FID ile) okuyup fatu | 0 | 242 | 56 | 65.455 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__STOKFATURASABLONU](../tablolar/__STOKFATURASABLONU.md) | Ürün × opsiyon bağlantısı — bir üründe hangi opsiyonların seçilebileceği ve ürüne özel opsiyon fiyatı (Altıntabak'ta 1.685). | 0 | 1.685 | 0 | 30 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__STOKTETIKLEME](../tablolar/__STOKTETIKLEME.md) | Süreye bağlı ek ücret kuralları — stok, süre (dakika), ek birim fiyat, tek seferlik mi; __GeraPOSTetikleme açık adisyonlara uygular. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__VARDIYA](../tablolar/__VARDIYA.md) | Kasa/POS vardiyaları (gün sonu dönemleri) — açılış/kapanış zamanı ve vardiya no; satış faturaları FATURA.Rota ile vardiyaya bağlanır. | 648 | 1.212 | 3 | 1 | 1 | 1 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__VARDIYALISTE](../tablolar/__VARDIYALISTE.md) | Vardiya listesi/rapor çalışma tablosu. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__YAZARKASABANKAISLEMLERI](../tablolar/__YAZARKASABANKAISLEMLERI.md) | Yazarkasa (ÖKC) banka/POS işlemleri aktarım tablosu. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__YAZARKASADEPARTMAN](../tablolar/__YAZARKASADEPARTMAN.md) | Ürünlerin yazarkasa departman ve PLU eşleşmesi (__GeraPOSStokGetir döndürür). Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__YAZARKASAKDV](../tablolar/__YAZARKASAKDV.md) | Yazarkasa KDV grubu eşleşmesi. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__YAZDIRMAAYARLARI](../tablolar/__YAZDIRMAAYARLARI.md) | POS yazdırma yönlendirmesi — hangi kullanıcı/firma için hangi belge türünün (adisyon, hesap, mutfak fişi, Z raporu, etiket) hangi yazıcıya h | 8 | 1.162 | 6 | 226 | 1 | 0 | 0 | 0 | 0 | – | 0 |

## View'lar (2)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [View_RTLSTOKLIST](../viewler/View_RTLSTOKLIST.md) | Perakende POS ekranı için buton grubuna göre stok listesi. |
| ✏️ | 🟧 | [__ViewMASALAR](../viewler/__ViewMASALAR.md) | Masalar + açık adisyon faturası (KAPATMA='-', ACIKLAMA4='AdisyonFisi') + e-belge durumları + son satır zamanı — masa ekranı view'ı. |

## Stored Procedure'ler (12)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟧 | [__GeraPOSBagliUretimSil](../prosedurler/__GeraPOSBagliUretimSil.md) | Bir fatura satırına bağlı hızlı üretim kaydının giriş/çıkış stok fişlerini ve satır ID'siyle (BELGENO) açılmış diğer stok fişlerini siler. |
| ✏️ | 🟧 | [__GeraPOSHuginBankaEsitle](../prosedurler/__GeraPOSHuginBankaEsitle.md) | Hugin POS banka listesindeki bankalar için BANKAKART (POS'lu) kayıtları açar ve __HUGINBANKALISTESI.BankaKart_FID ile eşler. |
| ✏️ | 🟧 | [__GeraPOSKategoriyeGoreStoklariGetir](../prosedurler/__GeraPOSKategoriyeGoreStoklariGetir.md) | POS'ta kategori butonuna basınca o kategorinin ürünlerini varsayılan satış fiyatıyla listeler (SECENEK.FiyatGrubu_FID). |
| ✏️ | 🟧 | [__GeraPOSStokGetir](../prosedurler/__GeraPOSStokGetir.md) | POS'un ürün bilgisi SP'si — stok ID'si ya da barkoddan ürünü; fiyatını, birimlerini, KDV'sini, depo mevcudunu, varyant/takım/reçete/opsiyon  |
| ✏️ | 🟧 | [__GeraPOSStokGetirAlisFiyati](../prosedurler/__GeraPOSStokGetirAlisFiyati.md) | __GeraPOSStokGetir'in alış fiyatı döndüren kopyası (alış/iade ekranları). |
| ✏️ | 🟧 | [__GeraPOSTetikleme](../prosedurler/__GeraPOSTetikleme.md) | Süreye bağlı ek ücret — açık adisyonlardaki satırlar __STOKTETIKLEME'de tanımlı süreyi aşınca satır fiyatına ek ücret ekler (ör. oturum/saat |
| ✏️ | 🟧 | [__GeraPOSUretimEmrindenGirisCikisYap](../prosedurler/__GeraPOSUretimEmrindenGirisCikisYap.md) | Satırın OZELKOD'unda tutulan üretim emri ID'sinden üretim giriş/çıkış stok fişlerini oluşturur (__UretimGirisCikisYap + STOKFISI/STOKFISIDT) |
| ✏️ | 🟧 | [__GeraPOSUretimKaydet](../prosedurler/__GeraPOSUretimKaydet.md) | POS'ta satış anında reçeteli ürün için __URETIM / __URETIMDT kaydı ve giriş/çıkış stok fişlerini TVP (__GeraPOSUretim, __GeraPOSUretimDT) il |
| ✏️ | 🟧 | [__MasaGetir](../prosedurler/__MasaGetir.md) | POS masa ekranı — (isteğe göre bir departmandaki) masaları, açık adisyon faturası, tarihi, kalan borcu ve son sipariş zamanıyla listeler. |
| ✏️ | 🟧 | [__PaketServisKrediKapat](../prosedurler/__PaketServisKrediKapat.md) | Adisyonu kredi kartı ile kapatır — BANKAISLEM 'Pos Kart Tahsil' kaydı açar, FATURA.KAPATMA='Pos Kart', ACIKLAMA4='' yapar. |
| ✏️ | 🟧 | [__PaketServisNakitKapat](../prosedurler/__PaketServisNakitKapat.md) | Adisyonu/paket siparişi nakit kapatır — fatura tutarı (ya da verilen tutar) için KASAISLEM 'Tahsil' kaydı açar ve faturayı KAPATMA='Nakit' o |
| ✏️ | 🟧 | [__PaketServisParcaliKapat](../prosedurler/__PaketServisParcaliKapat.md) | Adisyonu nakit + kart parçalı kapatır — iki kapatma SP'sini sırayla çağırır, sonra KAPATMA='#Muhtelif' yapar. |

## Trigger'lar (3)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟧 | [__DEPARTMANSIL](../triggerlar/__DEPARTMANSIL.md) | Departman silinince kullanıcıların o departman yetkilerini siler. |
| ✏️ | 🟧 | [__SEPETDETAY_DELETE](../triggerlar/__SEPETDETAY_DELETE.md) | Silinen sepet opsiyonlarını __SEPETDETAY_DEL'e kopyalar. |
| ✏️ | 🟧 | [__SEPET_DELETE](../triggerlar/__SEPET_DELETE.md) | Silinen sepet satırlarını __SEPET_DEL'e kopyalar (sepet arşivi). |

## Fonksiyonlar (1)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟧 | [__VardiyaAl](../fonksiyonlar/__VardiyaAl.md) | Açık (bitişi olmayan) en son vardiyanın ID'sini döndürür. |

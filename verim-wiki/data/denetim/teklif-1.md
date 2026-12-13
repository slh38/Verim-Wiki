**Kritik bulgu yok. 3 yüksek, 3 orta önem düzeyinde bulgu var.**

Satır numaraları eklenen kaynak koduna göredir. Aksi belirtilmedikçe dosya `SiparisYazmaKomutlari.cs`.

| No | Satır | Bulgu |
|---|---|---|
| Y1 | 277–290, 313–315, 333–335 | **Dövizli teklif dönüştürülebiliyor.** Başlık ve satırdaki `Duz` hesaplanıyor ancak yalnız düzenlemede denetleniyor. Dönüşümde TL sınırı uygulanmıyor. Mevcut döviz tutarları korunuyor. |
| Y2 | 277–290, 345–350 | **Satırsız teklif siparişe dönüşüyor.** Boş listede bütün `Any` kontrolleri geçiyor. Rezerv oluşmadan başlığa yeni sipariş numarası veriliyor. Düzenlemedeki 199. satır kontrolü burada da gerekli. |
| Y3 | 326, 339, 347–349 | **Kapalı satırlar dönüştürülebiliyor.** `SP_Tamamlandi` durumundaki, karşılanması olmayan pozitif miktarlı satır kabul ediliyor. `TGR_SiparisDT_After_Update` bu durumu rezerv hesabından dışladığı için satır siparişe dönüşse de rezerv oluşmuyor. |
| O1 | 287–289, 316 | **ERP'nin iyimser kilidi karşılanmıyor.** Başlık yalnız kimlik ve işlem koduyla güncelleniyor. `UPDLOCK` işlem sırasındaki değişikliği önlüyor ancak kullanıcının gördüğü teklif sonradan değiştirilmişse yeni tutarlarla dönüşümü engellemiyor. |
| O2 | 307–323 | **Dönüştürme yetkisi geç denetleniyor.** Yetkisiz kullanıcı olmayan kayıtta 404, siparişte 400, teklifte 403 alarak kayıt varlığını ve türünü ayırt edebiliyor. `SP_AlinanSiparisEkleme` kontrolü kayıt okunmadan yapılabilir. |
| O3 | `SiparisYazmaUclari.cs:25` | **Swagger açıklaması yanlış.** “Aynı numara” yazıyor. ERP ve API alınan sipariş serisinden yeni numara alıyor. Reçetenin “API için” bölümünde de aynı yanlış ifade bulunuyor. |

**Uyumlu noktalar:** Seri seçimi, satır → başlık sırası, rezervin trigger'a bırakılması, satırdaki teklif numarasının korunması, `TeklifDurumu = 1`, ekleme kolonları, işlem bazlı yetki kodları ve başlık/satır günlük takibi izle uyumlu. Dönüşümde `TABLODEGKISI` yazılmaması doğru.

**Vaka açığı:** `teklif-1`, teklif düzenlemeyi, düzenleme/silme yetki retlerini, iptal edilmiş veya faturalı teklifin reddini, Y1–Y3 koşullarını ve çok satırlı dönüşümü sınamıyor. Kullanıcı 4'ün hiçbir ilgili yetkisi olmadığından doğru yetki kodunun seçildiğini de tek başına kanıtlamıyor.

Denetim paylaşılan ekler üzerinden statik olarak yapıldı. Yerel dosya erişimi engellendiğinden eşitlik koşusu yeniden çalıştırılmadı.
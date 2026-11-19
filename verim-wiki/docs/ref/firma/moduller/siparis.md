# Modül: Sipariş / Teklif / Rezerv

!!! info "Modül özeti"
    Alınan/verilen sipariş, teklif ve tedarik talebi (SIPARIS + SIPARISDT). Sipariş stoğu ve cari bakiyeyi değiştirmez; alınan sipariş `STOKKART.REZERVMIKAR`'ı, verilen sipariş `BEKLENENSIPARIS`'i besler. Karşılanma `FATURADT.SiparisDT_FID` üzerinden hesaplanır. `__` nesneler: web/mobil sipariş (`__SiparisWebIslemleri`), rezerv (`__REZERVSTOK`), siparişe özel reçete (butik).
    Ayrıntı: **[Sipariş → rezerv → sevkiyat](../../../akislar/siparis.md)**.


## Tablolar (19)

| | Köken | Ad | Özet | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| ✏️ | 🟦 | [ALTSTOKSIPARIS](../tablolar/ALTSTOKSIPARIS.md) | Sipariş satırının varyant (renk/beden) kırılımı — miktar, karşılanan, kalan, bekleyen. | 2.877 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [ODEMEPLANI](../tablolar/ODEMEPLANI.md) | Siparişe bağlı ödeme planı başlığı. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [ODEMEPLANIDT](../tablolar/ODEMEPLANIDT.md) | Ödeme planı taksitleri. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [SIPARIS](../tablolar/SIPARIS.md) | Sipariş ve teklif başlığı — alınan/verilen sipariş, alınan/verilen teklif ve tedarik talebi; satırları SIPARISDT'de, durumu satırların karşı | 57.486 | 0 | 16 | 0 | 2 | 323 | 17.322 | 20.094 | 2.484 | 3 | 1.094 |
| ✏️ | 🟦 | [SIPARISDETAY](../tablolar/SIPARISDETAY.md) | Eski sipariş detay tablosu. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟦 | [SIPARISDT](../tablolar/SIPARISDT.md) | Sipariş/teklif satırları — miktar, karşılanan/kalan/bekleyen miktarlar, satır durumu; faturalanınca FATURADT.SiparisDT_FID ile karşılanır ve | 61.714 | 0 | 21 | 0 | 2 | 1.062 | 18.200 | 21.310 | 6.808 | 24 | 2.052 |
| ✏️ | 🟦 | [SIPARISIHRACATEVRAK](../tablolar/SIPARISIHRACATEVRAK.md) | İhracat siparişinin evrak bilgileri. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [SIPARISIHRACATSTOK](../tablolar/SIPARISIHRACATSTOK.md) | İhracat siparişinin stok/gümrük bilgileri. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [SIPARISSTOKDETAY](../tablolar/SIPARISSTOKDETAY.md) | Sipariş satırına özel teknik seçimler (konu/açıklama — ör. Ayak=Krom, Renk=…) — mobilya gibi kişiye özel ürünler için. | 0 | 0 | 59 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [SIPARISTAKIMDT](../tablolar/SIPARISTAKIMDT.md) | Takım ürün sipariş satırının bileşenleri. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 108.640 | 0 | 5.313 | 69 | 0 |
| ✏️ | 🟧 | [__REZERVSTOK](../tablolar/__REZERVSTOK.md) | Sipariş satırı rezervi — stoktan mı üretimden mi karşılanacağı, sipariş/stok sevk/üretim sevk/sevk edilen miktarları; değişince SIPARISDT du | 0 | 0 | 0 | 0 | 0 | 1 | 9.059 | 0 | 29.164 | – | 5.012 |
| ✏️ | 🟧 | [__SiparisDTRct](../tablolar/__SiparisDTRct.md) | Sipariş satırına özel üretim reçetesi (butik/kişiye özel ürün). Değişince trigger'lar reçete toplamlarını günceller. | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 39.627 | – | 15.295 |
| ✏️ | 🟧 | [__SiparisDTTakimRct](../tablolar/__SiparisDTTakimRct.md) | Takım sipariş satırı bileşenlerine özel reçete. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 9.004 | 0 | 115.939 | – | 0 |
| ✏️ | 🟧 | [__SiparisDT_Tedarik](../tablolar/__SiparisDT_Tedarik.md) | Sipariş satırı ↔ tedarik siparişi / üretim bağlantısı. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__SIPARISREZERVLOKASYON](../tablolar/__SIPARISREZERVLOKASYON.md) | Rezervin depo lokasyonu kırılımı. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 6.091 | – | 0 |
| ✏️ | 🟧 | [__SIPARISURETIM](../tablolar/__SIPARISURETIM.md) | Sipariş satırı ↔ üretim emri bağlantısı. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__TEDARIKPLAN](../tablolar/__TEDARIKPLAN.md) | Tedarik planlama çalışma tablosu (sıra, tedarik siparişi, sipariş satırı, üretim). Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__TESLIMTARIHI](../tablolar/__TESLIMTARIHI.md) | Teslim tarihi değişiklik geçmişi. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |
| ✏️ | 🟧 | [__VERILENSIPARISKONTROL](../tablolar/__VERILENSIPARISKONTROL.md) | Verilen siparişlerin mal kabul kontrolü. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |

## View'lar (8)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [View_AlinanSiparisToplamlari](../viewler/View_AlinanSiparisToplamlari.md) | Stok bazında açık alınan sipariş toplamları. |
| ✏️ | 🟦 | [View_KarsilananSiparisToplamlari](../viewler/View_KarsilananSiparisToplamlari.md) | Stok bazında karşılanan sipariş toplamları. |
| ✏️ | 🟦 | [View_SIPARIS](../viewler/View_SIPARIS.md) | Sipariş listesi ekranı — SIPARIS + özel kod, plasiyer, işlem açıklaması. |
| ✏️ | 🟦 | [View_SIPARISDT](../viewler/View_SIPARISDT.md) | Sipariş satırları + işlem açıklaması. |
| ✏️ | 🟦 | [View_Siparis_UretimRecete](../viewler/View_Siparis_UretimRecete.md) | Sipariş satırlarının üretim reçetesi ihtiyaçları (hangi siparişin hangi reçete bileşenlerini gerektirdiği). |
| ✏️ | 🟦 | [View_VerilenSiparisToplamlari](../viewler/View_VerilenSiparisToplamlari.md) | Stok bazında açık verilen sipariş toplamları. |
| ✏️ | 🟧 | [__J_TAKIMLISIPARISDT](../viewler/__J_TAKIMLISIPARISDT.md) | Takım ürün içeren sipariş satırlarını bileşenleriyle açılmış (düzleştirilmiş) olarak listeler — sevkiyat/üretim için. |
| ✏️ | 🟧 | [__REZERVDURUMLARI](../viewler/__REZERVDURUMLARI.md) | Sipariş satırlarının rezerv durumu (stoktan, üretimden, üretilecek, sevk edilen) özeti. |

## Stored Procedure'ler (17)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [SP$GelenSiparisIptalKontrol](../prosedurler/SP$GelenSiparisIptalKontrol.md) | Web/pazar yerinden gelen siparişin iptal edilip edilemeyeceğini kontrol eder. |
| ✏️ | 🟦 | [SP$SGeleniparisIptalEdildi](../prosedurler/SP$SGeleniparisIptalEdildi.md) | Gelen (web) siparişi iptal durumuna alır (adındaki yazım hatası koddadır). |
| ✏️ | 🟦 | [SP$SiparisDTKalanToplamlari](../prosedurler/SP$SiparisDTKalanToplamlari.md) | Bir siparişin tüm satırlarının karşılanan/kalan miktarlarını ve satır/başlık durumlarını FATURADT ve tedarik siparişlerinden yeniden hesapla |
| ✏️ | 🟦 | [SP$SiparisDTRezerveBekleyenToplamlari](../prosedurler/SP$SiparisDTRezerveBekleyenToplamlari.md) | Sipariş satırlarının rezerve/bekleyen miktar toplamlarını STOKKART'a yansıtır. |
| ✏️ | 🟦 | [SP$SiparisDurumuAyarla_SiparisSatirinaGore](../prosedurler/SP$SiparisDurumuAyarla_SiparisSatirinaGore.md) | Tek sipariş satırının KARSILANAN miktarını faturalanmış FATURADT satırlarından hesaplar (tedarik talebi bağlantısı dahil) — FATURADT trigger |
| ✏️ | 🟦 | [SP$SiparisFisDurumunuYaz](../prosedurler/SP$SiparisFisDurumunuYaz.md) | Siparişin ve bağlı tedarik taleplerinin başlık DURUMKODU'nu satırlardan hesaplar (Karşılandı / Kısmi Sipariş / Sipariş Edildi / Bekliyor). |
| ✏️ | 🟦 | [SP$TedarikMiktarlariniAyarla_SiparisSatirinaGore](../prosedurler/SP$TedarikMiktarlariniAyarla_SiparisSatirinaGore.md) | Tedarik talebi satırı ile ona bağlı verilen sipariş satırının tedarik miktarlarını eşitler. |
| ✏️ | 🟧 | [__HazirSiparisleriSiraliGetir](../prosedurler/__HazirSiparisleriSiraliGetir.md) | Satırları 'SP_Hazir' olan siparişleri (stoğa göre sıralı) sevkiyat ekranı için listeler. |
| ✏️ | 🟧 | [__KarsilanmisSiparislerinSevkBarkodlari](../prosedurler/__KarsilanmisSiparislerinSevkBarkodlari.md) | Karşılanmış/iptal siparişlerin sevk edilmemiş sevkiyat barkodlarını siler ya da siparişten ayırır (barkod havuzunu temizler). |
| ✏️ | 🟧 | [__NormalSiparisIcinTopluSevkiyatBarkod](../prosedurler/__NormalSiparisIcinTopluSevkiyatBarkod.md) | Normal (takım olmayan) sipariş satırı için miktar ve koli adedine göre sevkiyat barkodlarını (__SevkiyatBarkodInsert) toplu üretir. |
| ✏️ | 🟧 | [__SiparisGuncelle](../prosedurler/__SiparisGuncelle.md) | SIPARIS başlığını parametrelerle güncelleyen ince sarmalayıcı. |
| ✏️ | 🟧 | [__SiparisHazirMiktarGuncelleSevkiyatBarkodare](../prosedurler/__SiparisHazirMiktarGuncelleSevkiyatBarkodare.md) | Sipariş satırının HAZIRMIKTAR ve PaketAdedi değerlerini sevkiyat barkodlarından hesaplar (barkodun 13–19. karakterleri miktar olarak okunur) |
| ✏️ | 🟧 | [__SiparisInsert](../prosedurler/__SiparisInsert.md) | SIPARIS başlığını parametrelerle ekleyen ince sarmalayıcı (masaüstü/GeraPOS). |
| ✏️ | 🟧 | [__SiparisKoliAdetBul](../prosedurler/__SiparisKoliAdetBul.md) | Bir sipariş satırının kaç koli/paketten oluştuğunu (STOKKOLI) ve okutulan barkod sayısıyla tamamlanıp tamamlanmadığını bulur — GeraPOSWeb ir |
| ✏️ | 🟧 | [__SiparisRezervKontrol](../prosedurler/__SiparisRezervKontrol.md) | Sipariş satırının rezervinin (__REZERVSTOK stoktan + üretimden) tamamlanıp tamamlanmadığını OUTPUT olarak döndürür. |
| ✏️ | 🟧 | [__SiparisRezervKontrolUrunToplama](../prosedurler/__SiparisRezervKontrolUrunToplama.md) | Ürün toplama onayı için rezerv kontrolü (takım bileşenleri dahil). |
| ✏️ | 🟧 | [__SiparisWebIslemleri](../prosedurler/__SiparisWebIslemleri.md) | GeraPOSWeb'in sipariş/teklif kaydettiği SP — başlık, satır, takım ve stok detayı TVP'leriyle siparişi oluşturur/günceller; web'den gelenler  |

## Trigger'lar (26)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [TGR_ALTSTOKSIPARIS_After_Delete](../triggerlar/TGR_ALTSTOKSIPARIS_After_Delete.md) | Varyant sipariş satırı silinince ilgili toplamları günceller. |
| ✏️ | 🟦 | [TGR_ALTSTOKSIPARIS_After_Insert](../triggerlar/TGR_ALTSTOKSIPARIS_After_Insert.md) | Varyant sipariş satırındaki geçici (negatif) sipariş/satır ID'lerini gerçek ID'lere çevirir. |
| ✏️ | 🟦 | [TGR_ALTSTOKSIPARIS_After_Update](../triggerlar/TGR_ALTSTOKSIPARIS_After_Update.md) | Varyant sipariş satırı değişince kalan/bekleyen miktarları günceller. |
| ✏️ | 🟦 | [TGR_ALTSTOKSIPARIS_InsteadOf_Delete](../triggerlar/TGR_ALTSTOKSIPARIS_InsteadOf_Delete.md) | Varyant sipariş satırlarını satır satır siler. |
| ✏️ | 🟦 | [TGR_ALTSTOKSIPARIS_InsteadOf_Update](../triggerlar/TGR_ALTSTOKSIPARIS_InsteadOf_Update.md) | Varyant sipariş satırı UPDATE'ini satır satır sabit kolon listesiyle uygular. |
| ✏️ | 🟦 | [TGR_SIPARISDETAY_After_Insert](../triggerlar/TGR_SIPARISDETAY_After_Insert.md) | SIPARISDETAY geçici ID düzeltmesi. |
| ✏️ | 🟦 | [TGR_SiparisDT_After_Delete](../triggerlar/TGR_SiparisDT_After_Delete.md) | Silinen sipariş satırı için stok rezerv/beklenen toplamlarını ve başlık durumunu yeniden hesaplar. |
| ✏️ | 🟦 | [TGR_SiparisDT_After_Insert](../triggerlar/TGR_SiparisDT_After_Insert.md) | Yeni sipariş satırı için stoğun REZERVMIKAR / BEKLENENSIPARIS toplamlarını yeniden hesaplar ve satır durumunu ayarlar. |
| ✏️ | 🟦 | [TGR_SiparisDT_After_Update](../triggerlar/TGR_SiparisDT_After_Update.md) | Sipariş satırı değişince başlık durumunu (Karşılandı/Bekliyor/Kısmi/Sipariş Edildi) ve stok rezerv/beklenen toplamlarını günceller. |
| ✏️ | 🟦 | [TGR_SiparisDT_InsteadOf_Delete](../triggerlar/TGR_SiparisDT_InsteadOf_Delete.md) | Sipariş satırı silinmeden önce varyant, stok detayı, lot, takım, sevkiyat barkodu ve sevkiyat satırlarını siler. |
| ✏️ | 🟦 | [TGR_SIPARISSTOKDETAY_After_Insert](../triggerlar/TGR_SIPARISSTOKDETAY_After_Insert.md) | SIPARISSTOKDETAY kaydını UUID üzerinden sipariş/satır ID'lerine bağlar. |
| ✏️ | 🟦 | [TGR_SIPARISTAKIMDT_After_Insert](../triggerlar/TGR_SIPARISTAKIMDT_After_Insert.md) | Takım bileşen satırını UUID/geçici ID üzerinden sipariş satırına bağlar. |
| ✏️ | 🟦 | [TGR_Siparis_After_Delete](../triggerlar/TGR_Siparis_After_Delete.md) | Silinen siparişi SIPARIS_DEL'e arşivler. |
| ✏️ | 🟦 | [TGR_Siparis_After_Update](../triggerlar/TGR_Siparis_After_Update.md) | Upt_Flg yönetimi; satırlar uygun değilse iptal/karşılandı durumuna geçişi geri alır. |
| ✏️ | 🟦 | [TGR_Siparis_InsteadOf_Delete](../triggerlar/TGR_Siparis_InsteadOf_Delete.md) | Sipariş silinirken önce satırlarını siler. |
| ✏️ | 🟧 | [__BUTIKDELETE](../triggerlar/__BUTIKDELETE.md) | Siparişe özel reçete satırı silinince ilgili toplamları günceller. |
| ✏️ | 🟧 | [__BUTIKINSERT](../triggerlar/__BUTIKINSERT.md) | Siparişe özel reçete satırı eklenince ilgili toplamları günceller. |
| ✏️ | 🟧 | [__BUTIKTAKIMDELETE](../triggerlar/__BUTIKTAKIMDELETE.md) | Takım sipariş reçetesi satırı silinince toplamları günceller. |
| ✏️ | 🟧 | [__BUTIKTAKIMINSERT](../triggerlar/__BUTIKTAKIMINSERT.md) | Takım sipariş reçetesi satırı eklenince toplamları günceller. |
| ✏️ | 🟧 | [__BUTIKTAKIMUPDATE](../triggerlar/__BUTIKTAKIMUPDATE.md) | Takım sipariş reçetesi satırı değişince toplamları günceller. |
| ✏️ | 🟧 | [__BUTIKUPDATE](../triggerlar/__BUTIKUPDATE.md) | Siparişe özel reçete satırı değişince ilgili toplamları günceller. |
| ✏️ | 🟧 | [__REZERVDELETE](../triggerlar/__REZERVDELETE.md) | Rezerv silinince sipariş satırını 'Bekliyor' yapar ve rezervi __REZERVSTOK_DEL'e arşivler. |
| ✏️ | 🟧 | [__REZERVINSERT](../triggerlar/__REZERVINSERT.md) | Rezerv eklenince rezerv tamamsa sipariş satırını 'SP_Hazir' (WebTeklif_ID=1), değilse 'SP_Bekliyor' yapar. |
| ✏️ | 🟧 | [__REZERVUPDATE](../triggerlar/__REZERVUPDATE.md) | Rezerv değişince sipariş satırının Hazır/Bekliyor durumunu yeniden ayarlar. |
| ✏️ | 🟧 | [__SIPARISDT_DEL](../triggerlar/__SIPARISDT_DEL.md) | Verilen sipariş satırı silinince __REZERVSTOK bekleyen miktarını geri alır ve bağlı toplu üretim kaydını siler. |
| ✏️ | 🟧 | [__SIPARIS_Delete](../triggerlar/__SIPARIS_Delete.md) | Tedarik talebi silinince tedarik planını ve ondan üretilmiş verilen siparişleri temizler. |

## Fonksiyonlar (2)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [FN$CariSiparisleri](../fonksiyonlar/FN$CariSiparisleri.md) | Bir carinin siparişleri ve satırları. |
| ✏️ | 🟦 | [FN$SiparisDetayi](../fonksiyonlar/FN$SiparisDetayi.md) | Bir siparişin satırlarını işlem açıklamasıyla döndürür. |

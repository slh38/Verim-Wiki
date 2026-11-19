# Modül: Cari Hesap / Adres / Plasiyer / Risk

!!! info "Modül özeti"
    Cari kartı, adresler, plasiyerler, İndirim/Masraf/Hizmet kartları, il/ilçe sözlükleri, cari ekstre ve vade/risk fonksiyonları. Cari bakiyesi 7 hareket tablosunun trigger'larıyla tutulur ve CARIEXTR ile aynı kaynaklardan ekstre alınır.
    Uçtan uca anlatım: **[Cari hesap, bakiye ve ekstre](../../../akislar/cari.md)**.


## Tablolar (14)

| | Köken | Ad | Özet | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| ✏️ | 🟦 | [ADRES](../tablolar/ADRES.md) | Carilerin sevk ve fatura adresleri (bir cariye birden çok adres); FATURA/SIPARIS'teki SevkAdres_FID ve FaturaAdres_FID buraya bakar. | 594.823 | 86 | 54 | 0 | 14 | 13 | 300.866 | 239.282 | 146 | 1 | 109 |
| ✏️ | 🟦 | [CARIBANKA](../tablolar/CARIBANKA.md) | Carinin banka hesapları (banka, şube, hesap no, IBAN). | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 83 | 0 | 0 |
| ✏️ | 🟦 | [CARIBIRIM](../tablolar/CARIBIRIM.md) | Cari firmadaki birimler/kişiler (birim adı, ilgili kişi, cep, dahili, e-posta). İncelenen DB'lerde veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [CARIKART](../tablolar/CARIKART.md) | Cari hesap kartı (müşteri, tedarikçi, personel, masraf carisi) — kimlik/vergi/iletişim bilgileri, fiyat ve cari grubu, risk limiti ve trigge | 165.318 | 76 | 3.355 | 2 | 421 | 833 | 770 | 58.334 | 1.755 | 426 | 1.256 |
| ✏️ | 🟦 | [CARIRESM](../tablolar/CARIRESM.md) | Cari kartı resmi/logosu (binary). | 0 | 0 | 8 | 0 | 0 | 0 | 2 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [CARISEVKNOTU](../tablolar/CARISEVKNOTU.md) | Cariye ait tarihli sevkiyat notları. Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [CARIUYARI](../tablolar/CARIUYARI.md) | Cari seçildiğinde ekranda gösterilecek uyarı mesajları (Tipi, Mesaj). | 0 | 0 | 6 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [INDMASHIZ](../tablolar/INDMASHIZ.md) | İndirim / Masraf / Hizmet kartları — stok olmayan fatura satırları (hizmet bedeli, komisyon, kira, fiyat farkı, rapor ücreti…) için kart ve  | 56 | 0 | 56 | 0 | 36 | 0 | 124 | 12 | 49 | 26 | 81 |
| ✏️ | 🟦 | [PLASIYER](../tablolar/PLASIYER.md) | Satış temsilcileri / garsonlar / satıcılar — belgelerde Plasiyer_FID ile, satırlarda kısa adıyla (OZELKOD3) izlenir. | 11 | 13 | 29 | 3 | 2 | 2 | 1 | 4 | 4 | 1 | 8 |
| ✏️ | 🟦 | [PLASORANI](../tablolar/PLASORANI.md) | Plasiyer prim oranları (stok grubu / özel kod bazında). Veri yok. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟧 | [__CITYS](../tablolar/__CITYS.md) | Dünya şehirleri sözlüğü (CityId, CityName, CountryId) — pazar yeri adres eşlemesi için; tüm DB'lerde aynı 4.756 kayıt. | 4.756 | 4.756 | 4.756 | 4.756 | 4.756 | 4.756 | 4.756 | 4.756 | 4.756 | – | 4.756 |
| ✏️ | 🟧 | [__DISTRICT](../tablolar/__DISTRICT.md) | İlçe sözlüğü (DistrictId, CityId, DistrictName) — pazar yeri adres eşlemesi; 1.008 kayıt. | 1.008 | 1.008 | 1.008 | 1.008 | 1.008 | 1.008 | 1.008 | 1.008 | 1.008 | – | 1.008 |
| ✏️ | 🟧 | [__ILLER](../tablolar/__ILLER.md) | İl/şehir sözlüğü (IlAdi, UlkeKodu); 4.091 kayıt. | 4.091 | 4.091 | 4.091 | 4.091 | 4.091 | 4.091 | 4.091 | 4.091 | 4.091 | – | 4.091 |
| ✏️ | 🟧 | [__ULKELER](../tablolar/__ULKELER.md) | Ülke sözlüğü (kısa kod, ad, telefon kodu); 246 kayıt. | 246 | 246 | 246 | 246 | 246 | 246 | 246 | 246 | 246 | – | 246 |

## View'lar (8)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [CARIEXTR](../viewler/CARIEXTR.md) | Tüm carilerin hesap hareketlerini (fatura, kasa, banka, dekont, çek/senet bordrosu, POS tahsilat, taksit) tek listede birleştiren cari ekstr |
| ✏️ | 🟦 | [CARIEXTR_Joinli](../viewler/CARIEXTR_Joinli.md) | CARIEXTR'nin plasiyer, özel kod ve şube adlarıyla birleştirilmiş (join'li) sürümü. |
| ✏️ | 🟦 | [View_BABS](../viewler/View_BABS.md) | Ba-Bs formu için cari bazında fatura toplamları (vergi no, KDV hariç tutar, müstahsil stopajı). |
| ✏️ | 🟦 | [View_CariEkstre_Web](../viewler/View_CariEkstre_Web.md) | Web/B2B portalı için cari ekstre (CARIEXTR'nin web sürümü, aynı 7 kaynak). |
| ✏️ | 🟦 | [View_CARIKART](../viewler/View_CARIKART.md) | Cari listesi ekranı view'ı — CARIKART + fiyat grubu, özel kodlar, plasiyer, hesap planı ve cari türü açıklaması. |
| ✏️ | 🟦 | [View_CariRiskToplamlari](../viewler/View_CariRiskToplamlari.md) | Cari risk toplamı — teminatlar, tahsil edilecek/ödenecek çek ve senetler, faturalanmamış irsaliyeler; risk limiti kontrolü için. |
| ✏️ | 🟦 | [View_INDMASHIZ](../viewler/View_INDMASHIZ.md) | İndirim/masraf/hizmet kartları listesi — muhasebe hesap planı bağlantıları ve grup adlarıyla. |
| ✏️ | 🟧 | [__CARIKART](../viewler/__CARIKART.md) | Cari seçim listesi — kod, ad, bakiye, risk limiti ve View_CariRiskToplamlari'ndan risk toplamı. |

## Stored Procedure'ler (2)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [SP$CariKoduVeyaAdiDegistir](../prosedurler/SP$CariKoduVeyaAdiDegistir.md) | Cari kodu/adı değişince belgelerdeki kopyalarını (fatura, irsaliye, sipariş, kasa, banka, dekont, çek, taksit, periyodik fatura) günceller. |
| ✏️ | 🟧 | [__CariSil](../prosedurler/__CariSil.md) | Cari kartı güvenli silme SP'si — carinin 20'den fazla hareket tablosunda kullanılıp kullanılmadığını kontrol eder, kullanılmıyorsa siler ve  |

## Trigger'lar (3)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [TGR_ADRES_After_Update](../triggerlar/TGR_ADRES_After_Update.md) | ADRES güncellenince Upt_Flg aktarım bayrağını yönetir (1→2 geçişinde 1'e döndürür, aksi halde 2 yapar). |
| ✏️ | 🟦 | [TGR_CARIKART_After_Delete](../triggerlar/TGR_CARIKART_After_Delete.md) | Cari silinince cariye özel FIYAT ve ADRES kayıtlarını siler, rpr_DELETEDRECORDS'a yazar. |
| ✏️ | 🟦 | [TGR_CARIKART_After_Update](../triggerlar/TGR_CARIKART_After_Update.md) | Cari güncellenince masraf carisi bakiye kuralını uygular, cari türü masraftan çıkınca bakiyeyi yeniden hesaplar ve web carisi durum değişimi |

## Fonksiyonlar (12)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [CariHesapExtresi](../fonksiyonlar/CariHesapExtresi.md) | Tek carinin hesap ekstresi (FN$CariHesapExtresi'nin eski/adı farklı kopyası). |
| ✏️ | 🟦 | [FN$CariHesapExtreOzeti](../fonksiyonlar/FN$CariHesapExtreOzeti.md) | Tek carinin hareketlerini (7 kaynak) sadece tutar alanlarıyla döndürür — bakiye hesabı için hafif ekstre. |
| ✏️ | 🟦 | [FN$CariHesapExtresi](../fonksiyonlar/FN$CariHesapExtresi.md) | Tek carinin hesap ekstresi (fatura, kasa, banka, dekont, çek bordrosu… birleşik) — GeraPOSWeb CariHesapExtresi ekranının kaynağı. |
| ✏️ | 🟦 | [FN$CariHesapExtresi_Joinli](../fonksiyonlar/FN$CariHesapExtresi_Joinli.md) | FN$CariHesapExtresi'nin plasiyer/özel kod adlarıyla birleştirilmiş sürümü. |
| ✏️ | 🟦 | [FN$CariHesapOzeti](../fonksiyonlar/FN$CariHesapOzeti.md) | Bir carinin seçilen yıl için aylık borç/alacak ve bakiye özeti (CARIEXTR + çek bordrosu). |
| ✏️ | 🟦 | [FN$CariTaksitDetay](../fonksiyonlar/FN$CariTaksitDetay.md) | Carinin taksit planı satırları ve bunlara karşılık kasa/banka tahsilatları. |
| ✏️ | 🟦 | [FN$CariTaksitOdemeTahsil](../fonksiyonlar/FN$CariTaksitOdemeTahsil.md) | Carinin taksitli ödeme/tahsilat hareketleri (kasa, banka, POS tahsilat). |
| ✏️ | 🟦 | [FN$CariValor](../fonksiyonlar/FN$CariValor.md) | Carinin vade/valör analizi — borç, alacak, geciken bakiye, geciken gün ve ortalama gecikme (CARIEXTR'den). |
| ✏️ | 🟦 | [FN$CariValorAlacak](../fonksiyonlar/FN$CariValorAlacak.md) | FN$CariValor'un alacak (tedarikçi) yönlü sürümü. |
| ✏️ | 🟦 | [FN$CariValorOzel](../fonksiyonlar/FN$CariValorOzel.md) | FN$CariValor'un özel hesaplama sürümü (farklı vade kuralı). |
| ✏️ | 🟦 | [FN$CariValorTarih](../fonksiyonlar/FN$CariValorTarih.md) | FN$CariValor'un belirli bir vade tarihine göre hesaplayan sürümü. |
| ✏️ | 🟦 | [FN$DigerKartHareketleri](../fonksiyonlar/FN$DigerKartHareketleri.md) | Bir İndirim/Masraf/Hizmet kartının fatura ve stok fişi satırlarındaki hareketleri. |

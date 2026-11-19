# Pazar yeri ve e-ticaret entegrasyonu

!!! warning "Durum: taslak"
    SQL tanımlarına ve e-ticaret müşterisinin (V21) profil verisine dayanır. Proje sahibi ayrı bir pazar yeri verisi verecek; bu sayfa o veriyle güncellenecek. Modülün tamamına yakını 🟧 yerel geliştirmedir.

## Mimari

Veritabanı pazar yeriyle doğrudan konuşmaz. Ürün tarafında **kuyruk + görünüm** kalıbı vardır; siparişler ise dış servis tarafından doğrudan SIPARIS/FATURA'ya yazılır.

```mermaid
flowchart LR
  subgraph Verim DB
    SK[STOKKART / FIYAT<br>değişikliği] -->|__STOKKART_*, FIYAT trigger'ları| Q[(__AKTARIM<br>kuyruk)]
    E[__XX_STOK<br>ürün eşleştirme] -->|__XX_*_INSERT/UPDATE| Q
    V[__TY, __HB, __TICIMAX…<br>gönderim görünümleri]
    A[__XXSECENEKLER<br>API kimlikleri]
  end
  Q --> S[Entegrasyon servisi<br>veritabanı dışında]
  V --> S
  A --> S
  S -->|ürün, stok, fiyat| P[Trendyol, HB, N11,<br>Ticimax, Amazon…]
  P -->|sipariş| S
  S -->|SIPARIS / FATURA<br>kanal carisi TRENDYOL00001…| O[Sipariş ve fatura]
```

Kuyruğun ayrıntısı (`Oncelik`, `Durum`, `Tur`, `Aktarim`): [Stok, fiyat ve pazar yeri senkronu](stok.md) → "Pazar yeri / web senkron kuyruğu". Sipariş tarafı: [Sipariş ve sevkiyat](siparis.md) (kanal öneki, kargo firması `URTGRUBU`, takip no `ACIKLAMA3`).

## Kanallar (V21 verisi)

| Kanal | Eşleştirme | Satır | Kuyruk `Tur` | Gönderim görünümü / fiyat grubu |
|---|---|---|---|---|
| Ticimax (kendi sitesi) | [__TICIMAXSTOK](../ref/firma/tablolar/__TICIMAXSTOK.md) | 30.747 | 'ticimax' (STOKKART trigger'ı, `WebteYayinla`) | `__TICIMAX`, `__TICIMAXALTSTOK` / 'SatisFiyati1' |
| Hepsiburada | [__HB_STOK](../ref/firma/tablolar/__HB_STOK.md) + `__HB_ALTSTOK` | 45.183 + 27.159 | 'HB' | `__HB` / 'HepsiburadaFiyati' |
| Trendyol | [__TY_STOK](../ref/firma/tablolar/__TY_STOK.md) + `__TY_ATTRIBUTE` | 11.545 | 'TRENDYOL' | `__TY` / 'TrendyolFiyati' |
| Pazarama | `__PAZARAMA_STOK` | 250 | 'PAZARAMA' | `__PZRM` / 'PazaramaFiyati' |
| idefix | `__IDEFIX_STOK` | 241 | 'IDEFIX' | `__IDEFIX` / 'IdefixFiyati' |
| Amazon | `__AMAZONSTOK` | 98 | 'AMAZON' | — |
| WooCommerce | `__WOO_STOK` | 15 (V1: 39) | 'woo' | `__WOO` / 'WooFiyati' |
| N11 (2 mağaza) | `__N11_STOK` | 13 | 'n11' | `__N11` / 'N11AliciOder', 'N11UcretsizKargo' |
| Akakçe | — | — | — | `__AKAKCE` (XML) |
| PTT AVM, Çiçeksepeti, Modanisa, Sefamerve, Koçtaş | `__EPTT_STOK`… | 0 | 'EPTT', 'SFMRV', 'MODANISA'… | ilgili görünüm |
| GittiGidiyor | `__GG_*` | 0 | 'GG' | `__GG` — platform 2022'de kapandı |

Fiyat grubu eşlemesi: `__FIYATGRUPLARI` (`ProFiyat` adı → Verim `FiyatGrubu`). Lisans: GeraPOSWeb `Lisans` varlığında kanal başına bayrak (Trendyol, Hepsiburada, Ticimax…).

## Ürün verisi nereden gelir

| Bilgi | Kaynak |
|---|---|
| Satılabilir stok | `STOKKART.NetMiktar − MINSTOK` (Trendyol, HB); takım üründe bileşen mevcutlarının en küçük oranı; `OZELKOD4 = 'XML'` ürünlerde `MAXSTOK` (Ticimax, Akakçe) |
| Fiyat | `FIYAT` (kanalın fiyat grubu) |
| Liste/piyasa fiyatı | Trendyol: satış + 10; Ticimax: 'PiyasaFiyati' grubu, yoksa ya da düşükse satış + 10 |
| Desi, rozetler | [__STOKKARTURUNDURUM](../ref/firma/tablolar/__STOKKARTURUNDURUM.md) |
| Açıklama | `STOKNOT.NOTLAR` (uzun), `STOKKART.ACIKLAMA` (kısa) |
| SEO | `__STOKKARTSEO` |
| Marka / kategori | [__MARKA](../ref/firma/tablolar/__MARKA.md), [__KATEGORI](../ref/firma/tablolar/__KATEGORI.md); kanal listeleri `__TY_BRAND` (595 bin), `__TY_KATEGORI`, `__EPTT_KATEGORI`, `__N11_ATTRIBUTES` |
| Varyant | ALTSTOK şablonu + boyut1/boyut2; kanal SKU'ları `__HB_ALTSTOK`, `__TICIMAXSTOK` |

`OZELKOD4 = 'XML'`: tedarikçi XML'inden gelen ürün işareti (muhtemelen stoksuz satış); barkod yerine `URETICIKODU`, stok yerine `MAXSTOK` gönderilir. XML alma/verme tanımları `__XML`, `__XMLAlan`, `__XMLTablo`, `__XMLDisBaglanti`.

## Rakip fiyat takibi (🟧)

`__HBRakipler` (63), `__TRRakipler` (281), ürün başına izlenen rakip (`__HBUrunRakipDurumu`, `__TRUrunRakipDurumu`), hedef fiyat aralığı (`__HBUrunBilgisi`, `__TRUrunBilgisi`) ve otomatik fiyat değişikliği kaydı (`__HBUrunFiyat` 75.826 satır). `__PiyasaDurumAnalizi` bunları raporlar. Fiyatı değiştiren bot veritabanı dışında.

## Eski web sitesi köprüsü (🟧)

`__Products`, `__ProductSizes`, `__ProductImages`, `__Categories`… görünümleri ve `__PRODUCT_PRODUCTSIZE`, `__STOKRESIM_PRODUCTIMAGES`, `__BOYUT*_PRODUCTSIZEOPTIONVALUE` eşleşme tabloları önceki bir web sitesi şemasına (Products/ProductSizes) aktarım içindir. Ticimax'a geçilmiş görünüyor; eşleşme tabloları dolu ama kullanımda olup olmadığı belirsiz.

## Çekirdek (🟦) web tabloları

`GELENSIPARIS/DT`, `GELENSTOK`, `GELENTAHSIL`, `GELENRESIM`, `WEB*`, `TRENDYOLKATEGORI/MARKA`: Verim'in kendi web aktarım altyapısı. **Hiçbir müşteride kullanılmıyor**; yerel geliştirme kendi tablolarını kurmuş.

## Bilinen sorunlar (düzeltme önerisi — veritabanında değiştirilmez)

1. **API kimlikleri açık metin:** tüm `__XXSECENEKLER` tablolarında pazar yeri anahtar/şifreleri, `__ETICARETSECENEKLER`'de site veritabanı, FTP ve e-posta şifreleri. Trendyol API anahtarı "UserName" kolonunda. Yedeğe erişen herkes mağaza hesaplarına erişir. (Wiki profilleri bu değerleri artık tutmuyor.)
2. **`__HB_STOK_UPDATE` ölü:** yeni değer yanlış değişkene okunuyor; HB'de aktif/pasif değişikliği kuyruğa düşmüyor.
3. **`__WOO_STOKKART_UPDATE`:** pasife alma koşulu `@WOO_Aktif = 9` (bit) → Woo'da pasife alma gönderilmiyor.
4. **`__N11_STOKKART_UPDATE`** yalnız 1. mağazanın aktifliğine bakıyor; 2. mağaza (`N11_Aktif_2`) değişikliği kuyruğa düşmüyor.
5. **Trendyol barkodu = stok ID'si** (`__TY`); liste fiyatı sabit +10 TL. Ticimax'ta da piyasa fiyatı yoksa +10.
6. **`__HB` INNER JOIN** ile HB fiyatı olmayan ürünü hiç göstermiyor (eşleşmiş ama fiyatsız ürün sessizce gönderilmez).
7. `HizliKargo` rozeti Ticimax'a `UcretsizKargo` olarak gidiyor.
8. `__Products` KDV kimliği yalnız eski oranları (18/8/19) eşliyor; %20/%10 olduğu gibi gidiyor.
9. `__HbExcelYapisiOlustur` global geçici tablo (`##HbExcel`) — eşzamanlı çağrı ve hata sonrası kilitlenme.
10. `__TrendyolBarkodUret` tek boyutlu varyantlarda barkod döndürmüyor.
11. Tüm kanal trigger'ları tek satır varsayıyor; toplu eşleştirme (çok satırlı INSERT/UPDATE) yalnız bir ürünü kuyruğa alır.
12. Trendyol'da iki mağaza tanımlı ama `__TY_STOK` mağaza ayırmıyor.
13. **`__users` view'ı müşteri parolalarını açık metin veriyor:** Web carisi işaretli carileri bir portal kullanıcı tablosu gibi sunuyor. Parola olarak `CARIKART.WebPass`'i, ayrıca TC kimlik no, telefon ve adresi döndürüyor. Bu view'ı okuyabilen her bağlantı bunlara erişir. Parolalar özet (hash) olarak tutulmalı, view yalnız gereken kolonları vermeli.

## API için öneriler

- Pazar yeri entegrasyonu yeniden yazılacaksa: kanal başına eşleştirme tablosu kalabilir, ama **kimlik bilgileri veritabanı dışına** (şifreli yapılandırma) taşınmalı.
- Stok gönderimi için tek bir "satılabilir stok" tanımı kullanın (NetMiktar − MINSTOK, takım ürün kuralı, XML ürün kuralı) ve tüm kanallarda aynı fonksiyondan okuyun; şu an her görünüm kendi formülünü taşıyor.
- Fiyat: `__FIYATGRUPLARI` eşlemesini kullanın; sabit +10 kuralları iş tarafıyla teyit edilmeli.
- Kuyruk (`__AKTARIM`) mevcut servisle çakışmaması için yeni API ilk aşamada yalnız okumalı.
- Siparişleri yazarken mevcut düzeni koruyun: kanal carisi (`…HesapKoduBaslangic`), `SIPARIS.OZELKOD` = kanal kodu, `ACIKLAMA` = pazar yeri sipariş no.

## Açık sorular

- `__AKTARIM` kuyruğunu tüketen ve siparişleri yazan entegrasyon servisi hangisi, kodu nerede?
- `OZELKOD4 = 'XML'` ve `MAXSTOK` = tedarikçi stoğu yorumu doğru mu?
- Sabit "+10 TL" liste/piyasa fiyatı kuralı bilinçli mi?
- Trendyol'daki iki mağaza aynı ürünleri mi satıyor?
- HB eşleştirmesindeki 45 bin satırın yalnız %11'inde SKU var: geri kalanlar hiç gönderilmemiş mi?
- Eski web sitesi (`__Products…`) köprüsü hâlâ kullanılıyor mu?
- `[veri karşılaştırması]` Yeni pazar yeri verisiyle: hangi kanal hangi kolonları dolduruyor, kuyruk ne sıklıkla işleniyor.

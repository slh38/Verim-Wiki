# Restoran / POS akışı (GeraPOS)

> Durum: ✏️ taslak — SQL tanımları, GeraPOSWeb kodu ve Altıntabak / V2 restoran verisinden çıkarıldı.
> Köken: Restoran modülünün neredeyse tamamı 🟧 **yerel geliştirme (`__`)**. Verim çekirdeğinde restoran kavramı yok; masa, vardiya, garson gibi bilgiler çekirdek FATURA/FATURADT kolonları "ödünç alınarak" tutuluyor.

## Temel fikir: adisyon = açık satış faturası

Restoranda ayrı bir "adisyon" tablosu **yoktur**. Masaya ilk ürün girildiğinde gerçek bir **satış faturası** açılır ve hesap kapanana kadar "açık" kalır:

| Durum | FATURA alanları |
|---|---|
| Açık adisyon | `ACIKLAMA4 = 'AdisyonFisi'`, `KAPATMA = '-'`, `PerFatura_FID = masa ID` |
| Kapalı (ödendi) | `KAPATMA = 'Nakit' / 'Pos Kart' / '#Muhtelif'`, `ACIKLAMA4 = ''` |

Sonuçlar:

- Sipariş girildiği anda **stok düşer** ve **cari (perakende müşteri) borçlanır**; ödeme sonra kasa/banka hareketiyle gelir.
- Mutfak sırası `FATURA.BELGENO` (günün fatura sayısı + 1), vardiya `FATURA.Rota`, garson `FATURADT.OZELKOD3` / `Plasiyer_FID`, satır sipariş zamanı `FATURADT.SEVKTARIHI`.
- İade ve ikram satırları `FATURADT.EKALAN2 = 'Iade' / 'Ikram'`. İkisinde de `IND = 100` (satır tutarı 0). İadede ayrıca `ACIKLAMA` sonuna ' (İADE)' eklenir, `LOKASYON = 'İmha Et'` ve `EKACIKLAMA = 'Iade - İmha Et - '` yazılır. Satır silinmez, güncellenir (zaman karşılaştırmasıyla doğrulandı).

## Akış

```mermaid
sequenceDiagram
  participant G as Garson / POS
  participant DB as Verim DB
  G->>DB: __MasaGetir(departman)  — masalar + açık adisyonlar
  G->>DB: __GeraPOSKategoriyeGoreStoklariGetir / __GeraPOSStokGetir — ürün, fiyat, opsiyonlar
  G->>DB: __SEPET / __SEPETDETAY (seçilen ürün + opsiyonlar)
  G->>DB: __FaturaWebIslemleri (web) / __FaturaIslemleri (masaüstü)
  Note over DB: FATURA (AdisyonFisi, KAPATMA='-', PerFatura_FID=masa, Rota=vardiya, BELGENO=mutfak sırası)<br/>FATURADT + trigger'lar (irsaliye, stok)<br/>sepet → __SEPET_DEL, opsiyonlar → __FATURASTOKDETAYI<br/>reçeteli üründe hızlı üretim (__GeraPOSUretimKaydet)
  Note over G: Mutfak fişi: __YAZDIRMAAYARLARI (kategori → yazıcı → .frx)
  G->>DB: aynı masaya yeni sipariş → aynı fatura güncellenir
  G->>DB: __PaketServisNakitKapat / KrediKapat / ParcaliKapat
  Note over DB: KASAISLEM 'Tahsil' / BANKAISLEM 'Pos Kart Tahsil'<br/>FATURA.KAPATMA = Nakit / Pos Kart / #Muhtelif, ACIKLAMA4 = ''
```

## Tablolar

| Tablo | Rol |
|---|---|
| [`__MASALAR`](../ref/firma/tablolar/__MASALAR.md) | Masalar (paket servis de sanal masa); `Kullanimda` kullanılmıyor |
| `__DEPARTMANLAR` | Salon / kat / paket bölümleri |
| `__KULLANICIDEPARTMANYETKISI`, `__KULLANICIKATEGORI` | Garsonun görebileceği bölümler ve ürün kategorileri |
| `__SEPET`, `__SEPETDETAY` → `__SEPET_DEL`, `__SEPETDETAY_DEL` | Geçici sepet ve opsiyonları; fatura kesilince arşive taşınır |
| `__FATURASTOKDETAYSABLONU` / `…DT`, `__STOKFATURASABLONU` | Ürün opsiyonları (soğansız, acılı…) ve ürüne bağlanması |
| [`__FATURASTOKDETAYI`](../ref/firma/tablolar/__FATURASTOKDETAYI.md) | Satılan satırın opsiyonları ve notları |
| [`__VARDIYA`](../ref/firma/tablolar/__VARDIYA.md) | Vardiyalar (FATURA.Rota) |
| [`__YAZDIRMAAYARLARI`](../ref/firma/tablolar/__YAZDIRMAAYARLARI.md) | Kategori → mutfak yazıcısı → FastReport şablonu |
| `__STOKTETIKLEME` | Süreye bağlı ek ücret kuralları ([`__GeraPOSTetikleme`](../ref/firma/prosedurler/__GeraPOSTetikleme.md)) |
| `__PAVOSEYYAR`, `__PAVOSECENEKLER` | Pavo (Android ÖKC) cihaz eşleştirme ve ayarları |
| `__HUGINBANKALISTESI`, `__YAZARKASA*` | Hugin yazarkasa banka ve departman/PLU eşleşmeleri |
| `STOKKART.OZELKOD3`, `STOKKATEGORI.AnahtarKelime` | POS buton renkleri |
| `STOKKART.RETAILSIRA`, `STOKKATEGORI` | Buton sırası ve menü grupları |

## Ödünç alınan çekirdek kolonlar (sektöre özgü anlam)

| Çekirdek kolon | Çekirdek anlamı | Restoranda |
|---|---|---|
| `FATURA.PerFatura_FID` | Periyodik fatura şablonu | **Masa ID** |
| `FATURA.Rota` | Sevkiyat rotası | **Vardiya ID** |
| `FATURA.BELGENO` | Belge no | **Mutfak sıra no** |
| `FATURA.KAPATMA` | Kapatma şekli | **'-' açık / ödeme şekli** |
| `FATURA.ACIKLAMA4` | Açıklama | **'AdisyonFisi' = açık adisyon** |
| `FATURADT.OZELKOD3` | Özel kod | **Garson kısa adı** |
| `FATURADT.EKALAN1` | Ek alan | Hep '1' (anlamsız) |
| `FATURADT.EKALAN2` | Ek alan | **'Iade' / 'Ikram'** |
| `FATURADT.SEVKTARIHI` | Sevk tarihi | **Satırın sipariş zamanı** (süre ücreti, mutfak bekleme) |
| `FATURADT.LOKASYON` | Depo lokasyonu | 'İmha Et' (iade imha) |
| `STOKKART.OZELKOD3` | Özel kod | **Buton rengi** |

## Bilinen sorunlar

1. **Fiyat iki farklı kuralla bulunuyor:** POS `__GeraPOSStokGetir` FIYAT'ı kendi mantığıyla okuyor, masaüstü Verim `FN$FiyatGetir` kullanıyor.
2. **`__MASALAR.Kullanimda` hiç set edilmiyor;** `__GeraPOSTetikleme` buna bakıyor.
3. **Kısmi ödeme faturayı tamamen kapatıyor:** `__PaketServis*Kapat` `@IslemTutari` fatura tutarından az olsa da KAPATMA'yı işaretliyor; kalan cari borç olarak kalıyor.
4. **Hatalar yutuluyor:** `__FaturaWebIslemleri` / `__FaturaIslemleri` hata durumunda sonuç dönmüyor; hata sadece `__SQLHATALARI`'na yazılıyor.
5. **`__SQLLOG` şişmesi:** Her satış birden çok log satırı yazıyor (Altıntabak'ta 7,5 milyon satır).
6. **Mutfak sıra numarası yarışı:** `COUNT(*)+1` ile üretiliyor; eşzamanlı siparişlerde aynı numara çıkabilir.
7. **GC_Tipi tutarsızlığı:** Web satışı GC_Tipi = 1 yazıyor (masaüstü 2).

## Yeni API için öneri

- Restoran kavramlarını (masa, adisyon, vardiya, garson, opsiyon, ikram/iade) API'de **açık modellerle** sunun. Veritabanı eşlemesini (PerFatura_FID ↔ masa vb.) tek bir sektör-eşleme katmanında tutun.
- Açık adisyon sorgusu: `KAPATMA = '-' AND ACIKLAMA4 = 'AdisyonFisi'`.
- Fiyatı tek kurala bağlayın (çekirdek `FN$FiyatGetir` tercih edilmeli; POS kuralı farklıysa karşılaştırma testi yapılmalı).
- Kapatma için mevcut SP'leri kullanın ama kısmi ödeme senaryosunu ayrıca ele alın.

## Açık sorular

- [ ] 🔍 `FATURA.RetailFatura_FID` (Altıntabak %23) — masa birleştirme / hesap bölme mi? Veri karşılaştırmasıyla çıkarılacak.
- [ ] 🔍 `FATURA.BELGESERI` restoranda sayısal değerler (42, 36…) — POS terminal/kasa no mu?
- [ ] Paket servis siparişlerinin (PAKET masaları) kurye/teslim bilgisi nerede tutuluyor? Yemeksepeti/Trendyol Yemek siparişleri bu akışa nasıl giriyor? (Yemek platformları modülünde incelenecek.)

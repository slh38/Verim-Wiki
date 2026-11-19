# Sipariş → rezerv → ürün toplama → sevkiyat

!!! warning "Durum: taslak"
    SQL tanımlarına ve profil verisine dayanır; proje sahibi onayı bekliyor. Sevkiyat zincirinin büyük kısmı 🟧 yerel geliştirmedir (`__`).

## Belge türleri

Tek tablo çifti: [SIPARIS](../ref/firma/tablolar/SIPARIS.md) + [SIPARISDT](../ref/firma/tablolar/SIPARISDT.md). Tür `ISLEMKODU`'ndadır:

| ISLEMKODU | Anlam | Stok etkisi | Görüldüğü yer |
|---|---|---|---|
| `SP_AlinanSiparis` | Müşteriden alınan sipariş | `STOKKART.REZERVMIKAR` ↑ | e-ticaret (V21, 56 bin), V1, V3, V8 |
| `SP_VerilenSiparis` | Tedarikçiye verilen sipariş | `STOKKART.BEKLENENSIPARIS` ↑ | V8 |
| `SP_AlinanTeklif` / `SP_VerilenTeklif` | Teklif | yok | V1, V3, V8 |
| `SP_Tedarik` | Tedarik talebi (iç) | yok; verilen siparişe dönüşür | — |

**Sipariş cari bakiyeyi ve fiili stoğu değiştirmez.** Fiziksel hareket, siparişten irsaliye/fatura kesildiğinde FATURADT satırının `SiparisDT_FID` kolonu doldurularak olur.

## Akış

```mermaid
flowchart TD
  W[GeraPOSWeb / mobil<br>__SiparisWebIslemleri] -->|SP_OnayBekliyor| S[SIPARIS + SIPARISDT]
  M[Masaüstü Verim] -->|SP_Bekliyor| S
  P[Pazar yeri entegrasyonu] -->|TRD/HB/TCMX| S
  S -->|TGR_SiparisDT_*| R[STOKKART.REZERVMIKAR / BEKLENENSIPARIS]
  S --> RZ[__REZERVSTOK<br>stoktan / üretimden]
  RZ -->|__REZERV* trigger| H[SIPARISDT: SP_Hazir / SP_Bekliyor]
  H --> UT[__UrunToplamaOnayiVer<br>__URUNTOPLAMAONAY]
  UT --> B[SEVKIYATBARKOD<br>koli barkodları]
  B --> SO[__SevkiyatOnayiVer<br>SP_Hazirlaniyor]
  SO --> SV[__UrunToplamaSevk<br>SPSEVKIYAT/DT]
  SV --> F[İrsaliye / Fatura<br>FATURADT.SiparisDT_FID]
  F -->|SP$SiparisDurumuAyarla_SiparisSatirinaGore| K[KARSILANAN / KALAN<br>SP_Karsilandi]
```

### 1. Sipariş girişi

- **Masaüstü:** SIPARIS/SIPARISDT doğrudan; geçici negatif ID'ler (`TMP_Serino`) trigger'larla gerçek ID'ye çevrilir.
- **Web/mobil (🟧):** `__SiparisWebIslemleri` — `__FaturaWebIslemleri` ile aynı kalıp: kullanıcı varsayılanları `VerimSQL..KULLANICIVARSAYILAN`, seri `VerimSQL..BELGESERISI`, numara `SP$GetLastSeriNo`, satır fiyatı `__GeraPOSStokGetir` (çekirdek `FN$FiyatGetir` değil), durum `SP_OnayBekliyor`, sonunda `SP$SiparisDTKalanToplamlari`. Hata `__SQLHATALARI`'na yazılır, çağırana dönmez. `ACIKLAMA3` = 'Webden gelen sipariş' / 'Mobilden gelen sipariş'.
- **Pazar yeri (e-ticaret):** sipariş numarası önekli (`TRD…`), kanal carisi (`TRENDYOL00001`), kargo bilgisi başlık kolonlarında (aşağıda).

### 2. Rezerv ve durum hesabı (🟦 çekirdek)

- `TGR_SiparisDT_After_Insert/Update/Delete`: stoğun açık alınan sipariş toplamını `REZERVMIKAR`'a, açık verilen sipariş toplamını `BEKLENENSIPARIS`'e yazar.
- Faturalanınca FATURADT trigger'ı → `SP$SiparisDurumuAyarla_SiparisSatirinaGore` → satır `KARSILANAN`; `SP$SiparisFisDurumunuYaz` → başlık durumu (`SP_Karsilandi` / `SP_Bekliyor` / kısmi).
- Toplu yeniden hesap: `SP$SiparisDTKalanToplamlari`.

### 3. Rezerv havuzu (🟧 `__REZERVSTOK`)

Her sipariş satırı için stoktan mı üretimden mi karşılanacağı tutulur. `__REZERVINSERT/UPDATE/DELETE` trigger'ları rezerv tamamsa satırı `SP_Hazir` yapar ve `SIPARISDT.WebTeklif_ID = 1` yazar (kolon adı yanıltıcı: "hazır" bayrağı).

### 4. Ürün toplama ve sevkiyat (🟧, V1 ve V8'de kullanılıyor)

| Adım | SP | Yazdığı |
|---|---|---|
| Ürün toplama onayı | `__UrunToplamaOnayiVer` | `SIPARISDT.UrunToplamaOnay = 1`, `__URUNTOPLAMAONAY/DT` |
| Koli barkodları | `__SevkiyatBarkodInsert`, `__NormalSiparisIcinTopluSevkiyatBarkod`, `__TakimIcinTopluSevkiyatBarkod` | `SEVKIYATBARKOD` (koli başına bir barkod; STOKKOLI'den parça açıklaması) |
| Hazır miktar | `__SiparisHazirMiktarGuncelleSevkiyatBarkodare` | `SIPARISDT.HAZIRMIKTAR`, `PaketAdedi` |
| Sevkiyat onayı | `__SevkiyatOnayiVer` | `SIPARISDT.URETICIKODU = '1'`, `DURUMKODU = SP_Hazirlaniyor` |
| Sevk fişi | `__UrunToplamaSevk` | `SPSEVKIYAT` ('Urun Toplamadan Oluşturuldu') + `SPSEVKIYATDT` |
| Araç/konteyner | ekran | `__SEVKIYATURUNTOPLAMADETAY` (AracPlaka, Konteyner, toplama oturumu UUID) |
| Belgeye okutma | `__TABLOSEVKBARKOD` → `__TABLOSEVKIYATBARKOD_INSERT` | SERILER / SERIHRKT (barkod = seri no) |
| İrsaliye | GeraPOSWeb `IrsaliyesController` → `__SiparisKoliAdetBul` | koli sayısı kontrolü |
| Temizlik | `__KarsilanmisSiparislerinSevkBarkodlari` | karşılanmış siparişlerin barkodlarını siler/ayırır |

### 5. Kapanış

İrsaliye/fatura satırı `SiparisDT_FID` ile kesilince satır `KALAN = 0` olur, başlık `SP_Karsilandi`. Fatura silinirse durum geri döner (`SP_Bekliyor`).

## Sektöre göre kolon kullanımı

| Kolon | e-ticaret (V21) | sipariş/bayi (V1) | toptan (V8) |
|---|---|---|---|
| `SIPARIS.SIPARISNO` | 'TRD…' önekli | seri no | seri no / 'TRK…' |
| `SIPARIS.OZELKOD` | pazar yeri (TRD, HB, TCMX) | — | — |
| `SIPARIS.ACIKLAMA` | pazar yeri sipariş no | 'Bayi mobil sipariş' | konteyner/ölçü notu |
| `SIPARIS.ACIKLAMA2` | paket no / alıcı | — | ödeme şartı ('*FİYATIMIZ 45 GÜN…') |
| `SIPARIS.ACIKLAMA3` | **kargo takip no** | 'Webden/Mobilden gelen …' | teklif şartları |
| `SIPARIS.URTGRUBU` | **kargo firması** (varchar(20), kesik) | — | — |
| `SIPARIS.OZELKOD3` | 'IHRACAT' | — | — |
| `SIPARIS.Rota` | — | '3' (bilinmiyor) | — |
| `SIPARIS.TeklifDurumu` | — | — | teklif kabul (%52) |
| `SIPARISDT.EKACIKLAMA` | beden/varyant | — | ödeme şartı ('90GÜN ÇEK') |
| `SIPARISDT.EKALAN1` | pazar yeri sipariş no | '1' | — |
| `SIPARISDT.EKALAN2` | HB satır kodu | — | — |
| `SIPARISDT.AGIRLIK` | — | — | gramaj ('155GR/MT') |

## Bilinen sorunlar (düzeltme önerisi — veritabanında değiştirilmez)

1. **DURUMU ↔ DURUMKODU senkron değil:** V21'de `SP_Karsilandi` olan 618 siparişte `DURUMU = 'Bekliyor'`, 85'inde 'İptal Edildi'. API'de yalnız `DURUMKODU` kullanılmalı.
2. **Sözlükte olmayan durum:** V8'de `SP_Onaylandi` (VerimSQL.ISLEMKODU'nda yok).
3. **Barkoda gömülü miktar:** `HAZIRMIKTAR`, `SUBSTRING(SevkBarkod, 13, 7)` sayıya çevrilerek hesaplanır; farklı formattaki barkod (V8'de `'<16 hane>.890004'`) yanlış miktar ya da dönüşüm hatası verir.
4. **Yanıltıcı kolon kullanımı:** `WebTeklif_ID` = hazır bayrağı, `URETICIKODU = '1'` = sevkiyat onayı, `URTGRUBU` = kargo firması (kesik).
5. **Web siparişi hatası sessiz:** `__SiparisWebIslemleri` hatayı `__SQLHATALARI`'na yazıp yutar; fiyat çekirdekten farklı (`__GeraPOSStokGetir`).
6. `TGR_Siparis_InsteadOf_Delete` açıklaması FATURA trigger'ından kopyalanmış (yalnız yorum; davranışı doğru).

## API için öneriler

- Sipariş oluşturma çekirdek kurala uygun olmalı: başlık + satırlar tek tek (trigger'lar tek satır varsayar), durum `DURUMKODU` ile.
- Rezerv/beklenen miktar okunurken `STOKKART.REZERVMIKAR` / `BEKLENENSIPARIS` kullanılabilir (trigger'larla güncel), ama doğrulama için `View_AlinanSiparisToplamlari` / `View_VerilenSiparisToplamlari`.
- Pazar yeri siparişinde kargo firması ve takip no için ayrı alan tanımlayın; mevcut veride `URTGRUBU` / `ACIKLAMA3`'ten okuyun.
- Sevkiyat/ürün toplama `__` zinciri yalnız V1/V8 tipi müşterilerde var; API'de opsiyonel modül olarak ele alın.

## Açık sorular

- `[veri karşılaştırması]` V1'de `SIPARIS.Rota = '3'` neyi gösteriyor?
- `[veri karşılaştırması]` V8 sevkiyat barkodu formatında miktar hangi karakterlerde? (`__SiparisHazirMiktarGuncelleSevkiyatBarkodare` formatı V1 barkodlarına göre mi?)
- Pazar yeri siparişlerini SIPARIS'e hangi servis yazıyor? (GeraPOSWeb'de yalnız SIPARIS entity eşlemesi var; pazar yeri siparişi yazan kod görülmedi.)

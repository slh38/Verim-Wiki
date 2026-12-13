# Mimari ve temel kurallar

## Veritabanı düzeni

```mermaid
graph TD
  S[(VerimSQL<br/>firmalar, kullanıcılar, yetkiler)] --> F1[(Verim_1)]
  S --> F2[(Verim_2)]
  S --> F3[(Verim_3)]
  S --> FN[(Verim_N ...)]
```

- **VerimSQL**: Sunucu başına bir tane. `FIRMA`, `KULLANICI`, `KULLANICIYETKI`, `FIRMAYETKISI`, `DEPOYETKISI`, `SUBEYETKI`, `YETKISABLONU`, belge serileri, döviz ve sabit kodlar burada.
- **Verim_N**: Firma başına bir veritabanı. **N = `VerimSQL.FIRMA.Firma_ID`** (`LISTNO` değil). Yıl/dönem bazında ayrı firma kaydı açılabilir.
- **Tüm firma veritabanları aynı şemayı kullanır.** Restoran, mezbaha, e-ticaret ve toptan arasındaki fark tablolarda değil, hangi tabloların/kolonların dolu olduğunda ve kolonların ne için kullanıldığındadır.
- Sürümler müşteriden müşteriye kayabilir. Bkz. [Sürüm farkları](../ref/firma/surum-farklari.md).

## İki köken: Verim çekirdek ve yerel geliştirme (`__`)

> Proje sahibinin tarifi (2026-11-16) — wiki'nin bütün değerlendirmeleri bu ayrıma dayanır.

| | 🟦 Verim çekirdek | 🟧 Yerel geliştirme (`__`) |
|---|---|---|
| Ne | Verim ERP'nin standart tablo, trigger, SP, view ve fonksiyonları | Adı **`__` ile başlayan** nesneler — yerel yazılımcının eklentileri (GeraPOS restoran/POS, pazar yeri, mezbaha, üretim, sevkiyat…) |
| Güvenilirlik | Nispeten daha doğru çalışır | Çekirdek nesneleri tetiklediği için hata üretebilir; bazıları bilinerek arızalı ama kullanımda |
| Firma DB'de adet | 698 nesne | 475 nesne |
| VerimSQL | çekirdek | 14 `__` nesne (`__SUBELER`, `__ParoladanFirmaVeKullaniciIDGetir`…) |

**Kesişim noktaları (risk):**

1. **Çekirdek tablolara `__` trigger eklenmiş** (26 adet: STOKKART, FIYAT, FATURA, OZELLIST, STOKFISIDT, STOKKATEGORI, SIPARIS…). Bu tablolara yapılan her yazmada çalışırlar.
2. **`__` SP'ler çekirdek tablolara doğrudan yazar** (ör. `__FaturaWebIslemleri` → FATURA, FATURADT, IRSALIYE).
3. **Çekirdek tabloların boş/kullanılmayan kolonları yerel amaçla kullanılmış.** Restoran gibi Verim'de hiç olmayan ihtiyaçlar için yeni tablo açmak yerine mevcut kolonlar doldurulmuş: `FATURA.PerFatura_FID` = masa, `FATURA.Rota` = vardiya, `FATURA.BELGENO` = mutfak sıra no, `FATURADT.OZELKOD3` = garson, `FATURADT.EKALAN2` = İade/İkram, `STOKKART.OZELKOD3` = buton rengi, `FIYAT.KdvDurumu` = fiyat etiketi… **Aynı tablo ve kolon, sektöre göre farklı veri taşır**; bu ileride sorun çıkarır. Ayrıntı: [Sektöre göre kolonlar](../ref/firma/sektor-kolonlari.md).
4. Adı çekirdek olup içeriği değiştirilmiş nesneler olabilir (çekirdekten `__` nesnelere bağımlılık: `SP$BakimStokKartToplamlariTek`; müşteriye göre farklı tanımlar: [Sürüm farkları](../ref/firma/surum-farklari.md)).

**Yeni API için sonuç:** Çekirdek SP/trigger davranışı referans alınmalı; `__` nesneler iş kuralını öğrenmek için okunmalı ama doğruluğu ayrıca test edilmeli. Sektöre özgü kolon kullanımları API'de **açık alan adlarıyla** (masaId, vardiyaId, garson…) ve sektör bazlı eşleme katmanıyla modellenmeli.

Her nesne sayfasında köken rozeti, çekirdek tablo sayfalarında "yerel geliştirmenin dokunduğu yerler" bölümü ve toplu harita: [Köken haritası](../ref/firma/koken.md).

## Adlandırma kuralları

| Kural | Örnek | Anlamı |
|---|---|---|
| `<Tablo>_ID` | `Fatura_ID` | Birincil anahtar (identity) |
| `<Tablo>_FID` | `Fatura_FID` | Başka tabloya referans (foreign ID). Foreign key **çoğunlukla tanımlı değil** (firma DB'sinde sadece 41 FK var) |
| `<Hedef><n>_FID` | `OzelKod2_FID`, `Depolar_FID2` | Aynı tabloya birden fazla referans |
| `...DT` | `FATURADT`, `SIPARISDT` | Belge detay/satır tablosu |
| `..._DEL`, `..._UPT` | `FATURA_DEL`, `FIYAT_UPT` | Silinen / güncellenen kayıtların gölge kopyası (trigger'larla dolar) |
| `__...` | `__MASALAR`, `__TY_STOK` | Verim çekirdeği dışında sonradan eklenen modüller (POS, pazar yeri, üretim eklentileri) |
| `SP$...`, `FN$...` | `SP$BakimStokKartToplamlari` | Verim çekirdek prosedür/fonksiyonları |
| `View_...` | `View_FATURA` | Ekran/rapor view'ları |
| `rpr_...` | `rpr_DELETEDRECORDS` | Rapor yardımcıları |

Bazı `_FID` kolonları adlarının çağrıştırdığı tabloya değil, başka bir tabloya bakar. Örneğin `SevkAdres_FID` → `ADRES`; `OzelKod*_FID`, `StokGrubu_FID`, `Markasi_FID`, `CariGrubu_FID` → `OZELLIST`. Wiki bu eşlemeleri SQL kodlarındaki JOIN'lerden çıkarır.

## Yazma işlemlerinde dikkat

- İş mantığının büyük kısmı **trigger'larda** (her firma DB'sinde ~220 trigger). Bir tabloya doğrudan INSERT/UPDATE yapmak bakiye, stok toplamı, gölge tablo ve pazar yeri senkronizasyonu gibi yan etkileri tetikler.
- ~~Mümkün olduğunca mevcut SP'ler kullanılmalı (ör. `__FaturaWebIslemleri`).~~ **Değişti (K3 düzeltmesi, K13):** ERP programı SP değil doğrudan INSERT/UPDATE gönderiyor; yazma API'si aynı sırayı izler ve `__` nesnelere dayanmaz → [yazma süreci](../api/yazma-sureci.md).
- **Kayıt kilidi:** Masaüstü uygulama açık belgeyi `__KULLANILIYOR` tablosuna kilitler.
- **Audit:** Kimin eklediği/değiştirdiği `TABLODEGKISI` tablosunda tutulur.
- Enum benzeri alanlar metin olarak saklanır (`ISLEMTIPI = 'Satış Faturası'`) ve kolon uzunluğuna göre **kesilebilir** (`'İhraç Kayıtlı Satış Fatur'`).

## Teknik uyumluluk

- En eski hedef: **SQL Server 2014** (Express dahil). `STRING_AGG`, `STRING_SPLIT`, `OPENJSON` yok; DB'de `STRING_SPLIT_2014` ve `__SPLITSTRING` var.
- Collation: `Turkish_CI_AS` (I/İ duyarlılığı). `varchar` alanlar Windows-1254 kod sayfasında.
- Bazı veritabanlarında `AUTO_CLOSE` açık.

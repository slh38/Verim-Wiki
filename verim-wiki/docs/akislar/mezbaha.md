# Mezbaha: hayvan alımı, müstahsil makbuzu, kesim

!!! warning "Durum: taslak"
    SQL tanımlarına (18 🟧 `__Hayvan_*` prosedürü), V3 test verisinin profiline ve GeraPOSWeb kaynak koduna (`HayvanController`, `HayvanTumIslemlerRepository`) dayanır. V3'te yalnız 14 fatura, 28 fatura satırı ve 53 stok fişi satırı var. Gerçek mezbaha müşterisinin (emin helal) elimizde yalnız fark yedeği olduğu için hacim ve doluluk doğrulanamadı. Proje sahibi onayı bekliyor.

## Kimlik: kulak numarası

Hayvanın bütün belgelerdeki kimliği **kulak (küpe) numarasıdır**. Ayrı bir hayvan tablosu yok; numara çekirdek kolonlarda taşınıyor:

| Belge | Kolon |
|---|---|
| Ön liste satırı | `SIPARISDT.LOKASYON` |
| Müstahsil makbuzu satırı | `FATURADT.LOKASYON` |
| Kesim fişi başlığı | `STOKFISI.IRSALIYENO` |
| Kesim fişi satırları | `STOKFISIDT.LOKASYON` |
| Lokasyon kartı | `LOKASYON.LOKASYON` (GeraPOSWeb `LokasyonKontrol` yoksa açar) |

Numaranın biçimi:
- **Gerçek numaralar:** 'OBBKK…' (proje sahibi teyidi) ve 'WBKN…' biçimleri.
- **Otomatik numaralar:** Gerçek numarası olmayan hayvana GeraPOSWeb otomatik numara üretir: küçükbaşa 'KB-00000001', büyükbaşa 'BB-00000001'. Son numara 🟧 `__FIRMASECENEKLER.KucukbasKulakNumarasi` / `BuyukbasKulakNumarasi`'nda tutulur.
- **Numara değiştirme:** GeraPOSWeb `KulakNumarasiDegistir` numarayı dört tabloda tek transaction içinde değiştirir.

## Akış

```mermaid
flowchart TB
  A[Ön liste<br>SIPARIS + SIPARISDT<br>FT_Mustahsil, SP_Bekliyor] -->|__Hayvan_Onliste_HayvanFaturaYaz<br>__Hayvan_Onliste_HayvanFaturaDetayYaz| B[Müstahsil makbuzu<br>FATURA + FATURADT FT_Mustahsil<br>miktar 0]
  A -.->|aktarımda silinir| X((sil))
  B -->|GeraPOSWeb KarkasiFaturayaYazSirali| T[Kesim tartımı<br>FATURADT: karkas kg, canlı kg,<br>dara, ilk ölçüm, sıra]
  T --> C[Çıkış fişi ST_UretimCikis<br>canlı hayvan −]
  T --> G[Giriş fişi ST_UretimGiris<br>parçalama reçetesinin her satırı +]
  R[__URETIMRCT 'Parcalama'<br>+ __URETIMRCTDT parçalar] --> G
  G -->|__Hayvan_BuyukBasStokFisiDtGuncelle| P[Parça tartımları]
  P --> O[FATURA.ONAY = '+'<br>kesim onayı]
  P -->|GeraPOSWeb imhayaGonder| I[Parça → 'İMHA' deposu]
```

### 1. Ön liste (sipariş)

`__Hayvan_Onliste_HayvanSiparisYaz` başlığı, `__Hayvan_Onliste_HayvanSiparisDetayYaz` her hayvanı yazar.

| Alan | Başlık (`SIPARIS`) | Satır (`SIPARISDT`) |
|---|---|---|
| İşlem | `ISLEMKODU 'FT_Mustahsil'`, `ISLEMTIPI 'Müstahsil Makbuzu'`, `DURUMKODU 'SP_Bekliyor'` | aynı; 1 ADET, birim KG |
| Araç plakası | `OZELKOD` | — |
| Rapor no | `ACIKLAMA2` | — |
| Alt müşteri | `ACIKLAMA3` (ad), `SevkAdres_FID` (ID) | — |
| Kulak no | — | `LOKASYON` |
| Doğum tarihi | — | `TESLIMTARIHI` |
| Hayvan türü | — | `EKACIKLAMA` ('B' = büyükbaş) |
| Hayvan sahibi | — | `EKALAN1` (ad), `EKALAN2` (**TC kimlik no**) |
| 36 ay ve üstü | — | `URETICIKODU = 'Analiz Takip'` (GeraPOSWeb'de 'Inisiyatif') |

### 2. Müstahsil makbuzu

- **Başlık:** `__Hayvan_Onliste_HayvanFaturaYaz` siparişten `FATURA` açar. Fatura numarası sürüme göre değişir:
  - **A sürümü:** Sipariş numarası kullanılır.
  - **B sürümü (Altın, V3, adım):** `FT_Mustahsil` serisinden yeni numara alınır.
- **Satırlar:** [`__Hayvan_Onliste_HayvanFaturaDetayYaz`](../ref/firma/prosedurler/__Hayvan_Onliste_HayvanFaturaDetayYaz.md) satırları **miktar 0** ile kopyalar, ardından ön listeyi siler.
- **TC kimlik no:** Hayvan sahibinin TC kimlik no'su makbuz satırında `IRSALIYENO` kolonuna gider.

### 3. Kesim tartımı (GeraPOSWeb)

`KarkasiFaturayaYazSirali` müstahsil satırını günceller:

| `FATURADT` kolonu | Değer |
|---|---|
| `MIKTARI`, `GIRENMIKTAR` | Karkas ağırlığı (kg) |
| `Miktar4` | Canlı ağırlık |
| `Miktar2` | Dara (kanca) |
| `Miktar3` | İlk ölçüm |
| `OZELKOD3` | Günlük kesim sırası. Aynı tarihli büyükbaş satırlarının en büyüğü + 1; yalnız ilk tartımda verilir |
| `OZELKOD` | Tartımı kaydeden kullanıcının ID'si |

Kesim listesi (`KesilmemisHayvanGetir`) şu satırları gösterir: `FT_Mustahsil`, `EKALAN2` 'Kesim Bitti' değil, faturası onaylı değil.

### 4. Kesim fişleri

| Adım | Prosedür (GeraPOSWeb uç noktası) | Yazılan |
|---|---|---|
| Çıkış başlığı | `__Hayvan_BuyukBasStokFisiCikisYaz` (`HayvanBuyukBasStokFisiCikisYaz`) | `STOKFISI ST_UretimCikis`, `IRSALIYENO` = kulak no |
| Canlı hayvan çıkışı | `__Hayvan_BuyukBasStokFisiCikisDtYaz` (`…DetayCikisYaz`) | Hayvanın stoğundan tek satır çıkış |
| Giriş başlığı | `__Hayvan_BuyukBasStokFisiGirisYaz` (`…GirisYaz`) | `STOKFISI ST_UretimGiris` |
| Parça girişleri | [`__Hayvan_BuyukBasStokFisiGirisDtYaz`](../ref/firma/prosedurler/__Hayvan_BuyukBasStokFisiGirisDtYaz.md) (`…DetayGirisYaz`) | Parçalama reçetesinin her satırı için bir giriş |
| Parça tartımı | `__Hayvan_BuyukBasStokFisiDtGuncelle` | Parça başına miktar, kanca, cins, depo |

Parça satırlarında iki bağ var:
- **Reçete satırı:** `OzelKod3_FID` → `__URETIMRCTDT`.
- **Yarım karkas:** `OZELKOD2` = reçete satırının `MIKTARTIPI`'si; karkasta '1'/'2', muhtemelen sağ/sol yarım.

Parçalama reçetesinde (`__URETIMRCT`) kayıtlı olanlar:
- `OZELKOD = 'Parcalama'`.
- Kanca ağırlıkları: `DEGER5-8ISIM` 'Kanca 1-4'.
- Hayvan cinsi: 'Büyükbaş' / 'Küçükbaş'.
- Parça randımanı: `__URETIMRCTDT.ORAN`.

Ayrıntı: [Üretim](uretim.md).

### 5. Onay, imha, silme

- **Onay:** `FATURA.ONAY = '+'` kesimin onaylandığını gösterir (V3'te 14 faturanın 2'si).
- **İmha:** GeraPOSWeb `imhayaGonder` parçanın stok fişi satırının deposunu `DEPOADI = 'İMHA'` olan depoya çevirir. Parça, açıklama + `OZELKOD2` ile bulunur.
- **Silme:** Müstahsil satırı silinince 🟧 `__J_FATURADT_DELETE` o kulak numaralı bütün kesim fişlerini ve lokasyonu siler. Silme yalnız metne göre yapılır (bkz. [LOKASYON](../ref/firma/tablolar/LOKASYON.md)).

### Eski / küçükbaş yolu

GeraPOSWeb'in çağırmadığı 10 prosedür var. Muhtemelen masaüstü ya da eski bir uygulama kullanıyor:
- `__Hayvan_StokFisiGiris` / `__Hayvan_StokFisiCikis`: fiş başlıkları.
- `__HayvanGirisStokFisiDTKaydet` / `__HayvanCikisStokFisiDTKaydet`: 0 miktarlı satırlar.
- `__Hayvan_Kucukbas_DetaylariGuncelle`, `__Hayvan_Kucukbas_StokDegistir`.
- `__Hayvan_Faturadt_StokfisiGirisdt_StokfisiCikisdt_Guncelle`: 'Kesim Bitti' işaretini ve 'sıra-içsıra' sırasını yazar.
- `__Hayvan_Faturadt_stokfisiDtCikis_Guncelle`, `__Hayvan_BuyukBasStokFisiDtGuncelle`.

GeraPOSWeb'in okuduğu sıra iki biçimde olabiliyor:
- **'3-1':** GeraPOSWeb bunu aynı makbuzdaki bir kesim grubu sayar ve stokları grupça getirir.
- **Tek sayı:** Kendi yazdığı sıra.

## Sorunlar (düzeltme önerisi)

1. **Transaction yok:** Ön listeden makbuza aktarım ve parça girişleri yarıda kalabilir. Ön liste bütün satırlarıyla silinir; yalnız 'SP_Bekliyor' olanlar kopyalanır.
2. **Tekil alt sorgular:** Prosedürlerin çoğu `WHERE LOKASYON = @kulakNo` alt sorgusunu `TOP 1` olmadan kullanıyor. Aynı numara iki belgede geçerse (yeniden kullanılan numara, alış + müstahsil) "subquery returned more than 1 value" hatası çıkar. Bazıları `LIKE` kullanıyor; numaradaki `%`/`_` joker sayılır.
3. **`UPDATE … WITH (READPAST)`:** Kilitli satırı sessizce atlar. Eşzamanlı işlemde tartım kaybolabilir.
4. **Geçici şişen stok:** Parça girişleri önce hayvanın tamamının ağırlığıyla yazılıyor, tartımla düzeltiliyor.
5. **Kolon kayması:**
   - `STOKFISI.ACIKLAMA`'ya cari ID'si yazılıyor.
   - `__HayvanGirisStokFisiDTKaydet` `KODU`'na stok kodu yerine stok ID'si yazıyor.
   - `__Hayvan_Kucukbas_StokDegistir` aynı kulak numaralı **bütün** `FATURADT` satırlarının stoğunu değiştiriyor.
6. **Çekirdek kesinti tablosu boş:** `MUSTAHSIL` kesintileri yazılmıyor (V3'te tutarlar 0). Fatura silinince satırı da kalıyor: V3'te 2.230 satır, 14 fatura.

## API için

- **Kişisel veri:** Hayvan sahibinin TC kimlik no'su iki kolonda duruyor: `SIPARISDT.EKALAN2` ve müstahsil satırında `FATURADT.IRSALIYENO`. API bunları irsaliye no ya da serbest alan olarak dışarı vermemeli; KVKK kapsamında maskelenmeli.
- **Hayvan sorgusu:** Hayvan bazlı sorgu kulak numarasıyla `FATURADT` (`FT_Mustahsil`) → `STOKFISIDT` (`LOKASYON`) üzerinden kurulur. `FFFaturaDT_FID` daha güvenilir bağdır, çünkü numara değiştirilebiliyor.
- **Kesinti tutarları:** Stopaj, borsa ve Bağ-Kur tutarları veritabanında yok.

## Açık sorular

- `OZELKOD2` '1'/'2' sağ/sol yarım karkas mı?
- 'WBKN…' ve 'PB-ggaayy-n-m' biçimleri neyi kodluyor? (`STOKFISI`, `STOKFISIDT` notlarında `[veri karşılaştırması]`.)
- Ön listedeki rapor no veteriner sağlık raporu mu?
- Eski/küçükbaş prosedürlerini hangi uygulama çağırıyor?
- `MUSTAHSIL` satırını masaüstü mü yazıyor? Gerçek müşteride kesinti oranları dolu mu?
- Kapatmak için: emin helal'in iki farklı günden **tam** yedekleri (zaman karşılaştırması).

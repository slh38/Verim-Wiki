# Cari modülü (API + rapor)

> Durum: **ilk sürüm teslim**, 2026-11-19 (API + ekranlar + doğrulama). Raporların seçimi proje sahibince Claude'a bırakıldı; ihtiyaç oldukça yenileri eklenecek.
>
> Yazma reçeteleri (ERP izinden, yazma API'si): [yazma-cari](yazma-cari.md); kanıt standardı: [yazma doğrulama](yazma-dogrulama.md).
> Kaynak: 7 firma veritabanı (tıpış tıpış `Verim_21`, Altın, Adım, DB Mobilya, Elitra, Zelmira, Brango). Yalnız `SELECT`.

## 1. Veri turu

| | tıpış tıpış | Altın | Adım | DB Mobilya | Elitra | Zelmira | Brango |
|---|---|---|---|---|---|---|---|
| Cari kartı | 165.318 | 76 | 770 | 58.334 | 1.755 | 426 | 1.256 |
| 2026'da hareketi olan | 18.280 | 35 | 753 | 259 | 748 | 209 | 570 |
| Bakiyesi olan | 4.165 | 24 | 278 | 145 | 603 | 142 | 351 |
| Dövizli cari | 0 | 0 | 0 | 217 | 175 | 32 | 43 |

- **Tür** (`IslemKodu`): `CRK_Alici`, `CRK_Satici`, `CRK_AliciSatici`, `CRK_Perakende`, `CRK_Personel`, `CRK_Masraf`, `CRK_Ortak`, `CRK_Ozel`. Durum `DurumKodu` (Aktif/Pasif).
- **E-ticarette** her pazar yeri müşterisi bir cari (tıpış tıpış 165 bin, %89'u 2026'da hareketsiz) → listeler varsayılan olarak "hareketli/bakiyeli" süzülür.
- **Hareket kaynakları** (Verim'in `CARIEXTR` / `FN$CariHesapExtresi` kuralı): `FATURA`, `DEKONTISL`, `KASAISLEM`, `CEKBORDRO`, `BANKAISLEM`, `TAKSITPLANI`, `POSTAHSIL`. Kasa, banka ve POS'ta borç/alacak **ters** okunur (kasaya giren tahsilat carinin alacağıdır).
- **Bakiye**: `CARIKART.BORC/ALACAK` = `CARIEXTR` döviz borç/alacak toplamı (`SP$BakimCariKartToplamlariTEK`). Cari dövizindedir (`CARIDOVIZI`).
    - Doğrulama: kart bakiyesi hareket toplamıyla **tıpış tıpış, Altın, Elitra, Brango'da birebir**; DB Mobilya ve Zelmira'da 1, Adım'da 11 kart farklı.
    - TL karşılığı (`TLBORC/TLALACAK`) dövizli carilerde hareketlerden farklı (kur); TL özetinde dövizli cariler ayrı gösterilir.
- İptal faturalarda (`Iptal = 1`, tıpış tıpış 282) cari bağlantısı boşaltılıyor; bu yüzden ekstreye ve bakiyeye girmiyorlar. Verim ekstresinin ayrıca iptal süzgeci yok (düzeltme 2026-11-19, fatura turu).
- **Plasiyer** (satış elemanı) satış faturalarının %45–97'sinde dolu (tıpış tıpış 11 kişi, %96). Faturada Verim kullanıcısını tutan kolon yok → "kullanıcı bazlı satış" = **plasiyer bazlı satış**.
- **Kişisel veri**: kartta TC, telefon, adres, e-posta var. Raporlar yalnız **kod, ad, il, tür, grup** kullanır; diğerleri hiçbir uçta dönmez.

## 2. Raporlar

| # | Rapor | Uç | Yetki |
|---|---|---|---|
| 1 | **Cari bakiye listesi**: kod, ad, tür, grup, il, plasiyer, döviz, borç, alacak, bakiye, son işlem, risk limiti. Süzgeç: tür, grup, durum, borçlu/alacaklı/sıfır, ara | `GET /rapor/cari` | `CariIzleme` |
| 2 | **Bakiye özeti** (panel kutusu): borçlu/alacaklı cari sayısı ve toplamı (TL ve döviz ayrı), en çok borçlu/alacaklı 5, cari grubuna göre bakiye, vadesi geçmiş toplam | `GET /rapor/cari/ozet` | `CariIzleme` |
| 3 | **Cari kartı**: bakiye, aylık borç/alacak grafiği, vade analizi, bu yıl satış ve en çok aldığı ürünler | `GET /rapor/cari/{id}` | `CariIzleme` (satış kısmı `GenelRaporlar`) |
| 4 | **Ekstre**: devreden + hareketler (tarih, vade, belge, işlem, açıklama, borç, alacak, yürüyen bakiye) | `GET /rapor/cari/{id}/ekstre` | `CariHareketleriIzleme` |
| 5 | **Yaşlandırma (vade analizi)**: borçlu cariler için vadesi gelmemiş / 0–30 / 31–60 / 61–90 / 90+ gün gecikmiş tutar | `GET /rapor/cari/yaslandirma` | `CariIzleme` |
| 6 | **Müşteri bazlı satış**: satış raporuna `cari`, `carigrubu`, `plasiyer` kırılımları | `GET /rapor/stok/satis?kirilim=…` | `GenelRaporlar` |

Yaşlandırma kuralı Verim'in `FN$CariValor` fonksiyonuyla aynı: carinin toplam alacağı, vadesi en eski borçtan başlayarak düşülür (FIFO). Kalan borç kalemleri vadesine göre gruplanır; vade yoksa işlem tarihi kullanılır.

Sonra (istek gelince): risk (`View_CariRiskToplamlari`: teminat, çek/senet, irsaliye), tahsilat/ödeme analizi (kasa/banka modülüyle), cari görüşmeleri.

## 3. Kontrol planı

- Kart bakiyesi ↔ ekstre son bakiyesi (bütün hareketli cariler).
- Ekstre ↔ Verim'in `FN$CariHesapExtresi` fonksiyonu (örneklem).
- Yaşlandırma gecikmiş toplamı ↔ `FN$CariValor` (örneklem).
- Müşteri bazlı satış toplamı ↔ satış raporu toplamı.

## 4. Teslim (2026-11-19)

**API** (`api/src/VerimApi/Moduller/Cari/`): `GET /rapor/cari`, `/rapor/cari/ozet`, `/rapor/cari/tanimlar`, `/rapor/cari/yaslandirma`, `/rapor/cari/{id}`, `/rapor/cari/{id}/ekstre`; satış raporuna `kirilim=cari|carigrubu|plasiyer` ve `cari={id}` süzgeci.

**Ekranlar** (`api/web`):

- **Cari Raporları:** gösterge kartları (alacaklarımız, borçlarımız, net, vadesi geçmiş) + "Bakiye listesi" / "Vade analizi" (kova grafiği + cari tablosu).
- **Cari kartı:** bakiye, vadesi geçmiş, bu yıl satış, risk limiti; aylık borç/alacak grafiği; vade kovaları; ekstre (dönem seçicili, yürüyen bakiye); en çok aldığı ürünler.
- **Panel:** "Cari Bakiye Özeti" kutusu gerçek veriyle.
- **Satış raporu:** Müşteri, Cari grubu, Plasiyer kırılımları; menüde "Plasiyer Satışları".

**Doğrulama** (yerel `Verim_21`, yalnız SELECT):

| Kontrol | Sonuç |
|---|---|
| Ekstre son bakiyesi ↔ kart bakiyesi, 300 rastgele hareketli cari | Fark yok |
| Ekstre ↔ Verim `FN$CariHesapExtresi` (satır sayısı, döviz borç ve alacak toplamı), 150 cari | Fark yok |
| Vade analizi gecikmiş tutar ↔ Verim `FN$CariValor.Geciken_Bakiye`, 120 borçlu cari | 120/120 aynı |
| Bakiye özeti ↔ SQL | Birebir (2.573 borçlu, 117.045.369,47 TL; 1.706 alacaklı, 16.141.934,61 TL) |
| Vade kovalarının toplamı ↔ borçlu carilerin bakiyesi | Aynı (1 kuruş yuvarlama) |
| Cari grubu / plasiyer kırılım toplamı ↔ satış toplamı | Birebir (78.641.281,03 TL) |
| Süre | Liste 0,03–0,13 sn, kart 0,3 sn, ekstre 0,2 sn, özet 0,4 sn, vade analizi 0,7 sn |

**Bulgular (proje sahibine):**

1. **Pazar yeri carileri:** Trendyol ve Hepsiburada carilerine 2026'da 59,6 ve 30,3 milyon TL borç yazılmış, ama alacak (tahsilat) neredeyse hiç işlenmemiş (Trendyol 16 bin TL). Vade analizinde tamamı 90+ gün gecikmiş görünüyor. Pazar yeri ödemeleri büyük olasılıkla başka bir cariye ya da doğrudan bankaya işleniyor. Raporlar Verim'deki kaydı olduğu gibi gösterir. **Soru:** pazar yeri tahsilatları hangi hesaba işleniyor?
2. **Müşteri kırılımı:** tıpış tıpış'ta 2026'da satış yapılan cari sayısı 5.000'den fazla; "ilk N" en çok 5.000.
3. Doğrulama yalnız tıpış tıpış (2026) üzerinde; dövizli cari bu firmada yok. Dövizli müşterilerde (DB Mobilya, Elitra…) kart ↔ hareket bakiyesi SQL ile tutuyor (§1), API ile ayrıca denenmedi.

## 5. ERP düzeninde cari hesap ekstresi (2026-12-15)

Proje sahibinin ERP ekranı örnek alındı: cari listesinde sağ tık → "İki Tarih Arası Cari Hesap Ekstresi" penceresi (Cari Kodu, Cari Adı, İşlem Özelkod, İlk Tarih, Son Tarih; seçenekler Fatura Detaylı, Bordro Detaylı, Sipariş Detaylı, Fatura Stok Özeti, Belge Özelkod Özeti) → "CARİ HESAP EXTRESİ" çıktısı.

**API:** `GET /rapor/cari/{id}/ekstre` yeni parametreler `ozelKod` (işlem özel kodu süzgeci) ve `faturaDetay=true` (fatura satırları). Satırlara eklenenler:

- `seri`: ERP'deki "Fatura No"; faturada FATURANO, diğerlerinde SERINO.
- `no` (BELGENO), `saat`, `ozelKod`.
- `kalemler`: stok kodu, stok adı (yoksa satır açıklaması), miktar, birim, birim fiyat, tutar, para birimi.

Yanıta eklenenler: `kod`, `ad`, `ozelKodlar` (carinin hareketlerinde geçen özel kodlar, pencere listesi), `detayYetkisiz`.

**Ekran:** `/cari/{id}/ekstre`.

- Önce parametre penceresi, sonra ERP çıktısı düzeninde rapor: başlık bloğu, Önceki Bakiye satırı, belge satırları, fatura detayında kırmızı çizgili kalem satırları, Toplamlar, bakiye `[B]`/`[A]`.
- Girişler: cari listesinde sağ tık → "Cari Hesap Ekstresi", ayrıca cari kartı → Ekstre sekmesindeki düğme.
- Parametreler adres satırında durur; Yazdır ile A4 olarak basılır.

**Kurallar:**

- Kaynak ve tutar `FN$CariHesapExtresi` ile aynı: 7 kaynak, cari dövizinde DOVIZBORC/DOVIZALACAK; kasa, banka ve POS ters.
- İşlem Türü = `VerimSQL.ISLEMKODU.Aciklama`.
- Özel kod: OZELLIST'ten (`OzelKod_FID`), taksitte OZELKOD kolonu.
- Fatura kalemi tutarı FATURADT.TOPLAM = MIKTARI × BIRIMFIYAT, satırın kendi dövizinde. Tıpış'ta 108.559 stok satırının 108.539'unda tutuyor; dövizli 43 satırın hepsinde BIRIMFIYAT ile tutuyor.
- Fatura kalemleri yalnız kullanıcının `{ISLEMKODU}Izleme` yetkisi olan fatura türlerinde gösterilir (fatura modülü kuralı).

**Varsayılan kararlar** (ERP'de doğrulanmadı, proje sahibine sorulacak):

1. Özel kod süzgecinde önceki bakiye de yalnız o özel kodlu hareketlerden hesaplanır.
2. Toplamlar satırına önceki bakiye de girer (borç − alacak = son bakiye).
3. Sıra tarih, kaynak, belge no'dur; saat sıraya girmez.
4. Kalem tutarı KDV hariç satır tutarıdır. Örnek çıktıda kalemlerin toplamı fatura tutarına eşit; KDV'li faturada eşit olmaz.
5. "Belge Türü" sütunu konmadı: örnekte boş ve kaynağı bilinmiyor.

Bordro Detaylı, Sipariş Detaylı, Fatura Stok Özeti ve Belge Özelkod Özeti seçenekleri pencerede pasif. Her biri için ERP çıktısı örneği bekleniyor.

**Doğrulama** (yalnız SELECT; API ↔ `FN$CariHesapExtresi` + FATURADT, 2026-03-01 – 2026-10-01, cari başına):

| Veritabanı | Cari | Sonuç |
|---|---|---|
| Verim_21 (tıpış) | 40 | 38/40 birebir. Kalan 2 cari 5.000 satır sınırını aşıyor (bilinen sınır, kesilme). 15.987 fatura kalemi ve 10.733 özel kodlu satır tutuyor. |
| brango_Verim_34 | 40 | 40/40 birebir (5.894 kalem, 3.208 özel kodlu satır) |
| elitra_Verim_25 | 40 | 40/40 birebir (2.915 kalem; özel kod yok) |

Karşılaştırılan alanlar:

- önceki bakiye
- satır sayısı
- her satırda işlem türü, fatura no (SERINO), özel kod, borç ve alacak
- her faturada kalem sayısı ve kalem tutarı toplamı
- özel kod süzgecinde satır sayısı

Örnek ERP çıktısının firması yerelde yok, bu yüzden o cari rakam rakam karşılaştırılamadı; düzen ekran görüntüsüyle karşılaştırıldı.

# Fornext tanıtım videoları: işlem kataloğu

**Amaç:** cari, fatura, kasa ve banka yazma işlemlerini ERP'de izlemeden önce programın hangi ekranlarla hangi işlemleri yaptığını çıkarmak. Kaynak: Fornext Yazılım'ın YouTube oynatma listesi "Muhasebe Programları Tanıtım Videoları" (2021). Videolardaki otomatik Türkçe altyazı okundu (2026-12-12); bu sayfa kendi sözlerimizle özettir.

!!! warning "Kanıt değil, yol haritası"
    Listedeki videolar aynı programın **farklı sürümlerine** ait (Master, Sharp, Pixy). **Şimdilik yalnız Master videoları esas alınır** (proje sahibi, 2026-12-12). Arayüz 2021'den bu yana değişmiş olabilir. Buradaki her işlem Master'da **yeniden yapılıp SQL izlemesiyle** doğrulanmadan reçete sayılmaz (bkz. [Yazma süreci](../api/yazma-sureci.md)).

| Video | Süre | Sürüm | Kapsam |
|---|---|---|---|
| Fornext Master ERP Tanıtımı | 11:03 | **Master** | **esas** |
| Fornext Master ERP Kasa İşlemleri | 14:54 | **Master** | **esas** |
| Fatura İşlemleri, Banka İşlemleri & Pos Takip (Sharp), Cari Kart İşlemleri | | Master olduğu belirtilmemiş | şimdilik dışarıda; Master'da karşılığı görülürse ek bilgi |

## Genel kullanım kalıpları (Master)

- Her listede iki yol var: **sağ tık → Yeni → işlem türü** ya da şeritteki kısayol butonu. Listenin alt yarısı seçili kaydın hareketleri; orada da sağ tık → Yeni ile o kayda bağlı işlem açılıyor.
- **F2 / Kaydet** kaydeder. Liste sütunları **sağ tık → Biçimlendir** ile eklenir/kaldırılır.
- Belgeyi silmek: hareket listesinde sağ tık → Sil.

## Master Tanıtım videosu: işlem sırası

| Zaman | İşlem | Videodaki ayrıntı | Kod |
|---|---|---|---|
| 0:21 | Kasa açılış bakiyesi | Kasalar → kasa açılış fişi, açıklama + tutar (7500) | K1 |
| 1:07 | Cari kart ekleme | Cari Kartlar → Yeni Cari Ekle (ya da sağ tık); ünvan, **hesap tipi** satıcı / alıcı | C1 |
| 2:10 | Cari açılış kartı | "Açılış Kartı": alacak bakiyesi (satıcıya 12000) ve borç bakiyesi ("devreden bakiye", alıcıya 6500) | C3 |
| 3:10 | Tahsil | Kasalar → **Tahsil**: cari + tutar (5000); carinin borcu düşer, kasa artar | K3 |
| 3:53 | Ödeme | Kasalar → Ödeme, **ya da** Cari Kartlar → Yeni Cari Hareket → Ödeme; kasa seçilir (3900) | K4 |
| 4:33 | Birim tanımı | Stok Araçları → Stok Birim Tanımları: birim kartı (Adet çarpan 1 + **Koli çarpan 12**) | S-birim |
| 5:33 | Stok kartı | Yeni Stok Ekle → ad, **birim kartı seçimi** (adet+koli olanı) | (stok, bölüm 1 ile karşılaştırılacak) |
| 6:28 | **Alış faturası, açık hesap** | Faturalar → Alış Faturası; cari; stok listesinden seçim kutularıyla çoklu ürün; satırda **birim = Koli**, fiyat; satır indirimi **İnd1 %3**, İnd2, İnd3 (biçimlendirle başka indirim alanları); genel iskonto için **"İskonto" türünde boş satır** (yüzde ya da tutar); fatura kapatma boş → açık hesap. Stok mevcudu artar, carinin alacağı artar | F1, F2, F3 |
| 9:18 | **Satış faturası, nakit kapatma** | Satış Faturası; cari; Koli birimi, fiyat; **fatura kapatma = Nakit, Merkez kasa**. Carinin bakiyesi değişmez; kasa artar; stok azalır | F9 |

## Master Kasa İşlemleri videosu

| Zaman | İşlem | Videodaki ayrıntı | Kod |
|---|---|---|---|
| 0:59 | Kasa açılış fişi | açıklama + tutar; sonradan düzenlenebiliyor (8:07'de 6000 → 12000) | K1 |
| 1:23 | Yeni kasa, dövizli kasa | "Yeni Kasa Ekle", ad, **aktif para birimi** (dolar); açılışta döviz seçilir, işlem kuru kendiliğinden gelir | K2 |
| 2:34 | Tahsil | Merkez kasa → Tahsil, cari (borç bakiyesi görünüyor), tutar | K3 |
| 3:30 | Ödeme (cari kartından) | Cari Kartlar → Yeni Cari Hareket → Ödeme, kasa seçimi | K4 |
| 4:34 | **Toplu tahsil** | Toplu Tahsil Fişi: sağ tık → cari hesap seç (çoklu), satır başına tutar; tek fiş | K5 |
| 5:56 | **Toplu ödeme** (toplu maaş) | personel carileri süzülür, satır başına tutar ve açıklama; kasa eksiye düşebiliyor (uyarı görülmedi) | K5 |
| 8:31 | Döviz satışı | Diğer kasa işlemleri → döviz alış / **döviz satış**: dövizli kasada 200 $ azalır, TL karşılığı **aynı kasanın TL bakiyesine** yazılır, kur değiştirilebilir | K6 |
| 9:41 | **Kasalar arası virman** | "Virman Borç" / "Virman Alacak": dolar kasasından Merkez kasaya TL tutar | K7 |
| 10:36 | Bankaya yatan / bankadan çekilen | Diğer kasa işlemleri; banka hesabı seçilir; banka bakiyesi değişir | K8 |
| 11:48 | Taksit tahsil | carinin Hesap Hareketleri → Taksitler: sağ tık → Taksit Tahsil (ya da "seçili satırdan tahsil": tutar kendiliğinden); ya da Kasalar → Taksit Tahsilat Fişi | K9 |
| 13:21 | Masraf | Kasalar → Ödeme, cari = **masraf** tipli cari (şirket giderleri) | K10 |
| 14:04 | Para sayma | Kasalar → Para Sayma: banknot adetleri, gönderilen yer, teslim eden/alan; muhtemelen bakiyeyi etkilemez | K11 (düşük öncelik) |

## İzlemede cevaplanacak sorular

- Cari açılış kartı ve kasa açılış fişi hangi tabloya, hangi işlem koduyla yazılıyor; cari bakiyesi kartta mı tutuluyor, hareketten mi hesaplanıyor?
- Tahsil/ödeme: kasa hareketi ve cari hareketi tek oturumda mı; birbirine nasıl bağlı; silmede ikisi birden gidiyor mu?
- Toplu fiş: tek başlık + çok satır mı, yoksa her cari için ayrı fiş mi?
- **Nakit kapatmalı satış faturası:** fatura + cari hareket + kasa fişi hangi sırayla yazılıyor; kapatma kasa hareketi silinirse fatura açık hesaba mı dönüyor?
- Fatura satır indirimleri (İnd1–İnd3) ve iskonto satırı hangi kolonlara yazılıyor; toplamlar nasıl hesaplanıyor?
- Dövizli işlemler: kur nereden geliyor, TL karşılığı hangi kolonda?

## Önerilen izleme sırası (Master demo, `Verim_1`)

Her adım aynı yöntemle: ERP'de işlem (Claude kendisi kullanır) → `demo_iz.py` + `dml.py` → `demo_anlik.py` fark → reçete. Codex her turun sonunda yeni reçeteleri denetler.

1. **Cari (Tanıtım videosu):** C1 satıcı ve alıcı ekleme, C3 açılış kartı (borç ve alacak), cari düzenleme ve silme.
2. **Kasa temel:** K1 açılış, K3 tahsil, K4 ödeme (kasadan ve cari kartından), silmeler.
3. **Fatura (Tanıtım videosu):** F1 alış faturası açık hesap (Koli birimi, İnd1–İnd3, iskonto satırı yüzde ve tutar), F9 satış faturası nakit kapatma, kapatma hareketini silme, fatura düzenleme ve silme.
4. **Kasa ileri:** K5 toplu tahsil/ödeme, K7 virman, K8 bankaya yatan/çekilen, K9 taksit, K10 masraf.
5. **Döviz:** K2 dövizli kasa, K6 döviz alış/satış.

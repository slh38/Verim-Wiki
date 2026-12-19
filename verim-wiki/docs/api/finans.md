# Kasa / Banka / Çek modülü (API + rapor)

> Durum: **plan + ilk sürüm**, 2026-11-19. Kaynak: 7 firma veritabanı (tıpış tıpış `Verim_21`, Altın, Adım, DB Mobilya, Elitra, Zelmira, Brango). Yalnız `SELECT`. Akış ve yön kuralları: [Kasa, banka, çek, dekont](../akislar/finans.md).
>
> Yazma reçeteleri (ERP izinden, yazma API'si): [yazma-kasa](yazma-kasa.md); kanıt standardı: [yazma doğrulama](yazma-dogrulama.md).

## 1. Veri analizi

| | tıpış tıpış | Altın | Adım | DB Mobilya | Elitra | Zelmira | Brango |
|---|---|---|---|---|---|---|---|
| Kasa kartı (dövizli) | 5 (0) | 1 (0) | 1 (0) | 3 (0) | 3 (2) | 3 (2) | 3 (2) |
| Kasa işlemi | 4.357 | 5.430 | 811 | 1.143 | 1.091 | 140 | 1.798 |
| Kasa giriş / çıkış (TL, açılış hariç) | 4,0 / 9,3 mn | 7,5 / 0 mn | 14,6 / 13,9 mn | 6,8 / 10,2 mn | 24,5 / 24,8 mn | 8,3 / 3,7 mn | 93,4 / 92,3 mn |
| Banka kartı (POS'lu) | 24 (18) | 3 (3) | 8 (3) | 8 (1) | 88 (1) | 13 (1) | 54 (0) |
| Banka işlemi | 15.320 | 8.966 | 1.452 | 125 | 3.939 | 314 | 5.033 |
| POS tahsilatı | 14.547 / 35,9 mn | 8.960 / 13,6 mn | 38 | 2 | – | 1 | – |
| Gelen / gönderilen havale (TL) | 0,6 / – mn | – | 53,6 / 41,7 mn | 7,9 / – mn | 42,2 / 30,9 mn | 19,9 / 5,2 mn | 232,8 / 226,0 mn |
| Banka/kasa virmanı (satır) | – | – | 2 | – | 1.714 | – | 1.174 |
| Çek/senet | 469 (hepsi kendi çeki) | – | 46 | – | 187 | 758 | 796 |
| Açık müşteri çeki (portföy, tahsilde, teminat) | – | – | 15 | – | 8 | 69 | 36 |
| Kart toplamı ≠ hareket toplamı | – | kasa 1, banka 3 | – | – | banka 3 | – | – |

**Kullanım biçimleri:**

- **tıpış tıpış (e-ticaret):** bankalar POS hesabı (`BN_PosKartTahsil`, hepsi carili). Bankadan çıkış neredeyse yok (Ocak dışında): POS hesaplarından ana hesaba aktarım girilmiyor, bu yüzden banka bakiyeleri birikiyor. Tedarikçi ödemeleri kendi çekiyle (469 çek, 91,9 mn); çeklerin durumu ödendiğinde güncellenmiyor (403'ünün vadesi geçmiş, durum hâlâ `KendiCekimiz`).
- **Altın (restoran):** yalnız giriş (adisyon tahsili; nakit ve kart). Kasa devri ve bankaya yatırma girilmiyor. Veri Ağustos 2026'dan başlıyor; kart toplamları daha eski hareketleri de içeriyor (kart 17,2 mn, hareket 7,5 mn).
- **Elitra / Brango (üretim):** gerçek banka kullanımı: havale, virman, banka işlemi (masraf, kredi), çek tahsil/ödeme, dövizli kasa ve bankalar.

**Kurallar (doğrulandı):**

- **Yön:** `BORC` = karta giriş, `ALACAK` = karttan çıkış. Cariye ters yazılır.
- **Döviz:**
    - `BORC/ALACAK` hareketin kendi dövizindedir (`PARABIRIMI`).
    - `TLBORC/TLALACAK` TL karşılığıdır.
    - **İstisna (2026-12-19):** kendi çekimizin bankadan ödenmesinde (`BN_CekOdemeBanka`) Verim trigger'ı `TLALACAK`'a 0 yazıyor. API, TL satırda 0 ise `ALACAK`'ı alır (özet, nakit akışı, hesap TL bakiyesi, ekstre). Dövizli satır olduğu gibi kalır (örneği yok). Bağımsız hesapla Brango, Elitra (2 firma): aylık ödeme 33/33, hesap TL bakiyesi 195/195; düzelen tutar 52,69 mn, 0,25 mn ve 0,45 mn TL. tıpış'ta böyle satır yok, hesap bakiyesi 29/29. Ayrıntı: [çek reçetesi](yazma-cek.md), bulgu 1.
    - `DOVIZBORC/DOVIZALACAK` güvenilmez (bazı satırlarda TL tutar) → kullanılmaz.
- **Kart bakiyesi:**
    - Verim (`TGR_KASAISLEM_After_Insert`) kasa toplamına yalnız **kart dövizindeki** hareketleri yazar. Bu kural 7 veritabanında kart toplamlarıyla birebir tutuyor (Altın ve Elitra'daki 7 kart hariç).
    - API bakiyeyi **hareketlerden** hesaplar: kart dövizinde `Σ(BORC − ALACAK)` (yalnız aynı dövizli satırlar) ve TL karşılığı `Σ(TLBORC − TLALACAK)` (bütün satırlar). Kart toplamı ayrıca gösterilir; tutmuyorsa uyarı verilir.
- **Açılış:** `KS_AcilisKarti`, `BN_AcilisKarti` = yıl devri. Ekstrede devreden bakiyeye dahil edilir; nakit akışında ayrı gösterilir.
    - Yanlış girilmiş açılışlar var: tıpış tıpış kasa 2'de 37,3 mn çıkış olarak girilmiş, Brango bankalarında açılışlar alacak tarafında.
- **İşlem kodları ve nakit akışı kategorileri:**

    | Kategori | Kodlar |
    |---|---|
    | Tahsilat | `KS_Tahsil`, `BN_GelenHavale`, `BN_PosKartTahsil`, `BN_CekTahsil`, `BN_SenetTahsil` |
    | Ödeme | `KS_Odeme`, `BN_GonderilenHavale`, `BN_PosKartOdeme`, `BN_CekOdemeBanka` |
    | Banka işlemi | `BN_BankaIslemi` (masraf, kredi, faiz; carisiz) |
    | İç transfer | `KS_BankayaYatan`, `KS_BankadanCekilen`, `BN_KasadanYatan`, `BN_KasayaAktarilan`, `KS_Virman*`, `BN_Virman*`, `KS_Doviz*` |
    | Açılış | `KS_AcilisKarti`, `BN_AcilisKarti` |
    | Diğer | geri kalanlar |

    İç transferler firmanın toplam nakdini değiştirmez; nakit akışı toplamına girmez, ayrı gösterilir.
- **Çek/senet:**
    - `CEKKART.TARIH` = vade, `TANZIMTARIHI` = düzenleme tarihi. Durum `DURUMKODU`.
    - Açık müşteri çeki: `Portfoyde`, `Tahsilde`, `Bankada`, `Teminatta`.
    - Ödenecek kendi çeki: `KendiCekimiz`, `KendiSenedimiz`.
    - Hareketler bordroda (`CEKBORDRO.TARIHI`). Cariyle ilgili olanlar: `CK_CekGiris`, `CK_SenetGiris` (alınan), `CK_CekCikisCH`, `CK_SenetCikisCH` (verilen veya ciro), `CK_IadeAlinanCek`, `CK_IadeVerilenCek`.
    - `CEKKART.TURU` hiç dolu değil; tür `TURKODU`'dadır (`CK_MusteriCeki`, `CK_MusteriSenedi`, `CK_KendiCekimiz`, `CK_KendiSenedimiz`).
- **Komisyon ve masraf:** `MASRAF`, `POSORANI`, `IslemMasrafiTL` hiç doldurulmuyor, taksitli POS yok. POS komisyonu raporlanamaz.
- **Pazar yeri:**
    - tıpış tıpış'ta bankaya gelen havale yalnız 34 satır (0,6 mn).
    - Pazar yeri tahsilatları kasa veya bankaya değil, muhtemelen cari dekont ya da virmanla kapatılıyor.
    - Açık soru (proje sahibi öğrenecek).
- **Yetki:**
    - Kasa: `KasaIzleme` (kart ve bakiye), `KasaIslemleriIzleme` (hareket).
    - Banka: `BankaIzleme`, `BankaIslemleriIzleme`.
    - Çek/senet: `CekSenetIzleme`.
    - Kasa veya banka bazında ayrı yetki tablosu yok.
    - Şube: hareketlerde `Sube_FID` var (tıpış tıpış'ta çoğu dolu), kartlarda yok. Şube kısıtlı kullanıcıda hareket, nakit akışı ve cari tahsilat süzülür; hesap bakiyeleri kartın tamamıdır.
- **Onay:** `ONAY` hiç kullanılmıyor.

## 2. Raporlar

| # | Rapor | Uç |
|---|---|---|
| 1 | **Finans özeti** (nakit pozisyonu): kasa ve banka toplamı (TL karşılığı, döviz kırılımı), açık müşteri çekleri, ödenecek kendi çekleri, dönem tahsilat/ödeme, aylık giriş/çıkış, kategori dağılımı, tutarsız kart uyarısı | `GET /rapor/finans/ozet` |
| 2 | **Hesaplar**: bütün kasa ve banka hesapları; giriş, çıkış, bakiye (kart dövizinde ve TL), son hareket, kart toplamıyla tutarlılık | `GET /rapor/finans/hesap` |
| 3 | **Hesap ekstresi**: bir kasa/banka hesabının dönem hareketleri, devreden ve yürüyen bakiye | `GET /rapor/finans/hesap/{tur}/{id}` |
| 4 | **Nakit akışı**: ay veya gün bazında kategori × giriş/çıkış; işlem kodu kırılımı | `GET /rapor/finans/nakit` |
| 5 | **Cari tahsilat / ödeme**: cari bazında kasa + banka + çek ile tahsil edilen ve ödenen | `GET /rapor/finans/cari` |
| 6 | **Çek / senet**: açık müşteri çekleri ve ödenecek kendi çekleri, vade dilimleri, aylık vade takvimi, liste | `GET /rapor/finans/cek` |

## 3. Kontrol planı

- Hesap bakiyeleri ↔ `KASAKART.GIREN/CIKAN`, `BANKAKART.BORC/ALACAK`, `View_KasaBakiyeleri` (Verim `FN$KasaBakiyeHesapla` kaynağı).
- Ekstre devreden + hareketler ↔ dönem sonu bakiyesi.
- Nakit akışı kategori toplamı ↔ işlem kodu bazında doğrudan SQL.
- Cari tahsilat/ödeme ↔ cari ekstresindeki kasa/banka/çek satırları (cari modülü).
- Çek vade takvimi ↔ `CEKKART` doğrudan SQL.

## 4. Açık sorular

- Pazar yeri tahsilatları hangi hesaba işleniyor? (proje sahibi öğrenecek)
- tıpış tıpış: POS hesaplarından ana hesaba aktarım ve kendi çeklerinin ödenmesi neden girilmiyor? Banka bakiyeleri ve "ödenecek çek" bu yüzden gerçeği göstermiyor. [veri karşılaştırması]
- tıpış tıpış kasa 2 açılışı ve Brango banka açılışları ters mi girilmiş?

## 5. Teslim (2026-11-19)

**API** (`api/src/VerimApi/Moduller/Finans/`):

| Uç | Ne verir |
|---|---|
| `GET /rapor/finans/ozet` | Nakit pozisyonu: kasa ve banka bakiyesi, döviz kırılımı, en büyük bakiyeler, açık çekler, dönem kategorileri, aylık akış, tutarsız hesap sayısı. Yalnız yetkili bölümler dolar (`yetki` alanı). |
| `GET /rapor/finans/hesap` | Bütün kasa ve banka hesapları: giriş, çıkış, bakiye (hesap dövizi), güncel kurla TL, işlem kuruyla TL, kart toplamı, `tutarli`. |
| `GET /rapor/finans/hesap/{tur}/{id}` | Ekstre (`tur`: kasa, banka): devreden, dönem hareketleri, yürüyen bakiye. Farklı dövizli satırın bakiyesi boş. |
| `GET /rapor/finans/nakit` | Nakit akışı: `kirilim` ay veya gün × kategori; işlem kodu toplamları. |
| `GET /rapor/finans/cari` | Cari bazında tahsilat ve ödeme: nakit, banka, çek ayrı. `ara`, `siralama` (hacim, tahsilat, odeme, son), `ilk`. |
| `GET /rapor/finans/cek` | Çek/senet: açık müşteri çekleri, ödenecek kendi çekleri, vade dilimleri, vade takvimi ("gecmis" + ay ay), liste. `durum`: acik, tumu. |

**Yetki:**

- Hesap bakiyeleri: `KasaIzleme`, `BankaIzleme`.
- Hareketler (ekstre, nakit akışı, cari tahsilat): `KasaIslemleriIzleme`, `BankaIslemleriIzleme`.
- Çek: `CekSenetIzleme`.
- Kısıtlı test kullanıcısında (4) bütün uçlar 403 veriyor.
- Menü öğesi üç izleme yetkisinden biri varsa görünür (menü yetkisi artık kod listesi alabiliyor).

**Ekranlar** (`api/web`):

- **Kasa / Finans**, beş görünüm:
    - **Özet:** kasa ve banka bakiyesi, dönem tahsilat ve ödeme, çek kartları, aylık giriş/çıkış/net grafiği, en büyük bakiyeler, kategori tablosu, döviz tablosu. Tutarsız kart ve ödenmemiş görünen kendi çekleri için uyarı.
    - **Hesaplar:** tablo; tür süzgeci, "hareketsizleri de göster" seçeneği. Satıra tıklayınca ekstre açılır.
    - **Nakit akışı:** aylık ya da günlük yığılmış grafik (tahsilat, ödeme, banka işlemi, diğer, net), dönem tablosu, işlem türleri.
    - **Cari tahsilat / ödeme:** tablo, arama, sıralama. Satıra tıklayınca cari kartı açılır.
    - **Çek / senet:** tahsil edilecek ve ödenecek tutarlar, vade takvimi grafiği, liste.
- **Hesap ekstresi** (`/finans/kasa/1`, `/finans/banka/1030`): devreden, giriş, çıkış ve bakiye göstergeleri, hareket tablosu. Satıra tıklayınca bağlı fatura ya da cari açılır.

**SQL ile karşılaştırma** (yerel `Verim_21`; 43 kontrol, 42 birebir, 1 Verim hatası):

| Kontrol | Sonuç |
|---|---|
| 29 hesabın giriş/çıkışı ↔ `KASAKART.GIREN/CIKAN`, `BANKAKART.BORC/ALACAK` | Fark yok |
| Kasa bakiyesi ↔ `View_KasaBakiyeleri` | 3 kasa aynı. Kasa 3'te view NULL veriyor (aşağıda); API −31.053,49, `KASAKART.BAKIYE` ile aynı |
| Banka toplam bakiye ↔ Σ `BANKAISLEM` | 105.807.719,44 TL, aynı |
| Ekstre (banka 1030, kasa 1, kasa 2; Haziran–Ekim): devreden, giriş, çıkış, satır sayısı, son yürüyen bakiye ↔ SQL | Fark yok |
| Nakit akışı: 11 işlem kodunun giriş, çıkış ve adedi ↔ SQL | Fark yok |
| Özet aylık toplam ↔ dış kategoriler; kasa+banka ↔ hesap listesi | Aynı |
| En büyük 3 cari: nakit tahsilat, nakit ödeme, çekle ödeme ↔ SQL; toplam tahsilat 40.450.032,94 TL | Fark yok |
| Açık kendi çeki (469 adet, 91.946.722 TL, 403 vadesi geçmiş), vade takvimi toplamı ↔ SQL | Fark yok |
| Süre | Özet 0,35 sn (ilk çağrı), hesap 0,04 sn, ekstre 0,05–0,14 sn, nakit 0,08 sn, cari 0,09 sn, çek 0,02 sn |

**Bulgular (proje sahibine):**

1. **Verim'in kasa bakiyesi fonksiyonu çalışmıyor:**
    - `FN$KasaBakiyeHesapla` sonucunda `ParaBirimi` kolonu `int` tanımlı. 'TL' ya da '$' değeri int'e çevrilemediği için fonksiyon her kasada hata veriyor (Elitra kasa 1 ve 4'te denendi). Bu fonksiyon kullanılamaz.
    - Kaynağı `View_KasaBakiyeleri`, `SUM(BORC) − SUM(ALACAK)` hesaplıyor. Hiç girişi olmayan kasada sonuç NULL çıkıyor (tıpış tıpış kasa 3).
    - API bunların hiçbirini kullanmıyor; bakiye hareketlerden hesaplanıyor.
2. **tıpış tıpış banka bakiyeleri gerçeği göstermiyor:**
    - 18 POS hesabına 2026'da 35,9 milyon TL POS tahsilatı girmiş, çıkış neredeyse yok. Toplam banka bakiyesi bu yüzden 105,8 milyon görünüyor.
    - Muhtemelen POS hesaplarından ana hesaba aktarımlar ve bankadan yapılan ödemeler Verim'e girilmiyor.
3. **tıpış tıpış kasa 2 (MERKEZ KASA):**
    - 1 Ocak açılışı 37,3 milyon TL çıkış olarak girilmiş ("Önceki Dönem Kasa Açığı"), bakiye −42,7 milyon.
    - Bu açılışın `TLALACAK` alanı 0, bu yüzden işlem kuruyla TL karşılığı da farklı (−5,4 milyon).
4. **Kendi çeklerinin ödendiği işlenmiyor (tıpış tıpış):**
    - 469 çekin hepsinin durumu hâlâ `KendiCekimiz`; 403'ünün vadesi geçmiş (75,3 milyon TL).
    - Raporda "ödenecek kendi çekimiz" yalnız vadesi gelmemiş olanları gösteriyor (16,7 milyon TL). Vadesi geçmişler ayrı uyarı olarak çıkıyor.
5. **POS komisyonu ve masraf:**
    - `MASRAF`, `POSORANI` ve `IslemMasrafiTL` hiçbir firmada dolu değil, taksitli POS kaydı da yok.
    - POS komisyon raporu bu verilerle yapılamaz. Komisyon alış faturasında gider olarak görünüyor (bkz. [Alış](alis.md), gider).

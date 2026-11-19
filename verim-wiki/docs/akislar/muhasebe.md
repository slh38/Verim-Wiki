# Muhasebe, KDV, e-Defter

!!! warning "Durum: taslak"
    SQL tanımlarına, profil verisine, V21/Altın üzerinde salt okuma sorgularına ve GeraPOSWeb kaynak koduna dayanır; proje sahibi onayı bekliyor.

## Özet: Verim muhasebesi kullanılmıyor

İncelenen altı veritabanının hiçbirinde muhasebe fişi yok: `MUHFISI` ve `MUHFISIDT` boş. Hesap planı (`HESAPPLANI`) yalnız Altın, V1 ve V8'de var; üçünde de aynı 308 satırlık standart Tekdüzen plan, yalnız 3 haneli ana hesaplar. Muhasebeye aktarım bekleyen hareketler (`MUHHAREKET`) birkaç düzine kayıt ve hiçbiri fişe dönüşmemiş. Muhasebe dışarıda tutuluyor (muhtemelen mali müşavir programı); Verim'den dışa aktarım view'ları (`View_GMSS_Aktar`, `View_Muhasebe_Faturadt_Aktar`) bu yüzden boş döner.

Bu modülde **canlı kullanılan** kısım vergi ek bilgileri:

| Tablo | Ne | Kullanım |
|---|---|---|
| [KDVMUAFIYETI](../ref/firma/tablolar/KDVMUAFIYETI.md) | Fatura satırı başına KDV istisna kodu/sebebi | V21 5.064 (mikro ihracat, kod 301), V8 31 |
| [IHRACATEVRAK](../ref/firma/tablolar/IHRACATEVRAK.md) / IHRACATSTOK | İhracat faturası ödeme/teslim/GTİP bilgisi | V8 1'er satır |
| [KDVORAN](../ref/firma/tablolar/KDVORAN.md) | KDV oranı seçim listesi | V21'de hatalı 122 ve 1225 değerleri var |
| 🟧 [__HIZMETESLESTIR](../ref/firma/tablolar/__HIZMETESLESTIR.md) | Gelen fatura satır metni → masraf/hizmet kartı (INDMASHIZ) | V21 1.331 |

## Muhasebe akışı (tasarım; veride kullanılmıyor)

```mermaid
flowchart LR
  B[Belge<br>FATURA / KASAISLEM / BANKAISLEM / CEKBORDRO] -->|masaüstü uygulama| MH[MUHHAREKET<br>taraf başına borç/alacak]
  MB[MUHBAGLANTISI<br>hesap eşleme kuralları] -.-> MH
  MH -->|muhasebeleştir| MF[MUHFISI + MUHFISIDT]
  MF -->|TGR_MuhFisiDT_*| HP[HESAPPLANI<br>her kırılıma BORC/ALACAK]
  MF --> R[FN$IkiTarihArasiMizan<br>FN$EDefterDokumu<br>View_BilancoListesi<br>View_GMSS_Aktar]
```

- **MUHHAREKET:** Her belge çift taraflı yazılır (`Turu`: Kasa, Banka, Cari, Stok, Kdv…; `KimlikKodu` = 'KS_16.1'). Yazan nesne veritabanında yok, kayıtları masaüstü uygulama yazıyor. Fatura ve çek bordrosu silinince trigger'lar siliyor. `MuhasebeKodu` boş, çünkü eşleme kuralı (`MUHBAGLANTISI`) tanımlı değil.
- **HESAPPLANI toplamları:** `MUHFISIDT` trigger'ları hesap kodunu noktadan böler ve her ön eke (`120`, `120.01`, `120.01.005`) ekler. Bakım prosedürü `SP$BakimHesapPlaniToplamlari` hepsini sıfırdan kurar.
- **Bilanço tarafı:** `TABLODURUMU` 'A' → alacak bakiyesi, 'B' → borç bakiyesi. Altın ve V8'de yalnız '(-)' hesaplar 'A'; diğerleri NULL olduğu için `View_BilancoListesi`'nde görünmez.
- **e-Defter:** `FN$EDefterDokumu` / `FN$HizliEDefterDokumu` XBRL-GL alan adlarıyla döküm verir (belge türü `BelgeIslemKodu`'ndan: FT → invoice, CR → receipt).

## KDV muafiyeti ve e-Fatura

GeraPOSWeb'in UyumSoft fatura oluşturucusu (🟧) e-Faturadaki istisna kodunu şöyle seçer:

1. Satır için `KDVMUAFIYETI` kaydı (`FaturaDT_FID`) varsa o; yoksa fatura düzeyindeki kayıt.
2. `FATURA.EFaturaTuru = 'IHRACAT'` ise her durumda **301 – 11/1-a Mal ihracatı**.
3. `EFaturaTipi = 'IHRACKAYITLI'` ise **701 – ihraç kayıtlı satış**.

İhracat faturasında ödeme bilgisi (IBAN/SWIFT, ödeme şekli) `IHRACATEVRAK`'tan alınır. Ayrıntı: [e-Fatura](efatura.md).

## Sektöre göre

| | e-ticaret (V21) | restoran (Altın, V2) | sipariş (V1) | mezbaha (V3) | toptan (V8) |
|---|---|---|---|---|---|
| Hesap planı | — | 308 / — | 308 | — | 308 |
| MUHHAREKET | — | 16 (2021 deneme) / — | 131 (fatura) | — | 10 (fatura) |
| KDV muafiyeti | 5.064 (301 ihracat, 230 altın) | — | — | — | 31 (351) |
| İhracat ek bilgisi | — | — | — | — | 1 |
| Hizmet eşleme 🟧 | 1.331 | — | — | — | — |

## Bilinen sorunlar (düzeltme önerisi — veritabanında değiştirilmez)

1. `TGR_MuhFisi_InsteadOf_Delete` tek satır varsayıyor: toplu fiş silmede yalnız bir fiş silinir.
2. `MUHFISIDT` insert/update trigger'ları tek satır varsayıyor. Hesap kodu değişkenleri `varchar(20)` (kolon 30). Hesap kodu NULL ↔ değer değişiminde toplam güncellenmiyor.
3. `FN$DonemselBilanco` ve `FN$HesapOzeti` yılı ayırmıyor (`MONTH(TARIH)`). `FN$HesapOzeti`'nde ay adı sunucunun dil ve tarih biçimi ayarına bağlı.
4. `FN$IkıTarihArasiBilanco` adında Türkçe 'ı' var.
5. `KDVORAN`'da 122 ve 1225 gibi hatalı oranlar var (V21).
6. `TABLODURUMU` NULL olan hesaplar bilanço listesine girmiyor.

## API için öneriler

- Muhasebe fişi API'si şimdilik gereksiz; muhasebe entegrasyonu gerekirse dış programa **belge düzeyinde** (fatura, tahsilat) aktarım daha gerçekçi. `MUHHAREKET` tasarımı (çift taraflı, `KimlikKodu`) örnek alınabilir.
- e-Fatura üretirken istisna kodunu `KDVMUAFIYETI`'nden alın; ihracatta 301, ihraç kayıtlıda 701 kuralı GeraPOSWeb ile aynı olmalı.
- KDV oranı doğrulamasında `KDVORAN` yerine sabit geçerli oran listesi (0, 1, 10, 20) kullanın.

## Açık sorular

- Muhasebe hangi programda tutuluyor? Verim'den dışa aktarım yapılıyor mu (`View_GMSS_Aktar`'daki GMSS hangi program)?
- `__HIZMETESLESTIR`'i hangi araç yazıyor ve okuyor (gelen e-Fatura aktarımı mı)?
- V1'deki 131 `MUHHAREKET` kaydı neden yalnız bazı faturalarda oluşmuş?

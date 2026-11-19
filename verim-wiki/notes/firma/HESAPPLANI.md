---
ozet: "Muhasebe hesap planı (Tekdüzen). Altın, V1 ve V8'de aynı 308 satırlık standart plan var (yalnız 3 haneli ana hesaplar: 100 KASA … 9xx); V21, V2 ve V3'te tablo boş. BORC/ALACAK, MUHFISIDT trigger'larıyla hesap kodunun her kırılımına artımlı yazılır; hiç muhasebe fişi olmadığından her yerde boş."
durum: taslak
kolonlar:
  HesapPlani_ID:
    genel: Birincil anahtar.
  HESAPKODU:
    genel: "Hesap kodu. Kırılımlar noktayla ayrılır ('120.01.005'); trigger'lar her ön eki ('120', '120.01', '120.01.005') ayrı satır olarak arar. Veride yalnız 3 haneli ana hesaplar var."
  HESAPADI:
    genel: "Hesap adı (Tekdüzen adları: 'KASA HESABI', 'ALICILAR'…). Profilde ad kuralı yüzünden maskeli görünür; kişisel veri değildir."
  ACIKLAMA:
    genel: Açıklama (boş).
  OZELKOD:
    genel: Özel kod (boş).
  BORC:
    genel: "Hesaba ve alt kırılımlarına işlenmiş muhasebe fişi borç toplamı (TGR_MuhFisiDT_*). Veride boş."
  ALACAK:
    genel: Alacak toplamı (aynı mekanizma). Veride boş.
  BAKIYE:
    genel: Bakiye (kullanılmıyor).
  BORCBAKIYE:
    genel: "Hesaplanmış kolon: BORC − ALACAK > 0 ise o fark, değilse NULL."
  ALACAKBAKIYE:
    genel: "Hesaplanmış kolon: ALACAK − BORC > 0 ise o fark, değilse NULL."
  TABLODURUMU:
    genel: "Bilançoda hangi bakiyenin alınacağı: 'A' → ALACAKBAKIYE, 'B' → BORCBAKIYE (View_BilancoListesi, FN$DonemselBilanco). Altın ve V8'de yalnız 57 hesapta 'A' var: adında '(-)' olan hesaplar (düzenleyici hesaplar, birikmiş amortismanlar, 6xx indirim/maliyet/gider hesapları); diğerleri NULL. V1'de hepsi A/B dolu."
  SEVIYE:
    genel: Kırılım seviyesi (veride boş).
  SECIM:
    genel: Ekranda seçim işareti.
  TABLOTUTARI:
    genel: "Hesaplanmış kolon: TABLODURUMU 'A' ise alacak bakiyesi, değilse borç bakiyesi (pozitifse)."
kaynaklar:
  - TGR_MuhFisiDT_After_Insert/Update/Delete, SP$BakimHesapPlaniToplamlari, View_BilancoListesi, FN$DonemselBilanco, FN$IkiTarihArasiMizan
  - "profil: Altın, V1, V8 308 satır; V21, V2, V3 0. Altın'da salt okuma sorgusu (sys.computed_columns, ilk hane × TABLODURUMU dağılımı)"
---

## Nasıl çalışır

Bir `MUHFISIDT` satırı eklenince trigger hesap kodunu noktalardan böler ve her ön ek için `HESAPPLANI.BORC/ALACAK`'a ekler (`120.01.005` → `120`, `120.01`, `120.01.005`). Güncellemede eski koddan düşüp yeni koda ekler, silmede düşer. `SP$BakimHesapPlaniToplamlari` tüm toplamları sıfırlayıp `MUHFISIDT`'den yeniden kurar.

Hiçbir veritabanında muhasebe fişi olmadığından bu toplamlar boş. Verim'in muhasebe tarafı bu müşterilerde kullanılmıyor; muhasebe muhtemelen dışarıda, mali müşavirin programında tutuluyor.

## Bilinen sorunlar

1. Trigger'lardaki değişkenler `varchar(20)`, kolon `varchar(30)`. 20 karakteri aşan hesap kodu kesilir ve toplam yanlış satıra yazılır.
2. Trigger'lar tek satır varsayıyor (`SELECT @x = … FROM inserted`). Çok satırlı insert/update'te yalnız bir satır toplama girer.

# Kasa, banka, çek, dekont

!!! warning "Durum: taslak"
    SQL tanımlarına, profil verisine ve V21 üzerinde salt okuma sorgularına dayanır; proje sahibi onayı bekliyor.

## Yön kuralı

Finans tablolarında `BORC` / `ALACAK` **kartın** (kasa, banka) bakış açısındandır; cariye **ters yönde** yazılır. Dekont ise doğrudan cari belgesidir, aynı yönde yazılır.

| Belge | `BORC` | `ALACAK` | Cariye etkisi |
|---|---|---|---|
| [KASAISLEM](../ref/firma/tablolar/KASAISLEM.md) | kasaya giriş (tahsilat) | kasadan çıkış (ödeme) | BORC → cari **ALACAK**, ALACAK → cari **BORC** |
| [BANKAISLEM](../ref/firma/tablolar/BANKAISLEM.md) | bankaya giriş (POS, gelen havale) | bankadan çıkış | aynı (ters) |
| [DEKONTISL](../ref/firma/tablolar/DEKONTISL.md) | cariye borç | cariye alacak | **aynı yön** |
| [CEKBORDRO](../ref/firma/tablolar/CEKBORDRO.md) | cariye borç (çıkış/ciro) | cariye alacak (giriş) | aynı yön |
| FATURA | `NETBORC` / `NETALACAK` | | bkz. [Cari](cari.md) |

Döviz: `DOVIZBORC/ALACAK` cari dövizinde (CARIKART.BORC/ALACAK'a), `TLBORC/ALACAK` TL karşılığı (CARIKART.TLBORC/TLALACAK'a). Kurlar [KURTBL](../ref/firma/tablolar/KURTBL.md).

## Kasa ve banka

```mermaid
flowchart LR
  T[Tahsilat / ödeme<br>masaüstü veya 🟧 GeraPOS] --> K[KASAISLEM]
  T --> B[BANKAISLEM]
  K -->|TGR_KASAISLEM_After_Insert| KK[KASAKART<br>GIREN/CIKAN]
  K -->|cari varsa| C[CARIKART<br>BORC/ALACAK]
  B -->|TGR_BANKAISLEM_After_Insert| BK[BANKAKART<br>BORC/ALACAK]
  B --> C
  K -->|KS_BankayaYatan /<br>KS_BankadanCekilen| B2[BANKAISLEM<br>BN_KasadanYatan / BN_KasayaAktarilan]
  K -->|KS_Virman*| K2[karşı kasa kaydı]
  B -->|BN_Virman*| B3[karşı banka kaydı]
```

- **Kasadan bankaya:** yalnız KASAISLEM yazılır, banka kaydını trigger açar (V21: 650 ↔ 650, 47 ↔ 47 eşleşiyor). 🟧 `__KasadanBankaya` da bu yolu kullanır.
- **Kart toplamları:** KASAKART ve BANKAKART toplamları 7 veritabanının 5'inde hareket toplamlarıyla birebir tutuyor (yalnız kart dövizindeki hareketler sayılır). Altın'da (veri Ağustos 2026'dan başlıyor) ve Elitra'da 7 kart tutmuyor; API bakiyeyi hareketlerden hesaplar ([API](../api/finans.md)).
- **Kasa dövizi:** kasa dövizinden farklı dövizli kasa işlemi kasa toplamına hiç yazılmaz.

### Restoran: adisyon ödemesi (🟧)

GeraPOS ödeme alınca faturadan kopyalayarak yazar:

| Ödeme | Prosedür | Tablo | Not |
|---|---|---|---|
| Nakit | `__KasaIslemAl` | KASAISLEM (`Fatura_FID` %100) | `Rota` = vardiya, `ISLEMTIPI` = 'Tahsil' |
| Kart / yemek kartı | `__BankaIslemAl` | BANKAISLEM | BANKAKART = **ödeme tipi** ('KREDİ KARTI', 'YEMEK KARTI', 'SEYYAR POS') |

Altın'da nakit kasası hiç boşaltılmamış (GIREN 17,2 milyon, CIKAN 0): gün sonu kasa devri sisteme girilmiyor.

## POS ve taksit

- `POSPLAN`: POS hesabında taksit → hesaba geçme günü (V1).
- `POSTAHSIL` / [POSTAHSILDT](../ref/firma/tablolar/POSTAHSILDT.md): taksitli POS tahsilatı ve taksit başına hesaba geçme tarihi; hesaba geçince BANKAISLEM açılır (`HESABAGECME`, `BankaIslem_FID`).
- `TAKSITPLANI/DT`: taksitli satış; ödemeler `KS_TaksitTahsilat` / BANKAISLEM ile `KREDIALACAK` ve taksit kalanına yazılır, sonra `SP$BakimTaksitToplamlariWithID`.

## Çek / senet

```mermaid
flowchart LR
  G[CK_CekGiris<br>müşteriden çek] --> P[CEKKART<br>Portfoyde]
  P -->|CK_CekCikisCH| CE[CiroEdildi<br>tedarikçiye ciro]
  P -->|CK_CekCikisBT| TA[Tahsilde<br>bankaya verildi]
  TA -->|CK_CekTahsilBanka| BI[BANKAISLEM]
  P -->|CK_CekTahsilKasa| KI[KASAISLEM]
  P -->|CK_IadeVerilenCek| IV[IadeVerildi]
  K[CK_KendiCekimiz] -->|CK_CekCikisCH| KC[KendiCekimiz<br>tedarikçiye ödeme]
```

Her hareket bir **bordro** (CEKBORDRO + satırları); satır trigger'ı çekin durumunu ve son devir hesabını günceller, bordro silinince çek önceki durumuna döner. Çeklerin eski hâlleri `CEKKART_upt`'ta. Kullanım: V21 yalnız kendi çekleriyle ödeme (78 bordro), V3 müşteri çeki girişi, V8 tüm türler (1.397 çek).

## Dekont, virman, açılış

- `CR_BorcDekontu` / `CR_AlacakDekontu`: cariye doğrudan borç/alacak (V21: havale düzeltmesi, **hediye çeki tanımlama**).
- `CR_VirmanBorc` + `CR_VirmanAlacak`: cariler arası aktarım; toplu olanlar DEKONTFISI başlığında.
- `CR_AcilisKarti`, `KS_AcilisKarti`, `BN_AcilisKarti`: **yıl açılışı (devir)**. V21'de hepsi 1 Ocak 2026 tarihli: 12.309 cari açılış dekontu, kasa ve banka açılışları.
- V21'de 1 Ocak'ta tek fişle 8.461 müşteri carisine alacak, karşılığında bir 770 hesabına 6,34 milyon borç virmanı var (küçük bakiyelerin gidere yazılması, muhtemelen).

## Sektöre göre

| | e-ticaret (V21) | restoran (Altın, V2) | sipariş (V1) | mezbaha (V3) | toptan (V8) |
|---|---|---|---|---|---|
| Kasa işlemi | 4.266 | 5.430 / 1.975 (hepsi adisyon tahsili) | 25 | 5 | 112 |
| Banka işlemi | 14.920 (POS) | 8.966 / 15.819 (kart, yemek kartı) | 40 | — | 1.510 (dövizli işlemler dahil) |
| Dekont | 21.196 (devir + virman) | — | (272 fiş) | 7 | 208 |
| Çek | 468 kendi çeki | — | 1 | 15 müşteri çeki | 1.397 |
| Diğer | — | — | teminat 3.902, POS taksit | — | — |

## Bilinen sorunlar (düzeltme önerisi — veritabanında değiştirilmez)

1. **POS tahsilat toplu silme (V1):** `TGR_POSTAHSIL_After_Delete` tek satır varsayıyor; 14.412 başlık silinmiş, 132.920 taksit satırı yetim kalmış. Aynı silmede cari bakiyelerin geri alınmamış olması muhtemel → V1 cari bakiyeleri hareketlerden yeniden hesaplanarak doğrulanmalı.
2. **V21 kasa 2:** 37,3 milyonluk açılış kaydı çıkış olarak girilmiş; kasa bakiyesi −42,7 milyon.
3. Kasa dövizinden farklı dövizli kasa işlemi kasa toplamına yazılmıyor.
4. `KASAKART` instead-of update trigger'ı NULL gelen GIREN/CIKAN'ı 0 yapıyor.
5. Banka virmanı karşılık kaydında `SERINO` NULL.
6. `DEKONTISL` update: cari değerden NULL'a değişince eski cari düşülmüyor.
7. `SP$SilmiCekBordro` filtresiz imleç; silinebilirlik kontrolü güvenilmez.
8. `FN$KurBilgisi` yalnız tam tarih eşleşmesi; kur girilmemiş günde NULL.
9. `ISLEMTIPI` metinleri tutarsız ('Odeme' / 'Ödeme'); `IslemKodu` kullanılmalı.
10. Insert/update trigger'larının çoğu tek satır varsayıyor (silmeler imleçle güvenli, POSTAHSIL hariç).
11. `FN$KasaBakiyeHesapla` sonuç tablosunda `ParaBirimi` `int` tanımlı; 'TL' ya da '$' çevrilemediği için her kasada hata veriyor (Elitra'da denendi). Kaynağı `View_KasaBakiyeleri` `SUM(BORC) − SUM(ALACAK)` hesaplıyor; girişi hiç olmayan kasada NULL çıkıyor. Bakiye için hareketler ya da `KASAKART.GIREN/CIKAN` kullanılmalı ([API](../api/finans.md)).
12. `DOVIZBORC/DOVIZALACAK` güvenilmez (dövizli kasada bazı satırlarda TL tutar); hareket tutarı `BORC/ALACAK` (hareketin dövizinde), TL karşılığı `TLBORC/TLALACAK`.

## API için öneriler

- Tahsilat/ödeme yazarken satırları tek tek yazın; cari bakiye, kasa/banka toplamı ve karşı kayıtlar trigger'larla oluşur — API ayrıca yazmamalı.
- Kasadan bankaya transferde yalnız KASAISLEM yazın (banka tarafı otomatik).
- Bakiye okurken hareketlerden hesaplayın: kart dövizindeki satırların `Σ(BORC − ALACAK)`. Kart toplamları çoğu firmada tutuyor ama Altın ve Elitra'da tutmuyor; `View_KasaBakiyeleri` / `FN$KasaBakiyeHesapla` kullanılamaz (Bilinen sorunlar 11).
- Tür filtrelerinde `IslemKodu` / `ISLEMKODU`, metin değil.
- Döviz dönüşümü için tarihten önceki en yakın kuru kullanın (`FN$KurBilgisi` gibi tam tarih değil).

## Açık sorular

- V1'de POS tahsilat başlıkları neden toplu silindi; yetim satırlar kullanılıyor mu?
- V21 kasa 2'nin açılış kaydı ters işaretli mi?
- 1 Ocak toplu virmanı (8.461 cari → 770 hesabı) küçük bakiye silme mi?
- Restoranda kasa devri / bankaya yatırma neden girilmiyor?
- Hediye çeki dekontla mı yönetiliyor (V21 'HEDİYE ÇEKİ TANIMLAMA')? Kullanımı nasıl düşülüyor?

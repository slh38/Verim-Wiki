# Modül: Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur

!!! info "Modül özeti"
    Kasa (KASAKART/KASAISLEM), banka ve POS (BANKAKART/BANKAISLEM, POSTAHSIL), cari dekont ve virman (DEKONTISL/DEKONTFISI), çek/senet (CEKKART, CEKBORDRO/DT), taksit (TAKSITPLANI), teminat ve döviz kurları. Her hareket trigger'la kart toplamını ve **cari bakiyeyi** artımlı günceller; kasa↔banka ve virman işlemlerinde karşı kaydı trigger açar. Restoranda adisyon ödemeleri 🟧 GeraPOS prosedürleriyle (`__KasaIslemAl`, `__BankaIslemAl`) yazılır; BANKAKART orada ödeme tipidir.
    Ayrıntı: **[Kasa, banka, çek, dekont](../../../akislar/finans.md)**.


## Tablolar (28)

| | Köken | Ad | Özet | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| ✏️ | 🟦 | [BANKAFISI](../tablolar/BANKAFISI.md) | Toplu banka fişi başlığı (birden çok banka işlemini gruplar). Yalnız V1'de (56). | 0 | 0 | 56 | 0 | 0 | 0 | 0 | 0 | 23 | 0 | 0 |
| ✏️ | 🟦 | [BANKAISLEM](../tablolar/BANKAISLEM.md) | Banka hareketleri — POS tahsilatı, gelen/gönderilen havale, kasadan yatan/kasaya aktarılan, bankalar arası virman, açılış. BORC = bankaya gi | 15.320 | 8.966 | 40 | 15.819 | 0 | 1.510 | 1.452 | 125 | 3.939 | 314 | 5.033 |
| ✏️ | 🟦 | [BANKAKART](../tablolar/BANKAKART.md) | Banka hesabı / POS kartı — hesap no, IBAN, döviz, POS bilgisi, borç/alacak (BANKAISLEM trigger'ı) ve bakiye. Restoranda banka hesabı değil ö | 24 | 3 | 8 | 3 | 2 | 10 | 8 | 8 | 88 | 13 | 54 |
| ✏️ | 🟦 | [BANKAKREDI](../tablolar/BANKAKREDI.md) | Banka kredisi tanımı (anapara, taksit, faiz). Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [BANKAKREDIDT](../tablolar/BANKAKREDIDT.md) | Banka kredisi taksit satırları. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [BNKMUHKD](../tablolar/BNKMUHKD.md) | Banka işlem türü ↔ muhasebe hesap kodu eşlemesi. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [CEKBORDRO](../tablolar/CEKBORDRO.md) | Çek bordrosu (başlık) — bir seferde yapılan çek giriş/çıkış işlemi: müşteriden çek alma, cariye ciro, bankaya tahsile verme, iade. Satırları | 79 | 0 | 1 | 0 | 15 | 278 | 75 | 0 | 128 | 52 | 216 |
| ✏️ | 🟦 | [CEKBORDRODT](../tablolar/CEKBORDRODT.md) | Çek bordrosu satırı — bordrodaki her çek için bir satır (çek bilgisi, devir hesabı: cari/banka/kasa, CanDelete). Insert trigger'ı CEKKART'ı  | 469 | 0 | 1 | 0 | 15 | 1.635 | 78 | 0 | 333 | 805 | 1.047 |
| ✏️ | 🟦 | [CEKKART](../tablolar/CEKKART.md) | Çek / senet kartı — bir çekin tüm hayatı (portföyde, tahsilde, ciro edildi, iade, kendi çekimiz). Kart bordro satırı (CEKBORDRODT) eklenince | 469 | 0 | 1 | 0 | 15 | 1.397 | 46 | 0 | 187 | 758 | 796 |
| ✏️ | 🟦 | [DEKONTFISI](../tablolar/DEKONTFISI.md) | Toplu dekont/virman fişi başlığı (toplam borç = toplam alacak). V1'de 272 fiş ('FİŞ…' seri; maaş/prim dağıtımı açıklamaları), V21'de 1 fiş ( | 1 | 0 | 272 | 0 | 6 | 6 | 1.467 | 16 | 751 | 505 | 115 |
| ✏️ | 🟦 | [DEKONTISL](../tablolar/DEKONTISL.md) | Cari dekont satırları — borç/alacak dekontu, cari virman, açılış (devir) kartı. Kasa/banka olmadan cariye doğrudan borç/alacak yazar (aynı y | 21.198 | 0 | 0 | 0 | 7 | 208 | 5.914 | 198 | 2.748 | 1.296 | 991 |
| ✏️ | 🟦 | [KASAFISI](../tablolar/KASAFISI.md) | Toplu kasa fişi başlığı (KS_TahsilFisi / KS_OdemeFisi; açıklamalar maaş/prim ödemesi). Yalnız V1'de (47). | 0 | 0 | 47 | 0 | 0 | 0 | 0 | 0 | 24 | 0 | 0 |
| ✏️ | 🟦 | [KASAISLEM](../tablolar/KASAISLEM.md) | Kasa hareketleri — tahsilat, ödeme, bankaya yatan/bankadan çekilen, kasalar arası virman, döviz alış/satış, açılış (devir). BORC = kasaya gi | 4.357 | 5.430 | 25 | 1.975 | 5 | 112 | 811 | 1.143 | 1.091 | 140 | 1.798 |
| ✏️ | 🟦 | [KASAKART](../tablolar/KASAKART.md) | Kasa kartı — kasa kodu/adı, dövizi, toplam giren/çıkan (KASAISLEM trigger'ı artımlı tutar) ve bakiye (hesaplanan). | 5 | 1 | 4 | 1 | 2 | 3 | 1 | 3 | 3 | 3 | 3 |
| ✏️ | 🟦 | [KURTBL](../tablolar/KURTBL.md) | Günlük döviz kurları (USD, EUR, GBP) — tarih başına serbest kur ve Merkez Bankası kuru. Kur boş (NULL) eklenirse trigger kaydı siler. Döviz  | 945 | 72 | 468 | 18 | 63 | 1.083 | 767 | 969 | 846 | 146 | 834 |
| ✏️ | 🟦 | [NAKITAKIM](../tablolar/NAKITAKIM.md) | Nakit akım planı. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [PARASAY](../tablolar/PARASAY.md) | Kasa para sayımı başlığı (gün sonu sayım). Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [PARASAYDT](../tablolar/PARASAYDT.md) | Para sayımı satırları (kupür × adet). Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [POSHAREKET](../tablolar/POSHAREKET.md) | POS hareketi (çekirdek). Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [POSPLAN](../tablolar/POSPLAN.md) | POS hesabının taksit → hesaba geçme günü planı (BankaKart_FID, TAKSITNO, GUN). V1'de 60 satır. | 0 | 0 | 60 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [POSTAHSIL](../tablolar/POSTAHSIL.md) | POS tahsilatı başlığı (kart, cari, tutar, taksit). Insert trigger'ı cariye ve taksit planına yazar. Hiçbir veritabanında başlık kalmamış; V1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [POSTAHSILDT](../tablolar/POSTAHSILDT.md) | POS tahsilatının taksit satırları — taksit başına tutar, gün ve bankaya yatma (hesaba geçme) tarihi. Başlık POSTAHSIL. V1'de 132.920 satır v | 1 | 0 | 132.920 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 |
| ✏️ | 🟦 | [PUANHAREKET](../tablolar/PUANHAREKET.md) | Sadakat puanı hareketi. Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [TAKSITPLANI](../tablolar/TAKSITPLANI.md) | Taksitli satış/alış planı başlığı (anapara, taksit sayısı, ilk taksit tarihi, kalan). V21'de 4 kayıt (2021, pazar yeri siparişine bağlı 'Tak | 4 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [TAKSITPLANIDT](../tablolar/TAKSITPLANIDT.md) | Taksit satırları (vade, tutar, ödenen FISEAITTOPLAM, KALAN_BORC/KALAN_ALACAK) — kasa/banka/POS taksit tahsilatları trigger'la düşer. | 12 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [TAKSITSABLON](../tablolar/TAKSITSABLON.md) | Taksit şablonu (taksit sayısı/aralığı). Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟦 | [TEMINAT](../tablolar/TEMINAT.md) | Cari teminatları (alınan/verilen; açık kredi, banka teminat mektubu, teminat senedi, ipotek; tutar, vade). Vadesi geçmemiş teminatlar cari r | 0 | 0 | 3.902 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| ✏️ | 🟧 | [__BANKALAR](../tablolar/__BANKALAR.md) | 🟧 Banka listesi (ad/kod). Boş. | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | – | 0 |

## View'lar (11)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [View_BANKAISLEM](../viewler/View_BANKAISLEM.md) | Banka işlemleri listesi (kart, cari, işlem türü açıklamasıyla). |
| ✏️ | 🟦 | [View_BANKAKART](../viewler/View_BANKAKART.md) | Banka kartları listesi (bakiye ile). |
| ✏️ | 🟦 | [View_BANKAKREDIDT](../viewler/View_BANKAKREDIDT.md) | Banka kredisi taksitleri listesi. |
| ✏️ | 🟦 | [View_CEKBORDRO](../viewler/View_CEKBORDRO.md) | Çek bordroları listesi. |
| ✏️ | 🟦 | [View_CekBordroDT](../viewler/View_CekBordroDT.md) | Bordro satırları listesi. |
| ✏️ | 🟦 | [View_CEKKART](../viewler/View_CEKKART.md) | Çek kartları listesi (durum, devir hesabı). |
| ✏️ | 🟦 | [View_DEKONTISL](../viewler/View_DEKONTISL.md) | Dekont satırları listesi. |
| ✏️ | 🟦 | [View_KasaBakiyeleri](../viewler/View_KasaBakiyeleri.md) | Kasa × döviz bazında toplam giriş (BORC), çıkış (ALACAK) ve bakiye — KASAISLEM'den hesaplanır; KASAKART toplamlarının doğrulama kaynağı. |
| ✏️ | 🟦 | [View_KASAISLEM](../viewler/View_KASAISLEM.md) | Kasa işlemleri listesi. |
| ✏️ | 🟦 | [View_NAKITHAREKET](../viewler/View_NAKITHAREKET.md) | Kasa + banka hareketleri tek listede (Belge_ID, tablo adı, KIMLIK = '3'+ID / … ; plasiyer, şube, faiz günü). Nakit akış raporu kaynağı. |
| ✏️ | 🟦 | [View_POSTAHSIL](../viewler/View_POSTAHSIL.md) | POS tahsilatları ve taksit satırları listesi. |

## Stored Procedure'ler (10)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [SP$BakimCekDevirDurumlariniYazTOPLU](../prosedurler/SP$BakimCekDevirDurumlariniYazTOPLU.md) | Bakım — tüm çeklerin durum ve son devir bilgilerini bordro satırlarından yeniden yazar (imleçle). |
| ✏️ | 🟦 | [SP$SilmiCekBordro](../prosedurler/SP$SilmiCekBordro.md) | Bordro silinebilir mi (CanDelete) kontrolü. Hatalı: imleç filtresiz tüm CEKBORDRODT'yi dolaşır, sonuç yalnız bir satırın bayrağına dayanır. |
| ✏️ | 🟦 | [SP$TaksitOdemeleriniDagit](../prosedurler/SP$TaksitOdemeleriniDagit.md) | Bir carinin taksit ödemelerini vadeye göre açık taksit satırlarına dağıtır (eski yöntem; trigger'larda yorum satırında, yerine SP$BakimTaksi |
| ✏️ | 🟦 | [SP$TaksitTahsilatlariniDagit](../prosedurler/SP$TaksitTahsilatlariniDagit.md) | Bir carinin taksit tahsilatlarını vadeye göre açık taksit satırlarına dağıtır (eski yöntem). |
| ✏️ | 🟧 | [__BankaIslemAl](../prosedurler/__BankaIslemAl.md) | 🟧 GeraPOS: faturanın kartlı ödemesini BANKAISLEM'e yazar (fatura bilgilerini kopyalar, ISLEMTIPI faturadan türetilir), TABLODEGKISI'ne kulla |
| ✏️ | 🟧 | [__BankaIslemInsert](../prosedurler/__BankaIslemInsert.md) | 🟧 BANKAISLEM'e tüm kolonları parametre alarak tek satır ekler (GeraPOS'un genel banka işlemi kaydı). |
| ✏️ | 🟧 | [__KasadanBankaya](../prosedurler/__KasadanBankaya.md) | 🟧 Kasadan bankaya yatırma / bankadan kasaya çekme: yalnız KASAISLEM yazar (KS_BankayaYatan / KS_BankadanCekilen); banka tarafını KASAISLEM t |
| ✏️ | 🟧 | [__KasaIslemAl](../prosedurler/__KasaIslemAl.md) | 🟧 GeraPOS: faturanın nakit ödemesini KASAISLEM'e yazar; Rota (vardiya), şube, plasiyer faturadan kopyalanır; ISLEMTIPI 'Tahsil'/'Odeme' (çek |
| ✏️ | 🟧 | [__KasaIslemInsert](../prosedurler/__KasaIslemInsert.md) | 🟧 KASAISLEM'e tüm kolonları parametre alarak tek satır ekler. |
| ✏️ | 🟧 | [__KasaKartSil](../prosedurler/__KasaKartSil.md) | 🟧 Kasa kartını, taksit planı/plasiyer/kasa işlemi/kasa fişi/çek bordrosu/banka işleminde kullanılmıyorsa siler; kullanılıyorsa hangi tabloda |

## Trigger'lar (32)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [TGR_BANKAISLEM_After_Delete](../triggerlar/TGR_BANKAISLEM_After_Delete.md) | Banka işlemi silinince banka kartı, cari, taksit, INDMASHIZ toplamlarını geri alır, FATURA ve POSTAHSILDT'yi (hesaba geçme) günceller; karşı |
| ✏️ | 🟦 | [TGR_BANKAISLEM_After_Insert](../triggerlar/TGR_BANKAISLEM_After_Insert.md) | Banka kartı borç/alacak (+masraf), cari (ters yön), virmanda karşı banka kaydı, taksit/kredi carisi, INDMASHIZ. Virman karşılığında SERINO N |
| ✏️ | 🟦 | [TGR_BANKAISLEM_After_Update](../triggerlar/TGR_BANKAISLEM_After_Update.md) | Banka işlemi değişince banka kartı, cari ve karşı kayıt farklarını uygular. |
| ✏️ | 🟦 | [TGR_CEKBORDRODT_After_Delete](../triggerlar/TGR_CEKBORDRODT_After_Delete.md) | Bordro satırı silinince çeki önceki bordro durumuna döndürür; ilk giriş satırıysa CEKKART'ı ve muhasebe hareketini siler; CEKBORDRODT_DEL ar |
| ✏️ | 🟦 | [TGR_CEKBORDRODT_After_Insert](../triggerlar/TGR_CEKBORDRODT_After_Insert.md) | Bordro satırı eklenince CEKKART'ı oluşturur/günceller (durum, devir hesabı) ve tahsil/ödeme türlerinde kasa/banka kaydı yazar. |
| ✏️ | 🟦 | [TGR_CEKBORDRODT_After_Update](../triggerlar/TGR_CEKBORDRODT_After_Update.md) | Bordro satırı değişince CEKKART bilgilerini eşitler. |
| ✏️ | 🟦 | [TGR_CekBordroDT_InsteadOf_Delete](../triggerlar/TGR_CekBordroDT_InsteadOf_Delete.md) | Bordro satırlarını imleçle tek tek siler (After_Delete'in tek satır varsayımı için). |
| ✏️ | 🟦 | [TGR_CEKBORDRO_After_Delete](../triggerlar/TGR_CEKBORDRO_After_Delete.md) | Bordro silinince satırlarını, kasa/banka kayıtlarını ve proje bağını siler, cariden düşer, CEKBORDRO_DEL arşivi. |
| ✏️ | 🟦 | [TGR_CEKBORDRO_After_Insert](../triggerlar/TGR_CEKBORDRO_After_Insert.md) | Bordro eklenince cari borç/alacak ve kasa/banka tahsil-ödeme türlerinde KASAISLEM/BANKAISLEM kaydı. |
| ✏️ | 🟦 | [TGR_CEKBORDRO_After_Update](../triggerlar/TGR_CEKBORDRO_After_Update.md) | Bordro değişince cari, kasa/banka kayıtları ve BAGLIPROJEDT'yi eşitler. |
| ✏️ | 🟦 | [TGR_CekKart_After_Delete](../triggerlar/TGR_CekKart_After_Delete.md) | Silinen çeki CEKKART_DEL'e arşivler. |
| ✏️ | 🟦 | [TGR_CekKart_After_Update](../triggerlar/TGR_CekKart_After_Update.md) | Çekin eski hâlini CEKKART_upt geçmiş tablosuna yazar. |
| ✏️ | 🟦 | [TGR_DEKONTFISI_After_Delete](../triggerlar/TGR_DEKONTFISI_After_Delete.md) | Silinen dekont fişini DEKONTFISI_DEL'e arşivler. |
| ✏️ | 🟦 | [TGR_DEKONTISL_After_Delete](../triggerlar/TGR_DEKONTISL_After_Delete.md) | Dekont satırı silinince cari borç/alacağından düşer. |
| ✏️ | 🟦 | [TGR_DekontIsl_After_Insert](../triggerlar/TGR_DekontIsl_After_Insert.md) | Dekont satırının borç/alacağını cariye aynı yönde ekler. |
| ✏️ | 🟦 | [TGR_DEKONTISL_After_Update](../triggerlar/TGR_DEKONTISL_After_Update.md) | Upt_Flg yönetimi; cari değiştiyse eskisinden düşüp yenisine ekler, değişmediyse farkı yazar (NULL↔değer geçişinde eski cari düşülmez). |
| ✏️ | 🟦 | [TGR_KASAISLEM_After_Delete](../triggerlar/TGR_KASAISLEM_After_Delete.md) | Kasa işlemi silinince kasa kartı, cari, taksit ve INDMASHIZ toplamlarını geri alır, FATURA'yı günceller; karşı kasa/banka kaydını, bağlı mas |
| ✏️ | 🟦 | [TGR_KASAISLEM_After_Insert](../triggerlar/TGR_KASAISLEM_After_Insert.md) | Kasa kartı giren/çıkan (yalnız kasa dövizinde), virman/döviz karşılık kaydı, bankaya yatan/çekilende BANKAISLEM, cari (ters yön), taksit/kre |
| ✏️ | 🟦 | [TGR_KASAISLEM_After_Update](../triggerlar/TGR_KASAISLEM_After_Update.md) | Kasa işlemi değişince kasa kartı, cari ve karşı kayıt farklarını uygular. |
| ✏️ | 🟦 | [TGR_KASAISLEM_InsteadOf_Delete](../triggerlar/TGR_KASAISLEM_InsteadOf_Delete.md) | Kasa işlemlerini imleçle tek tek siler (çok satır güvenli). |
| ✏️ | 🟦 | [TGR_KASAKART_InsteadOf_Update](../triggerlar/TGR_KASAKART_InsteadOf_Update.md) | Kasa kartı güncellenirken döviz değiştiyse giren/çıkanı yeni dövizdeki hareketlerden yeniden hesaplar; değişmediyse gelen değerleri yazar (N |
| ✏️ | 🟦 | [TGR_KURTBL_After_Insert](../triggerlar/TGR_KURTBL_After_Insert.md) | Serbest kuru NULL olan kur kaydını eklendiği anda siler. |
| ✏️ | 🟦 | [TGR_POSTAHSILDT_After_Delete](../triggerlar/TGR_POSTAHSILDT_After_Delete.md) | Silinen POS taksit satırını POSTAHSILDT_DEL'e arşivler. |
| ✏️ | 🟦 | [TGR_POSTAHSIL_After_Delete](../triggerlar/TGR_POSTAHSIL_After_Delete.md) | POS tahsilatı silinince satırlarını siler, cari ve taksitleri geri alır, arşivler. Tek satır varsayar: toplu silmede yalnız bir başlığın sat |
| ✏️ | 🟦 | [TGR_POSTAHSIL_After_Insert](../triggerlar/TGR_POSTAHSIL_After_Insert.md) | POS tahsilatı eklenince cariye ve taksit planına (kredi carisi) yazar. |
| ✏️ | 🟦 | [TGR_POSTAHSIL_After_Update](../triggerlar/TGR_POSTAHSIL_After_Update.md) | POS tahsilatı değişince cari ve taksit farklarını uygular. |
| ✏️ | 🟦 | [TGR_TaksitPlaniDT_After_Update](../triggerlar/TGR_TaksitPlaniDT_After_Update.md) | Taksit satırı değişince başlığın toplam/kalan alanlarını yeniden hesaplar. |
| ✏️ | 🟦 | [TGR_TaksitPlaniDT_InsteadOf_Delete](../triggerlar/TGR_TaksitPlaniDT_InsteadOf_Delete.md) | Taksit satırlarını imleçle tek tek siler. |
| ✏️ | 🟦 | [TGR_TaksitPlani_After_Delete](../triggerlar/TGR_TaksitPlani_After_Delete.md) | Taksit planı silinince cariden düşer ve arşivler. |
| ✏️ | 🟦 | [TGR_TAKSITPLANI_After_Insert](../triggerlar/TGR_TAKSITPLANI_After_Insert.md) | Taksit planı eklenince cariye kredi borç/alacak yazar. |
| ✏️ | 🟦 | [TGR_TAKSITPLANI_After_Update](../triggerlar/TGR_TAKSITPLANI_After_Update.md) | Taksit planı değişince cari farkını uygular. |
| ✏️ | 🟦 | [TGR_TaksitPlani_InsteadOf_Delete](../triggerlar/TGR_TaksitPlani_InsteadOf_Delete.md) | Taksit planını silerken önce satırlarını siler. |

## Fonksiyonlar (9)

| | Köken | Ad | Özet |
|---|---|---|---|
| ✏️ | 🟦 | [FN$GiderHareketleri](../fonksiyonlar/FN$GiderHareketleri.md) | Bir gider/masraf kartının (INDMASHIZ) tüm hareketleri — fatura, dekont, kasa, banka, çek bordrosu, POS tahsil birleşimi (satır ID'li UNION). |
| ✏️ | 🟦 | [FN$KasaBakiyeHesapla](../fonksiyonlar/FN$KasaBakiyeHesapla.md) | Bir kasanın döviz bazında toplam giren/çıkan/bakiyesi (View_KasaBakiyeleri). |
| ✏️ | 🟦 | [FN$KurBilgisi](../fonksiyonlar/FN$KurBilgisi.md) | Verilen tarih ve döviz için KURTBL.SERBESTKURU. Yalnız tam tarih eşleşmesi — o gün kur yoksa NULL döner. |
| ✏️ | 🟦 | [FN$KurBilgisi3](../fonksiyonlar/FN$KurBilgisi3.md) | FN$KurBilgisi'nin varyantı (aynı tam tarih eşleşmesi). |
| ✏️ | 🟦 | [FN$MasrafHareketOzeti](../fonksiyonlar/FN$MasrafHareketOzeti.md) | Bir kartın yıl içinde aylık alış/satış/iade miktar ve tutar özeti. |
| ✏️ | 🟦 | [FN$ParayiYaziyaCevir](../fonksiyonlar/FN$ParayiYaziyaCevir.md) | Tutarı Türkçe yazıya çevirir (fatura/çek baskısı). |
| ✏️ | 🟦 | [FN$ParayiYaziyaCevirEng](../fonksiyonlar/FN$ParayiYaziyaCevirEng.md) | Tutarı İngilizce yazıya çevirir. |
| ✏️ | 🟧 | [__ToDoviz](../fonksiyonlar/__ToDoviz.md) | 🟧 TL tutarı verilen döviz simgesine KURTBL kuruyla çevirir. |
| ✏️ | 🟧 | [__ToTL](../fonksiyonlar/__ToTL.md) | 🟧 Döviz tutarını KURTBL kuruyla TL'ye çevirir. |

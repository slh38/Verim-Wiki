# BANKAKART

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

> Banka hesabı / POS kartı — hesap no, IBAN, döviz, POS bilgisi, borç/alacak (BANKAISLEM trigger'ı) ve bakiye. Restoranda banka hesabı değil ödeme tipi olarak kullanılıyor (kredi kartı, yemek kartı).

## Açıklama

## Not

POS taksit/blokaj planı `POSPLAN` (V1: taksit no → gün) ve `POSTAHSILDT` (taksit başına hesaba geçme tarihi) ile tutulur. Bkz. [Finans](../../../akislar/finans.md).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `BankaKart_ID` 🔑 identity | int |  | Birincil anahtar. | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 2 | `HESAPNO` | varchar(20) | ✓ | Hesap no (maskeli). | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 3 | `BANKA` | varchar(30) | ✓ | Banka / hesap tanımı.<br>**restoran:** **Ödeme tipi**: 'KREDİ KARTI', 'YEMEK KARTI', 'SEYYAR POS' — adisyon ödemesi bu kartlara BANKAISLEM olarak yazılır.<br>**eticaret:** POS cihazları ('PAVO MERKEZ', 'PAVO YAKUT') ve banka hesapları ('İŞ BANKASI TL'). | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 4 | `HESAPADI` | varchar(50) | ✓ | Hesap adı. | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 5 | `PARABIRIMI` | varchar(5) | ✓ | Hesap dövizi (V1, V8'de döviz hesapları). | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 6 | `ACIKLAMA` | varchar(50) | ✓ |  | · | · | · | · | · | · | · | · | 45.5 | · | · |
| 7 | `SUBESI` | varchar(30) | ✓ | Şube ('SANAL POS', semt adı). | 41.7 | · | · | · | · | 10.0 | **50.0** | · | **51.1** | · | 48.1 |
| 8 | `ILGILI` | varchar(50) | ✓ |  | · | · | · | · | · | · | · | · | 12.5 | · | · |
| 9 | `TELEFON` | varchar(16) | ✓ |  | · | · | · | · | · | · | · | · | 25.0 | · | · |
| 10 | `ADRESI` | varchar(60) | ✓ |  | 4.2 | · | · | · | · | · | · | · | 8.0 | · | · |
| 11 | `POSORANI` | decimal(18,6) | ✓ | POS komisyon oranı. | · | · | · | · | · | · | · | · | · | · | · |
| 12 | `POSVAR` | bit | ✓ | POS hesabı. | **75.0** | **100.0** | 25.0 | **100.0** | **100.0** | 20.0 | 37.5 | 12.5 | 1.1 | 7.7 | · |
| 13 | `POSAKTARIM` | bit | ✓ | POS tahsilatları bu hesaba aktarılır. | 41.7 | 33.3 | 12.5 | **66.7** | · | 20.0 | 37.5 | · | · | · | · |
| 14 | `IBANNO` | varchar(50) | ✓ | IBAN (maskeli). | **87.5** | **100.0** | **75.0** | **100.0** | **50.0** | **70.0** | **75.0** | 25.0 | **87.5** | **76.9** | · |
| 15 | `POSTAHSIL` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 16 | `CALISMASEKLI` | varchar(20) | ✓ | POS çalışma şekli: 'Taksit' / 'Blokeli' (blokeli = tahsilat X gün sonra hesaba geçer). | 45.8 | · | 12.5 | · | · | · | · | · | · | **92.3** | · |
| 17 | `HESAPTURU` | varchar(20) | ✓ |  | · | · | · | · | · | · | · | · | · | 15.4 | · |
| 18 | `FAX` | varchar(16) | ✓ |  | 4.2 | · | · | · | · | · | · | · | 8.0 | · | · |
| 19 | `OZELKOD` | varchar(20) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 20 | `IslemKodu` | varchar(25) | ✓ | Hesap türü: BN_VadesizMevduat, BN_PosHesabi, BN_SanalPosHesabi, BN_KrediKartiHesabi. | 41.7 | 33.3 | **50.0** | **100.0** | **100.0** | **90.0** | **75.0** | **100.0** | **100.0** | 15.4 | **100.0** |
| 21 | `OzelKod_FID` | int | ✓ | Özel kod.<br>→ [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ | **95.8** | **66.7** | **50.0** | · | · | 10.0 | 25.0 | · | **89.8** | · | · |
| 22 | `ALACAK` | decimal(18,6) | ✓ | Toplam çıkış + masraf (trigger). | 29.2 | · | **50.0** | · | **50.0** | **70.0** | **75.0** | **50.0** | **51.1** | **53.8** | **90.7** |
| 23 | `BORC` | decimal(18,6) | ✓ | Toplam giriş (BANKAISLEM.BORC, trigger). | **100.0** | **100.0** | **50.0** | **66.7** | **50.0** | **80.0** | **75.0** | **50.0** | **61.4** | **61.5** | **94.4** |
| 24 | `HesapSablonu_FID` | int | ✓ | → [HESAPSABLONU](../tablolar/HESAPSABLONU.md) _(ad kuralından tahmin)_ | · | · | · | · | · | · | · | · | · | · | · |
| 25 | `DurumKodu` | varchar(25) | ✓ | Aktif / Pasif. | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 26 | `BAKIYE` hesaplanan | decimal(19,6) | ✓ | HESAPLANAN: BORC − ALACAK. | **100.0** | **100.0** | **75.0** | **66.7** | **50.0** | **90.0** | **87.5** | **87.5** | **60.2** | **84.6** | **75.9** |
| 27 | `MailOrderHesap_FID` | int | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 28 | `SanalPosHesap_FID` | int | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 29 | `miPAYUBankasi` | smallint | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 30 | `KrediLimiti` | decimal(18,6) | ✓ | Kredi kartı / KMH limiti (V1). | · | · | 25.0 | · | · | · | · | 25.0 | 18.2 | · | · |
| 31 | `VadeTarihi` | datetime | ✓ |  | · | · | · | · | · | · | · | · | 1.1 | · | · |
| 32 | `KullanilabilirBakiye` hesaplanan | decimal(20,6) | ✓ | HESAPLANAN: bakiye + kredi limiti. | **100.0** | **100.0** | **75.0** | **66.7** | **50.0** | **90.0** | **87.5** | **87.5** | **62.5** | **84.6** | **75.9** |
| 33 | `KesimGunu` | smallint | ✓ | Kredi kartı hesap kesim günü (V1). | · | · | 25.0 | · | · | · | 25.0 | 25.0 | 5.7 | · | · |
| 34 | `OdemeGunu` | smallint | ✓ | Kredi kartı son ödeme günü (V1). | · | · | 25.0 | · | · | · | 25.0 | 25.0 | 5.7 | · | · |
| 35 | `HesabaGecmeGunu` | int | ✓ | Blokeli POS'ta hesaba geçme günü (V1). | · | · | 12.5 | · | · | · | · | · | · | · | · |
| 36 | `HavaleHesabi` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 37 | `PosTatilGunu` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 38 | `CFAdres` | varchar(50) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 39 | `MobildeKullan` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | – | · |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `OzelKod_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `HesapSablonu_FID` → [HESAPSABLONU](../tablolar/HESAPSABLONU.md) _(ad kuralından tahmin)_
- `MailOrderHesap_FID` → ❓ _hedef bulunamadı_
- `SanalPosHesap_FID` → ❓ _hedef bulunamadı_

**Bu tabloya referans veren tablolar (23):**

- [BANKAFISI](../tablolar/BANKAFISI.md).`BankaKart_FID`
- [BANKAISLEM](../tablolar/BANKAISLEM.md).`BankaKart_FID`
- [BANKAISLEM](../tablolar/BANKAISLEM.md).`KarsiBankaKart_FID`
- [BANKAISLEM_DEL](../tablolar/BANKAISLEM_DEL.md).`BankaKart_FID`
- [BANKAISLEM_DEL](../tablolar/BANKAISLEM_DEL.md).`KarsiBankaKart_FID`
- [BANKAKREDI](../tablolar/BANKAKREDI.md).`BankaKart_FID`
- [BANKAKREDI](../tablolar/BANKAKREDI.md).`OdemeBankaKart_FID`
- [CEKBORDRO](../tablolar/CEKBORDRO.md).`BankaKart_FID`
- [CEKBORDRODT](../tablolar/CEKBORDRODT.md).`DevirBankaKart_FID`
- [CEKBORDRODT_DEL](../tablolar/CEKBORDRODT_DEL.md).`DevirBankaKart_FID`
- [CEKBORDRO_DEL](../tablolar/CEKBORDRO_DEL.md).`BankaKart_FID`
- [CEKKART](../tablolar/CEKKART.md).`BankaKart_FID`
- [CEKKART_del](../tablolar/CEKKART_del.md).`BankaKart_FID`
- [CEKKART_upt](../tablolar/CEKKART_upt.md).`BankaKart_FID`
- [KASAISLEM](../tablolar/KASAISLEM.md).`BankaKart_FID`
- [KASAISLEM_DEL](../tablolar/KASAISLEM_DEL.md).`BankaKart_FID`
- [POSHAREKET](../tablolar/POSHAREKET.md).`BankaKart_FID`
- [POSPLAN](../tablolar/POSPLAN.md).`BankaKart_FID`
- [POSTAHSIL](../tablolar/POSTAHSIL.md).`BankaKart_FID`
- [POSTAHSILDT](../tablolar/POSTAHSILDT.md).`BankaKart_FID`
- [POSTAHSILDT_DEL](../tablolar/POSTAHSILDT_DEL.md).`BankaKart_FID`
- [POSTAHSIL_DEL](../tablolar/POSTAHSIL_DEL.md).`BankaKart_FID`
- [__HUGINBANKALISTESI](../tablolar/__HUGINBANKALISTESI.md).`BankaKart_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["BANKAKART"] -->|OzelKod_FID| n1["OZELLIST"]
    n0["BANKAKART"] -->|HesapSablonu_FID| n2["HESAPSABLONU"]
    n3["__HUGINBANKALISTESI"] -->|BankaKart_FID| n0["BANKAKART"]
    n4["BANKAFISI"] -->|BankaKart_FID| n0["BANKAKART"]
    n5["BANKAISLEM"] -->|BankaKart_FID| n0["BANKAKART"]
    n5["BANKAISLEM"] -->|KarsiBankaKart_FID| n0["BANKAKART"]
    n6["BANKAISLEM_DEL"] -->|BankaKart_FID| n0["BANKAKART"]
    n6["BANKAISLEM_DEL"] -->|KarsiBankaKart_FID| n0["BANKAKART"]
    n7["BANKAKREDI"] -->|BankaKart_FID| n0["BANKAKART"]
    n7["BANKAKREDI"] -->|OdemeBankaKart_FID| n0["BANKAKART"]
    n8["CEKBORDRO"] -->|BankaKart_FID| n0["BANKAKART"]
    n9["CEKBORDRO_DEL"] -->|BankaKart_FID| n0["BANKAKART"]
    n10["CEKBORDRODT"] -->|DevirBankaKart_FID| n0["BANKAKART"]
    n11["CEKBORDRODT_DEL"] -->|DevirBankaKart_FID| n0["BANKAKART"]
    n12["CEKKART"] -->|BankaKart_FID| n0["BANKAKART"]
    n13["CEKKART_del"] -->|BankaKart_FID| n0["BANKAKART"]
    n14["CEKKART_upt"] -->|BankaKart_FID| n0["BANKAKART"]
    n15["KASAISLEM"] -->|BankaKart_FID| n0["BANKAKART"]
    n16["KASAISLEM_DEL"] -->|BankaKart_FID| n0["BANKAKART"]
    n17["POSHAREKET"] -->|BankaKart_FID| n0["BANKAKART"]
    n18["POSPLAN"] -->|BankaKart_FID| n0["BANKAKART"]
    n19["POSTAHSIL"] -->|BankaKart_FID| n0["BANKAKART"]
    n20["POSTAHSIL_DEL"] -->|BankaKart_FID| n0["BANKAKART"]
    n21["POSTAHSILDT"] -->|BankaKart_FID| n0["BANKAKART"]
    n22["POSTAHSILDT_DEL"] -->|BankaKart_FID| n0["BANKAKART"]
    style n0 fill:#f9d71c,color:#000
    ```

## Yerel geliştirmenin (`__`) bu çekirdek tabloya dokunduğu yerler

<small>Bu tablo Verim çekirdeğine ait; aşağıdaki `__` nesneleri sonradan eklenmiştir ve tablonun davranışını değiştirir.</small>

- **Tabloya eklenmiş `__` trigger'lar (0):** —
- **Tabloya yazan `__` SP/fonksiyonlar (1):** [__GeraPOSHuginBankaEsitle](../prosedurler/__GeraPOSHuginBankaEsitle.md)

## Bu tabloyu kullanan nesneler

**Yazanlar (5):** [SP$BakimBankaKartToplamlari](../prosedurler/SP$BakimBankaKartToplamlari.md), [TGR_BANKAISLEM_After_Delete](../triggerlar/TGR_BANKAISLEM_After_Delete.md), [TGR_BANKAISLEM_After_Insert](../triggerlar/TGR_BANKAISLEM_After_Insert.md), [TGR_BANKAISLEM_After_Update](../triggerlar/TGR_BANKAISLEM_After_Update.md), [__GeraPOSHuginBankaEsitle](../prosedurler/__GeraPOSHuginBankaEsitle.md)

**Okuyanlar (8):** [BANKAKART](../tablolar/BANKAKART.md), [View_BANKAKART](../viewler/View_BANKAKART.md), [View_BANKAKREDIDT](../viewler/View_BANKAKREDIDT.md), [View_CEKBORDRO](../viewler/View_CEKBORDRO.md), [__BankaIslemAl](../prosedurler/__BankaIslemAl.md), [__FaturaIslemleri](../prosedurler/__FaturaIslemleri.md), [__KasadanBankaya](../prosedurler/__KasadanBankaya.md), [__PaketServisKrediKapat](../prosedurler/__PaketServisKrediKapat.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_BANKAKART | CLUSTERED | ✓ | ✓ | BankaKart_ID |  |
| primary key | NONCLUSTERED |  | ✓ | BankaKart_ID |  |
| PK__BNKKART__8A62CFB325869641 | CLUSTERED | ✓ | ✓ | BankaKart_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "BankaKart_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 24 | min `1` · max `1030` |
    | Rest·Altın | 100.0% | 3 | min `1` · max `3` |
    | Sip·V1 | 100.0% | 8 | min `5` · max `44` |
    | Rest·V2 | 100.0% | 3 | min `1` · max `3` |
    | Mezb·V3 | 100.0% | 2 | min `1` · max `2` |
    | Topt·V8 | 100.0% | 10 | min `1` · max `14` |
    | eTic·Adım | 100.0% | 8 | min `1` · max `11` |
    | eTic·DBMob | 100.0% | 8 | min `1` · max `9` |
    | Ürt·Elitra | 100.0% | 88 | min `1` · max `94` |
    | Ürt·Zelmira | 100.0% | 13 | min `1` · max `13` |
    | Ürt·Brango | 100.0% | 54 | min `1` · max `129` |

??? abstract "HESAPNO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 24 | `BN***` (4); `26***` (3); `00***` (2); `12***` (2); `61***` (1); `25***` (1); `22***` (1); `19***` (1) |
    | Rest·Altın | 100.0% | 3 | `03***` (1); `02***` (1); `01***` (1) |
    | Sip·V1 | 100.0% | 8 | `51***` (3); `90***` (2); `03***` (1); `02***` (1); `50***` (1) |
    | Rest·V2 | 100.0% | 3 | `1***` (1); `02***` (1); `0***` (1) |
    | Mezb·V3 | 100.0% | 2 | `20***` (1); `01***` (1) |
    | Topt·V8 | 100.0% | 10 | `[15 haneli numara]` (3); `[8 haneli numara]` (2); `[12 haneli numara]` (2); `A***` (1); `[9 haneli numara]` (1); `[10 haneli numara]` (1) |
    | eTic·Adım | 100.0% | 8 | `03***` (1); `05***` (1); `04***` (1); `01***` (1); `07***` (1); `10***` (1); `02***` (1); `09***` (1) |
    | eTic·DBMob | 100.0% | 8 | `8***` (1); `7***` (1); `6***` (1); `5***` (1); `4***` (1); `3***` (1); `02***` (1); `1***` (1) |
    | Ürt·Elitra | 100.0% | 88 | `5-***` (22); `1-***` (18); `3-***` (11); `6-***` (11); `4-***` (11); `2-***` (4); `7-***` (3); `11***` (2) |
    | Ürt·Zelmira | 100.0% | 13 | `10***` (10); `20***` (2); `49***` (1) |
    | Ürt·Brango | 100.0% | 54 | `10***` (54) |

??? abstract "BANKA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 24 | `PAVO MERKEZ` (1); `PAVO YAKUT` (1); `KUVEYT TÜRK POS` (1); `VAKIF BANK  MELİKGAZİ` (1); `İŞ BANKASI TL` (1); `Halk Bank POS` (1); `ZİRAAT BANKASI` (1); `Ziraat Bankası POS` (1) |
    | Rest·Altın | 100.0% | 3 | `YEMEK KARTI` (1); `SEYYAR POS` (1); `KREDİ KARTI` (1) |
    | Sip·V1 | 100.0% | 8 | `AKBANK   EURO` (1); `AKBANK   DOLAR` (1); `YAPI KREDİ KREDİ KARTI` (1); `AKBANK  POS HESABI` (1); `DENİZBANK SÜSLER A.Ş.` (1); `ZİRAAT KATILIM SÜSLER A.Ş.` (1); `VAKIFBANK  TL` (1); `FİNANSBANK  POS HESABI` (1) |
    | Rest·V2 | 100.0% | 3 | `1` (1); `SEYYAR POS` (1); `KREDİ KARTI` (1) |
    | Mezb·V3 | 100.0% | 2 | `FİNANS BANK` (1); `ZİRAAT BANKASI` (1) |
    | Topt·V8 | 100.0% | 9 | `HALKBANK` (2); `A` (1); `GARANTİ BANKASI` (1); `KUVEYTTURK` (1); `ZİRAAT` (1); `ziraat euro` (1); `HALKBAN` (1); `ZİRAAT BANKASI` (1) |
    | eTic·Adım | 100.0% | 8 | `KUVEYTÜRK HESAP` (1); `AKBANK HESAP` (1); `YAPI KREDİ HESAP` (1); `GRANTİ BANKASI` (1); `FİNANSBANK` (1); `AK BANK 2773 KREDİ KARTI` (1); `İŞ BANKASI HESAP` (1); `İŞ BANKASI KREDİ KARTI` (1) |
    | eTic·DBMob | 100.0% | 7 | `YAPI KREDİ` (2); `FİNANSBANK` (1); `GARANTİ BANKA` (1); `GARNTİ  BANKASI` (1); `ZİRAAT BANKASI POS` (1); `DOLAR BANKASI` (1); `ZİRAAT BANKASI` (1) |
    | Ürt·Elitra | 100.0% | 14 | `ZİRAAT` (21); `VAKIFBANK` (13); `İŞ BANKASI` (10); `HALKBANK` (10); `GARANTİ` (9); `KUVEYTTÜRK` (7); `AKBANK` (6); `ZİRAAT BANKASI` (4) |
    | Ürt·Zelmira | 100.0% | 9 | `ALBARAKA TÜRK KATILIM BANKASI` (2); `KUVEY TÜRK KATILIM BANKASI` (2); `TÜRKİYE İŞ BANKASI` (2); `GARANTİ BANKASI` (2); `KUVEYTTÜRK` (1); `KUVEYTTÜRK ÇEK HESABI` (1); `AKBANK ÇEK HESABI` (1); ` ALBARAKA TÜRK KATILIM BANKASI` (1) |
    | Ürt·Brango | 100.0% | 14 | `EMLAK KATILIM AŞ` (14); `FİNANSBANK AŞ` (7); `DENİZBANK AŞ` (7); `VAKIFBANK AŞ` (7); `EXİMBANK AŞ` (4); `KUVEYTTÜRK AŞ` (4); `YAPI KREDİ BANKASI` (3); `İŞBANKASI AŞ` (2) |

??? abstract "HESAPADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 24 | `PA*** ME***` (1); `PA*** YA***` (1); `KU*** TÜ*** PO***` (1); `VA*** BA***` (1); `İŞ*** BA*** TL***` (1); `Ha*** Ba*** PO***` (1); `Zİ*** BA***` (1); `Zi*** Ba*** PO***` (1) |
    | Rest·Altın | 100.0% | 3 | `YE*** KA***` (1); `SE*** PO***` (1); `KR*** KA***` (1) |
    | Sip·V1 | 100.0% | 8 | `AK*** EU***` (1); `AK*** DO***` (1); `YA*** KR*** KR*** KA***` (1); `AK*** PO*** HE***` (1); `DE*** SÜ*** A.***` (1); `Zİ*** KA*** SÜ*** A.***` (1); `VA*** TL***` (1); `Fİ*** PO*** HE***` (1) |
    | Rest·V2 | 100.0% | 3 | `1***` (1); `SE*** PO***` (1); `KR*** KA***` (1) |
    | Mezb·V3 | 100.0% | 2 | `Fİ*** BA***` (1); `Zİ*** BA***` (1) |
    | Topt·V8 | 100.0% | 10 | `A***` (1); `GA*** BA***` (1); `KU***` (1); `Zİ*** ST***` (1); `zi*** eu***` (1); `DO***` (1); `EU***` (1); `Zİ*** VA***` (1) |
    | eTic·Adım | 100.0% | 8 | `KU*** HE***` (1); `AK*** HE***` (1); `YA*** KR*** HE***` (1); `GR*** BA*** HE***` (1); `Fİ*** 10*** KR*** KA***` (1); `AX*** 27*** KR*** KA***` (1); `İŞ*** BA*** HE***` (1); `İŞ*** BA*** KR*** KA***` (1) |
    | eTic·DBMob | 100.0% | 7 | `MU*** ÖZ***` (2); `MU*** ÖZ*** ŞA***` (1); `Nİ*** ÖZ***` (1); `GA*** BA***` (1); `Zİ*** BA*** PO***` (1); `DO*** BA***` (1); `MU*** ÖZ*** SA***` (1) |
    | Ürt·Elitra | 100.0% | 59 | `EL*** TL***` (7); `MU*** ÇA*** TL***` (6); `MU*** ÇA*** US***` (5); `MU*** ÇA*** TL*** RE***` (4); `MU*** ÇA*** EU***` (4); `EL*** EU***` (4); `EL*** US***` (4); `EL*** BA*** BA*** -***` (2) |
    | Ürt·Zelmira | 100.0% | 12 | `ZE*** MO***` (2); `KU*** EU*** HE***` (1); `AL*** EU*** HE***` (1); `AL*** DO*** HE***` (1); `AL*** TL*** HE***` (1); `SÜ*** SA*** ŞA*** HE***` (1); `DO*** HE***` (1); `İŞ*** BA*** TL*** HE***` (1) |
    | Ürt·Brango | 100.0% | 37 | `TL*** HE***` (9); `US*** HE***` (5); `EU*** HE***` (4); `SE*** AK*** ŞA*** TL***` (2); `MU*** TA*** ŞA*** TL***` (2); `BR*** 3.*** US*** KR***` (1); `BR*** 2.*** US*** KR***` (1); `KM*** EK*** HE***` (1) |

??? abstract "PARABIRIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `TL` (24) |
    | Rest·Altın | 100.0% | 1 | `TL` (3) |
    | Sip·V1 | 100.0% | 3 | `TL` (6); `€` (1); `$` (1) |
    | Rest·V2 | 100.0% | 1 | `TL` (3) |
    | Mezb·V3 | 100.0% | 1 | `TL` (2) |
    | Topt·V8 | 100.0% | 4 | `TL` (6); `€` (2); `£` (1); `$` (1) |
    | eTic·Adım | 100.0% | 1 | `TL` (8) |
    | eTic·DBMob | 100.0% | 2 | `TL` (7); `$` (1) |
    | Ürt·Elitra | 100.0% | 6 | `TL` (60); `$` (14); `€` (10); `SF` (2); `CAD` (1); `£` (1) |
    | Ürt·Zelmira | 100.0% | 3 | `TL` (8); `$` (3); `€` (2) |
    | Ürt·Brango | 100.0% | 3 | `TL` (25); `$` (22); `€` (7) |

??? abstract "ACIKLAMA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 45.5% | 38 | `[10 hane] GAMZE HANIM` (2); `MÜŞTERİ NO: [8 hane]` (2); `müşteri no: [8 hane] / kullanıcı adı: mustafa` (2); `30.10.2026 DE AÇILDI -30.10.2029'A VADELİ` (1); `HESAP NO [8 hane]-5012` (1); `orçun seçer` (1); `HESAP NO 1909/[8 hane]-5013` (1); `[8 hane] KULLANICI KODU` (1) |

??? abstract "SUBESI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 41.7% | 6 | `SANAL POS` (5); `MELİKGAZİ` (1); `KÖŞK` (1); `sanayi sitesi` (1); `YENİ SANAYİ` (1); `ESKİ SANAYİ` (1) |
    | Topt·V8 | 10.0% | 1 | `YENİ SANANYİ` (1) |
    | eTic·Adım | 50.0% | 3 | `ORGANİZE` (2); `SİVAS CADDESİ` (1); `OSB` (1) |
    | Ürt·Elitra | 51.1% | 17 | `1613 KAYSERİ OSB` (9); `SANAYİ / KAYSERİ` (7); `YENİ SANAYİ ŞUBESİ` (5); `SANAYİ/KAYSERİ` (4); `KAYSERİ OSB` (4); `OSB` (3); `SANYİ / KAYSERİ` (2); `KAYSERİ ORGANİZE` (2) |
    | Ürt·Brango | 48.1% | 3 | `OSB` (23); `TALAS` (2); `OSB ŞUBESİ` (1) |

??? abstract "ILGILI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 12.5% | 4 | `MU*** YI***` (6); `SA***` (2); `ME*** AR***` (2); `Os*** gü***` (1) |

??? abstract "TELEFON"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 25.0% | 8 | `[11 haneli numara]` (12); `[10 haneli numara]` (10) |

??? abstract "ADRESI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 4.2% | 1 | `KA***` (1) |
    | Ürt·Elitra | 8.0% | 6 | `2*** yı*** öd***` (2); `18*** AY*** ÖD***` (1); `28*** bi***` (1); `50***` (1); `17***` (1); `[17 haneli numara]` (1) |

??? abstract "POSVAR"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 75.0% | 1 | `1` (18) |
    | Rest·Altın | 100.0% | 1 | `1` (3) |
    | Sip·V1 | 25.0% | 1 | `1` (2) |
    | Rest·V2 | 100.0% | 1 | `1` (3) |
    | Mezb·V3 | 100.0% | 1 | `1` (2) |
    | Topt·V8 | 20.0% | 1 | `1` (2) |
    | eTic·Adım | 37.5% | 1 | `1` (3) |
    | eTic·DBMob | 12.5% | 1 | `1` (1) |
    | Ürt·Elitra | 1.1% | 1 | `1` (1) |
    | Ürt·Zelmira | 7.7% | 1 | `1` (1) |

??? abstract "POSAKTARIM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 41.7% | 1 | `1` (10) |
    | Rest·Altın | 33.3% | 1 | `1` (1) |
    | Sip·V1 | 12.5% | 1 | `1` (1) |
    | Rest·V2 | 66.7% | 1 | `1` (2) |
    | Topt·V8 | 20.0% | 1 | `1` (2) |
    | eTic·Adım | 37.5% | 1 | `1` (3) |

??? abstract "IBANNO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 87.5% | 21 | `TR***` (3); `PA*** ME***` (1); `00***` (1); `26***` (1); `TR*** 00*** 50*** 58***` (1); `tr***` (1); `25***` (1); `21***` (1) |
    | Rest·Altın | 100.0% | 3 | `03***` (1); `02***` (1); `01***` (1) |
    | Sip·V1 | 75.0% | 6 | `90***` (2); `03***` (1); `02***` (1); `12***` (1); `50***` (1) |
    | Rest·V2 | 100.0% | 3 | `1***` (1); `02***` (1); `0***` (1) |
    | Mezb·V3 | 50.0% | 1 | `01***` (1) |
    | Topt·V8 | 70.0% | 7 | `A***` (1); `[23 haneli numara]` (1); `[9 haneli numara]` (1); `TR***` (1); `TR*** 00*** 00*** 51***` (1); `el*** ta***` (1); `TR*** 00*** 20*** 49***` (1) |
    | eTic·Adım | 75.0% | 6 | `TR*** 00*** 50*** 09***` (1); `TR*** 00*** 60*** 43***` (1); `TR*** 00*** 70*** 00***` (1); `TR*** 00*** 20*** 52***` (1); `TR*** 00*** 40*** 00***` (1); `01***` (1) |
    | eTic·DBMob | 25.0% | 2 | `02***` (1); `TR*** 01*** 01*** 91***` (1) |
    | Ürt·Elitra | 87.5% | 74 | `[16 haneli numara]` (17); `TR***` (14); `TR*** 00*** 50*** 58***` (8); `TR*** 00*** 00*** 09***` (8); `TR*** 00*** 40*** 00***` (7); `TR*** 00*** 20*** 61***` (6); `TR*** 00*** 20*** 50***` (5); `[12 haneli numara]` (2) |
    | Ürt·Zelmira | 76.9% | 9 | `TR*** 00*** 50*** 09***` (3); `TR*** 00*** 30*** 08***` (3); `TR*** 00*** 40*** 00***` (2); `TR*** 00*** 60*** 07***` (1); `TR*** 00*** 20*** 52***` (1) |

??? abstract "CALISMASEKLI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 45.8% | 2 | `Taksit` (10); `Blokeli` (1) |
    | Sip·V1 | 12.5% | 1 | `Blokeli` (1) |
    | Ürt·Zelmira | 92.3% | 1 | `Blokeli` (12) |

??? abstract "HESAPTURU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Zelmira | 15.4% | 2 | `Kredi Kartı Hesabı` (1); `Vadesiz Mevduat` (1) |

??? abstract "FAX"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 4.2% | 1 | `15***` (1) |
    | Ürt·Elitra | 8.0% | 2 | `[7 haneli numara]` (6); `[10 haneli numara]` (1) |

??? abstract "IslemKodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 41.7% | 4 | `BN_VadesizMevduat` (7); `BN_KrediKartiHesabi` (1); `BN_SanalPosHesabi` (1); `BN_PosHesabi` (1) |
    | Rest·Altın | 33.3% | 1 | `BN_VadesizMevduat` (1) |
    | Sip·V1 | 50.0% | 1 | `BN_VadesizMevduat` (4) |
    | Rest·V2 | 100.0% | 1 | `BN_VadesizMevduat` (3) |
    | Mezb·V3 | 100.0% | 1 | `BN_VadesizMevduat` (2) |
    | Topt·V8 | 90.0% | 2 | `BN_VadesizMevduat` (8); `BN_DovizHesabiVadesiz` (1) |
    | eTic·Adım | 75.0% | 2 | `BN_VadesizMevduat` (5); `BN_KrediHesabi` (1) |
    | eTic·DBMob | 100.0% | 2 | `BN_KrediKartiHesabi` (4); `BN_VadesizMevduat` (4) |
    | Ürt·Elitra | 100.0% | 6 | `BN_VadesizMevduat` (32); `BN_DovizHesabiVadesiz` (21); `BN_KrediKartiHesabi` (18); `BN_KrediHesabi` (15); `BN_VadeliMevduat` (1); `BN_YatirimHesabi` (1) |
    | Ürt·Zelmira | 15.4% | 2 | `BN_VadesizMevduat` (1); `BN_KrediKartiHesabi` (1) |
    | Ürt·Brango | 100.0% | 3 | `BN_VadesizMevduat` (27); `BN_DovizHesabiVadesiz` (24); `BN_DovizHesabiVadeli` (3) |

??? abstract "OzelKod_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 95.8% | 4 | min `-1` · max `42349` |
    | Rest·Altın | 66.7% | 1 | min `-1` · max `-1` |
    | Sip·V1 | 50.0% | 2 | min `-1` · max `266` |
    | Topt·V8 | 10.0% | 1 | min `-1` · max `-1` |
    | eTic·Adım | 25.0% | 1 | min `-1` · max `-1` |
    | Ürt·Elitra | 89.8% | 7 | min `1360` · max `1366` |

??? abstract "ALACAK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 29.2% | 7 | `969.98` (1); `56619.93` (1); `2940941.69` (1); `7931924.15` (1); `3613387.57` (1); `1027139.14` (1); `15363854.81` (1) |
    | Sip·V1 | 50.0% | 4 | `150` (1); `22500` (1); `3461` (1); `4572.25` (1) |
    | Mezb·V3 | 50.0% | 1 | `233` (1) |
    | Topt·V8 | 70.0% | 7 | `170988.02` (1); `37430` (1); `420.48` (1); `1` (1); `12456447.85` (1); `36651.55` (1); `270523.9` (1) |
    | eTic·Adım | 75.0% | 6 | `810.67` (1); `41076` (1); `605655.19` (1); `268666.61` (1); `37874057.06` (1); `10187311.35` (1) |
    | eTic·DBMob | 50.0% | 4 | `170524.64` (1); `105389.64` (1); `68000` (1); `60568` (1) |
    | Ürt·Elitra | 51.1% | 45 | `1580991.01` (1); `61787869.56` (1); `2813.45` (1); `72507.73` (1); `73929439.4` (1); `13839.05` (1); `47270.31` (1); `4457461.11` (1) |
    | Ürt·Zelmira | 53.8% | 7 | `1527850` (1); `332600` (1); `8900` (1); `7400` (1); `31468189.07` (1); `3268225.37` (1); `3229786.42` (1) |
    | Ürt·Brango | 90.7% | 49 | `41732.24` (1); `438844.27` (1); `438870.28` (1); `1964800.72` (1); `6800` (1); `631228.75` (1); `9596974.32` (1); `309545.35` (1) |

??? abstract "BORC"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 24 | `21269968.47` (1); `13562753.14` (1); `737676.4` (1); `8355607.17` (1); `19918539.603` (1); `176997.97` (1); `374759.9` (1); `10621252.89` (1) |
    | Rest·Altın | 100.0% | 3 | `2478692.36` (1); `5951453.04` (1); `59014464.07` (1) |
    | Sip·V1 | 50.0% | 4 | `161` (1); `271` (1); `7209` (1); `26501.75` (1) |
    | Rest·V2 | 66.7% | 2 | `80199959.38` (1); `927923.5` (1) |
    | Mezb·V3 | 50.0% | 1 | `5002` (1) |
    | Topt·V8 | 80.0% | 8 | `500000` (1); `4362919.74` (1); `204604.35` (1); `15797.36` (1); `123608.58` (1); `67964652.141` (1); `434084.33` (1); `22753194.497` (1) |
    | eTic·Adım | 75.0% | 6 | `172311.24` (1); `363254.11` (1); `490608.31` (1); `548258.35` (1); `35721644.79` (1); `16873315.62` (1) |
    | eTic·DBMob | 50.0% | 4 | `96769.95` (1); `35237934.16` (1); `1560253.8` (1); `314553.77` (1) |
    | Ürt·Elitra | 61.4% | 54 | `61747510.41` (1); `7360.37` (1); `75698403.76` (1); `768592.86` (1); `47345.85` (1); `4457498.85` (1); `16875.72` (1); `56095.85` (1) |
    | Ürt·Zelmira | 61.5% | 8 | `378963` (1); `808863.59` (1); `1535673.46` (1); `28300` (1); `19612` (1); `846948` (1); `9500` (1); `75715` (1) |
    | Ürt·Brango | 94.4% | 51 | `42000` (1); `199901.25` (1); `199921.25` (1); `1967995.34` (1); `6999` (1); `341467.65` (1); `9759040` (1); `203181.78` (1) |

??? abstract "DurumKodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 2 | `Aktif` (23); `Pasif` (1) |
    | Rest·Altın | 100.0% | 1 | `Aktif` (3) |
    | Sip·V1 | 100.0% | 2 | `Aktif` (6); `Pasif` (2) |
    | Rest·V2 | 100.0% | 1 | `Aktif` (3) |
    | Mezb·V3 | 100.0% | 1 | `Aktif` (2) |
    | Topt·V8 | 100.0% | 1 | `Aktif` (10) |
    | eTic·Adım | 100.0% | 1 | `Aktif` (8) |
    | eTic·DBMob | 100.0% | 1 | `Aktif` (8) |
    | Ürt·Elitra | 100.0% | 2 | `Aktif` (77); `Pasif` (11) |
    | Ürt·Zelmira | 100.0% | 1 | `Aktif` (13) |
    | Ürt·Brango | 100.0% | 2 | `Aktif` (47); `Pasif` (7) |

??? abstract "BAKIYE"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 24 | `21268998.49` (1); `13562753.14` (1); `737676.4` (1); `8355607.17` (1); `19861919.673` (1); `-2763943.72` (1); `-7557164.25` (1); `10621252.89` (1) |
    | Rest·Altın | 100.0% | 3 | `2478692.36` (1); `5951453.04` (1); `59014464.07` (1) |
    | Sip·V1 | 75.0% | 6 | `-150` (1); `161` (1); `-22500` (1); `271` (1); `3748` (1); `21929.5` (1) |
    | Rest·V2 | 66.7% | 2 | `80199959.38` (1); `927923.5` (1) |
    | Mezb·V3 | 50.0% | 1 | `4769` (1) |
    | Topt·V8 | 90.0% | 9 | `329011.98` (1); `4325489.74` (1); `204604.35` (1); `15797.36` (1); `-420.48` (1); `123607.58` (1); `55508204.291` (1); `397432.78` (1) |
    | eTic·Adım | 87.5% | 7 | `-810.67` (1); `172311.24` (1); `322178.11` (1); `-115046.88` (1); `279591.74` (1); `-2152412.27` (1); `6686004.27` (1) |
    | eTic·DBMob | 87.5% | 7 | `-170524.64` (1); `-8619.69` (1); `-68000` (1); `35237934.16` (1); `1560253.8` (1); `-60568` (1); `314553.77` (1) |
    | Ürt·Elitra | 60.2% | 53 | `-1580991.01` (1); `-40359.15` (1); `4546.92` (1); `-72507.73` (1); `1768964.36` (1); `754753.81` (1); `75.54` (1); `37.74` (1) |
    | Ürt·Zelmira | 84.6% | 11 | `378963` (1); `-1527850` (1); `-332600` (1); `-8900` (1); `808863.59` (1); `1528273.46` (1); `28300` (1); `19612` (1) |
    | Ürt·Brango | 75.9% | 40 | `0.01` (2); `267.76` (1); `-238943.02` (1); `-238949.03` (1); `3194.62` (1); `199` (1); `-289761.1` (1); `162065.68` (1) |

??? abstract "KrediLimiti"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 25.0% | 2 | `100000` (1); `4000000` (1) |
    | eTic·DBMob | 25.0% | 1 | `350000` (2) |
    | Ürt·Elitra | 18.2% | 8 | `250000` (4); `300000` (3); `90000` (2); `200000` (2); `150000` (2); `7200` (1); `500000` (1); `35000` (1) |

??? abstract "VadeTarihi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 1.1% | 1 | min `2024-07-25T00:00:00` · max `2024-07-25T00:00:00` |

??? abstract "KullanilabilirBakiye"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 24 | `21268998.49` (1); `13562753.14` (1); `737676.4` (1); `8355607.17` (1); `19861919.673` (1); `-2763943.72` (1); `-7557164.25` (1); `10621252.89` (1) |
    | Rest·Altın | 100.0% | 3 | `2478692.36` (1); `5951453.04` (1); `59014464.07` (1) |
    | Sip·V1 | 75.0% | 6 | `-150` (1); `161` (1); `77500` (1); `4000271` (1); `3748` (1); `21929.5` (1) |
    | Rest·V2 | 66.7% | 2 | `80199959.38` (1); `927923.5` (1) |
    | Mezb·V3 | 50.0% | 1 | `4769` (1) |
    | Topt·V8 | 90.0% | 9 | `329011.98` (1); `4325489.74` (1); `204604.35` (1); `15797.36` (1); `-420.48` (1); `123607.58` (1); `55508204.291` (1); `397432.78` (1) |
    | eTic·Adım | 87.5% | 7 | `-810.67` (1); `172311.24` (1); `322178.11` (1); `-115046.88` (1); `279591.74` (1); `-2152412.27` (1); `6686004.27` (1) |
    | eTic·DBMob | 87.5% | 7 | `179475.36` (1); `341380.31` (1); `-68000` (1); `35237934.16` (1); `1560253.8` (1); `-60568` (1); `314553.77` (1) |
    | Ürt·Elitra | 62.5% | 55 | `-1580991.01` (1); `-40359.15` (1); `4546.92` (1); `177492.27` (1); `1768964.36` (1); `754753.81` (1); `300075.54` (1); `37.74` (1) |
    | Ürt·Zelmira | 84.6% | 11 | `378963` (1); `-1527850` (1); `-332600` (1); `-8900` (1); `808863.59` (1); `1528273.46` (1); `28300` (1); `19612` (1) |
    | Ürt·Brango | 75.9% | 40 | `0.01` (2); `267.76` (1); `-238943.02` (1); `-238949.03` (1); `3194.62` (1); `199` (1); `-289761.1` (1); `162065.68` (1) |

??? abstract "KesimGunu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 25.0% | 1 | `28` (2) |
    | eTic·Adım | 25.0% | 2 | `1` (1); `25` (1) |
    | eTic·DBMob | 25.0% | 2 | `20` (1); `18` (1) |
    | Ürt·Elitra | 5.7% | 4 | `20` (2); `27` (1); `8` (1); `30` (1) |

??? abstract "OdemeGunu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 25.0% | 1 | `5` (2) |
    | eTic·Adım | 25.0% | 2 | `6` (1); `30` (1) |
    | eTic·DBMob | 25.0% | 2 | `2` (1); `24` (1) |
    | Ürt·Elitra | 5.7% | 4 | `25` (2); `1` (1); `15` (1); `5` (1) |

??? abstract "HesabaGecmeGunu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 12.5% | 1 | `36` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 24 | 2026-10-20 07:34:53 |
| Rest·Altın | restoran | 3 | 2026-11-04 17:03:15 |
| Sip·V1 | siparis | 8 | 2026-10-13 12:28:45 |
| Rest·V2 | restoran | 3 | 2026-10-13 12:29:51 |
| Mezb·V3 | mezbaha | 2 | 2026-10-13 12:31:03 |
| Topt·V8 | toptan | 10 | 2026-10-13 12:32:18 |
| eTic·Adım | eticaret | 8 | 2026-10-17 12:37:48 |
| eTic·DBMob | eticaret | 8 | 2026-06-25 12:05:17 |
| Ürt·Elitra | uretim | 88 | 2026-09-22 10:04:05 |
| Ürt·Zelmira | uretim | 13 | 2026-01-05 11:06:25 |
| Ürt·Brango | uretim | 54 | 2026-11-11 10:37:03 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/BANKAKART.md`</small>

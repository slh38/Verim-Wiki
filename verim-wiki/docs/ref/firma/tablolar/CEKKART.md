# CEKKART

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

> Çek / senet kartı — bir çekin tüm hayatı (portföyde, tahsilde, ciro edildi, iade, kendi çekimiz). Kartı program bordro kaydında açar (giriş ya da kendi çekimiz); her bordro hareketinde (CEKBORDRODT) DURUMKODU, devir hesabı güncellenir.

## Açıklama

## Yan etkiler

| Olay | Trigger | Etki |
|---|---|---|
| UPDATE | `TGR_CekKart_After_Update` 🟦 | Eski hâli `CEKKART_upt` geçmiş tablosuna |
| DELETE | `TGR_CekKart_After_Delete` 🟦 | `CEKKART_DEL` arşivine |

Durum değişiklikleri bordrolarla yapılır; bkz. [CEKBORDRO](CEKBORDRO.md) ve [Finans](../../../akislar/finans.md). Vadesi gelmemiş müşteri çekleri cari riske girer (`View_CariRiskToplamlari`).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `CekKart_ID` 🔑 identity | int |  | Birincil anahtar. | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 2 | `TURU` | varchar(20) | ✓ |  | · |  | · |  | · | · | · |  | · | **67.3** | · |
| 3 | `DURUMKODU` | varchar(25) | ✓ | Güncel durum: Portfoyde, Tahsilde, CiroEdildi, IadeVerildi, KendiCekimiz (V8'de hepsi görülüyor). | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 4 | `DURUMU` | varchar(20) | ✓ |  | · |  | · |  | · | · | · |  | · | **67.3** | · |
| 5 | `ISLEMTIPI` | varchar(25) | ✓ |  | · |  | · |  | · | · | · |  | · | **67.3** | · |
| 6 | `ISLEMNO` | int | ✓ |  | · |  | · |  | · | · | · |  | · | **67.3** | · |
| 7 | `TARIH` | datetime | ✓ | Vade tarihi (bordro trigger'ı '… vade tarihli belge' açıklamasında bunu kullanır). | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 8 | `CEKNO` | varchar(10) | ✓ | Çek numarası. | **100.0** |  | **100.0** |  | **100.0** | **99.9** | **100.0** |  | **99.5** | **87.6** | **100.0** |
| 9 | `OZELKOD` | varchar(20) | ✓ |  | · |  | · |  | · | · | · |  | · | · | · |
| 10 | `ACIKLAMA` | varchar(100) | ✓ | Açıklama.<br>**mezbaha:** '&lt;çek no&gt; NL ÇEK; &lt;n&gt;' biçimi. | · |  | · |  | **100.0** | 0.3 | 32.6 |  | 0.5 | 10.6 | 17.5 |
| 11 | `BORC` | decimal(18,6) | ✓ | Kendi çekimizde tutar (V21 %100). | **100.0** |  | · |  | · | 13.2 | · |  | 3.7 | 12.7 | 10.1 |
| 12 | `ALACAK` | decimal(18,6) | ✓ | Müşteri çekinde tutar. | · |  | **100.0** |  | **100.0** | **86.8** | **100.0** |  | **96.3** | **87.3** | **89.9** |
| 13 | `DOVIZBORC` | decimal(18,6) | ✓ |  | **100.0** |  | · |  | · | 13.2 | · |  | 3.7 | 12.7 | 10.1 |
| 14 | `DOVIZALACAK` | decimal(18,6) | ✓ |  | · |  | **100.0** |  | **100.0** | **86.8** | **100.0** |  | **96.3** | **87.3** | **89.9** |
| 15 | `TLBORC` | decimal(18,6) | ✓ |  | **100.0** |  | · |  | · | 13.2 | · |  | 3.7 | 12.7 | 10.1 |
| 16 | `TLALACAK` | decimal(18,6) | ✓ |  | · |  | **100.0** |  | **100.0** | **86.8** | **100.0** |  | **96.3** | **87.3** | **89.9** |
| 17 | `TANZIMTARIHI` | datetime | ✓ | Düzenlenme tarihi. | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | **100.0** | **87.3** |
| 18 | `DEVIRTARIHI` | datetime | ✓ | Son devir tarihi. | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 19 | `DEVIRHESAPKODU` | varchar(20) | ✓ | Son devredilen hesap (ciro edilen cari, tahsile verilen banka, kasa). | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | **97.5** | **99.9** |
| 20 | `DEVIRHESAPADI` | varchar(75) | ✓ | Son devir hesabının adı (maskeli). | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | **97.5** | **99.9** |
| 21 | `BORCLUADI` | varchar(75) | ✓ | Keşideci / borçlu (kişisel veri; maskeli). V21'de kendi çeklerinde banka adı yazılmış. | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 22 | `BANKAADI` | varchar(50) | ✓ | Çekin bankası. | **100.0** |  | · |  | **100.0** | **95.8** | **76.1** |  | **95.2** | **78.0** | **97.6** |
| 23 | `SUBESI` | varchar(50) | ✓ | Banka şubesi. | **91.9** |  | · |  | **100.0** | **83.0** | **76.1** |  | **95.2** | 47.6 | **97.4** |
| 24 | `ODEMEYERI` | varchar(50) | ✓ | Ödeme yeri (şehir). | · |  | · |  | · | 0.4 | 13.0 |  | **99.5** | **62.1** | **98.1** |
| 25 | `PARABIRIMI` | varchar(5) | ✓ |  | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 26 | `ISLEMKURU` | decimal(18,6) | ✓ |  | · |  | · |  | · | · | · |  | · | · | · |
| 27 | `CARIKURU` | decimal(18,6) | ✓ |  | · |  | · |  | · | · | · |  | 3.7 | · | · |
| 28 | `CARIDOVIZI` | varchar(5) | ✓ |  | · |  | · |  | · | · | · |  | · | **67.3** | 1.5 |
| 29 | `FATURANO` | int | ✓ |  | · |  | · |  | · | · | · |  | · | · | · |
| 30 | `SERINO` | varchar(20) | ✓ | Kart seri no. Program ISLEMKODU içinde SERINO'ya göre metin sıralayıp sonuncuyu bir artırır; 9'dan sonra hep 10 önerir (tekrarlı numaralar). | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | **99.6** | **100.0** |
| 31 | `PROVIZYON` | decimal(18,6) | ✓ |  | · |  | · |  | · | · | · |  | · | · | · |
| 32 | `KEFIL` | varchar(30) | ✓ |  | · |  | · |  | · | · | · |  | · | 0.9 | 0.1 |
| 33 | `BankaKart_FID` | int | ✓ | Kendi çekimizin banka hesabı.<br>→ [BANKAKART](../tablolar/BANKAKART.md) _(SQL kodundan)_ | **100.0** |  | · |  | · | 13.2 | · |  | 3.2 | 7.1 | 10.1 |
| 34 | `DONEMI` | varchar(11) | ✓ | Ay adı ('Ocak'). | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 35 | `HESAPADI` | varchar(75) | ✓ | Cari adı (maskeli). | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 36 | `HESAPKODU` | varchar(30) | ✓ | Cari kodu. | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 37 | `BANKAHESAPNO` | varchar(50) | ✓ | Çek hesap no (maskeli). | **100.0** |  | · |  | 6.7 | **88.5** | 2.2 |  | **93.6** | 15.6 | **62.1** |
| 38 | `DEVIR` | bit | ✓ | Önceki dönemden devreden çek (V21 %70, V8 %78). | **69.7** |  | · |  | · | **77.5** | · |  | 33.7 | **90.0** | **74.5** |
| 39 | `DONEMNO` | varchar(10) | ✓ | Dönem. | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 40 | `CariKart_FID` | int | ✓ | Çeki aldığımız / verdiğimiz cari.<br>→ [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_ | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | **99.7** | **100.0** |
| 41 | `DEVIRHESAPNO` | int | ✓ | Son devir hesabının ID'si. | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | 33.6 | **99.9** |
| 42 | `ISLEMKODU` | varchar(25) | ✓ | Kartı açan bordro işlemi (sonraki hareketlerde değişmez): CK_CekGiris, CK_CekCikisCH (cari hesaba ciro), CK_CekCikisBT (bankaya tahsile), CK_IadeAlinanCek, CK_IadeVerilenCek. | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 43 | `TURKODU` | varchar(25) | ✓ | CK_MusteriCeki (alınan) / CK_KendiCekimiz (verilen). | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 44 | `OzelKod_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ | · |  | · |  | · | · | · |  | 1.6 | · | · |
| 45 | `TCNO` | varchar(20) | ✓ | Keşideci kimlik no (maskeli; V8'de seyrek). | · |  | · |  | · | 0.4 | · |  | **99.5** | 1.6 | **97.2** |
| 46 | `SECIM` | bit | ✓ |  | · |  | · |  | · | · | · |  | · | · | · |
| 47 | `TMP_Serino` | int | ✓ | Formun geçici negatif numarası; trigger yeni kartı bununla bulur. Eski kartlarda aynı numara tekrarlanıyor (çakışma riski). | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | 32.7 | **100.0** |
| 48 | `Sube_FID` | int | ✓ | → [SUBE](../tablolar/SUBE.md) _(ad kuralından tahmin)_ | · |  | · |  | · | · | · |  | · | · | · |
| 49 | `Animsatici` | bit | ✓ |  | · |  | · |  | · | · | · |  | · | · | · |
| 50 | `AnimsaTarih` | datetime | ✓ | Hatırlatma tarihi. | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **99.5** | 32.7 | **100.0** |
| 51 | `AnimsaSaat` | time | ✓ | Hatırlatma saati. | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **99.5** | 32.7 | **100.0** |
| 52 | `CINSI` | varchar(20) | ✓ |  | · |  | · |  | · | · | · |  | 7.0 | – | 0.1 |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `BankaKart_FID` → [BANKAKART](../tablolar/BANKAKART.md) _(SQL kodundan)_
- `CariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_
- `OzelKod_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `Sube_FID` → [SUBE](../tablolar/SUBE.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (7):**

- [BAGLIPROJE](../tablolar/BAGLIPROJE.md).`CekKart_FID`
- [BANKAISLEM](../tablolar/BANKAISLEM.md).`CekKart_FID`
- [BANKAISLEM_DEL](../tablolar/BANKAISLEM_DEL.md).`CekKart_FID`
- [CEKBORDRODT](../tablolar/CEKBORDRODT.md).`CekKart_FID`
- [CEKBORDRODT_DEL](../tablolar/CEKBORDRODT_DEL.md).`CekKart_FID`
- [KASAISLEM](../tablolar/KASAISLEM.md).`CekKart_FID`
- [KASAISLEM_DEL](../tablolar/KASAISLEM_DEL.md).`CekKart_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["CEKKART"] -->|BankaKart_FID| n1["BANKAKART"]
    n0["CEKKART"] -->|CariKart_FID| n2["CARIKART"]
    n0["CEKKART"] -->|OzelKod_FID| n3["OZELLIST"]
    n0["CEKKART"] -->|Sube_FID| n4["SUBE"]
    n5["BAGLIPROJE"] -->|CekKart_FID| n0["CEKKART"]
    n6["BANKAISLEM"] -->|CekKart_FID| n0["CEKKART"]
    n7["BANKAISLEM_DEL"] -->|CekKart_FID| n0["CEKKART"]
    n8["CEKBORDRODT"] -->|CekKart_FID| n0["CEKKART"]
    n9["CEKBORDRODT_DEL"] -->|CekKart_FID| n0["CEKKART"]
    n10["KASAISLEM"] -->|CekKart_FID| n0["CEKKART"]
    n11["KASAISLEM_DEL"] -->|CekKart_FID| n0["CEKKART"]
    style n0 fill:#f9d71c,color:#000
    ```

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [TGR_CekKart_After_Delete](../triggerlar/TGR_CekKart_After_Delete.md) | DELETE |  |
| [TGR_CekKart_After_Update](../triggerlar/TGR_CekKart_After_Update.md) | UPDATE |  |

## Bu tabloyu kullanan nesneler

**Yazanlar (7):** [SP$BakimCariKartHesapKoduDegisimleriTek](../prosedurler/SP$BakimCariKartHesapKoduDegisimleriTek.md), [SP$BakimCariKartHesapKoduDegisimleriToplu](../prosedurler/SP$BakimCariKartHesapKoduDegisimleriToplu.md), [SP$BakimCekDevirDurumlariniYazTOPLU](../prosedurler/SP$BakimCekDevirDurumlariniYazTOPLU.md), [SP$CariKoduVeyaAdiDegistir](../prosedurler/SP$CariKoduVeyaAdiDegistir.md), [TGR_CEKBORDRODT_After_Delete](../triggerlar/TGR_CEKBORDRODT_After_Delete.md), [TGR_CEKBORDRODT_After_Insert](../triggerlar/TGR_CEKBORDRODT_After_Insert.md), [TGR_CEKBORDRODT_After_Update](../triggerlar/TGR_CEKBORDRODT_After_Update.md)

**Okuyanlar (4):** [View_CariRiskToplamlari](../viewler/View_CariRiskToplamlari.md), [View_CekBordroDT](../viewler/View_CekBordroDT.md), [View_CEKKART](../viewler/View_CEKKART.md), [__CariSil](../prosedurler/__CariSil.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_CEKKART | CLUSTERED | ✓ | ✓ | CekKart_ID |  |
| primary key | NONCLUSTERED |  | ✓ | CekKart_ID |  |
| PK__CEKKRT__3A71F8FB440B1D61 | CLUSTERED | ✓ | ✓ | CekKart_ID |  |
| PK__CEKKART | CLUSTERED | ✓ | ✓ | CekKart_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "CekKart_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 469 | min `37921` · max `38506` |
    | Sip·V1 | 100.0% | 1 | min `16866` · max `16866` |
    | Mezb·V3 | 100.0% | 15 | min `1` · max `15` |
    | Topt·V8 | 100.0% | 1397 | min `2` · max `25427` |
    | eTic·Adım | 100.0% | 46 | min `1` · max `49` |
    | Ürt·Elitra | 100.0% | 187 | min `354` · max `4147` |
    | Ürt·Zelmira | 100.0% | 758 | min `1` · max `1782` |
    | Ürt·Brango | 100.0% | 796 | min `1` · max `3446` |

??? abstract "TURU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Zelmira | 67.3% | 3 | `Müşteri Çeki` (368); `Müşteri Senedi` (96); `Kendi Çekimiz` (46) |

??? abstract "DURUMKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `KendiCekimiz` (469) |
    | Sip·V1 | 100.0% | 1 | `Portfoyde` (1) |
    | Mezb·V3 | 100.0% | 1 | `Portfoyde` (15) |
    | Topt·V8 | 100.0% | 5 | `CiroEdildi` (1193); `KendiCekimiz` (185); `Tahsilde` (13); `IadeVerildi` (4); `Portfoyde` (2) |
    | eTic·Adım | 100.0% | 2 | `CiroEdildi` (31); `Portfoyde` (15) |
    | Ürt·Elitra | 100.0% | 7 | `CiroEdildi` (159); `TahsilEdildi` (13); `Tahsilde` (5); `Odendi` (4); `Portfoyde` (3); `KendiCekimiz` (2); `KendiSenedimiz` (1) |
    | Ürt·Zelmira | 100.0% | 3 | `CiroEdildi` (593); `KendiCekimiz` (96); `Portfoyde` (69) |
    | Ürt·Brango | 100.0% | 10 | `CiroEdildi` (654); `Odendi` (42); `KendiCekimiz` (31); `TahsilEdildi` (27); `Tahsilde` (20); `Teminatta` (8); `Bankada` (7); `IadeVerildi` (5) |

??? abstract "DURUMU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Zelmira | 67.3% | 3 | `Ciro Edildi` (438); `Kendi Çekimiz` (46); `Portföyde` (26) |

??? abstract "ISLEMTIPI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Zelmira | 67.3% | 3 | `Çek Giriş` (368); `Senet Giriş` (96); `Çek Çıkış (Cari Hesaba)` (46) |

??? abstract "ISLEMNO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Zelmira | 67.3% | 85 | `1` (319); `381` (11); `362` (9); `39` (8); `13362550` (7); `387` (6); `80` (6); `13362552` (6) |

??? abstract "TARIH"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 114 | min `2023-11-30T00:00:00` · max `2027-09-30T00:00:00` |
    | Sip·V1 | 100.0% | 1 | min `2026-07-24T00:00:00` · max `2026-07-24T00:00:00` |
    | Mezb·V3 | 100.0% | 12 | min `2026-02-20T00:00:00` · max `2026-07-03T00:00:00` |
    | Topt·V8 | 100.0% | 612 | min `2020-04-10T00:00:00` · max `2025-11-23T00:00:00` |
    | eTic·Adım | 100.0% | 33 | min `2025-06-30T00:00:00` · max `2029-10-30T00:00:00` |
    | Ürt·Elitra | 100.0% | 58 | min `2018-04-27T00:00:00` · max `2027-07-31T00:00:00` |
    | Ürt·Zelmira | 100.0% | 300 | min `2019-05-30T00:00:00` · max `2027-07-05T00:00:00` |
    | Ürt·Brango | 100.0% | 276 | min `2022-07-05T00:00:00` · max `2027-09-30T00:00:00` |

??? abstract "CEKNO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 467 | `[7 hane]` (449); `z[7 hane]` (4); `Z[7 hane]` (2); `40766` (1); `40765` (1); `40764` (1); `40763` (1); `40762` (1) |
    | Sip·V1 | 100.0% | 1 | `TT51542` (1) |
    | Mezb·V3 | 100.0% | 15 | `[7 hane]` (14); `66186` (1) |
    | Topt·V8 | 99.9% | 1391 | `[7 hane]` (1286); `[8 hane]` (29); `Z[7 hane]` (6); `E-[8 hane]` (2); `261771` (1); `35365` (1); `35364` (1); `35363` (1) |
    | eTic·Adım | 100.0% | 46 | `[7 hane]` (24); `225555` (1); `334027` (1); `11` (1); `10` (1); `9` (1); `8` (1); `7` (1) |
    | Ürt·Elitra | 99.5% | 186 | `[7 hane]` (138); `Z[7 hane]` (13); `H3-[7 hane]` (12); `H1-[7 hane]` (7); `H4-[7 hane]` (2); `1/9` (1); `1/8` (1); `1/7` (1) |
    | Ürt·Zelmira | 87.6% | 638 | `[7 hane]` (586); `MS036` (8); `MS039` (6); `MS033` (6); `MS027` (5); `MS030` (4); `Z[7 hane]` (3); `[8 hane]` (3) |
    | Ürt·Brango | 100.0% | 790 | `[7 hane]` (747); `[8 hane]` (21); `10` (4); `[7 hane].` (3); `1` (2); `Z[7 hane]` (2); `8` (2); `7` (2) |

??? abstract "ACIKLAMA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Mezb·V3 | 100.0% | 15 | `[7 hane] NL ÇEK; 28/02/2026 VADE; HALKBANK` (2); `[7 hane] NL ÇEK; 15/04/2026 VADE; HALKBANK` (1); `[7 hane] NL ÇEK; 01/05/2026 VADE; DENİZBANK` (1); `[7 hane] NL ÇEK; 25/04/2026 VADE; DENİZBANK` (1); `[7 hane] NL ÇEK; 03/07/2026 VADE; İŞ BANKASI` (1); `66186 NL ÇEK; 24/04/2026 VADELİ ÇEK; ZİRAAT BANKASI / SPOR K…` (1); `HALKBANK ÇEKNO;[7 hane] VADE;15.03.2026 ALSANCAK ŞUBE` (1); `HALKBANK ÇEKNO;[7 hane] VADE;20.02.2026 ALSANCAK ŞUBE` (1) |
    | Topt·V8 | 0.3% | 4 | `kendi çekimiz` (1); `KENDİ ÇEKİMİZ` (1); `gayri resmi` (1); `2500EURO ÇEK` (1) |
    | eTic·Adım | 32.6% | 3 | `ALINAN ÇEK` (7); `ALINAN  ÇEK` (7); `PALMERA  ALINAN ÇEK` (1) |
    | Ürt·Elitra | 0.5% | 1 | `KUR:47,30` (1) |
    | Ürt·Zelmira | 10.6% | 9 | `HAMİLİNE` (66); `ZLM ADINA YAZILAN` (4); `KENDİ ÇEKİMİZ` (3); `ÖZBEK BEBE` (2); `PALETÇİDEN GELEN ÇEK-HALKBANK` (1); `PERAKENDE ÇEK` (1); `HAMİLİN3` (1); `ZLM ADINA KESİLEN` (1) |
    | Ürt·Brango | 17.5% | 60 | `TAHİRBEYOĞLUNDAN ALINDI` (10); `ÖZKUZEY ÇELİK KAPI DAN ALINAN` (8); `TAHİRBEYOĞLU AHSAP TAN ALINAN` (8); `DEVİR` (8); `TAHİRBEYOĞLUNDAN ALINAN` (7); `BOYUT ÇELİK KAPI DAN ALINAN` (6); `DAĞTEKİN İNŞAAT DAN ALINAN` (6); `BURÇAK ÇELİK KAPI DAN ALINAN` (5) |

??? abstract "BORC"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 89 | `250000` (55); `150000` (44); `200000` (42); `100000` (41); `300000` (40); `175000` (18); `125000` (16); `50000` (13) |
    | Topt·V8 | 13.2% | 56 | `100000` (13); `750000` (10); `150000` (10); `2000000` (9); `1000000` (8); `1500000` (8); `500000` (8); `250000` (8) |
    | Ürt·Elitra | 3.7% | 5 | `250000` (3); `240564` (1); `220000` (1); `225000` (1); `10000` (1) |
    | Ürt·Zelmira | 12.7% | 39 | `100000` (13); `70000` (9); `300000` (7); `20000` (7); `50000` (5); `30000` (5); `250000` (4); `400000` (3) |
    | Ürt·Brango | 10.1% | 26 | `1500000` (12); `3000000` (7); `1000000` (5); `1200000` (5); `1100000` (4); `300000` (4); `1250000` (4); `4000000` (3) |

??? abstract "ALACAK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `1000` (1) |
    | Mezb·V3 | 100.0% | 10 | `100000` (3); `250000` (2); `125000` (2); `1000000` (2); `90000` (1); `300000` (1); `49600` (1); `500000` (1) |
    | Topt·V8 | 86.8% | 566 | `50000` (62); `100000` (55); `30000` (40); `40000` (34); `20000` (33); `60000` (30); `150000` (28); `25000` (27) |
    | eTic·Adım | 100.0% | 16 | `150000` (10); `18000` (8); `100000` (8); `200000` (5); `160000` (3); `20000` (2); `300000` (1); `230000` (1) |
    | Ürt·Elitra | 96.3% | 44 | `300000` (27); `500000` (22); `200000` (20); `100000` (18); `150000` (17); `250000` (13); `240000` (5); `600000` (5) |
    | Ürt·Zelmira | 87.3% | 145 | `10000` (84); `15000` (48); `25000` (45); `50000` (40); `20000` (39); `100000` (35); `30000` (31); `300000` (20) |
    | Ürt·Brango | 89.9% | 208 | `100000` (42); `250000` (39); `500000` (32); `200000` (25); `2000000` (22); `300000` (20); `400000` (19); `150000` (18) |

??? abstract "DOVIZBORC"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 89 | `250000` (55); `150000` (44); `200000` (42); `100000` (41); `300000` (40); `175000` (18); `125000` (16); `50000` (13) |
    | Topt·V8 | 13.2% | 56 | `100000` (13); `750000` (10); `150000` (10); `2000000` (9); `1000000` (8); `1500000` (8); `500000` (8); `250000` (8) |
    | Ürt·Elitra | 3.7% | 5 | `250000` (3); `240564` (1); `220000` (1); `225000` (1); `10000` (1) |
    | Ürt·Zelmira | 12.7% | 39 | `100000` (13); `70000` (9); `300000` (7); `20000` (7); `50000` (5); `30000` (5); `250000` (4); `400000` (3) |
    | Ürt·Brango | 10.1% | 26 | `1500000` (12); `3000000` (7); `1000000` (5); `1200000` (5); `1100000` (4); `300000` (4); `1250000` (4); `4000000` (3) |

??? abstract "DOVIZALACAK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `1000` (1) |
    | Mezb·V3 | 100.0% | 10 | `100000` (3); `250000` (2); `125000` (2); `1000000` (2); `90000` (1); `300000` (1); `49600` (1); `500000` (1) |
    | Topt·V8 | 86.8% | 566 | `50000` (62); `100000` (55); `30000` (40); `40000` (34); `20000` (33); `60000` (30); `150000` (28); `25000` (27) |
    | eTic·Adım | 100.0% | 16 | `150000` (10); `18000` (8); `100000` (8); `200000` (5); `160000` (3); `20000` (2); `300000` (1); `230000` (1) |
    | Ürt·Elitra | 96.3% | 44 | `300000` (27); `500000` (22); `200000` (20); `100000` (18); `150000` (17); `250000` (13); `240000` (5); `600000` (5) |
    | Ürt·Zelmira | 87.3% | 145 | `10000` (84); `15000` (48); `25000` (45); `50000` (40); `20000` (39); `100000` (35); `30000` (31); `300000` (20) |
    | Ürt·Brango | 89.9% | 208 | `100000` (42); `250000` (39); `500000` (32); `200000` (25); `2000000` (22); `300000` (20); `400000` (19); `150000` (18) |

??? abstract "TLBORC"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 89 | `250000` (55); `150000` (44); `200000` (42); `100000` (41); `300000` (40); `175000` (18); `125000` (16); `50000` (13) |
    | Topt·V8 | 13.2% | 56 | `100000` (13); `750000` (10); `150000` (10); `2000000` (9); `1000000` (8); `1500000` (8); `500000` (8); `250000` (8) |
    | Ürt·Elitra | 3.7% | 5 | `250000` (3); `240564` (1); `220000` (1); `225000` (1); `10000` (1) |
    | Ürt·Zelmira | 12.7% | 39 | `100000` (13); `70000` (9); `300000` (7); `20000` (7); `50000` (5); `30000` (5); `250000` (4); `400000` (3) |
    | Ürt·Brango | 10.1% | 26 | `1500000` (12); `3000000` (7); `1000000` (5); `1200000` (5); `1100000` (4); `300000` (4); `1250000` (4); `4000000` (3) |

??? abstract "TLALACAK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `1000` (1) |
    | Mezb·V3 | 100.0% | 10 | `100000` (3); `250000` (2); `125000` (2); `1000000` (2); `90000` (1); `300000` (1); `49600` (1); `500000` (1) |
    | Topt·V8 | 86.8% | 566 | `50000` (62); `100000` (55); `30000` (40); `40000` (34); `20000` (33); `60000` (30); `150000` (28); `25000` (27) |
    | eTic·Adım | 100.0% | 16 | `150000` (10); `18000` (8); `100000` (8); `200000` (5); `160000` (3); `20000` (2); `300000` (1); `230000` (1) |
    | Ürt·Elitra | 96.3% | 44 | `300000` (27); `500000` (22); `200000` (20); `100000` (18); `150000` (17); `250000` (13); `240000` (5); `600000` (5) |
    | Ürt·Zelmira | 87.3% | 145 | `10000` (84); `15000` (48); `25000` (45); `50000` (40); `20000` (39); `100000` (35); `30000` (31); `300000` (20) |
    | Ürt·Brango | 89.9% | 208 | `100000` (42); `250000` (39); `500000` (32); `200000` (25); `2000000` (22); `300000` (20); `400000` (19); `150000` (18) |

??? abstract "TANZIMTARIHI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 169 | min `2023-06-23T00:00:00` · max `2026-11-17T00:00:00` |
    | Sip·V1 | 100.0% | 1 | min `2026-06-16T00:00:00` · max `2026-06-16T00:00:00` |
    | Mezb·V3 | 100.0% | 12 | min `2026-01-06T00:00:00` · max `2026-03-15T00:00:00` |
    | Topt·V8 | 100.0% | 595 | min `2020-07-18T00:00:00` · max `2024-12-30T00:00:00` |
    | eTic·Adım | 100.0% | 25 | min `2026-01-13T00:00:00` · max `2026-11-03T00:00:00` |
    | Ürt·Elitra | 100.0% | 63 | min `2017-11-13T00:00:00` · max `2026-11-12T00:00:00` |
    | Ürt·Zelmira | 100.0% | 304 | min `2019-04-09T00:00:00` · max `2026-11-12T00:00:00` |
    | Ürt·Brango | 87.3% | 213 | min `2022-12-31T00:00:00` · max `2026-11-10T00:00:00` |

??? abstract "DEVIRTARIHI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 168 | min `2023-06-23T00:00:00` · max `2026-11-17T00:00:00` |
    | Sip·V1 | 100.0% | 1 | min `2026-06-16T00:00:00` · max `2026-06-16T00:00:00` |
    | Mezb·V3 | 100.0% | 11 | min `2026-01-06T00:00:00` · max `2026-02-22T00:00:00` |
    | Topt·V8 | 100.0% | 252 | min `2020-08-11T00:00:00` · max `2024-12-30T00:00:00` |
    | eTic·Adım | 100.0% | 25 | min `2026-01-13T00:00:00` · max `2026-11-04T00:00:00` |
    | Ürt·Elitra | 100.0% | 46 | min `2017-11-13T00:00:00` · max `2026-11-12T00:00:00` |
    | Ürt·Zelmira | 100.0% | 94 | min `2024-01-02T00:00:00` · max `2026-11-12T00:00:00` |
    | Ürt·Brango | 100.0% | 239 | min `2023-01-09T00:00:00` · max `2026-11-10T00:00:00` |

??? abstract "DEVIRHESAPKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 69 | `320.00019` (44); `240` (32); `320.00007` (31); `320.00002` (25); `320.00045` (24); `320.00135` (19); `320.00072` (18); `320.00091` (16) |
    | Sip·V1 | 100.0% | 1 | `120.38.054` (1) |
    | Mezb·V3 | 100.0% | 9 | `AS00010` (4); `AS00052` (2); `AS00536` (2); `AS00036` (2); `AS00050` (1); `AS00099` (1); `AS00181` (1); `AS00176` (1) |
    | Topt·V8 | 100.0% | 62 | `058` (637); `601` (135); `353` (82); `004` (81); `665` (66); `627` (53); `158` (38); `030` (25) |
    | eTic·Adım | 100.0% | 16 | `320.38.1231` (13); `120.38.41` (9); `320.037.90` (3); `320.01.005` (3); `320.90.80` (3); `320.05.38` (2); `320.01.002` (2); `120.39.009` (2) |
    | Ürt·Elitra | 100.0% | 30 | `320.38.193` (27); `320.38.122` (25); `320.38.07` (21); `1-5004` (14); `320.16.149` (11); `320.38.403` (10); `320.38.117` (10); `320.38.399` (10) |
    | Ürt·Zelmira | 97.5% | 57 | `320.01.001` (146); `320.01.010` (106); `320.01.017` (51); `120.13.003` (45); `320.01.028` (37); `320.01.003` (36); `320.01.045` (32); `320.01.068` (30) |
    | Ürt·Brango | 99.9% | 83 | `320.04.001` (266); `320.01.185` (45); `102.02.01` (44); `320.01.003` (32); `320.01.219` (30); `102.01.01` (28); `320.03.001` (20); `320.02.004` (20) |

??? abstract "DEVIRHESAPADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 72 | `GN*** EL*** DI*** Tİ***` (44); `VE*** DI*** Tİ*** A.***` (32); `MA*** KO*** BE*** TE***` (25); `MA*** TE*** Tİ*** LT***` (24); `SE*** İT*** İH*** VE***` (22); `ZE*** MO*** İÇ*** VE***` (19); `EG*** İT*** PA*** GI***` (19); `Sp*** Ay*** Sa*** ve***` (18) |
    | Sip·V1 | 100.0% | 1 | `AB*** DT*** MO*** İN***` (1) |
    | Mezb·V3 | 100.0% | 9 | `NE*** ÖZ***` (4); `SU*** KO***` (2); `MU*** ÖN***` (2); `KA*** ER***` (2); `AH*** AÇ*** ET***` (1); `ER*** KE***` (1); `VE*** TO***` (1); `GÜ*** GR*** LT***` (1) |
    | Topt·V8 | 100.0% | 66 | `KM*** KA*** KA*** SA***` (637); `Zİ*** BA***` (135); `BU*** KA*** SA*** Tİ***` (82); `Sİ*** KA*** SA*** VE***` (81); `YA*** AM*** KA*** BO***` (66); `HA***` (53); `SA*** BO*** AM*** KA***` (38); `GL*** HI*** SA***` (25) |
    | eTic·Adım | 100.0% | 18 | `FE*** EL*** EN*** MO***` (12); `HS*** MO*** ES***` (9); `YA*** MA*** TE*** SA***` (3); `TA*** GR*** RE*** SA***` (3); `İB*** DE*** TL*** HE***` (2); `SD*** KA*** YA*** VE***` (2); `TO*** ŞA*** DO*** KA***` (2); `PL*** Kİ*** MA*** VE***` (2) |
    | Ürt·Elitra | 100.0% | 30 | `ŞA*** BE*** İS***` (27); `Çö*** Ma*** Sa*** Ti***` (25); `FE*** EL*** EN*** MO***` (21); `MU*** ÇA*** TL*** RE***` (14); `BY*** TE*** İN*** İT***` (11); `SA*** İL*** OR*** ÜR***` (10); `ME*** AH*** VE*** BO***` (10); `HA*** DO***` (9) |
    | Ürt·Zelmira | 97.5% | 59 | `LA*** OR*** ÜR***` (79); `TU*** YA*** Sİ*** LT***` (64); `HA*** AM*** ME***` (55); `PE*** AM*** KA*** OL***` (51); `AL*** MO*** MA***` (51); `KA*** MO*** VE*** ZÜ***` (45); `LA*** OR*** A.***` (39); `GÜ*** HI*** GÜ***` (36) |
    | Ürt·Brango | 99.9% | 88 | `TA*** AH*** VE*** ÇE***` (238); `TL*** HE***` (77); `ZI*** ME*** AŞ*** TL***` (77); `ZI*** ME*** AŞ*** SA***` (30); `TA*** AH*** SA*** VE***` (28); `SM*** ME*** PL*** İN***` (21); `ÖZ*** BO*** HI*** İN***` (20); `AK*** HI***` (20) |

??? abstract "BORCLUADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 10 | `VA***` (146); `YA*** KR***` (72); `VA*** BA***` (68); `Fİ*** BA***` (47); `ha***` (47); `İŞ*** TL***` (28); `HA***` (23); `AK***` (15) |
    | Sip·V1 | 100.0% | 1 | `AB*** DT*** MO*** İN***` (1) |
    | Mezb·V3 | 100.0% | 9 | `NE*** ÖZ***` (4); `SU*** KO***` (2); `MU*** ÖN***` (2); `KA*** ER***` (2); `AH*** AÇ*** ET***` (1); `ER*** KE***` (1); `VE*** TO***` (1); `GÜ*** GR*** LT***` (1) |
    | Topt·V8 | 100.0% | 122 | `EN*** AM*** GI*** İN***` (103); `Ke***` (94); `YA*** YA*** VE*** YO***` (85); `Kİ*** MO*** AN*** Şİ***` (79); `Zİ*** VA***` (52); `AS*** YA*** EV*** TE***` (50); `ME*** ME*** EN*** A.***` (46); `SA*** AM*** SA***` (44) |
    | eTic·Adım | 100.0% | 14 | `HS*** MO*** ES***` (9); `ÖZ*** MO*** TE*** HI***` (7); `İB*** DE*** TL*** HE***` (5); `TA*** MO*** VE*** ÇO***` (4); `PA*** GE*** OD*** MO***` (4); `CE*** YA*** KO*** KA***` (4); `TA*** BO*** VE*** BE***` (3); `TO*** ŞA*** DO*** KA***` (2) |
    | Ürt·Elitra | 100.0% | 50 | `TÜ*** ŞE*** MO*** DA***` (18); `ÇI*** MO*** İM*** BE***` (13); `PE*** KI*** HO*** MO***` (12); `BA*** MO*** İN*** TA***` (10); `OĞ*** MA*** VE*** MO***` (7); `ÖĞ*** HA*** MO*** PA***` (7); `GÜ*** MO*** -*** RE***` (7); `ÖZ*** BA*** HA*** MO***` (7) |
    | Ürt·Zelmira | 100.0% | 181 | `KA*** MO*** VE*** ZÜ***` (106); `GÜ*** BE*** /*** ME***` (49); `Ke*** Çe***` (42); `Sİ*** DT*** LT***` (32); `Ke***` (30); `ZA*** TE*** İN*** TA***` (27); `AK*** MO***` (27); `RA*** MO*** ÇO*** GE***` (19) |
    | Ürt·Brango | 100.0% | 415 | `BR*** ÇE*** KA*** SA***` (37); `BR*** ÇE*** KA*** LT***` (28); `MY*** ÖZ*** ME*** ÇE***` (18); `AR*** YA*** OT*** İN***` (15); `ÖZ*** ÇE*** KA*** BA***` (15); `GE*** İN*** YA*** SA***` (14); `MY*** ÖZ*** ME*** Tİ***` (13); `AH*** ÖZ***` (13) |

??? abstract "BANKAADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 10 | `VAKIFBANK  MELİKGAZİ` (146); `YAPI KREDİ` (72); `VAKIF BANK  MELİKGAZİ` (68); `FİNANS BANK` (47); `halkbank` (47); `İŞBANKASI TL` (28); `HALKBANK` (23); `AKBANK` (15) |
    | Mezb·V3 | 100.0% | 7 | `HALKBANK` (5); `DENİZBANK` (5); `İŞ BANKASI` (1); `ZİRAAT BANKASI` (1); `HALBANK` (1); `VAKIFBANK` (1); `İŞBANKASI` (1) |
    | Topt·V8 | 95.8% | 90 | `HALKBANK` (250); `ZİRAAT BANKASI` (172); `halkbank` (111); `QNB` (66); `VAKIFBANK` (57); `İŞ BANKASI` (54); `YAPI KREDİ` (48); `AKBANK` (45) |
    | eTic·Adım | 76.1% | 14 | `HALKBANK` (8); `ZİRAAT BANKASI` (7); `DENİZBANK` (5); `FİNASBANK` (2); `AKBANK` (2); `YAPIKREDİ` (2); `ZİRAAT` (2); `VAKIFBANK` (1) |
    | Ürt·Elitra | 95.2% | 20 | `HALKBANK` (46); `İŞ BANKASI` (28); `ZİRAAT` (26); `DENİZBANK` (22); `AKBANK` (13); `YAPIKREDİ` (13); `KUVEYTTÜRK` (4); `VAKIFBANK` (3) |
    | Ürt·Zelmira | 78.0% | 60 | `HALKBANK` (87); `GARANTİ` (43); `KUVEYTTÜRK` (42); `AKBANK` (37); `ZİRAAT BANKASI` (32); `FİNANSBANK` (31); `VAKIFBANK` (27); `ZİRAAT` (26) |
    | Ürt·Brango | 97.6% | 40 | `HALKBANK` (148); `ZİRAAT BANKASI` (80); `VAKIFBANK` (74); `AKBANK` (54); `FİNANSBANK AŞ` (48); `GARANTİ BBVA` (35); `FİNANSBANK` (32); `YAPIKREDİ` (32) |

??? abstract "SUBESI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 91.9% | 5 | `MELİKGAZİ` (214); `YENİ SANAYİ` (72); `ESKİ SANAYİ` (61); `sanayi sitesi` (47); `KÖŞK` (37) |
    | Mezb·V3 | 100.0% | 13 | `TURGUTLU` (2); `ALSANCAK` (2); `TOPTANCILAR` (1); `İZMİR GIDA` (1); `KULA` (1); `PINARBAŞI` (1); `DENİZBOSTANLI` (1); `LİMAN ALSANCAK` (1) |
    | Topt·V8 | 83.0% | 693 | `[7 hane]` (131); `9490` (51); `9491` (47); `0380` (42); `YENİ SANANYİ` (41); `9507` (30); `1721` (16); `KAYSERİ` (12) |
    | eTic·Adım | 76.1% | 21 | `KAYSERİ` (11); `ORTAKÖY` (3); `VAN` (2); `AKSARAY` (2); `AFŞİN` (1); `SAMSUN` (1); `KONYA` (1); `KARS` (1) |
    | Ürt·Elitra | 95.2% | 61 | `OSMANİYE` (17); `KIRŞEHİR` (14); `YOZGAT` (13); `ÇANKIRI` (10); `KIRIKKALE` (7); `TÜRKELİ/SİNOP` (6); `KAYSERİ` (6); `SEYHAN` (5) |
    | Ürt·Zelmira | 47.6% | 178 | `TOKAT` (20); `OSB` (16); `BATMAN` (13); `ORGANİZE` (9); `POSTA CADDESİ` (8); `SANAYİ` (7); `OSTİM` (7); `SARAYLAR` (7) |
    | Ürt·Brango | 97.4% | 308 | `OSB` (71); `GAZİANTEP` (49); `İSTANBUL` (24); `DİYARBAKIR` (16); `FATSA` (15); `KAZIM KARABEKİR / VAN` (15); `KAYSERİ` (13); `BALIKESİR` (13) |

??? abstract "ODEMEYERI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 0.4% | 4 | `KAYSERİ` (2); `AKSARAY` (1); `tekirdağ` (1); `KONYA` (1) |
    | eTic·Adım | 13.0% | 4 | `KAYSERİ` (3); `kayseri` (1); `ELAZIG` (1); `ANKARA` (1) |
    | Ürt·Elitra | 99.5% | 35 | `KAYSERİ` (23); `TÜRKELİ` (18); `ADANA` (15); `KIRŞEHİR` (14); `OSMANİYE` (14); `YOZGAT` (13); `ANKARA` (11); `ÇANKIRI` (10) |
    | Ürt·Zelmira | 62.1% | 90 | `KAYSERİ` (98); `DENİZLİ` (40); `BATMAN` (25); `ELAZIĞ` (19); `DÜZCE` (19); `Ş.URFA` (16); `ANKARA` (16); `TOKAT` (14) |
    | Ürt·Brango | 98.1% | 111 | `KAYSERİ` (135); `İSTANBUL` (134); `GAZİANTEP` (133); `ANKARA` (38); `ANTALYA` (27); `BALIKESİR` (22); `VAN` (21); `DİYARBAKIR` (20) |

??? abstract "PARABIRIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `TL` (469) |
    | Sip·V1 | 100.0% | 1 | `TL` (1) |
    | Mezb·V3 | 100.0% | 1 | `TL` (15) |
    | Topt·V8 | 100.0% | 1 | `TL` (1397) |
    | eTic·Adım | 100.0% | 1 | `TL` (46) |
    | Ürt·Elitra | 100.0% | 1 | `TL` (187) |
    | Ürt·Zelmira | 100.0% | 1 | `TL` (758) |
    | Ürt·Brango | 100.0% | 1 | `TL` (796) |

??? abstract "CARIKURU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 3.7% | 4 | `48` (4); `50.2282` (1); `47.3` (1); `43.9722` (1) |

??? abstract "CARIDOVIZI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Zelmira | 67.3% | 1 | `TL` (510) |
    | Ürt·Brango | 1.5% | 1 | `TL` (12) |

??? abstract "SERINO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 344 | `1000` (70); `1001` (34); `1002` (16); `1003` (7); `1004` (3); `1005` (1); `999` (1); `998` (1) |
    | Sip·V1 | 100.0% | 1 | `1` (1) |
    | Mezb·V3 | 100.0% | 10 | `10` (6); `9` (1); `8` (1); `7` (1); `6` (1); `5` (1); `4` (1); `3` (1) |
    | Topt·V8 | 100.0% | 322 | `10` (698); `Z[7 hane]` (373); `11` (190); `12` (70); `13` (27); `14` (13); `17` (3); `16` (3) |
    | eTic·Adım | 100.0% | 10 | `10` (28); `9` (2); `8` (2); `7` (2); `6` (2); `5` (2); `4` (2); `3` (2) |
    | Ürt·Elitra | 100.0% | 186 | `5` (2); `ELT-013-000/01688` (1); `ELT-013-000/01687` (1); `ELT-013-000/01686` (1); `ELT-013-000/01685` (1); `ELT-013-000/01684` (1); `ELT-013-000/01683` (1); `ELT-013-000/01682` (1) |
    | Ürt·Zelmira | 99.6% | 17 | `10` (614); `11` (61); `12` (26); `13` (13); `15` (9); `14` (8); `16` (3); `9` (3) |
    | Ürt·Brango | 100.0% | 791 | `[7 hane]` (761); `[8 hane]` (16); `11` (3); `Z[7 hane]` (2); `[7 hane]Z[7 hane]` (2); `103608` (1); `009718` (1); `003224` (1) |

??? abstract "KEFIL"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Zelmira | 0.9% | 4 | `VİZYON BEBE/M.AKİF ÇOLAK` (2); `ORHAN KEZER` (2); `İLHAN KEZER` (2); `VİZYON BEBE/M AKİF ÇOLAK` (1) |
    | Ürt·Brango | 0.1% | 1 | `BURÇAK ÇELİK KAPI BURHAN ÇAKMA` (1) |

??? abstract "BankaKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 7 | min `8` · max `1027` |
    | Topt·V8 | 13.2% | 3 | min `1` · max `10` |
    | Ürt·Elitra | 3.2% | 2 | min `65` · max `70` |
    | Ürt·Zelmira | 7.1% | 6 | min `1` · max `13` |
    | Ürt·Brango | 10.1% | 3 | min `1` · max `66` |

??? abstract "DONEMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 12 | `Ocak` (58); `Nisan` (49); `Mart` (49); `Şubat` (45); `Mayıs` (44); `Aralık` (39); `Haziran` (38); `Kasım` (35) |
    | Sip·V1 | 100.0% | 1 | `Temmuz` (1) |
    | Mezb·V3 | 100.0% | 5 | `Şubat` (5); `Nisan` (4); `Mart` (3); `Mayıs` (2); `Temmuz` (1) |
    | Topt·V8 | 100.0% | 12 | `Ocak` (138); `Mart` (130); `Aralık` (127); `Nisan` (125); `Şubat` (122); `Kasım` (117); `Haziran` (115); `Mayıs` (109) |
    | eTic·Adım | 100.0% | 12 | `Kasım` (8); `Mayıs` (6); `Aralık` (6); `Ekim` (5); `Şubat` (4); `Mart` (3); `Haziran` (3); `Ocak` (3) |
    | Ürt·Elitra | 100.0% | 12 | `Ocak` (25); `Şubat` (24); `Mart` (18); `Haziran` (16); `Mayıs` (16); `Eylül` (16); `Aralık` (14); `Temmuz` (14) |
    | Ürt·Zelmira | 100.0% | 12 | `Nisan` (74); `Haziran` (72); `Temmuz` (72); `Ağustos` (71); `Mayıs` (69); `Mart` (66); `Aralık` (62); `Ocak` (58) |
    | Ürt·Brango | 100.0% | 12 | `Mayıs` (78); `Ekim` (77); `Nisan` (75); `Mart` (71); `Şubat` (68); `Ocak` (68); `Kasım` (68); `Temmuz` (64) |

??? abstract "HESAPADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 66 | `GN*** EL*** DI*** Tİ***` (44); `VE*** DI*** Tİ*** A.***` (32); `Sp*** Ay*** Sa*** ve***` (31); `MA*** KO*** BE*** TE***` (25); `MA*** TE*** Tİ*** LT***` (24); `SE*** İT*** İH*** VE***` (22); `ZE*** MO*** İÇ*** VE***` (19); `EG*** İT*** PA*** GI***` (19) |
    | Sip·V1 | 100.0% | 1 | `AB*** DT*** MO*** İN***` (1) |
    | Mezb·V3 | 100.0% | 9 | `NE*** ÖZ***` (4); `SU*** KO***` (2); `MU*** ÖN***` (2); `KA*** ER***` (2); `AH*** AÇ*** ET***` (1); `ER*** KE***` (1); `VE*** TO***` (1); `GÜ*** GR*** LT***` (1) |
    | Topt·V8 | 100.0% | 136 | `EN*** AM*** GI*** İN***` (103); `YA*** YA*** VE*** YO***` (85); `Kİ*** MO*** AN*** Şİ***` (79); `AS*** YA*** EV*** TE***` (50); `ME*** ME*** EN*** A.***` (46); `ÖM*** ÇA***` (45); `SA*** AM*** SA***` (44); `ÖZ*** EV*** EŞ*** PA***` (40) |
    | eTic·Adım | 100.0% | 14 | `HS*** MO*** ES***` (9); `ÖZ*** MO*** TE*** HI***` (7); `İB*** DE*** TL*** HE***` (5); `TA*** MO*** VE*** ÇO***` (4); `PA*** GE*** OD*** MO***` (4); `CE*** YA*** KO*** KA***` (4); `TA*** BO*** VE*** BE***` (3); `TO*** ŞA*** DO*** KA***` (2) |
    | Ürt·Elitra | 100.0% | 48 | `TÜ*** ŞE*** MO*** DA***` (18); `BA*** MO*** İN*** TA***` (13); `ÇI*** MO*** İM*** BE***` (13); `PE*** KI*** HO*** MO***` (12); `ÖZ*** BA*** HA*** MO***` (10); `OĞ*** MA*** VE*** MO***` (7); `ÖĞ*** HA*** MO*** PA***` (7); `GÜ*** MO*** -*** RE***` (7) |
    | Ürt·Zelmira | 100.0% | 95 | `KA*** MO*** VE*** ZÜ***` (106); `GÜ*** BE*** /*** ME***` (49); `Sİ*** DT*** LT***` (48); `LA*** OR*** A.***` (39); `ZA*** TE*** İN*** TA***` (34); `AK*** MO***` (27); `PE*** AM*** KA*** OL***` (25); `MU*** DO***` (22) |
    | Ürt·Brango | 100.0% | 134 | `TA*** AH*** VE*** ÇE***` (128); `MU*** ÇE*** KA*** YE***` (54); `ÖZ*** ÇE*** KA*** SA***` (37); `MY*** ÖZ*** ME*** ÇE***` (30); `CA*** ER*** YA***` (24); `ER*** Dİ*** BA*** VA***` (22); `BU*** ÇE*** KA*** /***` (21); `UÇ*** ÇE*** KA***` (20) |

??? abstract "HESAPKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 66 | `320.00019` (44); `240` (32); `320.00007` (31); `320.00002` (25); `320.00045` (24); `320.00097` (22); `320.00135` (19); `320.00072` (19) |
    | Sip·V1 | 100.0% | 1 | `120.38.054` (1) |
    | Mezb·V3 | 100.0% | 9 | `AS00010` (4); `AS00052` (2); `AS00536` (2); `AS00036` (2); `AS00050` (1); `AS00099` (1); `AS00181` (1); `AS00176` (1) |
    | Topt·V8 | 100.0% | 136 | `332` (103); `146` (85); `061` (79); `066` (50); `011` (46); `357` (45); `112` (44); `272` (40) |
    | eTic·Adım | 100.0% | 14 | `120.38.41` (9); `120.38.1007` (7); `320.05.38` (5); `120.38.294` (4); `120.38.195` (4); `120.38.104` (4); `120.45.02` (3); `120.39.009` (2) |
    | Ürt·Elitra | 100.0% | 48 | `120.57.002` (18); `120.66.213` (13); `120.40.116` (13); `120.80.114` (12); `120.18.143` (10); `120.42.240` (7); `120.06.228` (7); `120.80.112` (7) |
    | Ürt·Zelmira | 100.0% | 95 | `120.13.003` (106); `120.20.001` (49); `120.46.001` (48); `320.01.001` (39); `120.99.020` (34); `120.72.003` (27); `320.01.010` (25); `120.01.014` (22) |
    | Ürt·Brango | 100.0% | 134 | `320.04.001` (128); `120.001.134` (37); `120.001.24` (32); `120.01.045` (24); `120.001.43` (22); `120.01.146` (22); `120.001.117` (20); `120.01.034` (20) |

??? abstract "BANKAHESAPNO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 7 | `26***` (261); `BN***` (148); `61***` (37); `12***` (23) |
    | Mezb·V3 | 6.7% | 1 | `[7 haneli numara]` (1) |
    | Topt·V8 | 88.5% | 782 | `[8 haneli numara]` (661); `[7 haneli numara]` (218); `[12 haneli numara]` (70); `[15 haneli numara]` (30); `[10 haneli numara]` (29); `[9 haneli numara]` (24); `26***` (18); `10***` (10) |
    | eTic·Adım | 2.2% | 1 | `[7 haneli numara]` (1) |
    | Ürt·Elitra | 93.6% | 73 | `TR***` (167); `5-***` (4); `1-***` (2); `tr***` (2) |
    | Ürt·Zelmira | 15.6% | 25 | `20***` (74); `10***` (19); `[8 haneli numara]` (10); `[7 haneli numara]` (7); `49***` (3); `[12 haneli numara]` (1); `,***` (1); `[16 haneli numara]` (1) |
    | Ürt·Brango | 62.1% | 223 | `[8 haneli numara]` (217); `10***` (80); `[7 haneli numara]` (71); `[10 haneli numara]` (33); `[9 haneli numara]` (26); `[11 haneli numara]` (18); `37***` (9); `55***` (9) |

??? abstract "DEVIR"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 69.7% | 1 | `1` (327) |
    | Topt·V8 | 77.5% | 1 | `1` (1082) |
    | Ürt·Elitra | 33.7% | 1 | `1` (63) |
    | Ürt·Zelmira | 90.0% | 1 | `1` (682) |
    | Ürt·Brango | 74.5% | 1 | `1` (593) |

??? abstract "DONEMNO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 47 | `2026_04` (23); `2026_06` (20); `2026_03` (19); `2026_05` (18); `2025_01` (17); `2026_12` (15); `2024_01` (15); `2026_11` (14) |
    | Sip·V1 | 100.0% | 1 | `2026_07` (1) |
    | Mezb·V3 | 100.0% | 5 | `2026_02` (5); `2026_04` (4); `2026_03` (3); `2026_05` (2); `2026_07` (1) |
    | Topt·V8 | 100.0% | 62 | `2024_04` (39); `2023_06` (38); `2022_07` (37); `2023_01` (36); `2022_09` (36); `2022_03` (35); `2022_01` (35); `2022_08` (34) |
    | eTic·Adım | 100.0% | 16 | `2026_11` (8); `2026_12` (6); `2027_02` (4); `2026_10` (4); `2027_03` (3); `2027_05` (3); `2027_01` (3); `2026_09` (3) |
    | Ürt·Elitra | 100.0% | 22 | `2026_09` (16); `2026_08` (14); `2026_06` (14); `2027_02` (13); `2026_12` (13); `2027_01` (13); `2026_07` (13); `2026_05` (12) |
    | Ürt·Zelmira | 100.0% | 99 | `2020_11` (17); `2023_04` (15); `2023_03` (15); `2023_02` (15); `2020_09` (15); `2020_08` (15); `2024_06` (14); `2023_07` (14) |
    | Ürt·Brango | 100.0% | 57 | `2026_10` (25); `2026_05` (25); `2023_09` (24); `2023_10` (24); `2026_03` (23); `2026_11` (22); `2026_06` (21); `2027_01` (20) |

??? abstract "CariKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 66 | min `2` · max `832600` |
    | Sip·V1 | 100.0% | 1 | min `1641` · max `1641` |
    | Mezb·V3 | 100.0% | 9 | min `17` · max `2544` |
    | Topt·V8 | 100.0% | 136 | min `2` · max `14838` |
    | eTic·Adım | 100.0% | 14 | min `4348` · max `5034` |
    | Ürt·Elitra | 100.0% | 48 | min `114` · max `13821` |
    | Ürt·Zelmira | 99.7% | 94 | min `1` · max `3660` |
    | Ürt·Brango | 100.0% | 134 | min `537` · max `3890` |

??? abstract "DEVIRHESAPNO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 66 | `162` (44); `345` (32); `264` (31); `317` (25); `169` (24); `255338` (22); `824286` (19); `90` (19) |
    | Sip·V1 | 100.0% | 1 | `1641` (1) |
    | Mezb·V3 | 100.0% | 9 | `17` (4); `59` (2); `2544` (2); `43` (2); `57` (1); `107` (1); `189` (1); `184` (1) |
    | Topt·V8 | 100.0% | 62 | `135` (637); `10596` (135); `3351` (82); `227` (81); `12658` (66); `10622` (53); `202` (38); `96` (25) |
    | eTic·Adım | 100.0% | 16 | `4591` (13); `4708` (9); `4770` (3); `4522` (3); `4538` (3); `4503` (2); `4512` (2); `4909` (2) |
    | Ürt·Elitra | 100.0% | 29 | `1795` (27); `410` (25); `125` (21); `65` (14); `12580` (11); `12632` (10); `1757` (10); `12603` (10) |
    | Ürt·Zelmira | 33.6% | 21 | `249` (61); `339` (46); `223` (45); `411` (24); `342` (18); `48` (17); `18` (11); `351` (6) |
    | Ürt·Brango | 99.9% | 83 | `563` (266); `3424` (45); `14` (44); `529` (32); `3702` (30); `1` (28); `555` (20); `540` (20) |

??? abstract "ISLEMKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `CK_CekCikisCH` (469) |
    | Sip·V1 | 100.0% | 1 | `CK_CekGiris` (1) |
    | Mezb·V3 | 100.0% | 1 | `CK_CekGiris` (15) |
    | Topt·V8 | 100.0% | 2 | `CK_CekGiris` (1212); `CK_CekCikisCH` (185) |
    | eTic·Adım | 100.0% | 2 | `CK_CekGiris` (36); `CK_SenetGiris` (10) |
    | Ürt·Elitra | 100.0% | 4 | `CK_CekGiris` (172); `CK_SenetGiris` (8); `CK_CekCikisCH` (6); `CK_SenetCikisCH` (1) |
    | Ürt·Zelmira | 100.0% | 3 | `CK_CekGiris` (506); `CK_SenetGiris` (156); `CK_CekCikisCH` (96) |
    | Ürt·Brango | 100.0% | 3 | `CK_CekGiris` (707); `CK_CekCikisCH` (80); `CK_SenetGiris` (9) |

??? abstract "TURKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `CK_KendiCekimiz` (469) |
    | Sip·V1 | 100.0% | 1 | `CK_MusteriCeki` (1) |
    | Mezb·V3 | 100.0% | 1 | `CK_MusteriCeki` (15) |
    | Topt·V8 | 100.0% | 2 | `CK_MusteriCeki` (1212); `CK_KendiCekimiz` (185) |
    | eTic·Adım | 100.0% | 2 | `CK_MusteriCeki` (36); `CK_MusteriSenedi` (10) |
    | Ürt·Elitra | 100.0% | 4 | `CK_MusteriCeki` (172); `CK_MusteriSenedi` (8); `CK_KendiCekimiz` (6); `CK_KendiSenedimiz` (1) |
    | Ürt·Zelmira | 100.0% | 3 | `CK_MusteriCeki` (506); `CK_MusteriSenedi` (156); `CK_KendiCekimiz` (96) |
    | Ürt·Brango | 100.0% | 3 | `CK_MusteriCeki` (707); `CK_KendiCekimiz` (80); `CK_MusteriSenedi` (9) |

??? abstract "OzelKod_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 1.6% | 1 | min `1409` · max `1409` |

??? abstract "TCNO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 0.4% | 6 | `[10 haneli numara]` (6) |
    | Ürt·Elitra | 99.5% | 58 | `[10 haneli numara]` (122); `[11 haneli numara]` (64) |
    | Ürt·Zelmira | 1.6% | 1 | `[11 haneli numara]` (12) |
    | Ürt·Brango | 97.2% | 339 | `[10 haneli numara]` (563); `[11 haneli numara]` (199); `[9 haneli numara]` (6); `[12 haneli numara]` (3); `80***` (3) |

??? abstract "TMP_Serino"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 469 | `-8540475` (1); `-8534954` (1); `-8534952` (1); `-8524175` (1); `-8524174` (1); `-8524173` (1); `-8523932` (1); `-8523931` (1) |
    | Sip·V1 | 100.0% | 1 | `-28982` (1) |
    | Mezb·V3 | 100.0% | 15 | `-15` (1); `-14` (1); `-13` (1); `-12` (1); `-11` (1); `-10` (1); `-9` (1); `-8` (1) |
    | Topt·V8 | 100.0% | 1096 | `-1108` (4); `-1107` (4); `-1106` (4); `-1105` (4); `-1098` (4); `-1094` (4); `-10` (4); `-9` (4) |
    | eTic·Adım | 100.0% | 46 | `-49860` (1); `-49859` (1); `-49858` (1); `-49857` (1); `-49856` (1); `-47010` (1); `-46878` (1); `-46875` (1) |
    | Ürt·Elitra | 100.0% | 141 | `-129` (2); `-128` (2); `-127` (2); `-126` (2); `-125` (2); `-124` (2); `-122` (2); `-121` (2) |
    | Ürt·Zelmira | 32.7% | 246 | `-5301` (2); `-5009` (2); `-6612` (1); `-6554` (1); `-6553` (1); `-6499` (1); `-6498` (1); `-6497` (1) |
    | Ürt·Brango | 100.0% | 688 | `-959` (3); `-7` (3); `-992` (2); `-922` (2); `-921` (2); `-905` (2); `-904` (2); `-903` (2) |

??? abstract "AnimsaTarih"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 114 | min `2023-11-30T00:00:00` · max `2027-09-30T00:00:00` |
    | Sip·V1 | 100.0% | 1 | min `2026-07-24T00:00:00` · max `2026-07-24T00:00:00` |
    | Mezb·V3 | 100.0% | 12 | min `2026-02-20T00:00:00` · max `2026-07-03T00:00:00` |
    | Topt·V8 | 100.0% | 612 | min `2020-04-10T00:00:00` · max `2025-11-23T00:00:00` |
    | eTic·Adım | 100.0% | 33 | min `2025-06-30T00:00:00` · max `2029-10-30T00:00:00` |
    | Ürt·Elitra | 99.5% | 57 | min `2025-03-26T00:00:00` · max `2027-07-31T00:00:00` |
    | Ürt·Zelmira | 32.7% | 124 | min `2024-02-05T00:00:00` · max `2027-07-05T00:00:00` |
    | Ürt·Brango | 100.0% | 276 | min `2022-07-05T00:00:00` · max `2027-09-30T00:00:00` |

??? abstract "AnimsaSaat"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | min `00:00:00` · max `00:00:00` |
    | Sip·V1 | 100.0% | 1 | min `00:00:00` · max `00:00:00` |
    | Mezb·V3 | 100.0% | 1 | min `00:00:00` · max `00:00:00` |
    | Topt·V8 | 100.0% | 2 | min `00:00:00` · max `09:00:00` |
    | eTic·Adım | 100.0% | 1 | min `00:00:00` · max `00:00:00` |
    | Ürt·Elitra | 99.5% | 1 | min `00:00:00` · max `00:00:00` |
    | Ürt·Zelmira | 32.7% | 1 | min `00:00:00` · max `00:00:00` |
    | Ürt·Brango | 100.0% | 1 | min `00:00:00` · max `00:00:00` |

??? abstract "CINSI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 7.0% | 2 | `Kendi Ceki` (10); `Musteri Ceki` (3) |
    | Ürt·Brango | 0.1% | 1 | `Kendi Ceki` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 469 | 2026-10-20 07:34:53 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:03:15 |
| Sip·V1 | siparis | 1 | 2026-10-13 12:28:45 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:29:52 |
| Mezb·V3 | mezbaha | 15 | 2026-11-09 16:12:15 |
| Topt·V8 | toptan | 1.397 | 2026-10-13 12:32:18 |
| eTic·Adım | eticaret | 46 | 2026-10-17 12:37:52 |
| eTic·DBMob | eticaret | 0 | 2026-06-25 12:05:18 |
| Ürt·Elitra | uretim | 187 | 2026-09-22 10:04:06 |
| Ürt·Zelmira | uretim | 758 | 2026-01-05 11:06:35 |
| Ürt·Brango | uretim | 796 | 2026-11-11 10:37:04 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/CEKKART.md`</small>

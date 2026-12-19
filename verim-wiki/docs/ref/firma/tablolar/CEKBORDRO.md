# CEKBORDRO

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

> Çek bordrosu (başlık) — bir seferde yapılan çek giriş/çıkış işlemi: müşteriden çek alma, cariye ciro, bankaya tahsile verme, iade. Satırları CEKBORDRODT; her satır bir CEKKART'ın durumunu değiştirir (kartı program açar). Başlık cariye, gerekirse kasa/bankaya kayıt yazar.

## Açıklama

## Yan etkiler

| Olay | Trigger | Etki |
|---|---|---|
| Başlık INSERT | `TGR_CEKBORDRO_After_Insert` 🟦 | CARIKART borç/alacak; `CK_CekTahsilKasa/Banka`, `CK_CekOdemeKasa/Banka` (ve senet karşılıkları) ise KASAISLEM / BANKAISLEM kaydı |
| Başlık UPDATE | `TGR_CEKBORDRO_After_Update` 🟦 | Cari, kasa/banka kayıtlarını ve BAGLIPROJEDT'yi eşitler |
| Başlık DELETE | `TGR_CEKBORDRO_After_Delete` 🟦 | Satırları, kasa/banka kayıtlarını ve proje bağını siler, cariden düşer, CEKBORDRO_DEL arşivi |
| Satır INSERT | `TGR_CEKBORDRODT_After_Insert` 🟦 | CEKKART'ı günceller (durum, devir hesabı; kartı program açar), aynı evrakın önceki hareketlerini `CanDelete = 0` yapar. Kasa/banka kaydı yalnız bordrosuz satırda (`CekBordro_FID` NULL) |
| Satır DELETE | `TGR_CEKBORDRODT_After_Delete` 🟦 | Çekin önceki bordro satırı varsa çeki o durumuna döndürür ve önceki satırı silinebilir yapar (`CanDelete = 1`); yoksa (ilk giriş) CEKKART'ı ve muhasebe hareketini (MUHHAREKET, `CK_%`) siler; CEKBORDRODT_DEL arşivi |

## Bilinen sorunlar

1. **`SP$SilmiCekBordro` hatalı:** imleç `SELECT @CekBordro_ID FROM CEKBORDRODT` ile parametrenin kendisini tablodaki satır sayısı kadar döndürür (filtre yok); her turda aynı sorguyu çalıştırıp bordro satırlarından yalnız birinin (son okunan) `CanDelete` değerini alır; tüm tabloyu boşuna dolaşır. "Bordro silinebilir mi" kontrolü yanlış/yavaş.
2. Tek satır varsayan trigger'lar (satır silme instead-of imleçle güvenli).
3. `CK_CekOdemeBanka`: `TGR_CEKBORDRO_After_Insert` banka satırının `DOVIZALACAK/TLALACAK` kolonlarına `DOVIZBORC`'u (boş → 0) yazar; `ALACAK` doğru. TL karşılığını okuyan rapor çek ödemelerini görmez ([reçete](../../../api/yazma-cek.md)).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `CekBordro_ID` 🔑 identity | int |  | Birincil anahtar. | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 2 | `SERINO` | varchar(20) | ✓ | Bordro no. | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 3 | `ISLEMTIPI` | varchar(25) | ✓ | Tür metni ('Çek Giriş', 'Çek Çıkış (Cari Hesaba)', 'Çek Çıkış (Banka Tahsil)'). | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **99.2** | **100.0** | **100.0** |
| 4 | `CariKart_FID` | int | ✓ | Cari.<br>→ [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_ | **100.0** |  | **100.0** |  | **100.0** | **98.9** | **100.0** |  | **78.9** | **100.0** | **64.8** |
| 5 | `TARIHI` | datetime | ✓ | Bordro tarihi. | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 6 | `SAAT` | time | ✓ |  | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 7 | `OZELKOD` | varchar(20) | ✓ |  | · |  | · |  | · | · | · |  | · | · | · |
| 8 | `BELGENO` | varchar(20) | ✓ |  | · |  | · |  | · | · | · |  | · | · | · |
| 9 | `CARIDOVIZI` | varchar(5) | ✓ |  | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | **100.0** | **99.5** |
| 10 | `CARIKURU` | decimal(18,6) | ✓ |  | · |  | · |  | · | · | · |  | 3.1 | · | · |
| 11 | `TOPLAMTUTAR` | decimal(18,6) | ✓ | Bordrodaki çeklerin toplamı. | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 12 | `KAYITSAYISI` | smallint | ✓ | Çek adedi. | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 13 | `ORTALAMAVADE` | datetime | ✓ | Ortalama vade. | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 14 | `BORC` | decimal(18,6) | ✓ | Cariye borç (çıkış bordrosu: ciro ettiğimiz çek cariye borç). | **100.0** |  | · |  | · | 34.5 | 38.7 |  | **60.2** | 42.3 | **54.6** |
| 15 | `ALACAK` | decimal(18,6) | ✓ | Cariye alacak (giriş bordrosu). | · |  | **100.0** |  | **100.0** | **65.5** | **61.3** |  | 39.8 | **57.7** | 45.4 |
| 16 | `DOVIZBORC` | decimal(18,6) | ✓ |  | **100.0** |  | · |  | · | 34.5 | 38.7 |  | **60.2** | 42.3 | **54.6** |
| 17 | `DOVIZALACAK` | decimal(18,6) | ✓ |  | · |  | **100.0** |  | **100.0** | **65.5** | **61.3** |  | 39.8 | **57.7** | 45.4 |
| 18 | `TLBORC` | decimal(18,6) | ✓ |  | **100.0** |  | · |  | · | 34.5 | 38.7 |  | **60.2** | 42.3 | **54.6** |
| 19 | `TLALACAK` | decimal(18,6) | ✓ |  | · |  | **100.0** |  | **100.0** | **65.5** | **61.3** |  | 39.8 | **57.7** | 45.4 |
| 20 | `PARABIRIMI` | varchar(5) | ✓ |  | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 21 | `ACIKLAMA` | varchar(100) | ✓ | Açıklama ('TAHSİLe koyuldu'). | · |  | · |  | **100.0** | 1.4 | 4.0 |  | 6.2 | · | 22.7 |
| 22 | `BankaKart_FID` | int | ✓ | Bankaya tahsile verilen bordroda banka.<br>→ [BANKAKART](../tablolar/BANKAKART.md) _(SQL kodundan)_ | · |  | · |  | · | 1.1 | · |  | 21.1 | · | 34.7 |
| 23 | `ISLEMKURU` | decimal(18,6) | ✓ |  | · |  | · |  | · | · | · |  | · | · | · |
| 24 | `HESAPADI` | varchar(75) | ✓ | Cari adı (maskeli). | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | **100.0** | **99.5** |
| 25 | `HESAPKODU` | varchar(50) | ✓ | Cari kodu. | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | **100.0** | **99.5** |
| 26 | `ISLEMKODU` | varchar(25) | ✓ | Veride: CK_CekGiris (müşteriden çek alındı), CK_CekCikisCH (cariye ciro / kendi çekimizle ödeme), CK_CekCikisBT (bankaya tahsile), CK_IadeAlinanCek, CK_IadeVerilenCek. Kodda ayrıca kasa/bankadan tahsil ve ödeme: CK_CekTahsilKasa/Banka, CK_CekOdemeKasa/Banka ve senet karşılıkları (CK_Senet…). | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 27 | `DONEMNO` | varchar(10) | ✓ | Dönem. | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 28 | `Plasiyer_FID` | int | ✓ | Plasiyer.<br>→ [PLASIYER](../tablolar/PLASIYER.md) _(SQL kodundan)_ | · |  | **100.0** |  | · | 15.1 | · |  | 18.0 | · | · |
| 29 | `SATICIADI` | varchar(30) | ✓ |  | · |  | · |  | · | · | · |  | · | · | · |
| 30 | `ONAY` | varchar(1) | ✓ |  | · |  | · |  | · | · | · |  | · | · | · |
| 31 | `KasaKart_FID` | int | ✓ | Kasaya devirde kasa.<br>→ [KASAKART](../tablolar/KASAKART.md) _(ad kuralından tahmin)_ | · |  | · |  | · | · | · |  | · | · | · |
| 32 | `OzelKod_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ | · |  | · |  | · | · | · |  | · | · | · |
| 33 | `BakiyeBorc` | decimal(18,6) | ✓ |  | · |  | · |  | · | · | · |  | · | · | · |
| 34 | `BakiyeAlacak` | decimal(18,6) | ✓ |  | · |  | · |  | · | · | · |  | · | · | · |
| 35 | `Sube_FID` | int | ✓ | → [SUBE](../tablolar/SUBE.md) _(ad kuralından tahmin)_ | · |  | · |  | · | · | · |  | · | · | · |
| 36 | `FaizTarihi` | datetime | ✓ |  | · |  | · |  | · | · | · |  | · | · | · |
| 37 | `VadeUygula` | bit | ✓ |  | · |  | · |  | · | · | · |  | · | · | · |
| 38 | `VFDekontisl_FID` | int | ✓ | → [DEKONTISL](../tablolar/DEKONTISL.md) _(ad kuralından tahmin)_ | · |  | · |  | · | · | · |  | · | · | · |
| 39 | `VadeFarki` | decimal(18,6) | ✓ |  | · |  | · |  | · | · | · |  | · | · | · |
| 40 | `Upt_Flg` | smallint | ✓ |  | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 41 | `Muhasebe` | varchar(2) | ✓ |  | · |  | · |  | · | · | · |  | · | · | · |
| 42 | `Aktarim` | bit | ✓ |  | · |  | · |  | · | · | · |  | **85.9** | · | · |
| 43 | `IndMasHiz_FID` | int | ✓ | → [INDMASHIZ](../tablolar/INDMASHIZ.md) _(ad kuralından tahmin)_ | · |  | · |  | · | · | · |  | · | · | · |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `CariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_
- `BankaKart_FID` → [BANKAKART](../tablolar/BANKAKART.md) _(SQL kodundan)_
- `Plasiyer_FID` → [PLASIYER](../tablolar/PLASIYER.md) _(SQL kodundan)_
- `KasaKart_FID` → [KASAKART](../tablolar/KASAKART.md) _(ad kuralından tahmin)_
- `OzelKod_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `Sube_FID` → [SUBE](../tablolar/SUBE.md) _(ad kuralından tahmin)_
- `VFDekontisl_FID` → [DEKONTISL](../tablolar/DEKONTISL.md) _(ad kuralından tahmin)_
- `IndMasHiz_FID` → [INDMASHIZ](../tablolar/INDMASHIZ.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (6):**

- [BAGLIPROJE](../tablolar/BAGLIPROJE.md).`CekBordro_FID`
- [BANKAISLEM](../tablolar/BANKAISLEM.md).`CekBordro_FID`
- [BANKAISLEM_DEL](../tablolar/BANKAISLEM_DEL.md).`CekBordro_FID`
- [CEKBORDRODT](../tablolar/CEKBORDRODT.md).`CekBordro_FID`
- [CEKBORDRODT_DEL](../tablolar/CEKBORDRODT_DEL.md).`CekBordro_FID`
- [KASAISLEM](../tablolar/KASAISLEM.md).`CekBordro_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["CEKBORDRO"] -->|CariKart_FID| n1["CARIKART"]
    n0["CEKBORDRO"] -->|BankaKart_FID| n2["BANKAKART"]
    n0["CEKBORDRO"] -->|Plasiyer_FID| n3["PLASIYER"]
    n0["CEKBORDRO"] -->|KasaKart_FID| n4["KASAKART"]
    n0["CEKBORDRO"] -->|OzelKod_FID| n5["OZELLIST"]
    n0["CEKBORDRO"] -->|Sube_FID| n6["SUBE"]
    n0["CEKBORDRO"] -->|VFDekontisl_FID| n7["DEKONTISL"]
    n0["CEKBORDRO"] -->|IndMasHiz_FID| n8["INDMASHIZ"]
    n9["BAGLIPROJE"] -->|CekBordro_FID| n0["CEKBORDRO"]
    n10["BANKAISLEM"] -->|CekBordro_FID| n0["CEKBORDRO"]
    n11["BANKAISLEM_DEL"] -->|CekBordro_FID| n0["CEKBORDRO"]
    n12["CEKBORDRODT"] -->|CekBordro_FID| n0["CEKBORDRO"]
    n13["CEKBORDRODT_DEL"] -->|CekBordro_FID| n0["CEKBORDRO"]
    n14["KASAISLEM"] -->|CekBordro_FID| n0["CEKBORDRO"]
    style n0 fill:#f9d71c,color:#000
    ```

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [TGR_CEKBORDRO_After_Delete](../triggerlar/TGR_CEKBORDRO_After_Delete.md) | DELETE |  |
| [TGR_CEKBORDRO_After_Insert](../triggerlar/TGR_CEKBORDRO_After_Insert.md) | INSERT |  |
| [TGR_CEKBORDRO_After_Update](../triggerlar/TGR_CEKBORDRO_After_Update.md) | UPDATE |  |

## Bu tabloyu kullanan nesneler

**Yazanlar (4):** [SP$CariKoduVeyaAdiDegistir](../prosedurler/SP$CariKoduVeyaAdiDegistir.md), [TGR_BANKAISLEM_After_Delete](../triggerlar/TGR_BANKAISLEM_After_Delete.md), [TGR_CEKBORDRO_After_Update](../triggerlar/TGR_CEKBORDRO_After_Update.md), [TGR_KASAISLEM_After_Delete](../triggerlar/TGR_KASAISLEM_After_Delete.md)

**Okuyanlar (17):** [CARIEXTR](../viewler/CARIEXTR.md), [CARIEXTR_Joinli](../viewler/CARIEXTR_Joinli.md), [CariHesapExtresi](../fonksiyonlar/CariHesapExtresi.md), [FN$CariHesapExtreOzeti](../fonksiyonlar/FN$CariHesapExtreOzeti.md), [FN$CariHesapExtresi](../fonksiyonlar/FN$CariHesapExtresi.md), [FN$CariHesapExtresi_Joinli](../fonksiyonlar/FN$CariHesapExtresi_Joinli.md), [FN$CariHesapOzeti](../fonksiyonlar/FN$CariHesapOzeti.md), [FN$GiderHareketleri](../fonksiyonlar/FN$GiderHareketleri.md), [TGR_CEKBORDRO_After_Delete](../triggerlar/TGR_CEKBORDRO_After_Delete.md), [TGR_CEKBORDRO_After_Insert](../triggerlar/TGR_CEKBORDRO_After_Insert.md), [View_BAGLIPROJEDT](../viewler/View_BAGLIPROJEDT.md), [View_CariEkstre_Web](../viewler/View_CariEkstre_Web.md), [View_CEKBORDRO](../viewler/View_CEKBORDRO.md), [View_TABLODEGKISI](../viewler/View_TABLODEGKISI.md), [View_TumHareketler](../viewler/View_TumHareketler.md), [__CariSil](../prosedurler/__CariSil.md), [__KasaKartSil](../prosedurler/__KasaKartSil.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__CEKBORDRO | CLUSTERED | ✓ | ✓ | CekBordro_ID |  |
| PK_CEKBORDRO_CariKart_FID | NONCLUSTERED |  |  | CariKart_FID,TARIHI,SAAT |  |
| primary key | NONCLUSTERED |  | ✓ | CekBordro_ID |  |
| PK__CEKBORDR__8A62CFB3403A8C7D | CLUSTERED | ✓ | ✓ | CekBordro_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "CekBordro_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 79 | min `1` · max `79` |
    | Sip·V1 | 100.0% | 1 | min `2373` · max `2373` |
    | Mezb·V3 | 100.0% | 15 | min `1` · max `15` |
    | Topt·V8 | 100.0% | 278 | min `1` · max `3294` |
    | eTic·Adım | 100.0% | 75 | min `1` · max `78` |
    | Ürt·Elitra | 100.0% | 128 | min `1` · max `139` |
    | Ürt·Zelmira | 100.0% | 52 | min `1` · max `56` |
    | Ürt·Brango | 100.0% | 216 | min `1` · max `238` |

??? abstract "SERINO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 79 | `00079` (1); `00078` (1); `00077` (1); `00076` (1); `00075` (1); `00074` (1); `00073` (1); `00072` (1) |
    | Sip·V1 | 100.0% | 1 | `00001` (1) |
    | Mezb·V3 | 100.0% | 15 | `00015` (1); `00014` (1); `00013` (1); `00012` (1); `00011` (1); `00010` (1); `00009` (1); `00008` (1) |
    | Topt·V8 | 100.0% | 181 | `00003` (5); `00002` (5); `00004` (4); `00001` (4); `00093` (2); `00092` (2); `00091` (2); `00090` (2) |
    | eTic·Adım | 100.0% | 36 | `FİS[7 hane]/00010` (3); `FİS[7 hane]/00009` (3); `FİS[7 hane]/00008` (3); `FİS[7 hane]/00007` (3); `FİS[7 hane]/00006` (3); `FİS[7 hane]/00005` (3); `FİS[7 hane]/00004` (3); `FİS[7 hane]/00003` (3) |
    | Ürt·Elitra | 100.0% | 66 | `ELT-013-00/00004` (5); `ELT-013-00/00003` (5); `ELT-013-00/00002` (5); `ELT-013-00/00001` (5); `ELT-013-00/00006` (4); `ELT-013-00/00005` (4); `ELT-013-00/00008` (3); `ELT-013-00/00007` (3) |
    | Ürt·Zelmira | 100.0% | 23 | `00004` (4); `00003` (4); `00001` (4); `00008` (3); `00007` (3); `00002` (3); `00006` (3); `00005` (3) |
    | Ürt·Brango | 100.0% | 101 | `FİS[7 hane]/00001` (10); `FİS[7 hane]/00002` (8); `FİS[7 hane]/00004` (6); `FİS[7 hane]/00003` (6); `FİS[7 hane]/00006` (5); `FİS[7 hane]/00005` (5); `FİS[7 hane]/00017` (4); `FİS[7 hane]/00016` (4) |

??? abstract "ISLEMTIPI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `Çek Çıkış (Cari Hesaba)` (79) |
    | Sip·V1 | 100.0% | 1 | `Çek Giriş` (1) |
    | Mezb·V3 | 100.0% | 1 | `Çek Giriş` (15) |
    | Topt·V8 | 100.0% | 5 | `Çek Giriş` (177); `Çek Çıkış (Cari Hesaba)` (89); `İade Alınan Çek` (5); `İade Verilen Çek` (4); `Çek Çıkış (Banka Tahsil)` (3) |
    | eTic·Adım | 100.0% | 3 | `Çek Giriş` (36); `Çek Çıkış (Cari Hesaba)` (29); `Senet Giriş` (10) |
    | Ürt·Elitra | 99.2% | 8 | `Çek Çıkış (Cari Hesaba)` (54); `Çek Giriş` (46); `Bankadan Çek Tahsil` (8); `Çek Çıkış (Banka Tahsil)` (5); `Bankadan Senet Tahsil` (5); `Senet Çıkış (Banka Tahsil` (5); `Bankadan Cek Odeme` (3); `Senet Giriş` (1) |
    | Ürt·Zelmira | 100.0% | 4 | `Çek Giriş` (22); `Çek Çıkış (Cari Hesaba)` (18); `Senet Giriş` (8); `Senet Çıkış (Cari Hesaba)` (4) |
    | Ürt·Brango | 100.0% | 13 | `Çek Çıkış (Cari Hesaba)` (68); `Çek Giriş` (60); `Bankadan Cek Odeme` (31); `Bankadan Çek Tahsil` (22); `Çek Çıkış (Banka Tahsil)` (17); `İade Alınan Çek` (6); `İade Verilen Çek` (4); `Bankadan Çek İade` (2) |

??? abstract "CariKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 40 | min `2` · max `832600` |
    | Sip·V1 | 100.0% | 1 | min `1641` · max `1641` |
    | Mezb·V3 | 100.0% | 9 | min `17` · max `2544` |
    | Topt·V8 | 98.9% | 72 | min `2` · max `14843` |
    | eTic·Adım | 100.0% | 25 | min `4348` · max `5034` |
    | Ürt·Elitra | 78.9% | 46 | min `46` · max `13821` |
    | Ürt·Zelmira | 100.0% | 28 | min `13` · max `3660` |
    | Ürt·Brango | 64.8% | 67 | min `529` · max `3890` |

??? abstract "TARIHI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 61 | min `2026-01-15T00:00:00` · max `2026-11-17T00:00:00` |
    | Sip·V1 | 100.0% | 1 | min `2026-06-16T00:00:00` · max `2026-06-16T00:00:00` |
    | Mezb·V3 | 100.0% | 11 | min `2026-01-02T00:00:00` · max `2026-02-22T00:00:00` |
    | Topt·V8 | 100.0% | 153 | min `2024-01-03T00:00:00` · max `2024-12-30T00:00:00` |
    | eTic·Adım | 100.0% | 33 | min `2026-01-13T00:00:00` · max `2026-11-04T00:00:00` |
    | Ürt·Elitra | 100.0% | 66 | min `2026-01-05T00:00:00` · max `2026-11-12T00:00:00` |
    | Ürt·Zelmira | 100.0% | 36 | min `2026-01-01T00:00:00` · max `2026-11-12T00:00:00` |
    | Ürt·Brango | 100.0% | 111 | min `2026-01-02T00:00:00` · max `2026-11-10T00:00:00` |

??? abstract "SAAT"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 79 | min `10:21:10` · max `20:09:19` |
    | Sip·V1 | 100.0% | 1 | min `15:37:57` · max `15:37:57` |
    | Mezb·V3 | 100.0% | 15 | min `09:18:36` · max `15:28:44` |
    | Topt·V8 | 100.0% | 274 | min `08:31:32` · max `19:53:09` |
    | eTic·Adım | 100.0% | 75 | min `08:31:07` · max `17:04:43` |
    | Ürt·Elitra | 100.0% | 127 | min `07:33:57` · max `18:15:10` |
    | Ürt·Zelmira | 100.0% | 52 | min `07:45:43` · max `17:18:26` |
    | Ürt·Brango | 100.0% | 216 | min `08:30:05` · max `17:57:47` |

??? abstract "CARIDOVIZI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `TL` (79) |
    | Sip·V1 | 100.0% | 1 | `TL` (1) |
    | Mezb·V3 | 100.0% | 1 | `TL` (15) |
    | Topt·V8 | 100.0% | 1 | `TL` (278) |
    | eTic·Adım | 100.0% | 1 | `TL` (75) |
    | Ürt·Elitra | 100.0% | 2 | `TL` (124); `$` (4) |
    | Ürt·Zelmira | 100.0% | 1 | `TL` (52) |
    | Ürt·Brango | 99.5% | 1 | `TL` (215) |

??? abstract "CARIKURU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 3.1% | 4 | `50.2282` (1); `48` (1); `47.3` (1); `43.9722` (1) |

??? abstract "TOPLAMTUTAR"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 45 | `300000` (6); `100000` (5); `400000` (4); `500000` (4); `900000` (4); `175000` (4); `110000` (4); `250000` (3) |
    | Sip·V1 | 100.0% | 1 | `1000` (1) |
    | Mezb·V3 | 100.0% | 10 | `100000` (3); `250000` (2); `125000` (2); `1000000` (2); `90000` (1); `300000` (1); `49600` (1); `500000` (1) |
    | Topt·V8 | 100.0% | 192 | `400000` (9); `100000` (7); `500000` (6); `300000` (6); `200000` (6); `600000` (5); `120000` (5); `110000` (4) |
    | eTic·Adım | 100.0% | 17 | `150000` (19); `100000` (13); `200000` (9); `18000` (8); `160000` (6); `230000` (2); `20000` (2); `127221` (2) |
    | Ürt·Elitra | 100.0% | 61 | `500000` (18); `200000` (7); `750000` (7); `250000` (5); `1000000` (5); `600000` (5); `150000` (4); `300000` (4) |
    | Ürt·Zelmira | 100.0% | 34 | `200000` (5); `300000` (4); `100000` (3); `80000` (2); `111275` (2); `1650000` (2); `125000` (2); `600000` (2) |
    | Ürt·Brango | 100.0% | 115 | `500000` (13); `300000` (7); `1000000` (7); `1500000` (7); `2500000` (6); `1250000` (6); `700000` (6); `5000000` (5) |

??? abstract "KAYITSAYISI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 6 | `1` (43); `2` (20); `3` (9); `4` (4); `5` (2); `6` (1) |
    | Sip·V1 | 100.0% | 1 | `1` (1) |
    | Mezb·V3 | 100.0% | 1 | `1` (15) |
    | Topt·V8 | 100.0% | 13 | `1` (178); `2` (41); `3` (24); `4` (15); `5` (5); `6` (4); `8` (3); `7` (2) |
    | eTic·Adım | 100.0% | 2 | `1` (74); `3` (1) |
    | Ürt·Elitra | 100.0% | 8 | `1` (65); `2` (27); `4` (16); `3` (10); `5` (6); `6` (2); `7` (1); `8` (1) |
    | Ürt·Zelmira | 100.0% | 8 | `1` (25); `2` (11); `3` (6); `4` (4); `6` (3); `7` (1); `8` (1); `9` (1) |
    | Ürt·Brango | 100.0% | 10 | `1` (134); `2` (40); `3` (18); `4` (7); `5` (5); `8` (4); `6` (4); `7` (2) |

??? abstract "ORTALAMAVADE"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 49 | min `2026-03-03T00:00:00` · max `2027-08-30T00:00:00` |
    | Sip·V1 | 100.0% | 1 | min `2026-07-24T00:00:00` · max `2026-07-24T00:00:00` |
    | Mezb·V3 | 100.0% | 12 | min `2026-02-20T00:00:00` · max `2026-07-03T00:00:00` |
    | Topt·V8 | 100.0% | 170 | min `2024-01-30T00:00:00` · max `2025-11-23T00:00:00` |
    | eTic·Adım | 100.0% | 34 | min `2025-06-30T00:00:00` · max `2029-10-30T00:00:00` |
    | Ürt·Elitra | 100.0% | 75 | min `2025-12-31T00:00:00` · max `2027-06-30T00:00:00` |
    | Ürt·Zelmira | 100.0% | 39 | min `2026-04-01T00:00:00` · max `2027-05-15T00:00:00` |
    | Ürt·Brango | 100.0% | 97 | min `2025-12-31T00:00:00` · max `2027-06-30T00:00:00` |

??? abstract "BORC"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 45 | `300000` (6); `100000` (5); `400000` (4); `500000` (4); `900000` (4); `175000` (4); `110000` (4); `250000` (3) |
    | Topt·V8 | 34.5% | 81 | `400000` (5); `300000` (3); `500000` (3); `1150000` (2); `700000` (2); `265000` (2); `200000` (2); `600000` (2) |
    | eTic·Adım | 38.7% | 12 | `150000` (9); `100000` (5); `200000` (4); `160000` (3); `230000` (1); `127221` (1); `198000` (1); `29400` (1) |
    | Ürt·Elitra | 60.2% | 38 | `500000` (18); `200000` (7); `1000000` (4); `750000` (4); `150000` (3); `250000` (3); `240000` (2); `100000` (2) |
    | Ürt·Zelmira | 42.3% | 20 | `1650000` (2); `600000` (2); `80000` (1); `370000` (1); `111275` (1); `1050000` (1); `125000` (1); `346500` (1) |
    | Ürt·Brango | 54.6% | 76 | `500000` (8); `2500000` (6); `5000000` (5); `3250000` (5); `1000000` (4); `300000` (3); `700000` (3); `2178000` (3) |

??? abstract "ALACAK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `1000` (1) |
    | Mezb·V3 | 100.0% | 10 | `100000` (3); `250000` (2); `125000` (2); `1000000` (2); `90000` (1); `300000` (1); `49600` (1); `500000` (1) |
    | Topt·V8 | 65.5% | 139 | `100000` (6); `120000` (5); `400000` (4); `200000` (4); `500000` (3); `250000` (3); `600000` (3); `80000` (3) |
    | eTic·Adım | 61.3% | 16 | `150000` (10); `18000` (8); `100000` (8); `200000` (5); `160000` (3); `20000` (2); `300000` (1); `230000` (1) |
    | Ürt·Elitra | 39.8% | 40 | `600000` (4); `1200000` (3); `750000` (3); `250000` (2); `900000` (2); `300000` (2); `2500000` (2); `380000` (1) |
    | Ürt·Zelmira | 57.7% | 23 | `300000` (4); `200000` (4); `100000` (2); `80000` (1); `111275` (1); `850000` (1); `125000` (1); `50000` (1) |
    | Ürt·Brango | 45.4% | 70 | `1500000` (6); `500000` (5); `300000` (4); `1250000` (4); `1000000` (3); `600000` (3); `200000` (3); `700000` (3) |

??? abstract "DOVIZBORC"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 45 | `300000` (6); `100000` (5); `400000` (4); `500000` (4); `900000` (4); `175000` (4); `110000` (4); `250000` (3) |
    | Topt·V8 | 34.5% | 81 | `400000` (5); `300000` (3); `500000` (3); `1150000` (2); `700000` (2); `265000` (2); `200000` (2); `600000` (2) |
    | eTic·Adım | 38.7% | 12 | `150000` (9); `100000` (5); `200000` (4); `160000` (3); `230000` (1); `127221` (1); `198000` (1); `29400` (1) |
    | Ürt·Elitra | 60.2% | 38 | `500000` (18); `200000` (7); `1000000` (4); `750000` (4); `150000` (3); `250000` (3); `240000` (2); `100000` (2) |
    | Ürt·Zelmira | 42.3% | 20 | `1650000` (2); `600000` (2); `80000` (1); `370000` (1); `111275` (1); `1050000` (1); `125000` (1); `346500` (1) |
    | Ürt·Brango | 54.6% | 76 | `500000` (8); `2500000` (6); `5000000` (5); `3250000` (5); `1000000` (4); `300000` (3); `700000` (3); `2178000` (3) |

??? abstract "DOVIZALACAK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `1000` (1) |
    | Mezb·V3 | 100.0% | 10 | `100000` (3); `250000` (2); `125000` (2); `1000000` (2); `90000` (1); `300000` (1); `49600` (1); `500000` (1) |
    | Topt·V8 | 65.5% | 139 | `100000` (6); `120000` (5); `400000` (4); `200000` (4); `500000` (3); `250000` (3); `600000` (3); `80000` (3) |
    | eTic·Adım | 61.3% | 16 | `150000` (10); `18000` (8); `100000` (8); `200000` (5); `160000` (3); `20000` (2); `300000` (1); `230000` (1) |
    | Ürt·Elitra | 39.8% | 40 | `600000` (4); `1200000` (3); `750000` (3); `250000` (2); `900000` (2); `300000` (2); `2500000` (2); `380000` (1) |
    | Ürt·Zelmira | 57.7% | 23 | `300000` (4); `200000` (4); `100000` (2); `80000` (1); `111275` (1); `850000` (1); `125000` (1); `50000` (1) |
    | Ürt·Brango | 45.4% | 70 | `1500000` (6); `500000` (5); `300000` (4); `1250000` (4); `1000000` (3); `600000` (3); `200000` (3); `700000` (3) |

??? abstract "TLBORC"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 45 | `300000` (6); `100000` (5); `400000` (4); `500000` (4); `900000` (4); `175000` (4); `110000` (4); `250000` (3) |
    | Topt·V8 | 34.5% | 81 | `400000` (5); `300000` (3); `500000` (3); `1150000` (2); `700000` (2); `265000` (2); `200000` (2); `600000` (2) |
    | eTic·Adım | 38.7% | 12 | `150000` (9); `100000` (5); `200000` (4); `160000` (3); `230000` (1); `127221` (1); `198000` (1); `29400` (1) |
    | Ürt·Elitra | 60.2% | 38 | `500000` (18); `200000` (7); `1000000` (4); `750000` (4); `150000` (3); `250000` (3); `240000` (2); `100000` (2) |
    | Ürt·Zelmira | 42.3% | 20 | `1650000` (2); `600000` (2); `80000` (1); `370000` (1); `111275` (1); `1050000` (1); `125000` (1); `346500` (1) |
    | Ürt·Brango | 54.6% | 76 | `500000` (8); `2500000` (6); `5000000` (5); `3250000` (5); `1000000` (4); `300000` (3); `700000` (3); `2178000` (3) |

??? abstract "TLALACAK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `1000` (1) |
    | Mezb·V3 | 100.0% | 10 | `100000` (3); `250000` (2); `125000` (2); `1000000` (2); `90000` (1); `300000` (1); `49600` (1); `500000` (1) |
    | Topt·V8 | 65.5% | 139 | `100000` (6); `120000` (5); `400000` (4); `200000` (4); `500000` (3); `250000` (3); `600000` (3); `80000` (3) |
    | eTic·Adım | 61.3% | 16 | `150000` (10); `18000` (8); `100000` (8); `200000` (5); `160000` (3); `20000` (2); `300000` (1); `230000` (1) |
    | Ürt·Elitra | 39.8% | 40 | `600000` (4); `1200000` (3); `750000` (3); `250000` (2); `900000` (2); `300000` (2); `2500000` (2); `380000` (1) |
    | Ürt·Zelmira | 57.7% | 23 | `300000` (4); `200000` (4); `100000` (2); `80000` (1); `111275` (1); `850000` (1); `125000` (1); `50000` (1) |
    | Ürt·Brango | 45.4% | 70 | `1500000` (6); `500000` (5); `300000` (4); `1250000` (4); `1000000` (3); `600000` (3); `200000` (3); `700000` (3) |

??? abstract "PARABIRIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `TL` (79) |
    | Sip·V1 | 100.0% | 1 | `TL` (1) |
    | Mezb·V3 | 100.0% | 1 | `TL` (15) |
    | Topt·V8 | 100.0% | 1 | `TL` (278) |
    | eTic·Adım | 100.0% | 1 | `TL` (75) |
    | Ürt·Elitra | 100.0% | 1 | `TL` (128) |
    | Ürt·Zelmira | 100.0% | 1 | `TL` (52) |
    | Ürt·Brango | 100.0% | 1 | `TL` (216) |

??? abstract "ACIKLAMA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Mezb·V3 | 100.0% | 14 | `[7 hane] NL ÇEK; 28/02/2026 VADE; HALKBANK` (2); `HALKBANK ÇEKNO;[7 hane] VADE;20.02.2026 ALSANCAK ŞUBE` (2); `[7 hane] NL ÇEK; 15/04/2026 VADE; HALKBANK` (1); `[7 hane] NL ÇEK; 01/05/2026 VADE; DENİZBANK` (1); `[7 hane] NL ÇEK; 25/04/2026 VADE; DENİZBANK` (1); `[7 hane] NL ÇEK; 03/07/2026 VADE; İŞ BANKASI` (1); `66186 NL ÇEK; 24/04/2026 VADELİ ÇEK; ZİRAAT BANKASI / SPOR K…` (1); `VAKIFBANK ÇEK NO;[7 hane] VADE;29/04/2026 LİMAN ALSANCAK ŞUBE` (1) |
    | Topt·V8 | 1.4% | 4 | `mrn` (1); `türkiye finans tahsil edildi ziraat hesaba yatırıldı` (1); `tuna` (1); `TAHSİLe koyuldu` (1) |
    | eTic·Adım | 4.0% | 2 | `ÇEK ÇIKIŞI` (2); `ALINAN  ÇEK` (1) |
    | Ürt·Elitra | 6.2% | 8 | `44.000 $ KARŞILIĞI` (1); `g.r` (1); `2026-1 %15 iskonto 1843 bağlantı` (1); `2026-1 %15 iskonto` (1); `2026-1 liste` (1); `18.07.26 vadeli çek g.r olacak metin abiye verildi` (1); `GR` (1); `öz özcan çeki gr. olduğu için o aktarılmadı,galeri gök manue…` (1) |
    | Ürt·Brango | 22.7% | 46 | `RİTAJ DOOR DAN ALINAN` (2); `ÖZKUZEY ÇELİK KAPI DAN ALINAN` (2); `ERKAL MAKİNAYA VERİLEN` (2); `TAHİRBEYOĞLUNA VERİLEN` (1); `my özkılıça emanet verildi` (1); `YAVUZCA YAPI İNŞAAT DAN ALINAN` (1); `MBM ENERJİ DEN ALINAN` (1); `HALDIZ ARNAVUTKÖY ŞANTİYESİ İÇİN ALINAN` (1) |

??? abstract "BankaKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 1.1% | 1 | min `4` · max `4` |
    | Ürt·Elitra | 21.1% | 3 | min `60` · max `70` |
    | Ürt·Brango | 34.7% | 6 | min `1` · max `117` |

??? abstract "HESAPADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 40 | `OR*** OR*** GI*** TE***` (7); `UL*** EL*** TE*** SA***` (6); `De*** Gı*** Ld*** Şt***` (5); `Sp*** Ay*** Sa*** ve***` (4); `GN*** EL*** DI*** Tİ***` (4); `CA*** BE*** AH*** BE***` (3); `GÜ*** GE*** OD*** MO***` (3); `VE*** DI*** Tİ*** A.***` (3) |
    | Sip·V1 | 100.0% | 1 | `AB*** DT*** MO*** İN***` (1) |
    | Mezb·V3 | 100.0% | 9 | `NE*** ÖZ***` (4); `SU*** KO***` (2); `MU*** ÖN***` (2); `KA*** ER***` (2); `AH*** AÇ*** ET***` (1); `ER*** KE***` (1); `VE*** TO***` (1); `GÜ*** GR*** LT***` (1) |
    | Topt·V8 | 100.0% | 73 | `EN*** AM*** GI*** İN***` (15); `Zİ*** BA***` (15); `Kİ*** MO*** AN*** Şİ***` (13); `AS*** MO*** SA*** LT***` (12); `ÖZ*** EV*** EŞ*** PA***` (12); `AS*** YA*** EV*** TE***` (12); `ME*** ME*** EN*** A.***` (12); `KM*** KA*** KA*** SA***` (10) |
    | eTic·Adım | 100.0% | 25 | `FE*** EL*** EN*** MO***` (11); `HS*** MO*** ES***` (9); `ÖZ*** MO*** TE*** HI***` (7); `İB*** DE*** TL*** HE***` (5); `TA*** MO*** VE*** ÇO***` (4); `PA*** GE*** OD*** MO***` (4); `CE*** YA*** KO*** KA***` (4); `YA*** MA*** TE*** SA***` (3) |
    | Ürt·Elitra | 100.0% | 49 | `MU*** ÇA*** TL*** RE***` (15); `Zİ*** G.***` (10); `Çö*** Ma*** Sa*** Ti***` (6); `FE*** EL*** EN*** MO***` (6); `ŞA*** BE*** İS***` (5); `BY*** TE*** İN*** İT***` (5); `GÖ*** İH*** MA*** GI***` (5); `ÖĞ*** HA*** MO*** PA***` (5) |
    | Ürt·Zelmira | 100.0% | 28 | `PE*** AM*** KA*** OL***` (6); `TU*** YA*** Sİ*** LT***` (5); `LA*** OR*** A.***` (4); `Sİ*** DT*** LT***` (3); `RA*** MO*** ÇO*** GE***` (3); `AH*** YI***` (3); `UK*** HO*** CO*** /***` (3); `KA*** MO*** VE*** ZÜ***` (3) |
    | Ürt·Brango | 99.5% | 71 | `TL*** HE***` (59); `TA*** AH*** VE*** ÇE***` (37); `KR*** KA*** HE***` (8); `AH*** ÜN*** HI*** MA***` (6); `İŞ*** TL*** HE***` (6); `ÖZ*** ÇE*** KA*** SA***` (4); `BA*** HI*** SA*** Tİ***` (3); `Rİ*** TL*** HE***` (3) |

??? abstract "HESAPKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 40 | `320.00057` (7); `320.00021` (6); `320.00032` (5); `320.00007` (4); `320.00019` (4); `M00003` (3); `TP25713` (3); `240` (3) |
    | Sip·V1 | 100.0% | 1 | `120.38.054` (1) |
    | Mezb·V3 | 100.0% | 9 | `AS00010` (4); `AS00052` (2); `AS00536` (2); `AS00036` (2); `AS00050` (1); `AS00099` (1); `AS00181` (1); `AS00176` (1) |
    | Topt·V8 | 100.0% | 74 | `332` (15); `601` (15); `061` (13); `620` (12); `272` (12); `066` (12); `011` (12); `058` (10) |
    | eTic·Adım | 100.0% | 25 | `320.38.1231` (11); `120.38.41` (9); `120.38.1007` (7); `320.05.38` (5); `120.38.294` (4); `120.38.195` (4); `120.38.104` (4); `320.037.90` (3) |
    | Ürt·Elitra | 100.0% | 49 | `1-5004` (15); `2-5011` (10); `320.38.122` (6); `320.38.07` (6); `320.38.193` (5); `320.16.149` (5); `320.38.403` (5); `120.06.228` (5) |
    | Ürt·Zelmira | 100.0% | 28 | `320.01.010` (6); `320.99.039` (5); `320.01.001` (4); `120.46.001` (3); `120.16.013` (3); `120.46.005` (3); `120.38.045` (3); `120.13.003` (3) |
    | Ürt·Brango | 99.5% | 73 | `320.04.001` (37); `102.02.01` (31); `102.01.01` (26); `102.02.02` (8); `320.02.001` (6); `102.04.01` (6); `120.001.134` (4); `320.02.110` (3) |

??? abstract "ISLEMKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `CK_CekCikisCH` (79) |
    | Sip·V1 | 100.0% | 1 | `CK_CekGiris` (1) |
    | Mezb·V3 | 100.0% | 1 | `CK_CekGiris` (15) |
    | Topt·V8 | 100.0% | 5 | `CK_CekGiris` (177); `CK_CekCikisCH` (89); `CK_IadeAlinanCek` (5); `CK_IadeVerilenCek` (4); `CK_CekCikisBT` (3) |
    | eTic·Adım | 100.0% | 3 | `CK_CekGiris` (36); `CK_CekCikisCH` (29); `CK_SenetGiris` (10) |
    | Ürt·Elitra | 100.0% | 8 | `CK_CekCikisCH` (54); `CK_CekGiris` (46); `CK_CekTahsilBanka` (8); `CK_CekCikisBT` (5); `CK_SenetTahsilBanka` (5); `CK_SenetCikisBT` (5); `CK_CekOdemeBanka` (4); `CK_SenetGiris` (1) |
    | Ürt·Zelmira | 100.0% | 4 | `CK_CekGiris` (22); `CK_CekCikisCH` (18); `CK_SenetGiris` (8); `CK_SenetCikisCH` (4) |
    | Ürt·Brango | 100.0% | 13 | `CK_CekCikisCH` (68); `CK_CekGiris` (60); `CK_CekOdemeBanka` (31); `CK_CekTahsilBanka` (22); `CK_CekCikisBT` (17); `CK_IadeAlinanCek` (6); `CK_IadeVerilenCek` (4); `CK_BankadanCekIade` (2) |

??? abstract "DONEMNO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 11 | `2026_04` (14); `2026_10` (9); `2026_08` (8); `2026_03` (8); `2026_07` (7); `2026_06` (7); `2026_02` (7); `2026_01` (7) |
    | Sip·V1 | 100.0% | 1 | `2026_06` (1) |
    | Mezb·V3 | 100.0% | 2 | `2026_02` (9); `2026_01` (6) |
    | Topt·V8 | 100.0% | 12 | `2024_01` (32); `2024_09` (28); `2024_03` (27); `2024_05` (26); `2024_02` (26); `2024_11` (25); `2024_06` (22); `2024_10` (20) |
    | eTic·Adım | 100.0% | 9 | `2026_09` (23); `2026_05` (9); `2026_11` (8); `2026_07` (8); `2026_06` (7); `2026_08` (6); `2026_02` (6); `2026_04` (5) |
    | Ürt·Elitra | 100.0% | 11 | `2026_07` (23); `2026_01` (17); `2026_09` (14); `2026_04` (14); `2026_10` (13); `2026_06` (11); `2026_08` (10); `2026_03` (9) |
    | Ürt·Zelmira | 100.0% | 9 | `2026_04` (10); `2026_08` (8); `2026_11` (7); `2026_10` (6); `2026_09` (6); `2026_05` (4); `2026_03` (4); `2026_01` (4) |
    | Ürt·Brango | 100.0% | 11 | `2026_06` (35); `2026_03` (26); `2026_09` (23); `2026_07` (23); `2026_05` (23); `2026_02` (22); `2026_04` (16); `2026_01` (14) |

??? abstract "Plasiyer_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | min `18` · max `18` |
    | Topt·V8 | 15.1% | 2 | min `1` · max `2` |
    | Ürt·Elitra | 18.0% | 3 | min `1` · max `5` |

??? abstract "Upt_Flg"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `1` (79) |
    | Sip·V1 | 100.0% | 1 | `1` (1) |
    | Mezb·V3 | 100.0% | 1 | `1` (15) |
    | Topt·V8 | 100.0% | 1 | `1` (278) |
    | eTic·Adım | 100.0% | 1 | `1` (75) |
    | Ürt·Elitra | 100.0% | 1 | `1` (128) |
    | Ürt·Zelmira | 100.0% | 1 | `1` (52) |
    | Ürt·Brango | 100.0% | 1 | `1` (216) |

??? abstract "Aktarim"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 85.9% | 1 | `1` (110) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 79 | 2026-10-20 07:35:17 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:03:35 |
| Sip·V1 | siparis | 1 | 2026-10-13 12:29:09 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:30:00 |
| Mezb·V3 | mezbaha | 15 | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | 278 | 2026-10-13 12:32:39 |
| eTic·Adım | eticaret | 75 | 2026-10-17 12:38:09 |
| eTic·DBMob | eticaret | 0 | 2026-08-24 14:51:53 |
| Ürt·Elitra | uretim | 128 | 2026-09-22 10:05:27 |
| Ürt·Zelmira | uretim | 52 | 2026-03-30 09:30:38 |
| Ürt·Brango | uretim | 216 | 2026-11-11 10:37:18 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/CEKBORDRO.md`</small>

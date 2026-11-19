# FIYAT

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Fiyat listesi satırları — stok × fiyat grubu × birim (ve isteğe bağlı cari / cari grubu / stok grubu) için birim fiyat, indirim/zam yüzdesi ve geçerlilik tarihleri; fiyatlar FN$FiyatGetir ile çözülür.

## Açıklama

## Fiyat nasıl çözülür

Uygulamalar fiyatı doğrudan bu tablodan değil **`FN$FiyatGetir(@stok, @cari, @birim, @fiyatGrubu, @olmayanBirimFiyatiniUret)`** ile alır. Öncelik sırası için [FN$FiyatGetir](../fonksiyonlar/FN$FiyatGetir.md).

## Yan etkiler

| Olay | Trigger | Etki |
|---|---|---|
| UPDATE | `TGR_FIYAT_After_Update` | Stok bir takımın bileşeniyse TAKIMURUN fiyatlarını günceller; fiyat/zam/indirim değiştiyse `FIYAT_UPT`'e eski değeri yazar (fiyat geçmişi) |
| UPDATE | `__FIYAT_Update` | Stok web/pazar yerinde aktifse kanal başına `__AKTARIM` işi (fiyat güncelleme) |
| INSERT/UPDATE/DELETE | `__FIYAT_*_fiyatModuluicin` (Altıntabak, V2) | Cari WebCarisi ise `__AKTARIM`'a 'proticaret' (B2B) işi |
| DELETE | `TGR_FIYAT_InsteadOf_Delete` + `TGR_Fiyat_After_Delete` | Siler, `FIYAT_DEL`'e arşivler, rpr_DELETEDRECORDS |

## Fiyat geçmişi

`FIYAT_UPT` (değişiklik öncesi değerler) ve `FIYAT_DEL` (silinenler) birlikte bir fiyatın geçmişini verir.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `Fiyat_ID` 🔑 identity | int |  | Birincil anahtar. | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |  |
| 2 | `Fiyat_FID` | int | ✓ | → [FIYAT](../tablolar/FIYAT.md) _(ad kuralından tahmin)_ | · | · | · | · | · | · | · | · | · | · |  |
| 3 | `FiyatGrubu_FID` | int | ✓ | Fiyat listesi → FIYATGRUBU (Satış Fiyatı, Alış Fiyatı, Trendyol Fiyatı…).<br>→ [FIYATGRUBU](../tablolar/FIYATGRUBU.md) _(ad kuralından tahmin)_ | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **90.9** |  |
| 4 | `StokKart_FID` | int | ✓ | Stok → STOKKART.<br>→ [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **66.7** | **100.0** | **93.2** | **90.9** |  |
| 5 | `StokGrubu_FID` | int | ✓ | Stok grubuna toplu fiyat/indirim → OZELLIST.<br>→ [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ | · | · | · | · | · | · | · | · | · | · |  |
| 6 | `CariKart_FID` | int | ✓ | Cariye özel fiyat → CARIKART.<br>**toptan:** %98 dolu — **müşteriye özel fiyat listesi** ağırlıklı.<br>→ [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_ | · | 2.4 | 0.1 | · | 3.1 | **97.9** | · | · | 1.8 | 9.1 |  |
| 7 | `CariGrubu_FID` | int | ✓ | Cari grubuna özel fiyat → OZELLIST.<br>→ [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ | · | 1.6 | · | · | · | · | · | · | · | · |  |
| 8 | `IndMasHiz_FID` | int | ✓ | İndirim/masraf/hizmet kartı fiyatı → INDMASHIZ.<br>→ [INDMASHIZ](../tablolar/INDMASHIZ.md) _(ad kuralından tahmin)_ | · | · | · | · | · | · | · | · | · | · |  |
| 9 | `IndMasHizGrubu` | varchar(20) | ✓ |  | · | · | · | · | · | · | · | · | · | · |  |
| 10 | `Birimi` | varchar(10) | ✓ | Fiyatın birimi (Adet, Kg, Koli…). | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **98.4** | **90.9** |  |
| 11 | `ParaBirimi` | varchar(5) | ✓ | Para birimi. | **99.9** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **99.0** | **90.9** |  |
| 12 | `BirimFiyati` | decimal(18,6) | ✓ | Birim fiyat. NULL ise satır bir **indirim** satırıdır (IndirimYuzde kullanılır). | **91.9** | **100.0** | **99.9** | **61.0** | **100.0** | **100.0** | **100.0** | **95.9** | 37.5 | **90.9** |  |
| 13 | `BaslangicTarihi` | datetime | ✓ | Geçerlilik başlangıcı. | · | · | · | · | · | · | · | · | · | · |  |
| 14 | `BitisTarihi` | datetime | ✓ | Geçerlilik bitişi. | · | · | · | · | · | · | · | · | · | · |  |
| 15 | `IndirimYuzde` | decimal(6,3) | ✓ | İndirim yüzdesi.<br>**restoran:** 100 = ikram ürünü fiyatı. | · | 2.4 | 0.1 | · | · | 14.5 | · | · | 1.4 | · |  |
| 16 | `ZamYuzde` | decimal(6,3) | ✓ | Zam yüzdesi. | · | · | · | · | · | · | · | · | · | · |  |
| 17 | `KampanyaKodu` | varchar(20) | ✓ | Kampanya kodu. | · | · | · | · | · | · | · | · | · | · |  |
| 18 | `KdvDurumKodu` | varchar(20) | ✓ | 'Kdv_Dahil' / 'Kdv_Haric'. | **98.8** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **95.8** | **100.0** | **100.0** |  |
| 19 | `KdvDurumu` | varchar(20) | ✓ | Ad yanıltıcı — pratikte **fiyat etiketi/listesi adı** olarak kullanılıyor.<br>**eticaret:** 'Trendyol Fiyatı', 'Hepsiburada Fiyatı', 'Piyasa Fiyati'.<br>**restoran:** 'Satış Fiyatı', 'Alış Fiyatı', 'Nakit Satış', 'Vade'.<br>**siparis:** 'PEŞİN FİYAT', 'PERAKENDE', 'ÇEK'. | 40.2 | 8.7 | 1.0 | **99.5** | · | 0.3 | · | 30.8 | **79.2** | · |  |
| 20 | `IsDefault` | bit | ✓ | Varsayılan fiyat. | · | · | · | · | · | · | · | · | · | · |  |
| 21 | `Yuvarlama` | smallint | ✓ |  | · | · | · | · | · | · | · | · | · | · |  |
| 22 | `FiyatTurKodu` | varchar(20) | ✓ | 'Satis_Fiyati' / 'Alis_Fiyati'. | **98.7** | **100.0** | **99.9** | **100.0** | **100.0** | **100.0** | **100.0** | **95.8** | **100.0** | **90.9** |  |
| 23 | `Upt_Flg` | smallint | ✓ | Aktarım bayrağı (1, 2; -1 görülüyor — doğrulanacak). | **97.4** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **96.3** | **100.0** | **100.0** |  |
| 24 | `BirimTanim_FID` | int | ✓ | Birim seti → BIRIMTANIM.<br>→ [BIRIMTANIM](../tablolar/BIRIMTANIM.md) _(SQL kodundan)_ | **99.1** | **100.0** | **99.9** | **100.0** | **96.9** | **100.0** | **100.0** | **100.0** | **98.1** | **90.9** |  |
| 25 | `BirimTanimDT_FID` | int | ✓ | Birim → BIRIMTANIMDT.<br>→ [BIRIMTANIMDT](../tablolar/BIRIMTANIMDT.md) _(SQL kodundan)_ | **98.7** | 11.0 | **100.0** | **100.0** | **96.9** | **100.0** | **100.0** | **100.0** | **98.2** | **90.9** |  |
| 26 | `_Fiyat` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · |  |
| 27 | `AnaBirimCarpani` | decimal(18,6) | ✓ | Birimin ana birime çarpanı (BIRIMCARPAN trigger'ı günceller). | **97.4** | 11.0 | **100.0** | **100.0** | **96.9** | **100.0** | **100.0** | **100.0** | **98.2** | **90.9** |  |
| 28 | `FiyatGrubuSiraNo` | smallint | ✓ | FIYATGRUBU.SiraNo'nun kopyası (TGR_FiyatGrubu_After_Update eşitler). | **97.9** | 11.0 | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **95.8** | **88.9** | · |  |
| 29 | `ListeFiyati` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | · |  |
| 30 | `DegismeZamani` | datetime | ✓ | Son değişiklik zamanı (varsayılan GETDATE()). | **84.8** | **92.1** | **99.0** | 0.5 | **100.0** | **99.7** | **66.7** | **76.2** | 18.7 | **100.0** |  |
| 31 | `AutoCreated` | bit | ✓ | Takım ürün için otomatik oluşturulmuş fiyat (TAKIMURUN trigger'ı yazar/siler). | · | · | · | · | · | · | · | · | · | · |  |
| 32 | `SatirVerNo` | timestamp | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 33 | `BARKODU` | varchar(30) | ✓ | Barkoda özel fiyat (seyrek). | · | · | 0.1 | · | · | · | · | 0.7 | · | · |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Fiyat_FID` → [FIYAT](../tablolar/FIYAT.md) _(ad kuralından tahmin)_
- `FiyatGrubu_FID` → [FIYATGRUBU](../tablolar/FIYATGRUBU.md) _(ad kuralından tahmin)_
- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_
- `StokGrubu_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `CariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_
- `CariGrubu_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `IndMasHiz_FID` → [INDMASHIZ](../tablolar/INDMASHIZ.md) _(ad kuralından tahmin)_
- `BirimTanim_FID` → [BIRIMTANIM](../tablolar/BIRIMTANIM.md) _(SQL kodundan)_
- `BirimTanimDT_FID` → [BIRIMTANIMDT](../tablolar/BIRIMTANIMDT.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (5):**

- [FIYAT_DEL](../tablolar/FIYAT_DEL.md).`Fiyat_FID`
- [FIYAT_UPT](../tablolar/FIYAT_UPT.md).`Fiyat_FID`
- [YENIFIYAT](../tablolar/YENIFIYAT.md).`FiyatFiyat_FID`
- [__HBUrunFiyat](../tablolar/__HBUrunFiyat.md).`RakipFiyat_FID`
- [__TRUrunFiyat](../tablolar/__TRUrunFiyat.md).`RakipFiyat_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["FIYAT"] -->|Fiyat_FID| n0["FIYAT"]
    n0["FIYAT"] -->|FiyatGrubu_FID| n1["FIYATGRUBU"]
    n0["FIYAT"] -->|StokKart_FID| n2["STOKKART"]
    n0["FIYAT"] -->|StokGrubu_FID| n3["OZELLIST"]
    n0["FIYAT"] -->|CariKart_FID| n4["CARIKART"]
    n0["FIYAT"] -->|CariGrubu_FID| n3["OZELLIST"]
    n0["FIYAT"] -->|IndMasHiz_FID| n5["INDMASHIZ"]
    n0["FIYAT"] -->|BirimTanim_FID| n6["BIRIMTANIM"]
    n0["FIYAT"] -->|BirimTanimDT_FID| n7["BIRIMTANIMDT"]
    n8["__HBUrunFiyat"] -->|RakipFiyat_FID| n0["FIYAT"]
    n9["__TRUrunFiyat"] -->|RakipFiyat_FID| n0["FIYAT"]
    n10["FIYAT_DEL"] -->|Fiyat_FID| n0["FIYAT"]
    n11["FIYAT_UPT"] -->|Fiyat_FID| n0["FIYAT"]
    n12["YENIFIYAT"] -->|FiyatFiyat_FID| n0["FIYAT"]
    style n0 fill:#f9d71c,color:#000
    ```

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [TGR_Fiyat_After_Delete](../triggerlar/TGR_Fiyat_After_Delete.md) | DELETE |  |
| [TGR_FIYAT_After_Update](../triggerlar/TGR_FIYAT_After_Update.md) | UPDATE |  |
| [TGR_FIYAT_InsteadOf_Delete](../triggerlar/TGR_FIYAT_InsteadOf_Delete.md) | DELETE | ✓ |
| [__FIYAT_Delete_fiyatModuluicin](../triggerlar/__FIYAT_Delete_fiyatModuluicin.md) | DELETE |  |
| [__FIYAT_Insert_fiyatModuluicin](../triggerlar/__FIYAT_Insert_fiyatModuluicin.md) | INSERT |  |
| [__FIYAT_Update](../triggerlar/__FIYAT_Update.md) | UPDATE |  |
| [__FIYAT_Update_fiyatModuluicin](../triggerlar/__FIYAT_Update_fiyatModuluicin.md) | UPDATE |  |

## Yerel geliştirmenin (`__`) bu çekirdek tabloya dokunduğu yerler

<small>Bu tablo Verim çekirdeğine ait; aşağıdaki `__` nesneleri sonradan eklenmiştir ve tablonun davranışını değiştirir.</small>

- **Tabloya eklenmiş `__` trigger'lar (4):** [__FIYAT_Delete_fiyatModuluicin](../triggerlar/__FIYAT_Delete_fiyatModuluicin.md), [__FIYAT_Insert_fiyatModuluicin](../triggerlar/__FIYAT_Insert_fiyatModuluicin.md), [__FIYAT_Update](../triggerlar/__FIYAT_Update.md), [__FIYAT_Update_fiyatModuluicin](../triggerlar/__FIYAT_Update_fiyatModuluicin.md)
- **Tabloya yazan `__` SP/fonksiyonlar (1):** [__TopluFiyatGuncelleme](../prosedurler/__TopluFiyatGuncelleme.md)

## Bu tabloyu kullanan nesneler

**Yazanlar (10):** [TGR_BIRIMCARPAN_After_Insert](../triggerlar/TGR_BIRIMCARPAN_After_Insert.md), [TGR_BIRIMCARPAN_After_Update](../triggerlar/TGR_BIRIMCARPAN_After_Update.md), [TGR_CARIKART_After_Delete](../triggerlar/TGR_CARIKART_After_Delete.md), [TGR_FiyatGrubu_After_Update](../triggerlar/TGR_FiyatGrubu_After_Update.md), [TGR_FIYAT_InsteadOf_Delete](../triggerlar/TGR_FIYAT_InsteadOf_Delete.md), [TGR_STOKKART_InsteadOf_Delete](../triggerlar/TGR_STOKKART_InsteadOf_Delete.md), [TGR_TAKIMURUN_After_Delete](../triggerlar/TGR_TAKIMURUN_After_Delete.md), [TGR_TAKIMURUN_After_Insert&Update](../triggerlar/TGR_TAKIMURUN_After_Insert_Update.md), [TGR_TAKIMURUN_After_InsertUpdate](../triggerlar/TGR_TAKIMURUN_After_InsertUpdate.md), [__TopluFiyatGuncelleme](../prosedurler/__TopluFiyatGuncelleme.md)

**Okuyanlar (36):** [FN$FiyatGetir](../fonksiyonlar/FN$FiyatGetir.md), [FN$FiyatListele](../fonksiyonlar/FN$FiyatListele.md), [FN$YeniFiyatGetir](../fonksiyonlar/FN$YeniFiyatGetir.md), [Perkon_FiyatGor](../viewler/Perkon_FiyatGor.md), [Perkon_FiyatGor2](../viewler/Perkon_FiyatGor2.md), [View_BasitFiyatliAltStokluStokListesi](../viewler/View_BasitFiyatliAltStokluStokListesi.md), [View_BasitFiyatliStokListesi](../viewler/View_BasitFiyatliStokListesi.md), [View_FIYAT](../viewler/View_FIYAT.md), [View_Fiyat_4Web](../viewler/View_Fiyat_4Web.md), [View_RTLSTOKLIST](../viewler/View_RTLSTOKLIST.md), [View_STOKKART](../viewler/View_STOKKART.md), [__AKAKCE](../viewler/__AKAKCE.md), [__BarkodFiyatOlustur](../prosedurler/__BarkodFiyatOlustur.md), [__fiyatDonustur](../prosedurler/__fiyatDonustur.md), [__GeraPOSKategoriyeGoreStoklariGetir](../prosedurler/__GeraPOSKategoriyeGoreStoklariGetir.md), [__GeraPOSStokGetir](../prosedurler/__GeraPOSStokGetir.md), [__GeraPOSStokGetirAlisFiyati](../prosedurler/__GeraPOSStokGetirAlisFiyati.md), [__GETIRCARSI](../viewler/__GETIRCARSI.md), [__GG](../viewler/__GG.md), [__HB](../viewler/__HB.md), [__IDEFIX](../viewler/__IDEFIX.md), [__maliyetAl](../prosedurler/__maliyetAl.md), [__MaliyetHesapla](../prosedurler/__MaliyetHesapla.md), [__MODANISA](../viewler/__MODANISA.md), [__N11](../viewler/__N11.md), [__PiyasaDurumAnalizi](../prosedurler/__PiyasaDurumAnalizi.md), [__ProductUnits](../viewler/__ProductUnits.md), [__ProductUnits_FytBrmLst](../viewler/__ProductUnits_FytBrmLst.md), [__PZRM](../viewler/__PZRM.md), [__SEFAMERVE](../viewler/__SEFAMERVE.md), [__TakimStoklariniGetir](../prosedurler/__TakimStoklariniGetir.md), [__TICIMAX](../viewler/__TICIMAX.md), [__TICIMAXALTSTOK](../viewler/__TICIMAXALTSTOK.md), [__TopluBarkodFiyatiListesi](../prosedurler/__TopluBarkodFiyatiListesi.md), [__TY](../viewler/__TY.md), [__WOO](../viewler/__WOO.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_FIYAT | CLUSTERED | ✓ | ✓ | Fiyat_ID |  |
| PK_FIYAT_CariKart_FID | NONCLUSTERED |  |  | CariKart_FID,StokGrubu_FID,FiyatGrubu_FID | Birimi,ParaBirimi,BirimFiyati,KampanyaKodu,FiyatTurKodu |
| PK_FIYAT_StokKart_FID | NONCLUSTERED |  |  | StokKart_FID,FiyatGrubu_FID | Birimi,ParaBirimi,BirimFiyati,KdvDurumKodu,FiyatTurKodu |
| IX_FIYAT_FiyatGrubu_FID_StokKart_FID7 | NONCLUSTERED |  |  | FiyatGrubu_FID,StokKart_FID,Birimi |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "Fiyat_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 5000 | min `11` · max `2379648` |
    | Rest·Altın | 100.0% | 127 | min `1015` · max `1244` |
    | Sip·V1 | 100.0% | 2701 | min `18887` · max `24588` |
    | Rest·V2 | 100.0% | 372 | min `1005` · max `5541` |
    | Mezb·V3 | 100.0% | 32 | min `1` · max `1007` |
    | Topt·V8 | 100.0% | 619 | min `2` · max `7605` |
    | eTic·Adım | 100.0% | 3 | min `1` · max `3` |
    | eTic·DBMob | 100.0% | 5000 | min `3505` · max `42453` |
    | Ürt·Elitra | 100.0% | 5000 | min `43562` · max `62432` |
    | Ürt·Zelmira | 100.0% | 11 | min `1` · max `12` |

??? abstract "FiyatGrubu_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 9 | min `-4` · max `20` |
    | Rest·Altın | 100.0% | 2 | min `1` · max `2` |
    | Sip·V1 | 100.0% | 5 | min `-3` · max `4` |
    | Rest·V2 | 100.0% | 3 | min `1` · max `3` |
    | Mezb·V3 | 100.0% | 2 | min `1` · max `2` |
    | Topt·V8 | 100.0% | 2 | min `2` · max `3` |
    | eTic·Adım | 100.0% | 1 | min `1` · max `1` |
    | eTic·DBMob | 100.0% | 9 | min `-4` · max `9` |
    | Ürt·Elitra | 100.0% | 7 | min `3` · max `111` |
    | Ürt·Zelmira | 90.9% | 2 | min `4` · max `10` |

??? abstract "StokKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1088 | min `4` · max `301954` |
    | Rest·Altın | 100.0% | 123 | min `1` · max `229` |
    | Sip·V1 | 100.0% | 683 | min `1969` · max `5442` |
    | Rest·V2 | 100.0% | 228 | min `2` · max `3239` |
    | Mezb·V3 | 100.0% | 28 | min `1018` · max `5103` |
    | Topt·V8 | 100.0% | 306 | min `149` · max `13967` |
    | eTic·Adım | 66.7% | 2 | min `1319` · max `1320` |
    | eTic·DBMob | 100.0% | 1296 | min `16` · max `8811` |
    | Ürt·Elitra | 93.2% | 2005 | min `13` · max `17087` |
    | Ürt·Zelmira | 90.9% | 10 | min `530` · max `2385` |

??? abstract "StokGrubu_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 0.0% | 0 | min `12` · max `12` |

??? abstract "CariKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 2.4% | 1 | min `1` · max `1` |
    | Sip·V1 | 0.1% | 2 | min `4303` · max `4847` |
    | Mezb·V3 | 3.1% | 1 | min `117` · max `117` |
    | Topt·V8 | 97.9% | 11 | min `10` · max `3330` |
    | eTic·DBMob | 0.0% | 1 | min `66556` · max `66556` |
    | Ürt·Elitra | 1.8% | 29 | min `12` · max `12291` |
    | Ürt·Zelmira | 9.1% | 1 | min `500` · max `500` |

??? abstract "CariGrubu_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 1.6% | 1 | min `3` · max `3` |
    | eTic·DBMob | 0.0% | 1 | min `189` · max `189` |

??? abstract "Birimi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `Adet` (5000) |
    | Rest·Altın | 100.0% | 1 | `Adet` (127) |
    | Sip·V1 | 100.0% | 6 | `ADET` (2690); `KG` (5); `Teneke` (3); `PALET` (1); `KOLİ` (1); `Adet` (1) |
    | Rest·V2 | 100.0% | 2 | `Adet` (371); `Kg` (1) |
    | Mezb·V3 | 100.0% | 2 | `Kg` (28); `Adet` (4) |
    | Topt·V8 | 100.0% | 4 | `Adet` (606); `Mt` (5); `Kg` (4); `M2` (4) |
    | eTic·Adım | 100.0% | 1 | `Adet` (3) |
    | eTic·DBMob | 100.0% | 1 | `ADET` (5000) |
    | Ürt·Elitra | 98.4% | 11 | `ADET` (2826); `MT` (1053); `TAKIM` (958); `KG` (103); `TOP` (13); `M3` (7); `BOBİN` (6); `Mt` (1) |
    | Ürt·Zelmira | 90.9% | 1 | `Adet` (10) |

??? abstract "ParaBirimi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.9% | 1 | `TL` (5000) |
    | Rest·Altın | 100.0% | 1 | `TL` (127) |
    | Sip·V1 | 100.0% | 1 | `TL` (2701) |
    | Rest·V2 | 100.0% | 1 | `TL` (372) |
    | Mezb·V3 | 100.0% | 1 | `TL` (32) |
    | Topt·V8 | 100.0% | 1 | `TL` (619) |
    | eTic·Adım | 100.0% | 1 | `TL` (3) |
    | eTic·DBMob | 100.0% | 2 | `$` (3086); `TL` (1914) |
    | Ürt·Elitra | 99.0% | 3 | `TL` (4334); `$` (636); `€` (2) |
    | Ürt·Zelmira | 90.9% | 1 | `TL` (10) |

??? abstract "BirimFiyati"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 91.9% | 1782 | `1999.99` (55); `1544.99` (53); `2799.99` (51); `2499.99` (42); `2599.99` (42); `2399.99` (38); `1689.99` (38); `1599.99` (37) |
    | Rest·Altın | 100.0% | 62 | `0.01` (6); `50` (6); `150` (6); `90` (6); `200` (5); `360` (5); `160` (5); `40` (4) |
    | Sip·V1 | 99.9% | 821 | `4428` (77); `4280.4` (77); `3837.6` (77); `2952` (77); `2247.5` (18); `1550` (18); `4176` (17); `3596` (17) |
    | Rest·V2 | 61.0% | 75 | `1` (26); `35` (9); `250` (8); `300` (8); `350` (7); `50` (7); `75` (7); `30` (7) |
    | Mezb·V3 | 100.0% | 24 | `900` (3); `800` (3); `950` (3); `600` (2); `850` (2); `500` (1); `550` (1); `750` (1) |
    | Topt·V8 | 100.0% | 170 | `2.33` (42); `6.24` (33); `10.31` (31); `5.28` (29); `8.856` (23); `6.54` (20); `4.12` (18); `7.21` (18) |
    | eTic·Adım | 100.0% | 2 | `2934` (2); `3980` (1) |
    | eTic·DBMob | 95.9% | 735 | `20` (264); `10` (186); `15` (176); `30` (132); `25` (130); `5` (118); `12` (105); `750` (78) |
    | Ürt·Elitra | 37.5% | 482 | `5.5` (52); `3.7` (51); `1600` (48); `1670` (46); `135` (37); `110` (34); `5` (33); `8366` (31) |
    | Ürt·Zelmira | 90.9% | 2 | `14181.8` (9); `36` (1) |

??? abstract "IndirimYuzde"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.0% | 0 | min `0` · max `27.75` |
    | Rest·Altın | 2.4% | 1 | `100` (3) |
    | Sip·V1 | 0.1% | 2 | `100` (1); `15` (1) |
    | Topt·V8 | 14.5% | 1 | `10` (90) |
    | Ürt·Elitra | 1.4% | 4 | `5` (23); `7` (2); `10` (1); `8` (1) |

??? abstract "KdvDurumKodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 98.8% | 2 | `Kdv_Dahil` (4037); `Kdv_Haric` (918) |
    | Rest·Altın | 100.0% | 2 | `Kdv_Dahil` (126); `Kdv_Haric` (1) |
    | Sip·V1 | 100.0% | 2 | `Kdv_Haric` (2493); `Kdv_Dahil` (207) |
    | Rest·V2 | 100.0% | 2 | `Kdv_Dahil` (300); `Kdv_Haric` (72) |
    | Mezb·V3 | 100.0% | 1 | `Kdv_Haric` (32) |
    | Topt·V8 | 100.0% | 1 | `Kdv_Haric` (619) |
    | eTic·Adım | 100.0% | 1 | `Kdv_Dahil` (3) |
    | eTic·DBMob | 95.8% | 2 | `Kdv_Dahil` (4999); `Kdv_Haric` (1) |
    | Ürt·Elitra | 100.0% | 2 | `Kdv_Dahil` (2889); `Kdv_Haric` (2111) |
    | Ürt·Zelmira | 100.0% | 2 | `Kdv_Dahil` (10); `Kdv_Haric` (1) |

??? abstract "KdvDurumu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 40.2% | 7 | `Trendyol Fiyatı` (436); `Hepsiburada Fiyatı` (434); `Piyasa Fiyati` (421); `İnternet Satış` (349); `Nakit Satış` (70); `Kredili Satış` (14); `N11 Ücretsiz Kargo` (13) |
    | Rest·Altın | 8.7% | 2 | `Satış Fiyatı` (10); `Alış Fiyatı` (1) |
    | Sip·V1 | 1.0% | 4 | `PEŞİN FİYAT` (12); `PERAKENDE` (5); `ÇEK` (5); `KREDİ KARTI` (5) |
    | Rest·V2 | 99.5% | 3 | `Nakit Satış` (226); `Alış Fiyatı` (72); `Vadeli Satış` (72) |
    | Topt·V8 | 0.3% | 1 | `Nakit Satış` (2) |
    | eTic·DBMob | 30.8% | 8 | `Hepsiburada Fiyatı` (561); `Trendyol Fiyatı` (503); `PazaramaFiyati` (456); `N11 Ücretsiz Kargo` (115); `N11 Alıcı Öder` (10); `Alış Fiyatı` (3); `Toptan Satış` (3); `Perakende Satış` (2) |
    | Ürt·Elitra | 79.2% | 6 | `Alis_Fiyati` (1675); `SATIŞ FİYAT` (504); `2018-2` (486); `2019-1` (465); `2018-3` (447); `2020-1` (444) |

??? abstract "FiyatTurKodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 98.7% | 2 | `Satis_Fiyati` (4037); `Alis_Fiyati` (918) |
    | Rest·Altın | 100.0% | 2 | `Satis_Fiyati` (126); `Alis_Fiyati` (1) |
    | Sip·V1 | 99.9% | 1 | `Satis_Fiyati` (2698) |
    | Rest·V2 | 100.0% | 2 | `Satis_Fiyati` (300); `Alis_Fiyati` (72) |
    | Mezb·V3 | 100.0% | 1 | `Satis_Fiyati` (32) |
    | Topt·V8 | 100.0% | 1 | `Satis_Fiyati` (619) |
    | eTic·Adım | 100.0% | 1 | `Satis_Fiyati` (3) |
    | eTic·DBMob | 95.8% | 2 | `Satis_Fiyati` (3881); `Alis_Fiyati` (1118) |
    | Ürt·Elitra | 100.0% | 2 | `Satis_Fiyati` (2889); `Alis_Fiyati` (2111) |
    | Ürt·Zelmira | 90.9% | 2 | `Satis_Fiyati` (9); `Alis_Fiyati` (1) |

??? abstract "Upt_Flg"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 97.4% | 3 | `1` (3163); `-1` (1822); `2` (15) |
    | Rest·Altın | 100.0% | 2 | `1` (116); `-1` (11) |
    | Sip·V1 | 100.0% | 2 | `1` (2670); `-1` (31) |
    | Rest·V2 | 100.0% | 2 | `-1` (370); `1` (2) |
    | Mezb·V3 | 100.0% | 1 | `1` (32) |
    | Topt·V8 | 100.0% | 2 | `1` (570); `-1` (49) |
    | eTic·Adım | 100.0% | 2 | `1` (2); `-1` (1) |
    | eTic·DBMob | 96.3% | 2 | `1` (3008); `-1` (1733) |
    | Ürt·Elitra | 100.0% | 2 | `-1` (4338); `1` (662) |
    | Ürt·Zelmira | 100.0% | 1 | `1` (11) |

??? abstract "BirimTanim_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.1% | 1 | min `1` · max `6` |
    | Rest·Altın | 100.0% | 1 | min `1` · max `1` |
    | Sip·V1 | 99.9% | 2 | min `1` · max `4` |
    | Rest·V2 | 100.0% | 1 | min `1` · max `1` |
    | Mezb·V3 | 96.9% | 2 | min `1` · max `3` |
    | Topt·V8 | 100.0% | 4 | min `1` · max `6` |
    | eTic·Adım | 100.0% | 1 | min `1` · max `1` |
    | eTic·DBMob | 100.0% | 1 | min `1` · max `4` |
    | Ürt·Elitra | 98.1% | 12 | min `1` · max `343` |
    | Ürt·Zelmira | 90.9% | 1 | min `1` · max `1` |

??? abstract "BirimTanimDT_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 98.7% | 1 | min `0` · max `8` |
    | Rest·Altın | 11.0% | 1 | min `1` · max `1` |
    | Sip·V1 | 100.0% | 4 | min `1` · max `8` |
    | Rest·V2 | 100.0% | 2 | min `1` · max `2` |
    | Mezb·V3 | 96.9% | 2 | min `1` · max `5` |
    | Topt·V8 | 100.0% | 4 | min `1` · max `5` |
    | eTic·Adım | 100.0% | 1 | min `1` · max `1` |
    | eTic·DBMob | 100.0% | 1 | min `1` · max `4` |
    | Ürt·Elitra | 98.2% | 39 | min `1` · max `506` |
    | Ürt·Zelmira | 90.9% | 1 | min `1` · max `1` |

??? abstract "AnaBirimCarpani"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 97.4% | 1 | `1` (5000) |
    | Rest·Altın | 11.0% | 1 | `1` (14) |
    | Sip·V1 | 100.0% | 2 | `1` (2697); `20` (3) |
    | Rest·V2 | 100.0% | 1 | `1` (372) |
    | Mezb·V3 | 96.9% | 1 | `1` (31) |
    | Topt·V8 | 100.0% | 1 | `1` (619) |
    | eTic·Adım | 100.0% | 1 | `1` (3) |
    | eTic·DBMob | 100.0% | 1 | `1` (5000) |
    | Ürt·Elitra | 98.2% | 1 | `1` (4968) |
    | Ürt·Zelmira | 90.9% | 1 | `1` (10) |

??? abstract "FiyatGrubuSiraNo"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 97.9% | 8 | `1` (1027); `2` (1015); `6` (918); `10` (505); `11` (503); `3` (495); `7` (477); `4` (15) |
    | Rest·Altın | 11.0% | 2 | `1` (13); `2` (1) |
    | Sip·V1 | 100.0% | 5 | `1` (681); `4` (675); `3` (673); `2` (669); `-3` (2) |
    | Rest·V2 | 100.0% | 3 | `1` (228); `3` (72); `2` (72) |
    | Mezb·V3 | 100.0% | 2 | `1` (29); `2` (3) |
    | Topt·V8 | 100.0% | 2 | `3` (617); `2` (2) |
    | eTic·Adım | 100.0% | 1 | `1` (3) |
    | eTic·DBMob | 95.8% | 9 | `3` (1118); `1` (1117); `2` (1116); `6` (562); `5` (504); `8` (457); `7` (115); `9` (10) |
    | Ürt·Elitra | 88.9% | 6 | `12` (2111); `14` (555); `16` (531); `15` (519); `13` (508); `17` (272) |

??? abstract "DegismeZamani"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 84.8% | 1425 | min `2015-03-24T16:43:06` · max `2026-11-18T14:12:00` |
    | Rest·Altın | 92.1% | 8 | min `2023-10-24T13:04:15` · max `2025-12-20T16:17:52` |
    | Sip·V1 | 99.0% | 580 | min `2025-08-20T18:07:09` · max `2026-09-14T17:52:39` |
    | Rest·V2 | 0.5% | 2 | min `2023-06-03T18:22:31` · max `2023-06-12T23:32:43` |
    | Mezb·V3 | 100.0% | 31 | min `2026-10-07T22:20:17` · max `2026-10-22T13:22:00` |
    | Topt·V8 | 99.7% | 202 | min `2021-04-05T15:46:42` · max `2023-07-13T09:07:49` |
    | eTic·Adım | 66.7% | 2 | min `2026-09-22T09:34:36` · max `2026-09-22T09:38:01` |
    | eTic·DBMob | 76.2% | 3512 | min `2023-03-16T20:27:49` · max `2026-11-12T18:25:23` |
    | Ürt·Elitra | 18.7% | 717 | min `2019-05-04T15:39:05` · max `2026-10-20T09:02:12` |
    | Ürt·Zelmira | 100.0% | 3 | min `2024-01-25T14:52:44` · max `2024-01-29T12:13:34` |

??? abstract "BARKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 0.1% | 2 | `456789` (1); `[7 hane]` (1) |
    | eTic·DBMob | 0.7% | 15 | `[13 hane]` (3); `HBV000002QTO3` (1); `HBCV00000YZ54E` (1); `HBV00000OENLD` (1); `HBCV00008Y9UUK` (1); `HBCV0000C7FS4F` (1); `HBCV0000A5Z2DO` (1); `HBCV000003FZ1I` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 232.950 | 2026-10-20 07:38:33 |
| Rest·Altın | restoran | 127 | 2026-11-04 17:03:15 |
| Sip·V1 | siparis | 2.701 | 2026-10-13 12:32:26 |
| Rest·V2 | restoran | 372 | 2026-10-13 12:32:47 |
| Mezb·V3 | mezbaha | 32 | 2026-11-13 08:52:12 |
| Topt·V8 | toptan | 619 | 2026-10-13 12:32:18 |
| eTic·Adım | eticaret | 3 | 2026-10-31 10:03:48 |
| eTic·DBMob | eticaret | 12.206 | 2026-08-24 13:41:23 |
| Ürt·Elitra | uretim | 7.796 | 2026-09-22 12:28:50 |
| Ürt·Zelmira | uretim | 11 | 2026-01-05 11:06:29 |
| Ürt·Brango | uretim | 0 | 2026-11-11 10:37:03 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FIYAT.md`</small>

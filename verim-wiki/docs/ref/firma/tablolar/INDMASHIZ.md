# INDMASHIZ

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Cari Hesap / Adres / Plasiyer / Risk](../moduller/cari.md) · **Belge durumu:** ✏️ taslak

> İndirim / Masraf / Hizmet kartları — stok olmayan fatura satırları (hizmet bedeli, komisyon, kira, fiyat farkı, rapor ücreti…) için kart ve bakiye.

## Açıklama

FATURADT satırında `TURU <> 'Stok'` ve `IndMasHiz_FID` dolu olur. Muhasebe bağlantısı (`AlisHesapPlani_FID`, `SatisHesapPlani_FID`…) `View_INDMASHIZ`'de. Hareketleri: `FN$DigerKartHareketleri(@id)`.

Mezbahada hizmet kartları kesim bedeli gibi kalemler için kullanılıyor.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `IndMasHiz_ID` 🔑 identity | int |  |  | **100.0** |  | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 2 | `KODU` | varchar(30) | ✓ | Kart kodu. | **100.0** |  | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 3 | `ACIKLAMA` | varchar(50) | ✓ | Ad (Fiyat Farkı, KOMİSYON GELİRLERİ, KİRA, RAPOR ÜCRETİ…). | **98.2** |  | **98.2** |  | **100.0** |  | **100.0** | **100.0** | **98.0** | **84.6** | **100.0** |
| 4 | `KDV` | decimal(18,6) | ✓ | KDV oranı. | **91.1** |  | · |  | · |  | **79.8** | 25.0 | 6.1 | **53.8** | 7.4 |
| 5 | `TURU` | varchar(30) | ✓ | 'Hizmet', 'Masraf', 'Muhtelif', 'Iskonto'. | **100.0** |  | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** | **100.0** | **98.8** |
| 6 | `BIRIMI` | varchar(10) | ✓ | Birim. | **98.2** |  | **53.6** |  | **50.0** |  | **93.5** | **75.0** | **67.3** | **69.2** | **98.8** |
| 7 | `BIRIMFIYATI` | decimal(18,6) | ✓ | Varsayılan birim fiyat. | · |  | · |  | 41.7 |  | **85.5** | · | · | **53.8** | · |
| 8 | `ISKONTO` | decimal(18,6) | ✓ |  | · |  | · |  | · |  | · | · | · | · | · |
| 9 | `TEVKIFAT` | bit | ✓ | Tevkifatlı hizmet. | 8.9 |  | **98.2** |  | **77.8** |  | 16.1 | **100.0** | 10.2 | 15.4 | **98.8** |
| 10 | `DOVIZTURU` | varchar(5) | ✓ | Döviz. | **100.0** |  | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **98.0** | **92.3** | **100.0** |
| 11 | `OzelKod_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ | · |  | · |  | · |  | 0.8 | · | · | · | · |
| 12 | `Grubu_FID` | int | ✓ | Grup → OZELLIST (TURU='IndMasHiz_Grubu_FID').<br>→ [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ | 7.1 |  | **50.0** |  | **55.6** |  | 16.9 | **83.3** | **91.8** | 23.1 | **100.0** |
| 13 | `BORC` | decimal(18,6) | ✓ | Toplam borç — FATURADT trigger'ları (alış, satış iadesi) artırır. | 46.4 |  | **80.4** |  | **50.0** |  | **93.5** | **50.0** | **67.3** | **61.5** | **74.1** |
| 14 | `ALACAK` | decimal(18,6) | ✓ | Toplam alacak — satış, alış iadesi satırları artırır. | 3.6 |  | 12.5 |  | **80.6** |  | 0.8 | · | 4.1 | 7.7 | 11.1 |
| 15 | `BAKIYEBORC` hesaplanan | decimal(19,6) | ✓ | Hesaplanan borç bakiyesi. | 44.6 |  | **75.0** |  | 27.8 |  | **87.9** | **50.0** | **67.3** | **61.5** | **74.1** |
| 16 | `BAKIYEALACAK` hesaplanan | decimal(19,6) | ✓ | Hesaplanan alacak bakiyesi. | 1.8 |  | 5.4 |  | **66.7** |  | 5.6 | · | · | · | 3.7 |
| 17 | `AlisHesapPlani_FID` | int | ✓ | → [HESAPPLANI](../tablolar/HESAPPLANI.md) _(ad kuralından tahmin)_ | · |  | · |  | · |  | · | · | 2.0 | · | · |
| 18 | `SatisHesapPlani_FID` | int | ✓ | → [HESAPPLANI](../tablolar/HESAPPLANI.md) _(ad kuralından tahmin)_ | · |  | · |  | · |  | · | · | · | · | · |
| 19 | `AlisIadeHesapPlani_FID` | int | ✓ | → [HESAPPLANI](../tablolar/HESAPPLANI.md) _(ad kuralından tahmin)_ | · |  | · |  | · |  | · | · | · | · | · |
| 20 | `SatisIadeHesapPlani_FID` | int | ✓ | → [HESAPPLANI](../tablolar/HESAPPLANI.md) _(ad kuralından tahmin)_ | · |  | · |  | · |  | · | · | · | · | · |
| 21 | `EFaturaBirimi` | varchar(10) | ✓ | e-Fatura birim kodu (C62, NIU, TNE…). | **87.5** |  | **53.6** |  | 38.9 |  | **91.1** | **75.0** | **71.4** | · | **96.3** |
| 22 | `Aktarim` | bit | ✓ |  | · |  | · |  | · |  | · | · | 6.1 | · | 4.9 |
| 23 | `SECIM` | bit | ✓ |  | · |  | · |  | · |  | · | · | · | · | · |
| 24 | `Kampanya` | bit | ✓ |  | · |  | · |  | · |  | · | · | · | · | · |
| 25 | `UretimKatsayisi` | decimal(18,6) | ✓ |  | · |  | · |  | · |  | · | · | · | · | · |
| 26 | `KampanyaAltLimit` | decimal(18,6) | ✓ |  | · |  | · |  | · |  | · | · | · | · | · |
| 27 | `KampanyaUstLimit` | decimal(18,6) | ✓ |  | · |  | · |  | · |  | · | · | · | · | · |
| 28 | `KampanyaIskontosu_1` | decimal(18,6) | ✓ |  | · |  | · |  | · |  | · | · | · | · | · |
| 29 | `KampanyaIskontosu_2` | decimal(18,6) | ✓ |  | · |  | · |  | · |  | · | · | · | · | · |
| 30 | `IskontoLimitiYuzde` | decimal(18,6) | ✓ |  | · |  | · |  | · |  | · | · | · | · | · |
| 31 | `IskontoLimitiTutar` | decimal(18,6) | ✓ |  | · |  | · |  | · |  | · | · | · | · | · |
| 32 | `BelgeOzelKod_FID` | int | ✓ |  | · |  | · |  | · |  | · | · | · | · | · |
| 33 | `SatirIndirimi` | bit | ✓ |  | · |  | · |  | · |  | · | · | · | · | · |
| 34 | `UretimKatsayisi_2` | decimal(18,6) | ✓ |  | · |  | · |  | · |  | · | · | · | · | · |
| 35 | `OzelKod2_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ | · |  | · |  | · |  | · | · | · | · | · |
| 36 | `OzelKod3_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ | · |  | · |  | · |  | · | · | · | · | · |
| 37 | `OzelKod4_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ | · |  | · |  | · |  | · | · | · | · | · |
| 38 | `DurumKodu` | varchar(25) | ✓ |  | 3.6 |  | · |  | · |  | · | · | · | · | · |
| 39 | `KdvMuafiyetKodu` | varchar(10) | ✓ |  | · |  | · |  | · |  | · | · | · | · | · |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `OzelKod_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `Grubu_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `AlisHesapPlani_FID` → [HESAPPLANI](../tablolar/HESAPPLANI.md) _(ad kuralından tahmin)_
- `SatisHesapPlani_FID` → [HESAPPLANI](../tablolar/HESAPPLANI.md) _(ad kuralından tahmin)_
- `AlisIadeHesapPlani_FID` → [HESAPPLANI](../tablolar/HESAPPLANI.md) _(ad kuralından tahmin)_
- `SatisIadeHesapPlani_FID` → [HESAPPLANI](../tablolar/HESAPPLANI.md) _(ad kuralından tahmin)_
- `BelgeOzelKod_FID` → ❓ _hedef bulunamadı_
- `OzelKod2_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `OzelKod3_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `OzelKod4_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (22):**

- [BANKAISLEM](../tablolar/BANKAISLEM.md).`IndMasHiz_FID`
- [CEKBORDRO](../tablolar/CEKBORDRO.md).`IndMasHiz_FID`
- [DEKONTISL](../tablolar/DEKONTISL.md).`IndMasHiz_FID`
- [EFATURADT](../tablolar/EFATURADT.md).`IndMasHiz_FID`
- [FATURA](../tablolar/FATURA.md).`IndMasHiz_FID`
- [FATURADT](../tablolar/FATURADT.md).`IndMasHiz_FID`
- [FATURADT_DEL](../tablolar/FATURADT_DEL.md).`IndMasHiz_FID`
- [FIYAT](../tablolar/FIYAT.md).`IndMasHiz_FID`
- [FIYAT_DEL](../tablolar/FIYAT_DEL.md).`IndMasHiz_FID`
- [FIYAT_UPT](../tablolar/FIYAT_UPT.md).`IndMasHiz_FID`
- [KASAISLEM](../tablolar/KASAISLEM.md).`IndMasHiz_FID`
- [PERFATURADT](../tablolar/PERFATURADT.md).`IndMasHiz_FID`
- [POSTAHSIL](../tablolar/POSTAHSIL.md).`IndMasHiz_FID`
- [SIPARISDT](../tablolar/SIPARISDT.md).`IndMasHiz_FID`
- [SIPARISDT_DEL](../tablolar/SIPARISDT_DEL.md).`IndMasHiz_FID`
- [STOKFISIDT](../tablolar/STOKFISIDT.md).`IndMasHiz_FID`
- [STOKFISIDT_DEL](../tablolar/STOKFISIDT_DEL.md).`IndMasHiz_FID`
- [URETIMDT](../tablolar/URETIMDT.md).`IndMasHiz_FID`
- [URETIMPLANDT](../tablolar/URETIMPLANDT.md).`IndMasHiz_FID`
- [URETIMRCTDT](../tablolar/URETIMRCTDT.md).`IndMasHiz_FID`
- [__URETIMDT](../tablolar/__URETIMDT.md).`IndMasHiz_FID`
- [__URETIMRCTDT](../tablolar/__URETIMRCTDT.md).`IndMasHiz_FID`

## Bu tabloyu kullanan nesneler

**Yazanlar (14):** [SP$BakimGiderKartToplamlari](../prosedurler/SP$BakimGiderKartToplamlari.md), [SP$BakimIndMasHizKartToplamlari](../prosedurler/SP$BakimIndMasHizKartToplamlari.md), [SP$FaturaAfterInsertTriggerYerine](../prosedurler/SP$FaturaAfterInsertTriggerYerine.md), [TGR_BANKAISLEM_After_Delete](../triggerlar/TGR_BANKAISLEM_After_Delete.md), [TGR_BANKAISLEM_After_Insert](../triggerlar/TGR_BANKAISLEM_After_Insert.md), [TGR_BANKAISLEM_After_Update](../triggerlar/TGR_BANKAISLEM_After_Update.md), [TGR_FaturaDT_After_Delete](../triggerlar/TGR_FaturaDT_After_Delete.md), [TGR_FaturaDT_After_Insert](../triggerlar/TGR_FaturaDT_After_Insert.md), [TGR_FaturaDT_After_Update](../triggerlar/TGR_FaturaDT_After_Update.md), [TGR_KASAISLEM_After_Delete](../triggerlar/TGR_KASAISLEM_After_Delete.md), [TGR_KASAISLEM_After_Insert](../triggerlar/TGR_KASAISLEM_After_Insert.md), [TGR_KASAISLEM_After_Update](../triggerlar/TGR_KASAISLEM_After_Update.md), [TGR_STOKFISIDT_After_Insert](../triggerlar/TGR_STOKFISIDT_After_Insert.md), [TGR_STOKFISIDT_After_Update](../triggerlar/TGR_STOKFISIDT_After_Update.md)

**Okuyanlar (3):** [INDMASHIZ](../tablolar/INDMASHIZ.md), [View_INDMASHIZ](../viewler/View_INDMASHIZ.md), [__UretimIcinCikisDTInsert](../prosedurler/__UretimIcinCikisDTInsert.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_INDMASHIZ | CLUSTERED | ✓ | ✓ | IndMasHiz_ID |  |
| primary key | NONCLUSTERED |  | ✓ | IndMasHiz_ID |  |
| PK__INDMASHI__8A62CFB314270015 | CLUSTERED | ✓ | ✓ | IndMasHiz_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "IndMasHiz_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 56 | min `1` · max `3056` |
    | Sip·V1 | 100.0% | 56 | min `2` · max `60` |
    | Mezb·V3 | 100.0% | 36 | min `1` · max `36` |
    | eTic·Adım | 100.0% | 124 | min `1` · max `161` |
    | eTic·DBMob | 100.0% | 12 | min `1` · max `12` |
    | Ürt·Elitra | 100.0% | 49 | min `2` · max `67` |
    | Ürt·Zelmira | 100.0% | 26 | min `1` · max `26` |
    | Ürt·Brango | 100.0% | 81 | min `1` · max `123` |

??? abstract "KODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 56 | `#00024` (1); `H00036` (1); `H00035` (1); `H00034` (1); `H00033` (1); `H00031` (1); `H00030` (1); `#00023` (1) |
    | Sip·V1 | 100.0% | 56 | `İTH016` (1); `H00030` (1); `İTH015` (1); `İTH014` (1); `İTH013` (1); `İTH012` (1); `İTH011` (1); `İTH010` (1) |
    | Mezb·V3 | 100.0% | 36 | `H00033` (1); `H00032` (1); `H00031` (1); `H00030` (1); `H00029` (1); `H00028` (1); `H00027` (1); `H00026` (1) |
    | eTic·Adım | 100.0% | 124 | `H00124` (1); `H00123` (1); `H00122` (1); `H00121` (1); `H00120` (1); `H00119` (1); `H00118` (1); `H00117` (1) |
    | eTic·DBMob | 100.0% | 12 | `#00009` (1); `#00008` (1); `#00007` (1); `#00006` (1); `#00005` (1); `#00004` (1); `#00003` (1); `#00002` (1) |
    | Ürt·Elitra | 100.0% | 49 | `H00047` (1); `H00046` (1); `H00045` (1); `H00044` (1); `H00043` (1); `H00042` (1); `H00041` (1); `H00040` (1) |
    | Ürt·Zelmira | 100.0% | 26 | `H00006` (1); `H00005` (1); `İ00002` (1); `H00004` (1); `H00003` (1); `770.018` (1); `770.017` (1); `770.016` (1) |
    | Ürt·Brango | 100.0% | 81 | `770.81` (1); `770.80` (1); `600.005` (1); `770.79` (1); `770.78` (1); `770.77` (1); `770.76` (1); `770.75` (1) |

??? abstract "ACIKLAMA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 98.2% | 53 | `Fiyat Farkı` (2); `KOMİSYON GELİRLERİ B2C` (2); `İş Yeri Hekimliği Hizmeti` (1); `İş Güvenliği Uzmanlığı Hizmeti` (1); `Hasar Tazmin Bedeli` (1); `Mp Sipariş Kaydırma Bedeli` (1); `Kampanya Bedeli` (1); `Hepsi Burada'ya Faturalandırılacak İndirim` (1) |
    | Sip·V1 | 98.2% | 53 | `VERGİ ÖDEMELERİ` (2); `Teminat Mektubu Masrafı` (2); `NINGBO HUAMAO` (1); `JİAHUAN ELECTRİCAL` (1); `CHANGAN 2.PARTİ` (1); `NİNGBO RONGREN` (1); `JJF.3 PARTİ` (1); `DECOMİN PLASTİC` (1) |
    | Mezb·V3 | 100.0% | 36 | `RAPOR ÜCRETİ` (1); `KİRA` (1); `KANTİN KİRA HİZMETİ` (1); `İŞKEMBE KİRA HİZMETİ` (1); `BÜYÜKBAŞ KESİM BEDELİ ORTAK OLMAYAN` (1); `HİDROJEN PEROKSİT` (1); `KİREÇ` (1); `ORTAKLIK BAŞVURUSU` (1) |
    | eTic·Adım | 100.0% | 124 | `MP Müş.Memn.Yansıtma Sip. No: [10 hane]` (3); `600.99.01.002 - Damga Vergisi` (1); `600.01.01.001 - İç Mekan Standsız` (1); `CC.SPRITE 2,5LT` (1); `CADIRCI LOKUM 440 GR MEVYELI KUS` (1); `TUZSAN TUZ 750GR IYOTLU` (1); `600.03.02.004 - İş Makinası Çalışma Bedeli` (1); `BUZLU ÇAY KARPUZ-ÇİLEK AR.330 ML.TEATONE` (1) |
    | eTic·DBMob | 100.0% | 12 | `N11 GİDERLERİ` (1); `PAZARAMA GİDERLERİ` (1); `MUTFAK GİDERİ` (1); `KIRTASİYE GİDERİ` (1); `SU` (1); `DOĞALGAZ` (1); `TELEFON GİDERİ` (1); `ELEKTRİK` (1) |
    | Ürt·Elitra | 98.0% | 48 | `AVUKATLIK  HİZMETİ` (1); `34MRS320 YAKIT` (1); `BİLGİSAYAR ALIMI` (1); `38 RU 009 YAKIT` (1); `38 DS 399 YAKIT` (1); `38 R 0675 YAKIT` (1); `38 R 0674 YAKIT` (1); `34 CVS 630 YAKIT` (1) |
    | Ürt·Zelmira | 84.6% | 21 | `İSKONTO` (2); `YAKIT GİDERLERİ // 38 R 0803` (1); `YAKIT GİDERLERİ // 38 AGD 254` (1); `GÜMRÜK MÜŞAVİRLİK HİZMET BEDELİ` (1); `SERVİS BEDELİ` (1); `FİYAT FARKI` (1); `SU GİDERİ` (1); `ELEKTRİK GİDERİ` (1) |
    | Ürt·Brango | 100.0% | 81 | `ŞUA İNŞAAT ŞANTİYE GİDERLERİ` (1); `HALDIZ İNŞAAT ŞANTİYE GİDERLERİ` (1); `DİĞER GELİRLER` (1); `DURMAZ İNŞAAT ŞANTİYE GİDERLERİ` (1); `FAS ŞİRKET GİDERLERİ` (1); `GEKA HATAY ŞANTİYE GİDERLERİ` (1); `REHA MARAŞ ŞANTİYE GİDERLERİ` (1); `HAKEDİŞ BEDELİ` (1) |

??? abstract "KDV"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 91.1% | 3 | `20` (40); `10` (10); `1` (1) |
    | eTic·Adım | 79.8% | 3 | `20` (82); `10` (10); `1` (7) |
    | eTic·DBMob | 25.0% | 1 | `20` (3) |
    | Ürt·Elitra | 6.1% | 2 | `18` (2); `20` (1) |
    | Ürt·Zelmira | 53.8% | 4 | `20` (9); `10` (3); `8` (1); `18` (1) |
    | Ürt·Brango | 7.4% | 3 | `18` (4); `1` (1); `8` (1) |

??? abstract "TURU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 2 | `Hizmet` (32); `Masraf` (24) |
    | Sip·V1 | 100.0% | 4 | `Hizmet` (29); `Muhtelif` (16); `Gider` (10); `Maliyet` (1) |
    | Mezb·V3 | 100.0% | 2 | `Hizmet` (33); `Masraf` (3) |
    | eTic·Adım | 100.0% | 1 | `Hizmet` (124) |
    | eTic·DBMob | 100.0% | 1 | `Hizmet` (12) |
    | Ürt·Elitra | 100.0% | 3 | `Hizmet` (45); `Masraf` (3); `Iskonto` (1) |
    | Ürt·Zelmira | 100.0% | 2 | `Hizmet` (24); `Iskonto` (2) |
    | Ürt·Brango | 98.8% | 1 | `Hizmet` (80) |

??? abstract "BIRIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 98.2% | 3 | `ADET` (40); `Adet` (14); `KG` (1) |
    | Sip·V1 | 53.6% | 2 | `ADET` (23); `Adet` (7) |
    | Mezb·V3 | 50.0% | 6 | `ADET` (6); `Adet` (6); `TON` (2); `KG` (2); `45` (1); `Kg` (1) |
    | eTic·Adım | 93.5% | 10 | `Adet` (90); `ADET` (8); `M3` (6); `M2` (3); `EA` (3); `Kg` (2); `KM` (1); `LT` (1) |
    | eTic·DBMob | 75.0% | 2 | `Adet` (8); `ADET` (1) |
    | Ürt·Elitra | 67.3% | 2 | `ADET` (32); `adet` (1) |
    | Ürt·Zelmira | 69.2% | 3 | `ADET` (15); `LT` (2); `Adet` (1) |
    | Ürt·Brango | 98.8% | 3 | `Adet` (73); `ADET` (6); `Litre` (1) |

??? abstract "BIRIMFIYATI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Mezb·V3 | 41.7% | 15 | `78545` (1); `200000` (1); `1380` (1); `6000` (1); `5800` (1); `600` (1); `3` (1); `1` (1) |
    | eTic·Adım | 85.5% | 88 | `34` (3); `20` (3); `150` (3); `1000` (2); `2500` (2); `24.5` (2); `2250` (2); `125` (2) |
    | Ürt·Zelmira | 53.8% | 1 | `1` (14) |

??? abstract "TEVKIFAT"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 8.9% | 1 | `1` (5) |
    | Sip·V1 | 98.2% | 1 | `1` (55) |
    | Mezb·V3 | 77.8% | 1 | `1` (28) |
    | eTic·Adım | 16.1% | 1 | `1` (20) |
    | eTic·DBMob | 100.0% | 1 | `1` (12) |
    | Ürt·Elitra | 10.2% | 1 | `1` (5) |
    | Ürt·Zelmira | 15.4% | 1 | `1` (4) |
    | Ürt·Brango | 98.8% | 1 | `1` (80) |

??? abstract "DOVIZTURU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `TL` (56) |
    | Sip·V1 | 100.0% | 1 | `TL` (56) |
    | Mezb·V3 | 100.0% | 1 | `TL` (36) |
    | eTic·Adım | 100.0% | 1 | `TL` (124) |
    | eTic·DBMob | 100.0% | 1 | `TL` (12) |
    | Ürt·Elitra | 98.0% | 1 | `TL` (48) |
    | Ürt·Zelmira | 92.3% | 1 | `TL` (24) |
    | Ürt·Brango | 100.0% | 1 | `TL` (81) |

??? abstract "OzelKod_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 0.8% | 1 | min `0` · max `210` |

??? abstract "Grubu_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 7.1% | 1 | min `37828` · max `37828` |
    | Sip·V1 | 50.0% | 13 | min `1316` · max `2431` |
    | Mezb·V3 | 55.6% | 20 | min `2076` · max `2096` |
    | eTic·Adım | 16.9% | 10 | min `142` · max `214` |
    | eTic·DBMob | 83.3% | 10 | min `210` · max `219` |
    | Ürt·Elitra | 91.8% | 23 | min `116` · max `1395` |
    | Ürt·Zelmira | 23.1% | 5 | min `7` · max `11` |
    | Ürt·Brango | 100.0% | 78 | min `503` · max `635` |

??? abstract "BORC"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 46.4% | 26 | `5365.25` (1); `12170.503` (1); `15967.28` (1); `13229.03` (1); `300` (1); `1080675.06` (1); `4664.49` (1); `853375.39` (1) |
    | Sip·V1 | 80.4% | 45 | `2102409.295` (1); `18333069.78` (1); `5556926.72` (1); `3036888.722` (1); `193589.92` (1); `3111790.82` (1); `5238693.972` (1); `11760265.106` (1) |
    | Mezb·V3 | 50.0% | 18 | `300` (1); `500` (1); `12640` (1); `102564` (1); `100` (1); `283420` (1); `545` (1); `760` (1) |
    | eTic·Adım | 93.5% | 110 | `3000` (3); `2500` (2); `2000` (2); `3800` (2); `684` (2); `748.92` (1); `79000` (1); `145` (1) |
    | eTic·DBMob | 50.0% | 6 | `1868` (1); `366765.03` (1); `548.69` (1); `1485603.08` (1); `782269.61` (1); `49362.5` (1) |
    | Ürt·Elitra | 67.3% | 33 | `10891.11` (1); `55715.43` (1); `51120.97` (1); `3746.36` (1); `30224.85` (1); `15933.53` (1); `309494.83` (1); `480000` (1) |
    | Ürt·Zelmira | 61.5% | 16 | `98946.5` (1); `35203.1` (1); `2084.67` (1); `1270615.3917` (1); `170612.671875` (1); `59591.9199` (1); `13347.5299` (1); `223983.7185` (1) |
    | Ürt·Brango | 74.1% | 60 | `738650.04` (1); `3978236.8` (1); `3196605.01` (1); `2334438.565` (1); `2573556.11` (1); `1554117.74` (1); `10147445.43` (1); `574700` (1) |

??? abstract "ALACAK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 3.6% | 2 | `863187.31` (1); `9461.05` (1) |
    | Sip·V1 | 12.5% | 7 | `14500` (1); `44566.83` (1); `3000` (1); `37998866.42` (1); `500062.5` (1); `1399896.69` (1); `53672.7` (1) |
    | Mezb·V3 | 80.6% | 29 | `35536` (1); `152000` (1); `1141812.5` (1); `2091463` (1); `4379220` (1); `7675` (1); `672` (1); `500` (1) |
    | eTic·Adım | 0.8% | 1 | `1469710.157677` (1) |
    | Ürt·Elitra | 4.1% | 2 | `3800` (1); `9000` (1) |
    | Ürt·Zelmira | 7.7% | 2 | `1636.37` (1); `166.66` (1) |
    | Ürt·Brango | 11.1% | 9 | `1076696.6706` (1); `15596592.21` (1); `2520540` (1); `87000` (1); `41165` (1); `100000` (1); `95200` (1); `527160` (1) |

??? abstract "BAKIYEBORC"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 44.6% | 25 | `5365.25` (1); `15967.28` (1); `13229.03` (1); `300` (1); `1071214.01` (1); `4664.49` (1); `853375.39` (1); `637.5` (1) |
    | Sip·V1 | 75.0% | 42 | `2102409.295` (1); `18333069.78` (1); `5556926.72` (1); `3036888.722` (1); `193589.92` (1); `3111790.82` (1); `5238693.972` (1); `11760265.106` (1) |
    | Mezb·V3 | 27.8% | 10 | `12640` (1); `100` (1); `211440` (1); `545` (1); `760` (1); `2400` (1); `8619955.5` (1); `10943490` (1) |
    | eTic·Adım | 87.9% | 103 | `3000` (3); `2500` (2); `2000` (2); `3800` (2); `684` (2); `748.92` (1); `79000` (1); `145` (1) |
    | eTic·DBMob | 50.0% | 6 | `1868` (1); `366765.03` (1); `548.69` (1); `1485603.08` (1); `782269.61` (1); `49362.5` (1) |
    | Ürt·Elitra | 67.3% | 33 | `10891.11` (1); `55715.43` (1); `51120.97` (1); `3746.36` (1); `30224.85` (1); `15933.53` (1); `309494.83` (1); `480000` (1) |
    | Ürt·Zelmira | 61.5% | 16 | `98946.5` (1); `35203.1` (1); `2084.67` (1); `1270615.3917` (1); `170612.671875` (1); `57955.5499` (1); `13180.8699` (1); `223983.7185` (1) |
    | Ürt·Brango | 74.1% | 60 | `738650.04` (1); `3978236.8` (1); `3196605.01` (1); `2334438.565` (1); `2573556.11` (1); `1554117.74` (1); `10147445.43` (1); `574700` (1) |

??? abstract "BAKIYEALACAK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 1.8% | 1 | `851016.807` (1) |
    | Sip·V1 | 5.4% | 3 | `23808385.51` (1); `470300.3` (1); `1062167.06` (1) |
    | Mezb·V3 | 66.7% | 24 | `35536` (1); `152000` (1); `1141812.5` (1); `2091463` (1); `4379220` (1); `7675` (1); `672` (1); `500` (1) |
    | eTic·Adım | 5.6% | 7 | `765800` (1); `1465800.657677` (1); `654280.4` (1); `132210` (1); `1800881` (1); `1949040` (1); `2528654.75` (1) |
    | Ürt·Brango | 3.7% | 3 | `1076696.6706` (1); `15596592.21` (1); `2520540` (1) |

??? abstract "AlisHesapPlani_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 2.0% | 1 | min `1716` · max `1716` |

??? abstract "EFaturaBirimi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 87.5% | 2 | `C62` (48); `NIU` (1) |
    | Sip·V1 | 53.6% | 1 | `NIU` (30) |
    | Mezb·V3 | 38.9% | 2 | `NIU` (12); `TNE` (2) |
    | eTic·Adım | 91.1% | 7 | `C62` (60); `NIU` (37); `MTQ` (6); `MTK` (3); `KGM` (3); `EA` (3); `KWH` (1) |
    | eTic·DBMob | 75.0% | 1 | `C62` (9) |
    | Ürt·Elitra | 71.4% | 2 | `C62` (29); `NIU` (6) |
    | Ürt·Brango | 96.3% | 2 | `NIU` (77); `C62` (1) |

??? abstract "Aktarim"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 6.1% | 1 | `1` (3) |
    | Ürt·Brango | 4.9% | 1 | `1` (4) |

??? abstract "DurumKodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 3.6% | 1 | `Aktif` (2) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 56 | 2026-10-20 07:35:01 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:03:16 |
| Sip·V1 | siparis | 56 | 2026-10-13 12:28:52 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:30:08 |
| Mezb·V3 | mezbaha | 36 | 2026-10-13 12:31:04 |
| Topt·V8 | toptan | 0 | 2026-10-13 12:32:41 |
| eTic·Adım | eticaret | 124 | 2026-10-17 12:38:04 |
| eTic·DBMob | eticaret | 12 | 2026-08-24 14:51:55 |
| Ürt·Elitra | uretim | 49 | 2026-09-22 10:05:59 |
| Ürt·Zelmira | uretim | 26 | 2026-03-30 09:30:36 |
| Ürt·Brango | uretim | 81 | 2026-11-11 10:37:19 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/INDMASHIZ.md`</small>

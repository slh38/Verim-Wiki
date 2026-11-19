# FATURADT_DEL

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Log / Silinen / Gölge Tablolar](../moduller/log.md) · **Belge durumu:** ✏️ taslak

> Silinen fatura satırlarının tam kopyası (TGR_FaturaDT_After_Delete). V21 21.281, Altın 10.752. 🟧 __TabloSil buradan silinen stokları bulup toplamları yeniden hesaplar.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `FaturaDT_ID` | int |  |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 2 | `FaturaDT_FID` | int | ✓ | → [FATURADT](../tablolar/FATURADT.md) _(SQL kodundan)_ | · | · | · | · | · | · | · | · | · | · | · |
| 3 | `Fatura_FID` | int | ✓ | → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_ | **100.0** | **99.9** | 31.2 | **100.0** | **98.4** | **94.8** | **94.6** | **100.0** | **91.3** | **100.0** | **97.2** |
| 4 | `Irsaliye_FID` | int | ✓ | → [IRSALIYE](../tablolar/IRSALIYE.md) _(SQL kodundan)_ | 9.1 | **100.0** | **94.9** | **100.0** | 6.1 | **94.3** | **100.0** | **77.8** | **99.7** | **98.8** | **100.0** |
| 5 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ | **99.6** | **99.0** | **97.5** | **99.9** | **99.5** | **100.0** | **59.0** | **99.8** | **94.8** | **96.1** | **88.7** |
| 6 | `CariKart_FID` | int | ✓ | → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_ | **100.0** | **100.0** | **99.5** | **100.0** | **100.0** | **100.0** | **99.7** | **100.0** | **100.0** | **100.0** | **100.0** |
| 7 | `SiparisDT_FID` | int | ✓ | → [SIPARISDT](../tablolar/SIPARISDT.md) _(SQL kodundan)_ | · | · | **59.9** | · | 2.2 | · | 12.0 | 12.6 | 15.2 | · | 44.1 |
| 8 | `FFFaturaDT_FID` | int | ✓ | → [FATURADT](../tablolar/FATURADT.md) _(ad kuralından tahmin)_ | · | · | · | · | · | · | · | · | · | · | · |
| 9 | `IndMasHiz_FID` | int | ✓ | → [INDMASHIZ](../tablolar/INDMASHIZ.md) _(ad kuralından tahmin)_ | · | · | 2.0 | · | 0.4 | · | 39.5 | · | 5.5 | 3.9 | 11.3 |
| 10 | `FasonDT_FID` | int | ✓ | → [FASONDT](../tablolar/FASONDT.md) _(ad kuralından tahmin)_ | · | · | · | · | · | · | · | · | · | · | · |
| 11 | `Depolar_FID` | int | ✓ | → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_ | 9.2 | **100.0** | **94.7** | **100.0** | **99.7** | **94.3** | **99.5** | **100.0** | **100.0** | **100.0** | **100.0** |
| 12 | `Depolar_FID2` | int | ✓ | → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_ | · | · | · | · | · | · | · | · | · | · | · |
| 13 | `Seriler_FID` | int | ✓ | → [SERILER](../tablolar/SERILER.md) _(ad kuralından tahmin)_ | · | · | · | · | · | · | · | · | · | · | · |
| 14 | `TMP_Serino` | int | ✓ |  | 4.5 | **99.7** | 15.1 | **99.8** | 0.7 | 6.7 | **54.3** | 14.3 | · | **60.3** | 15.4 |
| 15 | `ISLEMTARIHI` | datetime | ✓ |  | **100.0** | **100.0** | **99.5** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 16 | `DONEM` | varchar(10) | ✓ |  | 9.2 | **100.0** | **95.1** | **100.0** | 3.5 | **94.3** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 17 | `TURU` | varchar(10) | ✓ |  | 9.2 | **100.0** | **95.1** | **100.0** | **100.0** | **94.3** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 18 | `CARIKODU` | varchar(20) | ✓ |  | 9.2 | **100.0** | **94.6** | **100.0** | **100.0** | **94.3** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 19 | `ACIKLAMA` | varchar(100) | ✓ |  | **100.0** | **100.0** | **99.8** | **100.0** | **100.0** | **100.0** | **100.0** | **99.8** | **100.0** | **100.0** | **100.0** |
| 20 | `GIRENMIKTAR` | decimal(18,6) | ✓ |  | 1.3 | 0.1 | 14.8 | · | 44.8 | 12.2 | 43.1 | 5.7 | **70.3** | 11.3 | 33.3 |
| 21 | `CIKANMIKTAR` | decimal(18,6) | ✓ |  | 7.3 | **97.1** | **76.9** | **97.6** | 2.7 | **72.5** | 44.8 | **93.9** | 21.0 | **84.8** | **55.1** |
| 22 | `MIKTARI` | decimal(18,6) | ✓ |  | 8.8 | **98.9** | **94.7** | **99.9** | 47.8 | **90.2** | **98.0** | **99.8** | **98.1** | **100.0** | **99.7** |
| 23 | `REFBIRIMI` | varchar(10) | ✓ |  | 8.8 | **98.9** | **92.5** | **99.9** | **99.8** | **94.3** | **91.8** | **99.8** | **94.8** | **96.1** | **88.7** |
| 24 | `REFCARP` | decimal(18,6) | ✓ |  | 9.0 | **100.0** | **93.5** | **100.0** | **99.8** | **94.3** | **92.2** | **99.8** | **91.3** | **96.1** | **88.7** |
| 25 | `BIRIMI` | varchar(10) | ✓ |  | 9.2 | **100.0** | **94.2** | **100.0** | **100.0** | **94.3** | **99.3** | **99.8** | **99.4** | **100.0** | **100.0** |
| 26 | `BIRIMFIYAT` | decimal(18,6) | ✓ |  | 8.6 | **98.9** | **84.3** | **99.9** | 1.6 | **64.8** | **94.4** | **99.8** | **89.7** | **93.8** | **93.1** |
| 27 | `PARABIRIMI` | varchar(5) | ✓ |  | 9.2 | **100.0** | **95.1** | **100.0** | 3.5 | **94.3** | **99.9** | **100.0** | **100.0** | **100.0** | **100.0** |
| 28 | `TOPLAM` | decimal(18,6) | ✓ |  | 9.0 | **100.0** | **84.5** | **100.0** | 1.7 | **64.8** | **94.8** | **99.8** | **89.7** | **93.8** | **92.8** |
| 29 | `OZELKOD` | varchar(30) | ✓ |  | · | · | · | · | 30.5 | · | 0.3 | 12.6 | · | · | · |
| 30 | `MASRAF` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 31 | `IND` | decimal(18,6) | ✓ |  | 2.7 | 2.8 | 2.1 | 2.4 | 0.1 | · | 8.5 | · | 6.8 | **67.3** | · |
| 32 | `INDTL` | decimal(18,6) | ✓ |  | 2.4 | 1.8 | 1.9 | 2.4 | · | · | 7.5 | · | 6.8 | **65.4** | · |
| 33 | `KDV` | decimal(18,6) | ✓ |  | 8.7 | **98.9** | 12.1 | **99.9** | 1.5 | **90.7** | **70.4** | **98.0** | **62.6** | 18.7 | 40.8 |
| 34 | `KDVTL` | decimal(18,6) | ✓ |  | 8.5 | **94.5** | 10.2 | **97.6** | 0.7 | **62.2** | **68.6** | **98.0** | **58.4** | 17.9 | 38.0 |
| 35 | `FATURANO` | varchar(20) | ✓ |  | 9.2 | **99.9** | **58.1** | **100.0** | **99.9** | **94.0** | **95.9** | **100.0** | **97.7** | **100.0** | **97.5** |
| 36 | `IRSALIYENO` | varchar(20) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 37 | `DVZBIRIMFIYAT` | decimal(18,6) | ✓ |  | 8.6 | **98.9** | **84.4** | **99.9** | 1.6 | **62.2** | **96.6** | **99.8** | **91.6** | **93.8** | **93.1** |
| 38 | `STOKDOVIZEDERI` | decimal(18,6) | ✓ |  | 8.6 | **98.9** | **84.3** | **99.9** | 1.6 | **62.2** | **92.9** | **99.8** | **91.0** | **93.8** | **92.8** |
| 39 | `IND2` | decimal(18,6) | ✓ |  | 0.1 | · | · | · | · | · | · | · | · | **66.5** | · |
| 40 | `IND3` | decimal(18,6) | ✓ |  | 0.1 | · | · | · | · | · | · | · | · | 0.4 | · |
| 41 | `IND4` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 42 | `SEVKTARIHI` | datetime | ✓ |  | 4.2 | **99.7** | 12.9 | **100.0** | 2.4 | 6.7 | · | · | 6.5 | · | · |
| 43 | `BIRIMMALIYET` | decimal(18,6) | ✓ |  | 7.9 | **97.3** | 9.9 | **99.7** | 0.1 | 42.0 | 29.3 | 48.5 | **74.5** | 21.0 | **56.7** |
| 44 | `TOPLAMMALIYET` | decimal(18,6) | ✓ |  | 6.2 | **67.1** | 6.6 | **77.6** | 0.2 | 32.9 | 34.3 | 48.5 | **79.7** | 21.4 | **66.7** |
| 45 | `IRSALIYETARIHI` | datetime | ✓ |  | 9.0 | **98.9** | **94.4** | **99.9** | 3.0 | **94.3** | **99.7** | **87.4** | **100.0** | **100.0** | **100.0** |
| 46 | `SATICIPRIMORANI` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 47 | `SATICIPRIMI` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 48 | `KODU` | varchar(30) | ✓ |  | 8.8 | **98.9** | **94.7** | **99.9** | **99.9** | **94.3** | **98.6** | **99.8** | **100.0** | **100.0** | **100.0** |
| 49 | `KALAN` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 50 | `ALTIND` | decimal(18,6) | ✓ |  | 0.5 | · | 0.2 | · | · | · | 1.9 | · | · | · | · |
| 51 | `DVZBIRIMMALIYETI` | decimal(18,6) | ✓ |  | 7.9 | **97.3** | 18.0 | **99.7** | 0.2 | 42.0 | **68.2** | 48.5 | **74.5** | 21.0 | **61.7** |
| 52 | `DVZTOPLAMMALIYET` | decimal(18,6) | ✓ |  | 5.9 | **67.1** | 13.3 | **77.6** | 0.2 | 32.9 | **68.2** | 48.5 | **74.5** | 21.0 | **61.4** |
| 53 | `OZELKOD2` | varchar(20) | ✓ |  | 0.2 | 1.0 | 0.2 | 0.1 | 0.1 | · | 1.2 | · | · | · | · |
| 54 | `SATIR` | varchar(8) | ✓ |  | 9.2 | **100.0** | **95.1** | **100.0** | **100.0** | **94.3** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 55 | `OTV` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 56 | `OTVTUTARI` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 57 | `BARKOD` | varchar(30) | ✓ |  | 5.0 | · | 0.4 | · | 1.1 | · | 0.3 | 16.1 | · | · | 11.8 |
| 58 | `KDVSIZTOPLAM` | decimal(18,6) | ✓ |  | 8.6 | **98.9** | **84.3** | **99.9** | 1.6 | **64.8** | **90.9** | **99.8** | **91.0** | **93.8** | **92.8** |
| 59 | `IR_SATIR` | varchar(8) | ✓ |  | · | 0.1 | **73.5** | · | 0.7 | 5.2 | 5.9 | · | 7.4 | · | 2.8 |
| 60 | `TEVKIFAT_KDVSI` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | 0.6 | · | · | · | 0.3 |
| 61 | `SEVIYE` | smallint | ✓ |  | · | · | · | · | · | 20.2 | · | 35.9 | · | · | · |
| 62 | `KALANTUTAR` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 63 | `FFTUTARI` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 64 | `BAGLIMASRAF` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 65 | `ISLEMTIPI` | varchar(25) | ✓ |  | · | · | 6.6 | 0.2 | 2.2 | · | · | · | · | · | · |
| 66 | `LOKASYON` | varchar(20) | ✓ |  | · | 0.3 | 0.3 | 2.3 | **99.5** | · | · | · | · | · | · |
| 67 | `KARSILOKASYON` | varchar(20) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 68 | `CARIADI` | varchar(75) | ✓ |  | 9.2 | **100.0** | **94.6** | **100.0** | **100.0** | **94.3** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 69 | `EKFIYAT1` | decimal(18,6) | ✓ |  | · | · | · | · | 0.4 | · | · | · | · | · | · |
| 70 | `EKFIYAT2` | decimal(18,6) | ✓ |  | · | · | · | · | 0.2 | · | · | · | · | · | · |
| 71 | `EKACIKLAMA` | varchar(60) | ✓ |  | · | 0.3 | 12.0 | 2.3 | **96.6** | · | 40.0 | 3.5 | 2.6 | 14.0 | 15.7 |
| 72 | `OZELKOD3` | varchar(20) | ✓ |  | 0.6 | **75.8** | 6.2 | 11.2 | **51.3** | · | · | · | 4.8 | · | 38.6 |
| 73 | `EKALAN` | varchar(25) | ✓ |  | · | · | · | · | 0.6 | · | 36.8 | · | · | · | 15.4 |
| 74 | `TOTALSTOK` | decimal(18,6) | ✓ |  | 3.9 | **98.7** | **88.3** | **99.9** | 3.2 | **82.9** | 19.0 | **94.1** | 5.2 | · | 5.5 |
| 75 | `SATIRTUTARI` | decimal(18,6) | ✓ |  | 8.6 | **97.2** | **80.2** | **97.6** | 1.5 | **64.8** | **93.6** | **99.8** | **91.0** | **93.8** | **92.8** |
| 76 | `SATIRKARI` | decimal(18,6) | ✓ |  | 5.5 | 30.1 | **76.6** | 20.0 | 1.1 | **70.5** | 41.2 | **80.9** | 22.3 | **79.8** | 47.9 |
| 77 | `STOKDOVIZI` | varchar(10) | ✓ |  | 8.8 | **98.9** | **94.9** | **99.9** | **99.9** | **94.3** | **65.8** | **99.8** | **100.0** | **100.0** | **100.0** |
| 78 | `IS_IRSALIYEDEN` | bit | ✓ |  | · | 0.1 | **73.7** | · | 1.0 | 5.2 | 5.9 | · | 7.4 | · | 2.8 |
| 79 | `ISLEMKODU` | varchar(25) | ✓ |  | 9.2 | **100.0** | **95.1** | **100.0** | **100.0** | **94.3** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 80 | `OzelKod_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ | · | · | · | · | · | · | · | · | · | · | · |
| 81 | `OzelKod2_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ | · | · | 4.3 | · | · | 4.9 | · | · | · | · | · |
| 82 | `OzelKod3_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ | 0.6 | **89.1** | 5.6 | **56.0** | · | · | · | · | · | · | · |
| 83 | `ANABIRIMFIYAT` | decimal(18,6) | ✓ |  | 8.6 | 38.2 | **83.0** | 38.0 | 1.3 | **64.8** | **89.2** | **99.8** | **86.5** | **89.9** | **81.8** |
| 84 | `GC_Tipi` | smallint | ✓ |  | 9.2 | **100.0** | **94.4** | **100.0** | **99.8** | **94.3** | **98.8** | **100.0** | **100.0** | **100.0** | **100.0** |
| 85 | `SATIRKARORANI` | decimal(18,6) | ✓ |  | 3.8 | 0.1 | 20.2 | · | 0.8 | **58.0** | 39.3 | **80.9** | 18.1 | **81.3** | 48.5 |
| 86 | `Upt_Flg` | smallint | ✓ |  | 9.1 | **100.0** | **94.4** | **100.0** | 28.9 | **94.3** | **98.8** | **82.4** | **100.0** | **100.0** | **100.0** |
| 87 | `KarDurum` | smallint | ✓ |  | 0.9 | · | 2.1 | · | · | 32.4 | 10.6 | 3.0 | 9.7 | 10.1 | 8.8 |
| 88 | `HazirMiktar` | decimal(18,6) | ✓ |  | · | 0.1 | · | · | · | · | · | · | · | · | · |
| 89 | `BekleyenMiktar` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 90 | `DeleteDateTime` | datetime | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 91 | `URETICIKODU` | varchar(20) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 92 | `TakimiBozma` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 93 | `Miktar2` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 94 | `Miktar3` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 95 | `EKALAN1` | varchar(50) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 96 | `EKALAN2` | varchar(50) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 97 | `SiparisDT_FID2` | int | ✓ | → [SIPARISDT](../tablolar/SIPARISDT.md) _(ad kuralından tahmin)_ | · | · | · | · | · | · | · | · | · | · | · |
| 98 | `KRS_KONSINYE` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 99 | `KonsinyeFaturaDT_FID` | int | ✓ | → [FATURADT](../tablolar/FATURADT.md) _(ad kuralından tahmin)_ | · | · | · | · | · | · | · | · | · | · | · |
| 100 | `SECIM` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 101 | `OncekiAlis` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 102 | `Kalite` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 103 | `TevkifatYuzde` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 104 | `Miktar4` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 105 | `KdvEderiTL` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 106 | `SatirEderiTL` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 107 | `TakimUrun` | bit | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 108 | `EkVergiler` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 109 | `MatrahEkVergi` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 110 | `Depozito` | smallint | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 111 | `DigerDoviz` | varchar(5) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 112 | `DigerDovizFiyat` | decimal(18,6) | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |
| 113 | `InsertTriggerProcCalisti` | tinyint | ✓ |  | · | · | · | · | · | · | · | · | · | · | · |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `FaturaDT_FID` → [FATURADT](../tablolar/FATURADT.md) _(SQL kodundan)_
- `Fatura_FID` → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_
- `Irsaliye_FID` → [IRSALIYE](../tablolar/IRSALIYE.md) _(SQL kodundan)_
- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_
- `CariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_
- `SiparisDT_FID` → [SIPARISDT](../tablolar/SIPARISDT.md) _(SQL kodundan)_
- `FFFaturaDT_FID` → [FATURADT](../tablolar/FATURADT.md) _(ad kuralından tahmin)_
- `IndMasHiz_FID` → [INDMASHIZ](../tablolar/INDMASHIZ.md) _(ad kuralından tahmin)_
- `FasonDT_FID` → [FASONDT](../tablolar/FASONDT.md) _(ad kuralından tahmin)_
- `Depolar_FID` → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_
- `Depolar_FID2` → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_
- `Seriler_FID` → [SERILER](../tablolar/SERILER.md) _(ad kuralından tahmin)_
- `OzelKod_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `OzelKod2_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `OzelKod3_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `SiparisDT_FID2` → [SIPARISDT](../tablolar/SIPARISDT.md) _(ad kuralından tahmin)_
- `KonsinyeFaturaDT_FID` → [FATURADT](../tablolar/FATURADT.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["FATURADT_DEL"] -->|FaturaDT_FID| n1["FATURADT"]
    n0["FATURADT_DEL"] -->|Fatura_FID| n2["FATURA"]
    n0["FATURADT_DEL"] -->|Irsaliye_FID| n3["IRSALIYE"]
    n0["FATURADT_DEL"] -->|StokKart_FID| n4["STOKKART"]
    n0["FATURADT_DEL"] -->|CariKart_FID| n5["CARIKART"]
    n0["FATURADT_DEL"] -->|SiparisDT_FID| n6["SIPARISDT"]
    n0["FATURADT_DEL"] -->|FFFaturaDT_FID| n1["FATURADT"]
    n0["FATURADT_DEL"] -->|IndMasHiz_FID| n7["INDMASHIZ"]
    n0["FATURADT_DEL"] -->|FasonDT_FID| n8["FASONDT"]
    n0["FATURADT_DEL"] -->|Depolar_FID| n9["DEPOLAR"]
    n0["FATURADT_DEL"] -->|Depolar_FID2| n9["DEPOLAR"]
    n0["FATURADT_DEL"] -->|Seriler_FID| n10["SERILER"]
    n0["FATURADT_DEL"] -->|OzelKod_FID| n11["OZELLIST"]
    n0["FATURADT_DEL"] -->|OzelKod2_FID| n11["OZELLIST"]
    n0["FATURADT_DEL"] -->|OzelKod3_FID| n11["OZELLIST"]
    n0["FATURADT_DEL"] -->|SiparisDT_FID2| n6["SIPARISDT"]
    n0["FATURADT_DEL"] -->|KonsinyeFaturaDT_FID| n1["FATURADT"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (1):** [TGR_FaturaDT_After_Delete](../triggerlar/TGR_FaturaDT_After_Delete.md)

**Okuyanlar (1):** [__TabloSil](../prosedurler/__TabloSil.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__FATURADT_DEL | CLUSTERED | ✓ | ✓ | FaturaDT_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "FaturaDT_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 387 | min `-1` · max `8478900` |
    | Rest·Altın | 100.0% | 4998 | min `-1` · max `1254572` |
    | Sip·V1 | 100.0% | 2183 | min `-1` · max `53364` |
    | Rest·V2 | 100.0% | 3335 | min `1` · max `678267` |
    | Mezb·V3 | 100.0% | 2591 | min `58` · max `26891` |
    | Topt·V8 | 100.0% | 365 | min `-1` · max `10671` |
    | eTic·Adım | 100.0% | 936 | min `8` · max `30186` |
    | eTic·DBMob | 100.0% | 460 | min `80` · max `46909` |
    | Ürt·Elitra | 100.0% | 310 | min `181` · max `9523` |
    | Ürt·Zelmira | 100.0% | 257 | min `46` · max `8428` |
    | Ürt·Brango | 100.0% | 363 | min `1` · max `14224` |

??? abstract "Fatura_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 229 | min `-1` · max `80107` |
    | Rest·Altın | 99.9% | 3646 | min `-1` · max `225605` |
    | Sip·V1 | 31.2% | 323 | min `-1` · max `15346` |
    | Rest·V2 | 100.0% | 1729 | min `1` · max `225537` |
    | Mezb·V3 | 98.4% | 427 | min `16` · max `8085` |
    | Topt·V8 | 94.8% | 222 | min `-1` · max `8709` |
    | eTic·Adım | 94.6% | 315 | min `8` · max `21046` |
    | eTic·DBMob | 100.0% | 276 | min `61` · max `36214` |
    | Ürt·Elitra | 91.3% | 166 | min `66` · max `4170` |
    | Ürt·Zelmira | 100.0% | 58 | min `10` · max `4751` |
    | Ürt·Brango | 97.2% | 160 | min `1` · max `6231` |

??? abstract "Irsaliye_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 9.1% | 222 | min `5` · max `80421` |
    | Rest·Altın | 100.0% | 3675 | min `1` · max `223300` |
    | Sip·V1 | 94.9% | 969 | min `1` · max `18723` |
    | Rest·V2 | 100.0% | 1728 | min `1` · max `224605` |
    | Mezb·V3 | 6.1% | 95 | min `1780` · max `4976` |
    | Topt·V8 | 94.3% | 223 | min `23` · max `8714` |
    | eTic·Adım | 100.0% | 365 | min `8` · max `17437` |
    | eTic·DBMob | 77.8% | 223 | min `44` · max `21084` |
    | Ürt·Elitra | 99.7% | 175 | min `68` · max `3964` |
    | Ürt·Zelmira | 98.8% | 58 | min `10` · max `4751` |
    | Ürt·Brango | 100.0% | 164 | min `1` · max `6243` |

??? abstract "StokKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.6% | 2648 | min `8` · max `301950` |
    | Rest·Altın | 99.0% | 119 | min `1` · max `229` |
    | Sip·V1 | 97.5% | 504 | min `1969` · max `5442` |
    | Rest·V2 | 99.9% | 124 | min `4` · max `3231` |
    | Mezb·V3 | 99.5% | 25 | min `1` · max `5105` |
    | Topt·V8 | 100.0% | 123 | min `11` · max `13967` |
    | eTic·Adım | 59.0% | 163 | min `3` · max `1297` |
    | eTic·DBMob | 99.8% | 226 | min `32` · max `8779` |
    | Ürt·Elitra | 94.8% | 161 | min `65` · max `17081` |
    | Ürt·Zelmira | 96.1% | 133 | min `6` · max `2385` |
    | Ürt·Brango | 88.7% | 91 | min `4334` · max `15637` |

??? abstract "CariKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 358 | min `90` · max `833522` |
    | Rest·Altın | 100.0% | 8 | min `1` · max `64` |
    | Sip·V1 | 99.5% | 217 | min `2` · max `4847` |
    | Rest·V2 | 100.0% | 1 | min `20` · max `20` |
    | Mezb·V3 | 100.0% | 85 | min `10` · max `2748` |
    | Topt·V8 | 100.0% | 105 | min `1` · max `14859` |
    | eTic·Adım | 99.7% | 146 | min `7` · max `5110` |
    | eTic·DBMob | 100.0% | 70 | min `34` · max `68675` |
    | Ürt·Elitra | 100.0% | 63 | min `41` · max `13797` |
    | Ürt·Zelmira | 100.0% | 38 | min `13` · max `3673` |
    | Ürt·Brango | 100.0% | 61 | min `532` · max `3875` |

??? abstract "SiparisDT_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.0% | 0 | min `854189` · max `877599` |
    | Rest·Altın | 0.0% | 1 | min `11` · max `11` |
    | Sip·V1 | 59.9% | 1088 | min `21747` · max `109374` |
    | Mezb·V3 | 2.2% | 16 | min `14467` · max `17668` |
    | eTic·Adım | 12.0% | 101 | min `11615` · max `40201` |
    | eTic·DBMob | 12.6% | 42 | min `125741` · max `160826` |
    | Ürt·Elitra | 15.2% | 37 | min `85771` · max `93940` |
    | Ürt·Brango | 44.1% | 147 | min `3259` · max `5802` |

??? abstract "IndMasHiz_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.0% | 2 | min `1` · max `2042` |
    | Sip·V1 | 2.0% | 10 | min `2` · max `55` |
    | Mezb·V3 | 0.4% | 6 | min `2` · max `33` |
    | eTic·Adım | 39.5% | 28 | min `1` · max `126` |
    | Ürt·Elitra | 5.5% | 9 | min `3` · max `63` |
    | Ürt·Zelmira | 3.9% | 4 | min `1` · max `20` |
    | Ürt·Brango | 11.3% | 22 | min `4` · max `121` |

??? abstract "Depolar_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 9.2% | 2 | min `1` · max `2` |
    | Rest·Altın | 100.0% | 1 | min `1` · max `1` |
    | Sip·V1 | 94.7% | 9 | min `1` · max `14` |
    | Rest·V2 | 100.0% | 1 | min `1` · max `1` |
    | Mezb·V3 | 99.7% | 2 | min `1` · max `3` |
    | Topt·V8 | 94.3% | 1 | min `1` · max `1` |
    | eTic·Adım | 99.5% | 1 | min `1` · max `1` |
    | eTic·DBMob | 100.0% | 2 | min `1` · max `2` |
    | Ürt·Elitra | 100.0% | 1 | min `1` · max `1` |
    | Ürt·Zelmira | 100.0% | 1 | min `1` · max `1` |
    | Ürt·Brango | 100.0% | 2 | min `1` · max `2` |

??? abstract "TMP_Serino"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 4.5% | 210 | `-1` (1); `-2` (1); `-328578` (1); `-7851049` (1); `-7851132` (1); `-7851024` (1); `-8364121` (1); `-8364296` (1) |
    | Rest·Altın | 99.7% | 4962 | `-99` (2); `-100` (1); `-103` (1); `-104` (1); `-105` (1); `-110` (1); `-111` (1); `-108` (1) |
    | Sip·V1 | 15.1% | 346 | `-1230` (1); `-995` (1); `-3662` (1); `-3170` (1); `-3169` (1); `-29041` (1); `-29042` (1); `-28930` (1) |
    | Rest·V2 | 99.8% | 3329 | `-2` (1); `-1` (1); `-3` (1); `-3501` (1); `-4205` (1); `-4204` (1); `-4203` (1); `-4398` (1) |
    | Mezb·V3 | 0.7% | 18 | `-17` (1); `-18` (1); `-19` (1); `-20` (1); `-21` (1); `-22` (1); `-23` (1); `-24` (1) |
    | Topt·V8 | 6.7% | 26 | `-3349` (1); `-3352` (1); `-3369` (1); `-3372` (1); `-3371` (1); `-3370` (1); `-3368` (1); `-3367` (1) |
    | eTic·Adım | 54.3% | 228 | `-929` (43); `-706` (43); `-1501` (43); `-1497` (22); `-707` (22); `-2563` (22); `-704` (14); `-927` (14) |
    | eTic·DBMob | 14.3% | 66 | `-32045` (1); `-32046` (1); `-32047` (1); `-32048` (1); `-32049` (1); `-32050` (1); `-32051` (1); `-32052` (1) |
    | Ürt·Zelmira | 60.3% | 155 | `-6626` (1); `-6625` (1); `-6593` (1); `-6383` (1); `7968` (1); `7652` (1); `7445` (1); `7444` (1) |
    | Ürt·Brango | 15.4% | 13 | `-359` (13); `-360` (13); `-40` (9); `-666` (8); `-791` (3); `-803` (2); `-858` (2); `-1` (1) |

??? abstract "ISLEMTARIHI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 3980 | min `2025-12-17T00:00:00` · max `2026-11-18T14:34:14` |
    | Rest·Altın | 100.0% | 512 | min `2021-02-27T00:00:00` · max `2026-11-13T00:00:00` |
    | Sip·V1 | 99.5% | 195 | min `2025-01-01T00:00:00` · max `2026-08-13T00:00:00` |
    | Rest·V2 | 100.0% | 737 | min `2022-05-09T00:00:00` · max `2026-05-08T00:00:00` |
    | Mezb·V3 | 100.0% | 69 | min `2026-01-03T00:00:00` · max `2026-11-13T00:00:00` |
    | Topt·V8 | 100.0% | 159 | min `2024-01-04T00:00:00` · max `2026-05-19T17:37:32` |
    | eTic·Adım | 100.0% | 151 | min `2025-12-30T00:00:00` · max `2026-11-11T00:00:00` |
    | eTic·DBMob | 100.0% | 147 | min `2026-01-02T00:00:00` · max `2026-11-16T00:00:00` |
    | Ürt·Elitra | 100.0% | 117 | min `2026-01-06T00:00:00` · max `2026-11-06T00:00:00` |
    | Ürt·Zelmira | 100.0% | 50 | min `2026-01-06T00:00:00` · max `2026-11-13T00:00:00` |
    | Ürt·Brango | 100.0% | 110 | min `2025-11-07T00:00:00` · max `2026-11-11T00:00:00` |

??? abstract "DONEM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 9.2% | 12 | `Mart` (85); `Nisan` (68); `Ocak` (57); `Mayıs` (43); `Şubat` (36); `Ağustos` (25); `Kasım` (21); `Eylül` (21) |
    | Rest·Altın | 100.0% | 13 | `Kasım` (736); `Ocak` (582); `Mart` (575); `Aralık` (566); `Ekim` (539); `Şubat` (448); `Nisan` (327); `Agustos` (292) |
    | Sip·V1 | 95.1% | 8 | `Nisan` (691); `Mart` (484); `Şubat` (435); `Ocak` (220); `Mayıs` (186); `Haziran` (125); `Ağustos` (28); `Temmuz` (13) |
    | Rest·V2 | 100.0% | 13 | `Agustos` (533); `Ekim` (416); `Eylül` (379); `Temmuz` (376); `Kasım` (336); `Aralık` (312); `Ocak` (265); `Haziran` (184) |
    | Mezb·V3 | 3.5% | 6 | `Ekim` (41); `Ağustos` (36); `Ocak` (5); `Kasım` (4); `Şubat` (4); `Temmuz` (1) |
    | Topt·V8 | 94.3% | 12 | `Mayıs` (53); `Ocak` (40); `Mart` (35); `Kasım` (34); `Ekim` (34); `Aralık` (30); `Haziran` (29); `Temmuz` (25) |
    | eTic·Adım | 100.0% | 12 | `Aralık` (307); `Şubat` (113); `Ocak` (111); `Temmuz` (98); `Haziran` (54); `Ağustos` (54); `Nisan` (53); `Mart` (41) |
    | eTic·DBMob | 100.0% | 11 | `Ağustos` (77); `Ekim` (70); `Haziran` (55); `Nisan` (42); `Şubat` (41); `Ocak` (40); `Temmuz` (35); `Eylül` (35) |
    | Ürt·Elitra | 100.0% | 11 | `Temmuz` (53); `Mart` (44); `Nisan` (39); `Haziran` (35); `Eylül` (34); `Şubat` (32); `Ağustos` (29); `Ekim` (17) |
    | Ürt·Zelmira | 100.0% | 11 | `Haziran` (117); `Nisan` (38); `Eylül` (21); `Temmuz` (19); `Ekim` (16); `Ocak` (14); `Ağustos` (12); `Mart` (8) |
    | Ürt·Brango | 100.0% | 12 | `Nisan` (53); `Şubat` (46); `Mart` (43); `Temmuz` (39); `Eylül` (39); `Ocak` (37); `Haziran` (34); `Ağustos` (33) |

??? abstract "TURU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 9.2% | 3 | `Stok` (369); `Iskonto` (15); `Hizmet` (2) |
    | Rest·Altın | 100.0% | 2 | `Stok` (4967); `Iskonto` (30) |
    | Sip·V1 | 95.1% | 4 | `Stok` (2128); `Hizmet` (47); `Iskonto` (5); `Muhtelif` (2) |
    | Rest·V2 | 100.0% | 2 | `Stok` (3331); `Iskonto` (4) |
    | Mezb·V3 | 100.0% | 3 | `Stok` (2579); `Hizmet` (10); `Iskonto` (2) |
    | Topt·V8 | 94.3% | 1 | `Stok` (364) |
    | eTic·Adım | 100.0% | 3 | `Stok` (555); `Hizmet` (370); `Iskonto` (11) |
    | eTic·DBMob | 100.0% | 2 | `Stok` (459); `Masraf` (1) |
    | Ürt·Elitra | 100.0% | 2 | `Stok` (294); `Hizmet` (16) |
    | Ürt·Zelmira | 100.0% | 2 | `Stok` (247); `Hizmet` (10) |
    | Ürt·Brango | 100.0% | 2 | `Stok` (322); `Hizmet` (41) |

??? abstract "CARIKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 9.2% | 86 | `PM1` (70); `PR[8 hane]` (61); `AS[8 hane]` (49); `PR[14 hane]` (45); `AS[14 hane]` (40); `P00057` (26); `C0002` (17); `770.00020` (10) |
    | Rest·Altın | 100.0% | 5 | `00001` (4981); `00002` (12); `PR[14 hane]` (3); `00003` (1) |
    | Sip·V1 | 94.6% | 217 | `329.01.054` (94); `320.34.003` (80); `120.27.147` (75); `120.21.084` (64); `120.45.004` (59); `120.21.197` (54); `Y00001` (52); `120.01.099` (51) |
    | Rest·V2 | 100.0% | 1 | `00001` (3335) |
    | Mezb·V3 | 100.0% | 85 | `AS00004` (337); `AS00003` (241); `AS00246` (198); `AS00181` (194); `AS00018` (116); `AS00203` (114); `AS00010` (78); `AS00720` (72) |
    | Topt·V8 | 94.3% | 105 | `603` (61); `PR[14 hane]` (22); `010` (19); `002` (18); `319` (14); `058` (12); `004` (11); `659` (8) |
    | eTic·Adım | 100.0% | 152 | `320.38.032` (192); `120.38.928` (55); `320.038.08` (44); `120.45.02` (26); `120.38.378` (25); `120.34.003` (23); `EPTT00001` (22); `120.38.102` (21) |
    | eTic·DBMob | 100.0% | 68 | `1` (82); `N00043` (57); `TRENDYOL00001` (42); `320.01.007` (41); `292` (18); `120.HB.0001` (16); `308` (13); `2` (12) |
    | Ürt·Elitra | 100.0% | 63 | `320.38.122` (138); `320.38.421` (15); `320.38.193` (14); `PC-00357` (12); `120.71.204` (10); `120.66.213` (7); `120.37.001` (6); `320.38.110` (6) |
    | Ürt·Zelmira | 100.0% | 38 | `331.02` (90); `120.16.013` (20); `120.99.020` (13); `320.01.003` (11); `320.01.141` (11); `120.73.013` (10); `120.99.050` (10); `120.46.008` (10) |
    | Ürt·Brango | 100.0% | 53 | `120.001.41` (83); `320.02.006` (35); `320.01.226` (26); `136.01.004` (22); `120.001.17` (17); `120.001.13` (16); `120.001.11` (15); `120.01.000` (12) |

??? abstract "ACIKLAMA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 3099 | `Mochi Giyilebilir Göğüs Pompası` (20); `Kanz TH1110N Dijital Temassız Alından Ateş Ölçer` (14); `Philips Avent Responce Antikolik Biberon 125 ML SCY670/01` (13); `Philips Avent SCY964/02 Doğal Tepkili 2'li Biberon Emziği 4 …` (12); `Otri Bebe Nazal Aspiratör Yedek Ucu` (12); `Philips Avent SCY903/01 Doğal Tepkili PP Biberon 260ML 1+ Ay` (11); `Philips Avent SCF798/02 Pipetli Bardak Pembe 300 Ml 12+ 7200…` (11); `Philips Avent SCY906/01 Doğal Tepkili PP Biberon 330 ML 3m+` (11) |
    | Rest·Altın | 100.0% | 289 | `İskender Kebap` (329); `Küçük Su` (316); `Yayık Ayran` (300); `Kola` (283); `Mercimek Çorbası` (220); `Lavaş` (214); `Büyük Su` (201); `Paça` (132) |
    | Sip·V1 | 99.8% | 526 | `YEMEK` (186); `deneme` (48); `ALTUS AL 434 P BULAŞIK MAKİNESİ` (42); `ALTUS AL 10123 D ÇAMAŞIR MAKİNESİ` (35); `ALTUS AL 9103 D ÇAMAŞIR MAKİNESİ` (33); `YEDEK PARÇA` (27); `ALTUS AL 709 NFE  DERİN DONDURUCU` (26); `SÜSLER SV-1805 POYRAZ AYAKLI VANTİLATÖR` (26) |
    | Rest·V2 | 100.0% | 164 | `MERCİMEK ÇORBASI` (474); `AÇIK AYRAN` (273); `CİĞER ŞİŞ` (201); `KÜÇÜK SU` (183); `COLA` (161); `ET ŞİŞ` (136); `ADANA KEBAP` (118); `TAVUK ŞİŞ` (107) |
    | Mezb·V3 | 100.0% | 33 | `KUZU` (990); `DANA` (829); `İNEK` (329); `DÜVE` (206); `KEÇİ` (88); `MANDA` (37); `KUZU ALTDETAYLI` (15); `KÖFTE` (11) |
    | Topt·V8 | 100.0% | 237 | `YEMEK` (41); `YEŞİL BOBİN 180GR` (19); `NAKLİYE` (16); `GRİ KARTON` (8); `GRİ MUKAVVA` (7); `deneme` (7); `KAĞIT KÖŞEBENT RULO 30x30x3X2500 MM` (6); `TESTLİNER` (6) |
    | eTic·Adım | 100.0% | 574 | `POSTA KARGOSU GELİRİ (0-20.000 GR)` (33); `YURTİÇİ KARGO GÖNDERİ GELİRİ (30.001GR/100.01 DESİ VE ÜZERİ)` (18); `BOYA FASON İŞÇİLİK` (17); `TERZİ DİKİM` (16); `POSTA KARGOSU GELİRİ (20.001 -30.000 GR/100 DESİ)` (15); `ELMAS  3+1+1+MASA+2PUF  TAKIM CAPPUCCİNO` (11); `#Iskonto` (11); `MP Komisyon Bedeli` (6) |
    | eTic·DBMob | 99.8% | 331 | `Kupon Kullanımı veya Promosyon Nedeniyle Kurumsal Fatura Far…` (27); `SPARANGE M-21 2.1 SAMSUNG ŞARJ ALETİ` (16); `CEP TELEFON  KILIFI` (14); `DUNSPIN BLUETOOTH KULAKLIK DS-F100` (9); `FEEBY İ4 KABLO` (6); `CEP TELEFON KILIFI` (5); `Onaylanan Trendyol Express Tazmin Talebi` (5); `ARMOR MAGSAFE CASE` (4) |
    | Ürt·Elitra | 100.0% | 199 | `ELYAF 90 gr 150 cm TEK YÜZÜ LAMİNELİ` (19); `MATKAP UCU` (10); `3,80 MM 14 BAKLA L:58 CM HAM ZİGZAG YAY` (8); `SİDE KOLTUK (33BB)` (6); `YAPIŞTIRICI ARDA` (6); `NAKLİYE` (6); `SUNTA VİDASI 5*70` (5); `T ÇİVİ ST 38` (3) |
    | Ürt·Zelmira | 100.0% | 137 | `KARTON KUTU` (11); `BELLA ÇALIŞMA MASASI` (7); `LİNEA KOMODİN` (6); `MUTFAK GİDERLERİ` (5); `VİYANA ÇALIŞMA MASASI` (5); `BELLA KOMODİN` (5); `MEBRAN` (5); `PRONTO RANZA BEYAZ-MEŞE` (4) |
    | Ürt·Brango | 100.0% | 152 | `ÇELİK KAPI TEK KANAT EKONOMİK*` (48); `YANGIN KAPISI TEK KANAT BELGELİ*` (22); `ÇELİK KAPI ÇİFT KANAT EKONOMİK*` (18); `ŞAFT KAPAĞI TEK KANAT*` (14); `SAC DKP KESİLMİŞ` (14); `ÇELİK KAPI TEK KANAT*` (13); `ÇELİK KAPI TEK KANAT TOKİ*` (10); `YANGIN KAPISI TEK KANAT BELGELİ* KİLİTLİ` (10) |

??? abstract "GIRENMIKTAR"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 1.3% | 10 | `1` (36); `4` (8); `2` (7); `6` (4); `12` (3); `20` (2); `100` (1); `25` (1) |
    | Rest·Altın | 0.1% | 4 | `1` (12); `11` (1); `44` (1); `3` (1) |
    | Sip·V1 | 14.8% | 76 | `1` (89); `2` (18); `90` (18); `10` (15); `18` (13); `50` (13); `6` (13); `20` (11) |
    | Mezb·V3 | 44.8% | 531 | `18.76` (20); `21` (20); `23.06` (20); `15.44` (16); `1` (13); `22.27` (11); `24.7` (10); `22.38` (10) |
    | Topt·V8 | 12.2% | 36 | `1` (12); `1188` (1); `26380` (1); `11` (1); `22` (1); `33` (1); `44` (1); `55` (1) |
    | eTic·Adım | 43.1% | 72 | `1` (182); `4` (25); `3` (22); `2` (22); `7` (10); `5` (9); `6` (7); `10` (6) |
    | eTic·DBMob | 5.7% | 12 | `1` (10); `2` (3); `16` (2); `10` (2); `5` (2); `4` (1); `18` (1); `60` (1) |
    | Ürt·Elitra | 70.3% | 107 | `1` (24); `20` (13); `2` (13); `4` (8); `30` (7); `10` (7); `5` (7); `400` (6) |
    | Ürt·Zelmira | 11.3% | 11 | `1` (11); `30` (5); `45` (3); `30000` (2); `90` (2); `35` (1); `40` (1); `350` (1) |
    | Ürt·Brango | 33.3% | 69 | `1` (16); `200` (12); `220` (11); `2` (3); `3` (3); `5000` (3); `15` (2); `6200` (2) |

??? abstract "CIKANMIKTAR"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 7.3% | 5 | `1` (287); `2` (6); `3` (3); `8` (1); `5` (1) |
    | Rest·Altın | 97.1% | 23 | `1` (4690); `2` (50); `3` (15); `22` (8); `5` (6); `0.5` (6); `4` (2); `7` (2) |
    | Sip·V1 | 76.9% | 110 | `1` (551); `2` (227); `5` (175); `10` (141); `3` (79); `4` (74); `6` (54); `20` (51) |
    | Rest·V2 | 97.6% | 9 | `1` (3226); `4` (8); `2` (8); `1.5` (6); `3` (4); `6` (1); `10` (1); `7` (1) |
    | Mezb·V3 | 2.7% | 41 | `1` (8); `3` (5); `5` (5); `4` (3); `2` (3); `6` (3); `7` (2); `8` (2) |
    | Topt·V8 | 72.5% | 141 | `1` (59); `1000` (12); `500` (10); `3000` (9); `2000` (7); `1500` (6); `100` (6); `5000` (6) |
    | eTic·Adım | 44.8% | 154 | `1` (132); `2` (44); `10` (15); `4` (13); `3` (8); `5` (8); `20` (7); `100` (6) |
    | eTic·DBMob | 93.9% | 53 | `1` (271); `2` (31); `4` (19); `10` (12); `1000` (11); `3` (7); `10000` (6); `4000` (4) |
    | Ürt·Elitra | 21.0% | 13 | `1` (28); `2` (16); `4` (8); `20` (2); `5.5` (2); `16` (2); `22` (1); `3` (1) |
    | Ürt·Zelmira | 84.8% | 58 | `1` (84); `2` (16); `20` (8); `15` (7); `10` (5); `14` (5); `5` (5); `7` (4) |
    | Ürt·Brango | 55.1% | 68 | `1` (23); `10` (16); `3` (15); `20` (13); `4` (7); `6` (7); `2` (6); `60` (6) |

??? abstract "MIKTARI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 8.8% | 12 | `1` (332); `2` (13); `4` (8); `6` (4); `3` (3); `12` (3); `20` (2); `5` (2) |
    | Rest·Altın | 98.9% | 33 | `1` (4800); `2` (83); `3` (25); `5` (9); `22` (8); `0.5` (6); `4` (4); `20` (4) |
    | Sip·V1 | 94.7% | 145 | `1` (714); `2` (248); `5` (185); `10` (152); `3` (89); `4` (80); `6` (67); `20` (59) |
    | Rest·V2 | 99.9% | 36 | `1` (3272); `4` (9); `2` (8); `1.5` (6); `3` (5); `6` (1); `183` (1); `172` (1) |
    | Mezb·V3 | 47.8% | 568 | `1` (25); `18.76` (20); `21` (20); `23.06` (20); `15.44` (16); `22.27` (11); `24.7` (10); `22.38` (10) |
    | Topt·V8 | 90.2% | 174 | `1` (92); `1000` (12); `500` (10); `3000` (9); `2000` (7); `1500` (6); `100` (6); `2500` (6) |
    | eTic·Adım | 98.0% | 223 | `1` (352); `2` (72); `4` (38); `3` (34); `5` (21); `10` (21); `7` (14); `6` (12) |
    | eTic·DBMob | 99.8% | 54 | `1` (282); `2` (34); `4` (20); `10` (14); `1000` (11); `3` (8); `10000` (6); `5` (6) |
    | Ürt·Elitra | 98.1% | 111 | `1` (72); `2` (30); `4` (16); `20` (15); `10` (8); `30` (7); `5` (7); `400` (6) |
    | Ürt·Zelmira | 100.0% | 63 | `1` (98); `2` (16); `20` (8); `15` (7); `30` (7); `10` (6); `14` (5); `5` (5) |
    | Ürt·Brango | 99.7% | 125 | `1` (78); `3` (18); `10` (17); `20` (13); `200` (12); `220` (11); `2` (9); `6` (8) |

??? abstract "REFBIRIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 8.8% | 2 | `Adet` (369); `ADET` (2) |
    | Rest·Altın | 98.9% | 1 | `Adet` (4967) |
    | Sip·V1 | 92.5% | 4 | `ADET` (2096); `KG` (24); `adet` (1); `KOLİ` (1) |
    | Rest·V2 | 99.9% | 1 | `Adet` (3331) |
    | Mezb·V3 | 99.8% | 3 | `ADET` (2500); `Kg` (81); `Adet` (4) |
    | Topt·V8 | 94.3% | 4 | `Adet` (212); `Kg` (137); `Mt` (12); `M2` (3) |
    | eTic·Adım | 91.8% | 10 | `Adet` (537); `M2` (193); `Takım` (69); `Kg` (29); `adet` (15); `Metre` (7); `M3` (5); `KM` (2) |
    | eTic·DBMob | 99.8% | 1 | `ADET` (459) |
    | Ürt·Elitra | 94.8% | 9 | `ADET` (175); `KG` (42); `MT` (31); `TAKIM` (25); `TOP` (8); `TNK` (7); `KOLİ` (3); `BLOK` (2) |
    | Ürt·Zelmira | 96.1% | 5 | `Adet` (235); `M2` (5); `Takım` (3); `METRE` (3); `M` (1) |
    | Ürt·Brango | 88.7% | 7 | `Adet` (270); `Kg` (23); `ADET(UNIT)` (15); `EA` (5); `Paket` (3); `KOLİ` (3); `Takım` (3) |

??? abstract "REFCARP"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 9.0% | 1 | `1` (384) |
    | Rest·Altın | 100.0% | 1 | `1` (4997) |
    | Sip·V1 | 93.5% | 3 | `1` (2137); `10` (5); `20` (4) |
    | Rest·V2 | 100.0% | 1 | `1` (3335) |
    | Mezb·V3 | 99.8% | 1 | `1` (2587) |
    | Topt·V8 | 94.3% | 1 | `1` (364) |
    | eTic·Adım | 92.2% | 3 | `1` (859); `0.03599` (2); `0.029736` (2) |
    | eTic·DBMob | 99.8% | 1 | `1` (459) |
    | Ürt·Elitra | 91.3% | 1 | `1` (283) |
    | Ürt·Zelmira | 96.1% | 1 | `1` (247) |
    | Ürt·Brango | 88.7% | 1 | `1` (322) |

??? abstract "BIRIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 9.2% | 3 | `Adet` (369); `Net` (15); `ADET` (2) |
    | Rest·Altın | 100.0% | 3 | `Adet` (4967); `Net` (27); `Yüzde` (3) |
    | Sip·V1 | 94.2% | 8 | `ADET` (2094); `Adet` (26); `KG` (20); `KOLİ` (10); `Net` (5); `Teneke` (4); `adet` (1); `Kg` (1) |
    | Rest·V2 | 100.0% | 3 | `Adet` (3331); `Yüzde` (3); `Net` (1) |
    | Mezb·V3 | 100.0% | 5 | `KG` (2500); `Kg` (81); `Adet` (6); `Net` (2); `ADET` (1) |
    | Topt·V8 | 94.3% | 4 | `Adet` (212); `Kg` (137); `Mt` (12); `M2` (3) |
    | eTic·Adım | 99.3% | 14 | `Adet` (617); `M2` (162); `Takım` (69); `Kg` (29); `adet` (15); `Net` (10); `Metre` (7); `KWH` (5) |
    | eTic·DBMob | 99.8% | 1 | `ADET` (459) |
    | Ürt·Elitra | 99.4% | 9 | `ADET` (189); `KG` (40); `MT` (30); `TAKIM` (28); `TOP` (8); `TNK` (7); `KOLİ` (3); `BLOK` (2) |
    | Ürt·Zelmira | 100.0% | 6 | `Adet` (235); `ADET` (10); `M2` (5); `Takım` (3); `METRE` (3); `M` (1) |
    | Ürt·Brango | 100.0% | 8 | `Adet` (310); `Kg` (23); `ADET(UNIT)` (15); `EA` (5); `Paket` (3); `KOLİ` (3); `Takım` (3); `ADET` (1) |

??? abstract "BIRIMFIYAT"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 8.6% | 305 | `1000` (5); `359.99` (5); `1` (5); `1299.99` (4); `689.99` (4); `369.99` (3); `1999.99` (3); `539.99` (3) |
    | Rest·Altın | 98.9% | 186 | `10` (332); `30` (320); `40` (266); `0.01` (222); `20` (190); `35` (177); `100` (135); `75` (131) |
    | Sip·V1 | 84.3% | 866 | `1` (128); `0.01` (71); `100` (37); `12870` (14); `14000` (13); `15600` (12); `4300` (11); `1905` (10) |
    | Rest·V2 | 99.9% | 124 | `80` (206); `35` (145); `50` (143); `25` (129); `30` (128); `115` (124); `45` (108); `75` (104) |
    | Mezb·V3 | 1.6% | 17 | `850` (7); `1050` (5); `950` (4); `1550` (4); `1300` (3); `1185` (3); `1140` (2); `2` (2) |
    | Topt·V8 | 64.8% | 160 | `1` (26); `21` (6); `17` (6); `15` (5); `2.43` (4); `20.5` (4); `13.45` (4); `20.05` (4) |
    | eTic·Adım | 94.4% | 415 | `500` (55); `28.75` (14); `8.8` (13); `23.51` (9); `727.767` (9); `20` (7); `13` (7); `232.18` (6) |
    | eTic·DBMob | 99.8% | 220 | `25` (15); `500` (15); `400` (12); `200` (10); `100` (9); `300` (9); `685` (9); `15` (8) |
    | Ürt·Elitra | 89.7% | 163 | `87` (18); `45` (10); `400` (8); `2000` (6); `1000` (6); `1` (6); `1600` (5); `250` (5) |
    | Ürt·Zelmira | 93.8% | 131 | `14000` (8); `13000` (8); `11500` (5); `30650` (5); `10500` (5); `27300` (5); `35300` (4); `4700` (4) |
    | Ürt·Brango | 93.1% | 164 | `130` (11); `125` (8); `250` (8); `170` (8); `19` (8); `0.74` (7); `50` (6); `100` (6) |

??? abstract "PARABIRIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 9.2% | 1 | `TL` (386) |
    | Rest·Altın | 100.0% | 2 | `TL` (4988); `$` (7) |
    | Sip·V1 | 95.1% | 2 | `TL` (2154); `$` (28) |
    | Rest·V2 | 100.0% | 1 | `TL` (3335) |
    | Mezb·V3 | 3.5% | 1 | `TL` (91) |
    | Topt·V8 | 94.3% | 1 | `TL` (364) |
    | eTic·Adım | 99.9% | 3 | `TL` (873); `$` (59); `€` (3) |
    | eTic·DBMob | 100.0% | 2 | `TL` (370); `$` (90) |
    | Ürt·Elitra | 100.0% | 3 | `TL` (291); `€` (15); `$` (4) |
    | Ürt·Zelmira | 100.0% | 2 | `TL` (256); `$` (1) |
    | Ürt·Brango | 100.0% | 3 | `TL` (252); `$` (77); `€` (34) |

??? abstract "TOPLAM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 9.0% | 323 | `1000` (5); `359.99` (5); `1` (5); `689.99` (4); `369.99` (3); `1999.99` (3); `1299.99` (3); `459.99` (3) |
    | Rest·Altın | 100.0% | 263 | `10` (334); `30` (315); `40` (265); `0.01` (220); `20` (191); `35` (176); `75` (130); `100` (129) |
    | Sip·V1 | 84.5% | 1308 | `1` (128); `0.01` (52); `100` (32); `500` (9); `0.02` (8); `5000` (7); `43000` (7); `12` (6) |
    | Rest·V2 | 100.0% | 166 | `80` (206); `35` (145); `50` (144); `30` (128); `25` (127); `115` (124); `45` (108); `75` (103) |
    | Mezb·V3 | 1.7% | 39 | `1140` (2); `496` (2); `7750` (2); `160` (2); `1235` (1); `1159` (1); `1662.5` (1); `1912.5` (1) |
    | Topt·V8 | 64.8% | 206 | `1` (25); `1000` (3); `110880` (3); `500` (2); `5220` (2); `19875` (2); `8804` (2); `10` (2) |
    | eTic·Adım | 94.8% | 531 | `41.44` (6); `232.18` (6); `23.51` (6); `15.42` (6); `70.42` (6); `30` (5); `1000` (5); `30000` (5) |
    | eTic·DBMob | 99.8% | 263 | `500` (19); `400` (13); `685` (9); `20000` (8); `1000` (8); `300` (8); `1500` (7); `200` (7) |
    | Ürt·Elitra | 89.7% | 214 | `4000` (8); `2000` (6); `3000` (5); `45` (4); `2400` (4); `3600` (4); `1000` (4); `2666.67` (4) |
    | Ürt·Zelmira | 93.8% | 207 | `13000` (7); `14000` (4); `12320` (4); `9350` (3); `5670` (3); `40000` (2); `35300` (2); `4700` (2) |
    | Ürt·Brango | 92.8% | 261 | `2500` (5); `1500` (5); `750` (5); `98000` (5); `250` (4); `660` (4); `705` (4); `13800` (4) |

??? abstract "OZELKOD"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 0.0% | 1 | `1` (1) |
    | Mezb·V3 | 30.5% | 5 | `5` (599); `1` (103); `3` (73); `2` (8); `6` (6) |
    | eTic·Adım | 0.3% | 1 | `TRD` (3) |
    | eTic·DBMob | 12.6% | 2 | `TRD` (42); `HB` (16) |

??? abstract "MASRAF"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.0% | 0 | min `257.2` · max `1100` |

??? abstract "IND"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 2.7% | 29 | `25` (31); `50` (31); `10` (24); `30` (8); `70` (5); `5` (3); `35` (3); `20` (2) |
    | Rest·Altın | 2.8% | 27 | `100` (26); `1` (4); `0.9901` (2); `0.4975` (2); `99.9001` (2); `10` (2); `0.8264` (2); `2` (1) |
    | Sip·V1 | 2.1% | 13 | `50` (14); `100` (8); `5` (8); `10` (4); `16.67` (3); `70` (3); `7` (2); `45` (2) |
    | Rest·V2 | 2.4% | 3 | `100` (77); `15` (3); `0.9009` (1) |
    | Mezb·V3 | 0.1% | 2 | `3.97` (1); `1.96` (1) |
    | eTic·Adım | 8.5% | 20 | `68` (36); `67` (12); `36.77` (4); `54` (3); `65` (3); `63` (3); `66` (3); `69` (3) |
    | Ürt·Elitra | 6.8% | 5 | `10` (13); `15` (4); `22` (2); `5` (1); `12` (1) |
    | Ürt·Zelmira | 67.3% | 2 | `50` (171); `8` (2) |

??? abstract "INDTL"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 2.4% | 102 | `104.54` (3); `99` (3); `989.53` (3); `909.09` (2); `408.85` (2); `98.18` (2); `313.63` (2); `20.9` (2) |
    | Rest·Altın | 1.8% | 19 | `72.7273` (11); `177.2727` (2); `136.3636` (2); `127.2727` (2); `0.0091` (2); `422.91` (1); `24.54` (1); `4.45` (1) |
    | Sip·V1 | 1.9% | 17 | `0.42` (11); `0.99` (7); `0.05` (6); `0.58` (3); `30.15` (3); `0.07` (2); `0.65` (1); `0.21` (1) |
    | Rest·V2 | 2.4% | 49 | `9.0909` (6); `31.8182` (5); `194.9153` (4); `8.4746` (4); `21.1864` (4); `209.0909` (3); `100` (3); `27.2727` (2) |
    | eTic·Adım | 7.5% | 25 | `2007.05` (4); `2012.84` (3); `5517.14` (3); `272.83` (3); `320.58` (3); `2804.82` (3); `668` (3); `2544.09` (3) |
    | Ürt·Elitra | 6.8% | 15 | `85.5` (2); `81.4` (2); `105.2` (2); `18.4` (2); `96` (2); `99` (2); `2437.5` (1); `1566.2` (1) |
    | Ürt·Zelmira | 65.4% | 153 | `7150` (4); `7700` (3); `3118.5` (3); `6776` (3); `2585` (2); `4675` (2); `5142.5` (2); `6900` (2) |

??? abstract "KDV"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 8.7% | 3 | `10` (276); `20` (83); `1` (7) |
    | Rest·Altın | 98.9% | 2 | `10` (4924); `18` (40) |
    | Sip·V1 | 12.1% | 3 | `20` (169); `1` (69); `10` (40) |
    | Rest·V2 | 99.9% | 4 | `10` (2768); `18` (526); `20` (23); `1` (14) |
    | Mezb·V3 | 1.5% | 2 | `18` (38); `1` (1) |
    | Topt·V8 | 90.7% | 2 | `20` (347); `1` (3) |
    | eTic·Adım | 70.4% | 3 | `20` (424); `1` (144); `10` (91) |
    | eTic·DBMob | 98.0% | 3 | `20` (443); `18` (7); `8` (1) |
    | Ürt·Elitra | 62.6% | 4 | `20` (103); `10` (31); `8` (31); `18` (29) |
    | Ürt·Zelmira | 18.7% | 3 | `20` (38); `1` (5); `10` (5) |
    | Ürt·Brango | 40.8% | 3 | `20` (110); `1` (26); `10` (12) |

??? abstract "KDVTL"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 8.5% | 308 | `90.91` (7); `31.36` (5); `0.09` (4); `61.66` (3); `81.82` (3); `60` (3); `102.27` (3); `25.45` (3) |
    | Rest·Altın | 94.5% | 241 | `0.91` (327); `2.73` (315); `3.64` (265); `1.82` (190); `3.18` (176); `6.82` (130); `9.09` (129); `10` (114) |
    | Sip·V1 | 10.2% | 62 | `0.17` (47); `0.01` (46); `0.08` (11); `0.09` (7); `1000` (7); `50` (6); `2` (6); `72.3` (6) |
    | Rest·V2 | 97.6% | 194 | `7.27` (200); `10.45` (122); `4.55` (121); `3.18` (118); `2.73` (94); `4.09` (90); `6.82` (89); `2.27` (72) |
    | Mezb·V3 | 0.7% | 17 | `222.3` (1); `208.62` (1); `299.25` (1); `344.25` (1); `229.5` (1); `203.49` (1); `238.68` (1); `191.25` (1) |
    | Topt·V8 | 62.2% | 197 | `0.17` (25); `200` (3); `22176` (3); `100` (2); `400` (2); `870` (2); `3975` (2); `1760.8` (2) |
    | eTic·Adım | 68.6% | 362 | `0.5` (9); `0.38` (6); `0.41` (6); `2.32` (6); `0.47` (6); `0.24` (6); `3.08` (6); `14.08` (6) |
    | eTic·DBMob | 98.0% | 256 | `83.33` (19); `66.67` (13); `114.17` (9); `3333.33` (8); `166.67` (8); `50` (8); `250` (7); `33.33` (7) |
    | Ürt·Elitra | 58.4% | 166 | `533.33` (4); `11520` (3); `8.1` (3); `720` (2); `16.2` (2); `34` (2); `83.93` (2); `300` (2) |
    | Ürt·Zelmira | 17.9% | 45 | `302.4` (2); `2940` (1); `700` (1); `1368` (1); `2130` (1); `1100` (1); `392` (1); `2646` (1) |
    | Ürt·Brango | 38.0% | 121 | `1300` (3); `30400` (3); `50` (2); `63` (2); `62000` (2); `217.82` (2); `198.02` (2); `24000` (2) |

??? abstract "FATURANO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 9.2% | 220 | `TS[14 hane]` (153); `ISE[13 hane]` (126); `YF[14 hane]` (37); `ISF[13 hane]` (11); `FIS[7 hane]/00116` (7); `FIS[7 hane]/00188` (5); `BH[14 hane]` (4); `UAS[13 hane]` (4) |
    | Rest·Altın | 99.9% | 3473 | `[16 hane]` (603); `FTS000000/000369` (15); `FTS000000/001172` (13); `FTS000000/000808` (12); `FTS000000/001604` (12); `FTS000000/002109` (10); `FTS000000/000236` (9); `FTS000000/002429` (9) |
    | Sip·V1 | 58.1% | 452 | `APB[13 hane]` (99); `KYS[7 hane]/01640` (59); `KYS[7 hane]/02410` (36); `KYS[7 hane]/01035` (32); `FİS[7 hane]/00001` (30); `HRZ[13 hane]` (25); `FİS[7 hane]/00011` (24); `ANK[7 hane]/00763` (23) |
    | Rest·V2 | 100.0% | 1683 | `FTS000000/028290` (68); `FTS000000/023607` (45); `FTS000000/027103` (44); `FTS000000/033264` (40); `FTS000000/004086` (31); `FTS000000/027514` (21); `FTS000000/000049` (14); `FTS000000/025405` (14) |
    | Mezb·V3 | 99.9% | 364 | `00001` (215); `00009` (138); `001634` (76); `001159` (73); `001031` (65); `000196` (59); `00002` (55); `001107` (50) |
    | Topt·V8 | 94.0% | 215 | `TRF[13 hane]` (261); `SNY00005` (19); `EEY[13 hane]` (17); `GIB[13 hane]` (10); `KHM[13 hane]` (9); `TRE[13 hane]` (7); `TRA[13 hane]` (7); `SMK[13 hane]` (6) |
    | eTic·Adım | 95.9% | 277 | `SHZ[13 hane]` (194); `ARF[13 hane]` (102); `PTT[13 hane]` (66); `FİS[7 hane]/02112` (38); `FİS[7 hane]/00589` (25); `HD[14 hane]` (22); `KYS[13 hane]` (18); `FİS[7 hane]/02113` (11) |
    | eTic·DBMob | 100.0% | 252 | `OZK[13 hane]` (140); `OZA[13 hane]` (52); `FİS-MERKEZ/00032` (13); `FİS-SUBE00/00105` (9); `FİS-MERKEZ/00005` (9); `FİS-MERKEZ/00013` (8); `OTF000000/000006` (7); `OTF000000/000001` (5) |
    | Ürt·Elitra | 97.7% | 169 | `ELT-013-00/01030` (12); `ELT-013-00/01357` (8); `ELT-013-00/00359` (7); `ELT-013-00/00246` (6); `ELT-013-00/00306` (6); `ELT-013-00/00544` (6); `ELT-013-00/00445` (5); `ELT-013-00/00916` (5) |
    | Ürt·Zelmira | 100.0% | 57 | `RAM[13 hane]` (163); `HAS[13 hane]` (33); `GHF[13 hane]` (16); `ZMF[13 hane]` (9); `SAR[13 hane]` (7); `TEF[13 hane]` (5); `A[15 hane]` (5); `PLS[13 hane]` (4) |
    | Ürt·Brango | 97.5% | 149 | `[16 hane]` (155); `GNS[13 hane]` (26); `GVC[13 hane]` (10); `YMK[13 hane]` (9); `FİS[7 hane]/00080` (8); `FİS[7 hane]/00002` (7); `FİS[7 hane]/00066` (7); `BRF[13 hane]` (6) |

??? abstract "DVZBIRIMFIYAT"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 8.6% | 305 | `1000` (5); `359.99` (5); `1` (5); `1299.99` (4); `689.99` (4); `369.99` (3); `1999.99` (3); `539.99` (3) |
    | Rest·Altın | 98.9% | 187 | `10` (332); `30` (320); `40` (266); `0.01` (222); `20` (190); `35` (177); `100` (135); `75` (131) |
    | Sip·V1 | 84.4% | 868 | `1` (128); `0.01` (71); `100` (37); `12870` (14); `14000` (13); `15600` (12); `4300` (11); `1905` (10) |
    | Rest·V2 | 99.9% | 124 | `80` (206); `35` (145); `50` (143); `25` (129); `30` (128); `115` (124); `45` (108); `75` (104) |
    | Mezb·V3 | 1.6% | 17 | `850` (7); `1050` (5); `950` (4); `1550` (4); `1300` (3); `1185` (3); `1140` (2); `2` (2) |
    | Topt·V8 | 62.2% | 152 | `1` (26); `17` (6); `21` (5); `15` (5); `2.43` (4); `20.5` (4); `13.45` (4); `20.05` (4) |
    | eTic·Adım | 96.6% | 424 | `500` (55); `28.75` (14); `8.8` (13); `23.51` (9); `2028.36` (9); `1507.53` (9); `727.767` (9); `20` (7) |
    | eTic·DBMob | 99.8% | 307 | `25` (15); `15` (9); `13.853412` (9); `20` (7); `5` (7); `30` (7); `10` (6); `1.050322` (6) |
    | Ürt·Elitra | 91.6% | 174 | `87` (18); `45` (10); `39940` (6); `2000` (6); `1000` (6); `1` (6); `1600` (5); `250` (5) |
    | Ürt·Zelmira | 93.8% | 131 | `14000` (8); `13000` (8); `11500` (5); `30650` (5); `10500` (5); `27300` (5); `35300` (4); `4700` (4) |
    | Ürt·Brango | 93.1% | 181 | `125` (8); `170` (8); `19` (8); `250` (7); `50` (6); `150` (6); `60` (6); `4900` (6) |

??? abstract "STOKDOVIZEDERI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 8.6% | 310 | `1000` (5); `359.99` (5); `1` (5); `689.99` (4); `369.99` (3); `1999.99` (3); `1299.99` (3); `459.99` (3) |
    | Rest·Altın | 98.9% | 244 | `10` (331); `30` (315); `40` (265); `0.01` (220); `20` (191); `35` (176); `75` (130); `100` (129) |
    | Sip·V1 | 84.3% | 1285 | `1` (125); `0.01` (58); `100` (32); `500` (9); `5000` (7); `0.02` (7); `4300` (7); `12` (6) |
    | Rest·V2 | 99.9% | 162 | `80` (206); `35` (145); `50` (144); `30` (128); `25` (127); `115` (124); `45` (108); `75` (103) |
    | Mezb·V3 | 1.6% | 33 | `1300` (3); `1185` (3); `1140` (2); `496` (2); `7750` (2); `160` (2); `1235` (1); `1159` (1) |
    | Topt·V8 | 62.2% | 198 | `1` (25); `1000` (3); `110880` (3); `500` (2); `5220` (2); `19875` (2); `8804` (2); `10` (2) |
    | eTic·Adım | 92.9% | 528 | `28.75` (7); `41.44` (6); `232.18` (6); `23.51` (6); `15.42` (6); `70.42` (6); `30` (5); `30000` (5) |
    | eTic·DBMob | 99.8% | 348 | `13.853412` (9); `20000` (8); `5` (5); `15` (5); `30` (5); `1.050322` (5); `13` (4); `3000` (4) |
    | Ürt·Elitra | 91.0% | 225 | `4000` (8); `2000` (6); `39940` (4); `45` (4); `2400` (4); `1000` (4); `3000` (4); `2666.67` (4) |
    | Ürt·Zelmira | 93.8% | 207 | `13000` (7); `14000` (4); `12320` (4); `9350` (3); `5670` (3); `40000` (2); `35300` (2); `4700` (2) |
    | Ürt·Brango | 92.8% | 269 | `2500` (5); `1500` (5); `750` (5); `98000` (5); `660` (4); `705` (4); `13800` (4); `250` (3) |

??? abstract "IND2"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.1% | 2 | `5` (2); `15` (1) |
    | Rest·Altın | 0.0% | 1 | `1` (2) |
    | Ürt·Zelmira | 66.5% | 5 | `15` (93); `10` (59); `20` (11); `5` (7); `13.5` (1) |

??? abstract "IND3"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.1% | 1 | `33` (1) |
    | Ürt·Zelmira | 0.4% | 1 | `5` (1) |

??? abstract "SEVKTARIHI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 4.2% | 196 | min `2026-01-01T11:38:21` · max `2026-11-18T14:25:59` |
    | Rest·Altın | 99.7% | 4241 | min `2023-02-09T13:49:35` · max `2026-11-13T16:25:58` |
    | Sip·V1 | 12.9% | 238 | min `2026-01-15T13:06:38` · max `2026-08-13T12:28:37` |
    | Rest·V2 | 100.0% | 2365 | min `2022-05-09T10:42:30` · max `2026-05-08T01:20:29` |
    | Mezb·V3 | 2.4% | 18 | min `2026-08-05T10:59:29` · max `2026-11-12T16:51:48` |
    | Topt·V8 | 6.7% | 25 | min `2026-05-19T10:05:59` · max `2026-05-19T17:38:57` |
    | Ürt·Elitra | 6.5% | 10 | min `2025-11-20T00:00:00` · max `2026-05-21T00:00:00` |

??? abstract "BIRIMMALIYET"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 7.9% | 216 | `21.66` (42); `245719.97` (33); `335.92` (6); `909.09` (4); `1181.81` (4); `313.63` (4); `0.91` (4); `308.32` (3) |
    | Rest·Altın | 97.3% | 216 | `9.09` (328); `27.27` (312); `36.36` (264); `0.01` (220); `18.18` (190); `31.82` (177); `90.91` (159); `100` (137) |
    | Sip·V1 | 9.9% | 70 | `0.83` (46); `0.99` (46); `0.41` (15); `80` (10); `0.91` (7); `0.94` (6); `1650` (6); `100` (5) |
    | Rest·V2 | 99.7% | 206 | `72.73` (248); `104.55` (134); `31.82` (123); `45.45` (120); `27.27` (95); `40.91` (90); `22.73` (75); `181.82` (68) |
    | Mezb·V3 | 0.1% | 1 | `160` (2) |
    | Topt·V8 | 42.0% | 58 | `0.83` (25); `24` (18); `12.1` (15); `8` (11); `17.7` (8); `17400` (7); `0.59` (7); `169.49` (5) |
    | eTic·Adım | 29.3% | 113 | `1252.35` (49); `3300` (18); `425.81` (12); `68.72` (8); `900` (8); `1.23` (6); `2922.46` (6); `3.02` (5) |
    | eTic·DBMob | 48.5% | 189 | `1.67` (8); `12.5` (6); `2.77` (4); `3.33` (4); `1.5` (4); `0.42` (2); `0.58` (2); `2.08` (2) |
    | Ürt·Elitra | 74.5% | 142 | `87` (18); `1600` (9); `45` (9); `875` (6); `1` (6); `110` (5); `1500` (4); `625` (4) |
    | Ürt·Zelmira | 21.0% | 47 | `1000` (3); `50.4` (3); `1.95` (2); `61.7` (2); `69.6` (2); `18000` (1); `15885` (1); `6500` (1) |
    | Ürt·Brango | 56.7% | 91 | `7680` (17); `102` (11); `3000` (10); `2153.64` (9); `38.49` (9); `1680.16` (8); `19` (8); `0.74` (7) |

??? abstract "TOPLAMMALIYET"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 6.2% | 161 | `21.66` (42); `245719.97` (33); `335.92` (6); `1181.81` (3); `104.04` (3); `891` (3); `210.1` (3); `11363.64` (2) |
    | Rest·Altın | 67.1% | 187 | `9.09` (237); `27.27` (209); `36.36` (209); `0.01` (160); `18.18` (143); `31.82` (123); `90.91` (91); `68.18` (82) |
    | Sip·V1 | 6.6% | 98 | `0.83` (13); `0.99` (8); `80` (6); `100` (5); `17400` (4); `0.01` (4); `16500` (3); `14850` (3) |
    | Rest·V2 | 77.6% | 190 | `72.73` (196); `104.55` (109); `31.82` (99); `45.45` (93); `40.91` (80); `27.27` (75); `86.36` (61); `36.36` (59) |
    | Mezb·V3 | 0.2% | 3 | `160` (2); `200` (1); `2500` (1) |
    | Topt·V8 | 32.9% | 109 | `169.49` (5); `52200000` (5); `0.59` (3); `1800` (2); `12.1` (2); `55103.4` (2); `24` (2); `19720` (2) |
    | eTic·Adım | 34.3% | 253 | `3300` (12); `6600` (5); `30000` (4); `4953.29472` (4); `448.8` (4); `457.6` (4); `190` (3); `115.95` (3) |
    | eTic·DBMob | 48.5% | 205 | `2.77` (4); `25` (4); `6` (4); `12.5` (3); `1.67` (2); `11.69` (2); `10` (2); `487.56` (2) |
    | Ürt·Elitra | 79.7% | 204 | `1750` (7); `3200` (6); `45` (4); `2500` (4); `2666.67` (4); `3600` (3); `90` (3); `760` (3) |
    | Ürt·Zelmira | 21.4% | 53 | `2000` (2); `1512` (2); `18000` (1); `15885` (1); `6500` (1); `4000` (1); `16000` (1); `29000` (1) |
    | Ürt·Brango | 66.7% | 201 | `384.9` (5); `1500` (4); `150000` (4); `769.8` (3); `300000` (3); `120000` (3); `152000` (3); `5712` (3) |

??? abstract "IRSALIYETARIHI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 9.0% | 93 | min `2025-12-17T00:00:00` · max `2026-11-18T00:00:00` |
    | Rest·Altın | 98.9% | 507 | min `2021-02-27T00:00:00` · max `2026-11-13T00:00:00` |
    | Sip·V1 | 94.4% | 125 | min `2025-01-04T00:00:00` · max `2026-08-13T00:00:00` |
    | Rest·V2 | 99.9% | 736 | min `2022-05-09T00:00:00` · max `2026-05-08T00:00:00` |
    | Mezb·V3 | 3.0% | 11 | min `2026-01-17T00:00:00` · max `2026-11-13T00:00:00` |
    | Topt·V8 | 94.3% | 140 | min `2024-01-04T00:00:00` · max `2026-05-19T00:00:00` |
    | eTic·Adım | 99.7% | 151 | min `2025-12-30T00:00:00` · max `2026-11-11T00:00:00` |
    | eTic·DBMob | 87.4% | 146 | min `2026-01-02T00:00:00` · max `2026-11-16T00:00:00` |
    | Ürt·Elitra | 100.0% | 117 | min `2026-01-06T00:00:00` · max `2026-11-06T00:00:00` |
    | Ürt·Zelmira | 100.0% | 50 | min `2026-01-06T00:00:00` · max `2026-11-13T00:00:00` |
    | Ürt·Brango | 100.0% | 110 | min `2025-11-07T00:00:00` · max `2026-11-11T00:00:00` |

??? abstract "KODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 8.8% | 258 | `000001` (84); `000137` (3); `060574` (3); `063899` (3); `061229` (3); `053007` (2); `030947` (2); `069536` (2) |
    | Rest·Altın | 98.9% | 121 | `ST-00021` (373); `ST-00065` (316); `ST-00055` (300); `ST-00057` (284); `ST-00147` (271); `STK-000016` (214); `ST-00064` (202); `ST-00002` (149) |
    | Sip·V1 | 94.7% | 513 | `STTM00000/00001` (81); `FİS00001` (60); `003` (56); `ALT353` (42); `ALT263` (35); `ALT282` (33); `ALT489` (26); `SUS081` (26) |
    | Rest·V2 | 99.9% | 124 | `STTM00000/00001` (557); `STTM00000/00020` (279); `STTM00000/00003` (203); `STTM00000/00023` (193); `STTM00000/00057` (165); `STTM00000/00004` (138); `STTM00000/00103` (120); `STTM00000/00005` (120) |
    | Mezb·V3 | 99.9% | 31 | `00005` (990); `00001` (829); `00003` (329); `00002` (206); `00006` (88); `00004` (37); `00021` (15); `00022` (11) |
    | Topt·V8 | 94.3% | 126 | `1` (54); `STTM00000/00002` (26); `9` (25); `A118` (23); `TRK7525` (19); `D00` (15); `2` (10); `A120` (8) |
    | eTic·Adım | 98.6% | 191 | `H00012` (147); `152.500.001` (70); `152.502.001` (68); `H00014` (45); `H00018` (33); `153.516.038` (23); `H00020` (18); `H00033` (17) |
    | eTic·DBMob | 99.8% | 226 | `999999` (161); `2878` (15); `000405` (9); `1769` (6); `8629` (4); `000770` (4); `6654` (4); `9627` (3) |
    | Ürt·Elitra | 100.0% | 170 | `S-000065` (28); `S-001423` (19); `S-000778` (10); `S-002674` (8); `S-000996` (6); `S-003658` (6); `H00030` (6); `S-003068` (5) |
    | Ürt·Zelmira | 100.0% | 137 | `150.102.069` (11); `152.002.013` (7); `152.002.031` (6); `770.001` (5); `P-09` (5); `152.002.015` (5); `150.102.188` (5); `152.002.060` (4) |
    | Ürt·Brango | 100.0% | 113 | `152.01.001` (63); `152.36.001` (50); `152.01.049` (18); `152.01.004` (16); `152.37.001` (14); `152.27.061` (14); `152.01.058` (11); `150.10.047` (7) |

??? abstract "ALTIND"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.5% | 13 | `81` (1); `299.54` (1); `259.23` (1); `80.91` (1); `14.44` (1); `1.08` (1); `1.3` (1); `6.11` (1) |
    | Rest·Altın | 0.0% | 0 | min `0` · max `136.89` |
    | Sip·V1 | 0.2% | 5 | `0.57` (1); `0.79` (1); `0.28` (1); `0.83` (1); `16.21` (1) |
    | eTic·Adım | 1.9% | 17 | `236.25` (2); `2022.49` (1); `1877.51` (1); `1463.09` (1); `915.09` (1); `1253.33` (1); `600.97` (1); `550.62` (1) |

??? abstract "DVZBIRIMMALIYETI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 7.9% | 218 | `21.6631` (42); `245719.97` (33); `335.92` (6); `909.09` (4); `1181.81` (4); `313.63` (4); `0.91` (4); `308.32` (3) |
    | Rest·Altın | 97.3% | 216 | `9.09` (328); `27.27` (312); `36.36` (264); `0.01` (220); `18.18` (190); `31.82` (177); `90.91` (159); `100` (137) |
    | Sip·V1 | 18.0% | 191 | `0.83` (46); `0.99` (46); `0.01` (24); `0.41` (15); `80` (10); `0.91` (7); `4300` (7); `0.94` (6) |
    | Rest·V2 | 99.7% | 206 | `72.73` (248); `104.55` (134); `31.82` (123); `45.45` (120); `27.27` (95); `40.91` (90); `22.73` (75); `181.82` (68) |
    | Mezb·V3 | 0.2% | 2 | `1300` (3); `1185` (2) |
    | Topt·V8 | 42.0% | 58 | `0.83` (25); `24` (18); `12.1` (15); `8` (11); `17.7` (8); `17400` (7); `0.59` (7); `169.49` (5) |
    | eTic·Adım | 68.2% | 225 | `1252.35` (49); `3300` (21); `425.81` (12); `23.51` (9); `482.41` (9); `68.7185` (8); `900` (8); `737.62` (6) |
    | eTic·DBMob | 48.5% | 154 | `10` (9); `2.5` (8); `12.5` (7); `2.75` (5); `7.5` (5); `1.6667` (4); `2.77` (4); `1.5` (4) |
    | Ürt·Elitra | 74.5% | 139 | `87` (18); `1600` (9); `45` (9); `875` (6); `1` (6); `110` (5); `1500` (4); `625` (4) |
    | Ürt·Zelmira | 21.0% | 47 | `1000` (3); `50.4` (3); `1.95` (2); `61.7` (2); `69.6` (2); `18000` (1); `15885` (1); `6500` (1) |
    | Ürt·Brango | 61.7% | 93 | `1680.16` (27); `7680` (27); `3000` (17); `102` (12); `2153.64` (9); `19` (8); `50` (6); `60` (6) |

??? abstract "DVZTOPLAMMALIYET"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 5.9% | 159 | `21.6631` (42); `245719.97` (33); `335.92` (6); `1181.81` (3); `104.0417` (3); `891` (3); `210.1` (3); `11363.64` (2) |
    | Rest·Altın | 67.1% | 187 | `9.09` (237); `27.27` (209); `36.36` (209); `0.01` (160); `18.18` (143); `31.82` (123); `90.91` (91); `68.18` (82) |
    | Sip·V1 | 13.3% | 223 | `0.01` (18); `0.83` (13); `0.99` (8); `80` (6); `100` (4); `43000` (4); `0.08` (3); `16500` (3) |
    | Rest·V2 | 77.6% | 190 | `72.73` (196); `104.55` (109); `31.82` (99); `45.45` (93); `40.91` (80); `27.27` (75); `86.36` (61); `36.36` (59) |
    | Mezb·V3 | 0.2% | 5 | `162500` (1); `157300` (1); `238550` (1); `127980` (1); `139830` (1) |
    | Topt·V8 | 32.9% | 109 | `169.49` (5); `52200000` (5); `0.59` (3); `1800` (2); `12.1` (2); `55103.4` (2); `24` (2); `19720` (2) |
    | eTic·Adım | 68.2% | 355 | `3300` (12); `41.44` (6); `232.18` (6); `23.51` (6); `15.42` (6); `70.42` (6); `6600` (5); `3451.39` (4) |
    | eTic·DBMob | 48.5% | 167 | `10` (9); `2.5` (6); `25` (5); `7.5` (5); `12.5` (4); `2.77` (4); `2.75` (4); `6` (4) |
    | Ürt·Elitra | 74.5% | 189 | `1750` (7); `3200` (6); `45` (4); `2500` (4); `2666.67` (4); `3600` (3); `90` (3); `760` (3) |
    | Ürt·Zelmira | 21.0% | 53 | `1512` (2); `18000` (1); `15885` (1); `6500` (1); `4000` (1); `16000` (1); `29000` (1); `18750` (1) |
    | Ürt·Brango | 61.4% | 175 | `16801.6` (5); `1500` (4); `150000` (4); `3360.32` (3); `33603.2` (3); `7680` (3); `120000` (3); `152000` (3) |

??? abstract "OZELKOD2"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.2% | 13 | `40,80` (1); `9,97` (1); `792,74` (1); `46,99` (1); `3,75` (1); `26` (1); `7,73` (1); `30` (1) |
    | Rest·Altın | 1.0% | 13 | `10` (9); `5` (7); `45` (3); `20` (2); `900,4` (1); `900,402` (1); `900,403` (1); `7,7` (1) |
    | Sip·V1 | 0.2% | 3 | `1` (3); `2` (1); `93` (1) |
    | Rest·V2 | 0.1% | 2 | `15` (3); `5` (1) |
    | Mezb·V3 | 0.1% | 2 | `95` (1); `50` (1) |
    | eTic·Adım | 1.2% | 11 | `2095,5` (1); `15061` (1); `3900` (1); `100` (1); `6210` (1); `6992,5` (1); `1540` (1); `2050` (1) |

??? abstract "SATIR"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 9.2% | 33 | `0-00001` (169); `0-00002` (59); `0-00003` (28); `0-00004` (22); `0-00005` (12); `0-00008` (10); `0-00006` (9); `0-00007` (9) |
    | Rest·Altın | 100.0% | 47 | `0-00001` (1014); `0-00002` (679); `0-00004` (664); `0-00003` (642); `0-00005` (514); `0-00006` (406); `0-00007` (303); `0-00008` (218) |
    | Sip·V1 | 95.1% | 82 | `0-0001` (554); `0-00001` (306); `0-0002` (190); `0-0003` (126); `0-00002` (111); `0-0004` (92); `0-0005` (71); `0-0006` (59) |
    | Rest·V2 | 100.0% | 74 | `0-00001` (725); `0-00002` (553); `0-00003` (450); `0-00004` (340); `0-00005` (274); `0-00006` (216); `0-00007` (158); `0-00008` (110) |
    | Mezb·V3 | 100.0% | 90 | `0-0001` (407); `0-0002` (284); `0-0003` (227); `0-0004` (180); `0-0005` (152); `0-0006` (122); `0-0007` (101); `0-0008` (92) |
    | Topt·V8 | 94.3% | 32 | `0-00001` (194); `0-00002` (68); `0-00003` (29); `0-00004` (19); `0-00005` (9); `0-00006` (7); `0-00007` (5); `0-00008` (4) |
    | eTic·Adım | 100.0% | 89 | `0-00001` (178); `0-0001` (150); `0-00002` (71); `0-0002` (48); `0-00003` (41); `0-0003` (34); `0-0004` (27); `0-00004` (22) |
    | eTic·DBMob | 100.0% | 35 | `0-00001` (159); `0-00002` (41); `0-0001` (38); `0-00003` (37); `0-00004` (25); `0-00005` (24); `0-00008` (18); `0-00007` (15) |
    | Ürt·Elitra | 100.0% | 15 | `0-00001` (134); `0-00002` (77); `0-00003` (27); `0-00004` (22); `0-00005` (17); `0-00006` (9); `0-00007` (6); `0-00010` (4) |
    | Ürt·Zelmira | 100.0% | 90 | `0-00001` (41); `0-00002` (27); `0-00003` (17); `0-00004` (17); `0-00005` (13); `0-00006` (10); `0-00010` (8); `0-00009` (8) |
    | Ürt·Brango | 100.0% | 27 | `0-00001` (141); `0-00002` (63); `0-00003` (33); `0-00004` (21); `0-0001` (12); `0-00005` (12); `0-00006` (9); `0-0002` (7) |

??? abstract "BARKOD"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 5.0% | 136 | `[13 hane]` (139); `[9 hane]` (74); `[12 hane]` (2) |
    | Sip·V1 | 0.4% | 2 | `[12 hane]` (6); `[13 hane]` (3) |
    | Mezb·V3 | 1.1% | 26 | `[16 hane].000002` (7); `[16 hane].000001` (6); `[16 hane].800001` (2); `[16 hane].000003` (2); `[16 hane].000004` (2); `[16 hane].000005` (2); `[16 hane].500001` (2); `[16 hane].990002` (1) |
    | eTic·Adım | 0.3% | 2 | `mindercp` (2); `yenilazercp` (1) |
    | eTic·DBMob | 16.1% | 37 | `[13 hane]` (33); `KTT[10 hane]` (13); `HBCV00005DAN9E` (9); `[13 hane]-1` (6); `TYBMME6RJULBPIRF12` (2); `TX5C8AEC3C1444` (2); `HBCV000027LVDL` (1); `[30 hane]` (1) |
    | Ürt·Brango | 11.8% | 20 | `KİLİTLİ` (10); `PANİKBAR+KOL` (8); `BRG-3167` (4); `MENFEZLİ` (3); `PANİKBAR` (2); `BRG-1701` (2); `BRG-1720` (1); `BRG 1711` (1) |

??? abstract "KDVSIZTOPLAM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 8.6% | 318 | `909.09` (5); `627.26` (4); `0.91` (4); `308.32` (3); `1818.17` (3); `299.99` (3); `1181.81` (3); `418.17` (3) |
    | Rest·Altın | 98.9% | 247 | `9.09` (327); `27.27` (315); `36.36` (265); `0.01` (220); `18.18` (191); `31.82` (176); `68.18` (130); `90.91` (129) |
    | Sip·V1 | 84.3% | 1309 | `0.83` (65); `0.99` (53); `0.01` (52); `100` (27); `0.02` (8); `0.91` (7); `5000` (7); `43000` (7) |
    | Rest·V2 | 99.9% | 221 | `72.73` (201); `31.82` (123); `104.55` (122); `45.45` (121); `27.27` (96); `40.91` (90); `68.18` (89); `22.73` (74) |
    | Mezb·V3 | 1.6% | 37 | `1140` (2); `496` (2); `7750` (2); `160` (2); `1235` (1); `1159` (1); `1662.5` (1); `1912.5` (1) |
    | Topt·V8 | 64.8% | 205 | `0.83` (25); `1000` (3); `110880` (3); `500` (2); `2000` (2); `4350` (2); `19875` (2); `8804` (2) |
    | eTic·Adım | 90.9% | 521 | `41.44` (6); `232.18` (6); `23.51` (6); `15.42` (6); `70.42` (6); `30` (5); `5458.44` (4); `4008.09` (4) |
    | eTic·DBMob | 99.8% | 263 | `416.67` (19); `333.33` (13); `570.83` (9); `16666.67` (8); `833.33` (8); `250` (8); `1250` (7); `166.67` (7) |
    | Ürt·Elitra | 91.0% | 216 | `4000` (8); `2000` (6); `3000` (5); `39940` (4); `45` (4); `2400` (4); `3600` (4); `1000` (4) |
    | Ürt·Zelmira | 93.8% | 206 | `13000` (7); `14000` (4); `12320` (4); `9350` (3); `5670` (3); `40000` (2); `35300` (2); `4700` (2) |
    | Ürt·Brango | 92.8% | 261 | `2500` (5); `1500` (5); `750` (5); `98000` (5); `250` (4); `660` (4); `705` (4); `13800` (4) |

??? abstract "IR_SATIR"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 0.1% | 1 | `0-0001` (9) |
    | Sip·V1 | 73.5% | 45 | `0-0001` (637); `0-0002` (230); `0-0003` (153); `0-0004` (113); `0-0005` (92); `0-0006` (74); `0-0007` (64); `0-0008` (53) |
    | Mezb·V3 | 0.7% | 13 | `0-0001` (3); `0-0002` (3); `0-0003` (1); `0-0004` (1); `0-0005` (1); `0-0006` (1); `0-0007` (1); `0-0008` (1) |
    | Topt·V8 | 5.2% | 20 | `0-00001` (1); `0-0001` (1); `0-0002` (1); `0-0003` (1); `0-0004` (1); `0-0005` (1); `0-0006` (1); `0-0007` (1) |
    | eTic·Adım | 5.9% | 2 | `0-0001` (53); `0-00001` (2) |
    | Ürt·Elitra | 7.4% | 7 | `0-0002` (7); `0-0001` (6); `0-00001` (3); `0-0003` (2); `0-0004` (2); `0-0005` (2); `0-0013` (1) |
    | Ürt·Brango | 2.8% | 6 | `0-00001` (4); `0-00002` (2); `0-00003` (1); `0-00004` (1); `0-00005` (1); `0-00006` (1) |

??? abstract "TEVKIFAT_KDVSI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 0.6% | 3 | `75.68` (2); `635.1` (2); `828.18` (2) |
    | Ürt·Brango | 0.3% | 1 | `30007` (1) |

??? abstract "SEVIYE"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 20.2% | 1 | `-1` (78) |
    | eTic·DBMob | 35.9% | 2 | `-1` (164); `-2` (1) |

??? abstract "ISLEMTIPI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 0.0% | 1 | `Satış Faturası` (5) |
    | Sip·V1 | 6.6% | 8 | `Satış Faturası` (106); `Satış` (32); `Alış Faturası` (6); `Satış İrsaliyesi` (2); `Alış` (2); `Satış İade Faturası` (2); `Satış İade` (1); `Alış İade` (1) |
    | Rest·V2 | 0.2% | 1 | `Satış Faturası` (6) |
    | Mezb·V3 | 2.2% | 1 | `Satış` (58) |

??? abstract "LOKASYON"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 0.3% | 1 | `İmha Et` (23) |
    | Sip·V1 | 0.3% | 1 | `İmha Et` (7) |
    | Rest·V2 | 2.3% | 1 | `İmha Et` (76) |
    | Mezb·V3 | 99.5% | 2527 | `BK[9 hane]` (1032); `KK[9 hane]` (784); `WBKN[8 hane]` (231); `OKT[9 hane]` (168); `OKBK[8 hane]` (134); `OBBKK[8 hane]` (86); `TR**…` (20); `280726-1-1` (16) |

??? abstract "CARIADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 9.2% | 157 | `ME*** NA*** SA***` (70); `KE*** PA***` (26); `YA*** PE*** NA*** SA***` (17); `İB*** YA***` (13); `Ma*** Sa*** Sa***` (10); `GÜ*** İP*** İL*** Di***` (10); `Ah*** Öz***` (9); `ME*** ÖZ***` (7) |
    | Rest·Altın | 100.0% | 7 | `PE*** SA***` (4963); `TE*** CA*** TL***` (18); `TE*** CA*** DO***` (10); `Yu*** Ka*** Se*** A.***` (2); `Mu*** Ka***` (2); `El*** Bo*** Sa*** ve***` (1); `SE***` (1) |
    | Sip·V1 | 94.6% | 219 | `06*** TI*** ko***` (93); `AR*** PA*** A.***` (80); `PE***` (75); `GÖ*** DA*** Tİ***` (64); `GÜ*** BE*** EŞ*** AK***` (59); `YÜ*** KA*** DT*** LT***` (54); `SE*** NO***` (52); `ÖZ*** Mİ*** TO*** BE***` (51) |
    | Rest·V2 | 100.0% | 1 | `PE***` (3335) |
    | Mezb·V3 | 100.0% | 86 | `HA*** GÜ***` (337); `Sİ*** AY***` (241); `Cİ*** EV***` (198); `VE*** TO***` (194); `AR*** CA*** ER***` (116); `KA*** ER***` (92); `NE*** ÖZ***` (78); `SE*** ET*** LA*** İB***` (73) |
    | Topt·V8 | 94.3% | 105 | `TÜ*** DI*** Tİ*** Lİ***` (61); `AD*** MA*** MO*** SA***` (19); `CE*** BÜ*** MO*** A.***` (18); `ŞE*** AR*** NA***` (14); `PE*** SA***` (14); `KM*** KA*** KA*** SA***` (12); `Sİ*** KA*** SA*** VE***` (11); `OS*** ÇE*** HI*** VE***` (8) |
    | eTic·Adım | 100.0% | 151 | `SE*** IN*** UR*** SA***` (192); `Po*** ve*** Te*** Te***` (66); `BA*** Tİ***` (55); `TA*** Tİ*** SA*** BE***` (26); `IS*** IS*** SA*** VE***` (25); `TE*** YA*** US***` (23); `BE*** BO*** VE*** Kİ***` (23); `D-*** EL*** Hİ*** VE***` (22) |
    | eTic·DBMob | 100.0% | 97 | `ME*** PE*** SA***` (82); `ER*** GI*** Bİ*** ME***` (59); `DS*** GR*** DA*** SA***` (41); `GÜ*** EL*** GS***` (18); `HA*** Bİ*** A.***` (13); `ŞU*** PE*** SA***` (12); `SE*** Bİ*** DI*** Tİ***` (10); `AK*** Cİ***` (10) |
    | Ürt·Elitra | 100.0% | 63 | `Çö*** Ma*** Sa*** Ti***` (138); `ME*** MA*** SA*** Tİ***` (15); `ŞA*** BE*** İS***` (14); `DE*** HA*** GM***` (12); `GA*** GÖ*** DA*** TÜ***` (10); `BA*** MO*** İN*** TA***` (7); `KE*** AV*** DA*** TÜ***` (6); `GL*** BA*** EL*** TE***` (6) |
    | Ürt·Zelmira | 100.0% | 38 | `AH*** SA***` (90); `RA*** MO*** ÇO*** GE***` (20); `ZA*** TE*** İN*** TA***` (13); `GÜ*** HI*** GÜ***` (11); `AL*** MO*** YA*** BA***` (11); `CA*** HA*** MO*** SA***` (10); `EL*** BE***` (10); `Sİ*** DT*** LT*** EL***` (10) |
    | Ürt·Brango | 100.0% | 64 | `MR*** İT*** İH*** DI***` (89); `ZE*** ME***` (34); `GÜ*** GR*** TO*** PE***` (26); `MU*** SA***` (22); `EL*** İN*** İT*** VE***` (16); `RE*** 2.*** (D*** OT***` (10); `GÜ*** EN*** BO*** MA***` (10); `ŞU*** İN*** SA*** Tİ***` (10) |

??? abstract "EKFIYAT1"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Mezb·V3 | 0.4% | 1 | `1` (10) |

??? abstract "EKFIYAT2"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Mezb·V3 | 0.2% | 1 | `2.5` (5) |

??? abstract "EKACIKLAMA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.0% | 2 | `Komisyon Faturası` (1); `MP_Platform Hizmet Bedeli - MP_Platform Hizmet Bedeli` (1) |
    | Rest·Altın | 0.3% | 3 | `Iade - İmha Et -` (22); `Posta Hizmet Geliri` (1); `Alıcı Ödemeli Hizmet Geliri-BTK''ya Tabi` (1) |
    | Sip·V1 | 12.0% | 112 | `bloke` (16); `NAKLİYE BİZE AİT` (15); `MAMAK TESLİM` (13); `ŞUBAT-MART TESLİMİ` (11); `BLOKE` (11); `DEĞİŞİM ÜRÜNÜ` (11); `5 ADET SEVK 10 ADET BLOKE` (11); `HARUN PULGAT'A TESLİM` (9) |
    | Rest·V2 | 2.3% | 1 | `Iade - İmha Et -` (76) |
    | Mezb·V3 | 96.6% | 3 | `B` (1408); `K` (1093); `5 KG PAKET` (2) |
    | eTic·Adım | 40.0% | 122 | `POSTA KARGOSU GELİRİ (0-20.000 GR)` (33); `YURTİÇİ KARGO GÖNDERİ GELİRİ (30.001GR/100.01 DESİ VE ÜZERİ)` (18); `POSTA KARGOSU GELİRİ (20.001 -30.000 GR/100 DESİ)` (15); `SM DOMATES KG` (6); `ICIM KASAR 600GR KASAR-` (6); `SM PATATES TAZE KG` (6); ` - PERU05` (5); ` - PERU02` (5) |
    | eTic·DBMob | 3.5% | 8 | `6ad2859c-db64-74fc-2d93-cc[10 hane]` (9); `[8 hane]-444b-1c46-e60c-[12 hane]` (1); `6a4cd472-9c5c-9664-ab8c-a50e[8 hane]` (1); `6a4ce806-9c5c-9664-abd8-d4d[9 hane]` (1); `6a4cabc0-935e-d54b-b007-8c[10 hane]` (1); `6a4cafd6-6827-c4ae-d1d5-e[11 hane]` (1); `6a8c0de8-c658-7e40-0c5d-fa1b[8 hane]` (1); `6a4cb982-6827-c4ae-d1f9-8bc[9 hane]` (1) |
    | Ürt·Elitra | 2.6% | 7 | `metraj rica ediyoruz` (2); `TAM ADET İSTİYORUZ` (1); `alt kasasız sadece berjer iskeleti` (1); `en küçük top` (1); `1650 tarafından açılacak` (1); `2500 tarafından açılacak` (1); `3150 tarafından açılacak` (1) |
    | Ürt·Zelmira | 14.0% | 34 | `BEYAZ` (2); `RIFAT` (2); `BAZA-BAŞLIK-YATAK` (1); `BAZA BAŞLIK YATAK` (1); `BAZA-BAŞLIK-YATAK SET` (1); `PİDE YARIM BORU` (1); `KETEPOGSIMT` (1); `ROLL EKMEK TAM BUĞDAY` (1) |
    | Ürt·Brango | 15.7% | 44 | `ERİŞLER UN 5 KG` (2); `ÇAYKUR TİRYAKİ 1KG` (2); `MARMARABİRLİK ZEYTİN 800GR (4XS) SİYAH VAKUMLU` (2); `GÜLDÜOĞLU 500GR KAKOSADE HELVA` (2); `TORKU BANADA 700GR` (2); `KARADENİZBİRLİK PET 5 LT AYÇİÇEK YAĞI` (2); `TÜRK ŞEKER KRİSTAL ŞEKER 5KG` (2); `ANKARA MAKARNA 500GR MANTI` (2) |

??? abstract "OZELKOD3"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.6% | 5 | `CANFES ŞAHİN` (14); `MÜŞTERİ` (8); `SERPİL HANIM` (6); `NERİMAN ARI` (4); `muhammed aydemir` (1) |
    | Rest·Altın | 75.8% | 15 | `Ramazan Y` (754); `Muhsin K` (612); `Sedat Ç` (555); `Ersin Çelik` (367); `Adil Ş` (275); `Mustafa K` (265); `Yunus Y` (238); `AliEren A.` (73) |
    | Sip·V1 | 6.2% | 30 | `ZAFER UZUN` (52); `[10 hane]` (47); `M.ŞAHİN` (17); `[12 hane]` (14); `CEYHUN VAROL` (7); `BASRİ` (4); `ZAFER` (1); `MURAT ŞAHİN` (1) |
    | Rest·V2 | 11.2% | 1 | `MUSA MÜDÜR` (374) |
    | Mezb·V3 | 51.3% | 488 | `1` (27); `3` (25); `2` (24); `4` (21); `5` (19); `6` (11); `7` (11); `2-1` (11) |
    | Ürt·Elitra | 4.8% | 8 | `BURAK DELGE` (3); `FURKAN GÜL` (3); `MİDYA` (2); `ONUR ÖZBABACAN` (2); `PINAR YILMAZ` (2); `MUHARREM DEMİRCAN` (1); `FR - NAZMİ - DİALLO` (1); `BAG SAGHN` (1) |
    | Ürt·Brango | 38.6% | 39 | `MEGA CO` (23); `ELASAN` (16); `BRANGO FAS` (9); `ARCHIFIRE` (8); `KARTAL/C2 BLOK` (7); `KANGOUL` (6); `2.TIR` (6); `NJ GROUP` (4) |

??? abstract "EKALAN"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.0% | 1 | `C62` (2) |
    | Rest·Altın | 0.0% | 1 | `NIU` (2) |
    | Rest·V2 | 0.0% | 1 | `0` (1) |
    | Mezb·V3 | 0.6% | 1 | `1` (15) |
    | eTic·Adım | 36.8% | 7 | `C62` (205); `NIU` (68); `KGM` (58); `MTK` (5); `MTR` (4); `MTQ` (3); `PA` (1) |
    | Ürt·Brango | 15.4% | 7 | `NIU` (37); `C62` (8); `PA` (3); `PK` (3); `KGM` (2); `EA` (2); `SET` (1) |

??? abstract "TOTALSTOK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 3.9% | 3 | `1` (177); `2` (4); `3` (2) |
    | Rest·Altın | 98.7% | 31 | `1` (4780); `2` (83); `3` (24); `5` (9); `22` (7); `0.5` (6); `4` (4); `20` (4) |
    | Sip·V1 | 88.3% | 144 | `1` (611); `2` (239); `5` (180); `10` (148); `3` (83); `4` (75); `6` (65); `20` (59) |
    | Rest·V2 | 99.9% | 36 | `1` (3272); `4` (9); `2` (8); `1.5` (6); `3` (5); `6` (1); `183` (1); `172` (1) |
    | Mezb·V3 | 3.2% | 50 | `1` (6); `3` (5); `5` (5); `4` (3); `2` (3); `6` (3); `7` (2); `8` (2) |
    | Topt·V8 | 82.9% | 168 | `1` (71); `1000` (11); `500` (10); `3000` (7); `2000` (7); `1500` (6); `5000` (6); `2500` (5) |
    | eTic·Adım | 19.0% | 43 | `1` (78); `2` (29); `5` (5); `4` (4); `3` (4); `51` (4); `52` (4); `10` (3) |
    | eTic·DBMob | 94.1% | 84 | `1` (262); `2` (28); `10` (13); `4` (11); `3` (8); `1000` (8); `8` (5); `5` (4) |
    | Ürt·Elitra | 5.2% | 3 | `1` (14); `2` (1); `4` (1) |
    | Ürt·Brango | 5.5% | 15 | `20` (5); `60` (2); `133` (1); `87` (1); `79` (1); `18` (1); `350` (1); `120` (1) |

??? abstract "SATIRTUTARI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 8.6% | 321 | `909.09` (6); `313.63` (4); `0.91` (4); `308.32` (3); `299.99` (3); `1181.81` (3); `891` (3); `210.1` (3) |
    | Rest·Altın | 97.2% | 247 | `9.09` (327); `27.27` (314); `36.36` (265); `0.01` (218); `18.18` (190); `31.82` (176); `68.18` (130); `90.91` (129) |
    | Sip·V1 | 80.2% | 1301 | `0.01` (52); `0.83` (46); `0.99` (38); `0.41` (11); `100` (8); `0.02` (8); `43000` (7); `0.91` (6) |
    | Rest·V2 | 97.6% | 196 | `72.73` (200); `104.55` (122); `45.45` (121); `31.82` (118); `27.27` (94); `40.91` (90); `68.18` (89); `22.73` (72) |
    | Mezb·V3 | 1.5% | 34 | `1140` (2); `496` (2); `7750` (2); `160` (2); `1235` (1); `1159` (1); `1662.5` (1); `1912.5` (1) |
    | Topt·V8 | 64.8% | 205 | `0.83` (25); `1000` (3); `110880` (3); `500` (2); `2000` (2); `4350` (2); `19875` (2); `8804` (2) |
    | eTic·Adım | 93.6% | 540 | `41.44` (6); `232.18` (6); `23.51` (6); `15.42` (6); `70.42` (6); `30` (5); `5458.44` (4); `4008.09` (4) |
    | eTic·DBMob | 99.8% | 263 | `416.67` (19); `333.33` (13); `570.83` (9); `16666.67` (8); `833.33` (8); `250` (8); `1250` (7); `166.67` (7) |
    | Ürt·Elitra | 91.0% | 218 | `4000` (8); `2000` (6); `3000` (5); `35147.2` (4); `45` (4); `2400` (4); `3600` (4); `1000` (4) |
    | Ürt·Zelmira | 93.8% | 221 | `5850` (4); `6300` (3); `2551.5` (3); `5544` (3); `2115` (2); `7350` (2); `3825` (2); `4207.5` (2) |
    | Ürt·Brango | 92.8% | 261 | `2500` (5); `1500` (5); `750` (5); `98000` (5); `250` (4); `660` (4); `705` (4); `13800` (4) |

??? abstract "SATIRKARI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 5.5% | 204 | `909.09` (4); `308.32` (3); `989.53` (3); `1635.42` (2); `313.63` (2); `229.08` (2); `-244810.88` (2); `119.99` (2) |
    | Rest·Altın | 30.1% | 183 | `27.27` (105); `9.09` (90); `0.01` (58); `36.36` (56); `31.82` (53); `63.64` (48); `18.18` (47); `318.18` (46) |
    | Sip·V1 | 76.6% | 1277 | `0.01` (43); `0.83` (33); `0.99` (30); `0.41` (10); `0.02` (8); `43000` (7); `100` (6); `0.94` (6) |
    | Rest·V2 | 20.0% | 131 | `68.18` (55); `45.45` (28); `22.73` (27); `500` (20); `31.82` (19); `27.27` (19); `21.19` (13); `104.55` (13) |
    | Mezb·V3 | 1.1% | 27 | `7750` (2); `1235` (1); `1159` (1); `1662.5` (1); `1912.5` (1); `1275` (1); `1130.5` (1); `1326` (1) |
    | Topt·V8 | 70.5% | 227 | `0.83` (24); `-24` (4); `830.51` (3); `110880` (3); `20.69` (3); `-0.59` (3); `2550` (2); `19875` (2) |
    | eTic·Adım | 41.2% | 338 | `-2975.69472` (4); `11500` (4); `12300` (4); `961` (4); `7436` (3); `440` (2); `340` (2); `12000` (2) |
    | eTic·DBMob | 80.9% | 314 | `16666.67` (8); `1.4` (4); `2500` (4); `1` (4); `8.33` (3); `41666.67` (3); `4876` (3); `8333.33` (3) |
    | Ürt·Elitra | 22.3% | 55 | `39940` (6); `800` (3); `250` (3); `769.5` (2); `240` (2); `1600` (2); `500` (2); `650` (2) |
    | Ürt·Zelmira | 79.8% | 188 | `5850` (4); `6300` (3); `2551.5` (3); `5544` (3); `3825` (2); `4207.5` (2); `62500` (2); `307500` (2) |
    | Ürt·Brango | 47.9% | 140 | `750` (5); `660` (4); `705` (4); `13800` (4); `1730.2` (3); `865.1` (3); `2340` (3); `3839.68` (2) |

??? abstract "STOKDOVIZI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 8.8% | 1 | `TL` (369) |
    | Rest·Altın | 98.9% | 1 | `TL` (4967) |
    | Sip·V1 | 94.9% | 1 | `TL` (2176) |
    | Rest·V2 | 99.9% | 1 | `TL` (3331) |
    | Mezb·V3 | 99.9% | 1 | `TL` (2589) |
    | Topt·V8 | 94.3% | 1 | `TL` (364) |
    | eTic·Adım | 65.8% | 2 | `TL` (610); `$` (6) |
    | eTic·DBMob | 99.8% | 2 | `$` (284); `TL` (175) |
    | Ürt·Elitra | 100.0% | 2 | `TL` (301); `$` (9) |
    | Ürt·Zelmira | 100.0% | 1 | `TL` (257) |
    | Ürt·Brango | 100.0% | 2 | `TL` (362); `€` (1) |

??? abstract "IS_IRSALIYEDEN"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 0.1% | 1 | `1` (9) |
    | Sip·V1 | 73.7% | 1 | `1` (1690) |
    | Mezb·V3 | 1.0% | 1 | `1` (26) |
    | Topt·V8 | 5.2% | 1 | `1` (20) |
    | eTic·Adım | 5.9% | 1 | `1` (55) |
    | Ürt·Elitra | 7.4% | 1 | `1` (23) |
    | Ürt·Brango | 2.8% | 1 | `1` (10) |

??? abstract "ISLEMKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 9.2% | 3 | `FT_Satis` (321); `FT_Alis` (47); `FT_SatisIade` (18) |
    | Rest·Altın | 100.0% | 16 | `FT_Satis` (4974); `FT_Alis` (7); `FT_SatisIK` (2); `IR_Alis` (2); `FT_Ihracat` (1); `FT_AlisIK` (1); `FT_SatisIade` (1); `FT_AlisIade` (1) |
    | Sip·V1 | 95.1% | 9 | `IR_Satis` (1274); `FT_Satis` (523); `IR_Alis` (286); `FT_Alis` (51); `FT_SatisIade` (25); `IR_SatisIade` (16); `FT_AlisIade` (5); `IR_AlisIade` (1) |
    | Rest·V2 | 100.0% | 1 | `FT_Satis` (3335) |
    | Mezb·V3 | 100.0% | 4 | `FT_Mustahsil` (2501); `IR_Satis` (41); `FT_Satis` (33); `FT_Alis` (16) |
    | Topt·V8 | 94.3% | 6 | `FT_Satis` (291); `FT_Alis` (28); `FT_SatisIK` (23); `IR_Alis` (19); `FT_AlisIade` (2); `IR_Satis` (1) |
    | eTic·Adım | 100.0% | 5 | `FT_Satis` (469); `FT_Alis` (410); `IR_Alis` (48); `FT_SatisIK` (6); `IR_Satis` (3) |
    | eTic·DBMob | 100.0% | 4 | `FT_Satis` (414); `FT_AlisIade` (20); `FT_Alis` (17); `FT_SatisIade` (9) |
    | Ürt·Elitra | 100.0% | 4 | `FT_Alis` (234); `FT_Satis` (50); `IR_Satis` (23); `FT_AlisIade` (3) |
    | Ürt·Zelmira | 100.0% | 2 | `FT_Satis` (227); `FT_Alis` (30) |
    | Ürt·Brango | 100.0% | 6 | `FT_Alis` (158); `FT_Satis` (129); `FT_SatisIK` (38); `FT_Ihracat` (24); `IR_Satis` (10); `FT_AlisIade` (4) |

??? abstract "OzelKod2_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 4.3% | 1 | min `-1` · max `-1` |
    | Topt·V8 | 4.9% | 1 | min `-1` · max `-1` |

??? abstract "OzelKod3_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.6% | 5 | min `8` · max `4061` |
    | Rest·Altın | 89.1% | 15 | min `1` · max `16` |
    | Sip·V1 | 5.6% | 3 | min `1` · max `12` |
    | Rest·V2 | 56.0% | 3 | min `1` · max `5` |

??? abstract "ANABIRIMFIYAT"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 8.6% | 305 | `1000` (5); `359.99` (5); `1` (5); `1299.99` (4); `689.99` (4); `369.99` (3); `1999.99` (3); `459.99` (3) |
    | Rest·Altın | 38.2% | 179 | `30` (122); `10` (116); `0.01` (69); `40` (69); `20` (64); `70` (62); `75` (58); `35` (58) |
    | Sip·V1 | 83.0% | 844 | `1` (128); `0.01` (71); `100` (37); `12870` (14); `15600` (12); `14000` (11); `4300` (11); `1905` (10) |
    | Rest·V2 | 38.0% | 105 | `75` (76); `30` (75); `35` (69); `25` (61); `10` (47); `100` (47); `50` (41); `200` (33) |
    | Mezb·V3 | 1.3% | 11 | `850` (7); `1050` (5); `950` (4); `1550` (4); `1300` (3); `1185` (3); `1650` (2); `160` (2) |
    | Topt·V8 | 64.8% | 160 | `1` (26); `21` (6); `17` (6); `15` (5); `2.43` (4); `20.5` (4); `13.45` (4); `20.05` (4) |
    | eTic·Adım | 89.2% | 402 | `500` (55); `23.51` (9); `727.767` (9); `28.75` (7); `13` (7); `232.18` (6); `69.26` (6); `16.78` (6) |
    | eTic·DBMob | 99.8% | 220 | `25` (15); `500` (15); `400` (12); `200` (10); `100` (9); `300` (9); `685` (9); `15` (8) |
    | Ürt·Elitra | 86.5% | 152 | `87` (18); `45` (10); `400` (8); `39940` (6); `2000` (6); `1000` (6); `1` (6); `1600` (5) |
    | Ürt·Zelmira | 89.9% | 122 | `14000` (8); `13000` (8); `11500` (5); `30650` (5); `10500` (5); `27300` (5); `35300` (4); `4700` (4) |
    | Ürt·Brango | 81.8% | 127 | `130` (11); `125` (8); `250` (8); `170` (8); `19` (8); `0.74` (7); `50` (6); `100` (6) |

??? abstract "GC_Tipi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 9.2% | 2 | `2` (321); `1` (64) |
    | Rest·Altın | 100.0% | 2 | `2` (4985); `1` (12) |
    | Sip·V1 | 94.4% | 2 | `2` (1754); `1` (411) |
    | Rest·V2 | 100.0% | 1 | `2` (3335) |
    | Mezb·V3 | 99.8% | 2 | `1` (2571); `2` (16) |
    | Topt·V8 | 94.3% | 2 | `2` (317); `1` (47) |
    | eTic·Adım | 98.8% | 2 | `2` (467); `1` (458) |
    | eTic·DBMob | 100.0% | 2 | `2` (434); `1` (26) |
    | Ürt·Elitra | 100.0% | 2 | `1` (234); `2` (76) |
    | Ürt·Zelmira | 100.0% | 2 | `2` (227); `1` (30) |
    | Ürt·Brango | 100.0% | 2 | `2` (205); `1` (158) |

??? abstract "SATIRKARORANI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 3.8% | 117 | `100` (24); `-26929.223729` (2); `30.568846` (2); `91.505882` (1); `47.054509` (1); `97.762789` (1); `99.443701` (1); `96.681629` (1) |
    | Rest·Altın | 0.1% | 7 | `-97.05276` (1); `52873.480222` (1); `389394.664931` (1); `373550` (1); `4383484.615384` (1); `11546.464646` (1); `100` (1) |
    | Sip·V1 | 20.2% | 46 | `100` (405); `-16499900` (4); `-999900` (3); `96.78348` (2); `-0.279028` (2); `-8.77` (2); `5.605683` (2); `15.897233` (2) |
    | Mezb·V3 | 0.8% | 1 | `100` (21) |
    | Topt·V8 | 58.0% | 56 | `100` (148); `-26.649076` (9); `-0.371747` (4); `-58.744394` (4); `83.051` (3); `58.620689` (2); `-394457.823129` (2); `-264337.689969` (2) |
    | eTic·Adım | 39.3% | 155 | `100` (140); `-150.47` (45); `-484.492` (6); `74.833333` (5); `77.702702` (4); `78.846153` (4); `-28.285714` (3); `-630.76923` (2) |
    | eTic·DBMob | 80.9% | 188 | `100` (178); `33.573141` (4); `14.285714` (4); `14.89908` (2); `14.148177` (1); `39.990398` (1); `76.391388` (1); `20.711789` (1) |
    | Ürt·Elitra | 18.1% | 23 | `100` (25); `20` (4); `12.5` (4); `24` (2); `16.666666` (2); `27.083333` (2); `32.777777` (1); `20.47619` (1) |
    | Ürt·Zelmira | 81.3% | 26 | `100` (184); `30.481283` (1); `45.578231` (1); `-1.265822` (1); `9.375` (1); `-27.55102` (1); `14.285714` (1); `-5.263157` (1) |
    | Ürt·Brango | 48.5% | 69 | `100` (73); `69.208` (6); `23.353293` (4); `77.597866` (4); `98.354838` (4); `53.328888` (3); `17.419354` (3); `66.666666` (3) |

??? abstract "Upt_Flg"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 9.1% | 1 | `1` (378) |
    | Rest·Altın | 100.0% | 1 | `1` (4997) |
    | Sip·V1 | 94.4% | 1 | `1` (2165) |
    | Rest·V2 | 100.0% | 1 | `1` (3335) |
    | Mezb·V3 | 28.9% | 1 | `1` (750) |
    | Topt·V8 | 94.3% | 1 | `1` (364) |
    | eTic·Adım | 98.8% | 1 | `1` (925) |
    | eTic·DBMob | 82.4% | 1 | `1` (379) |
    | Ürt·Elitra | 100.0% | 1 | `1` (310) |
    | Ürt·Zelmira | 100.0% | 1 | `1` (257) |
    | Ürt·Brango | 100.0% | 1 | `1` (363) |

??? abstract "KarDurum"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.9% | 2 | `-2` (42); `-1` (7) |
    | Rest·Altın | 0.0% | 1 | `-2` (1) |
    | Sip·V1 | 2.1% | 2 | `-1` (30); `-2` (19) |
    | Topt·V8 | 32.4% | 2 | `-1` (94); `-2` (31) |
    | eTic·Adım | 10.6% | 2 | `-2` (96); `-1` (3) |
    | eTic·DBMob | 3.0% | 1 | `-2` (14) |
    | Ürt·Elitra | 9.7% | 2 | `-1` (27); `-2` (3) |
    | Ürt·Zelmira | 10.1% | 2 | `-1` (16); `-2` (10) |
    | Ürt·Brango | 8.8% | 2 | `-1` (22); `-2` (10) |

??? abstract "HazirMiktar"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 0.1% | 2 | `1` (6); `5` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 21.789 | 2026-01-01 16:26:09 |
| Rest·Altın | restoran | 10.752 | 2023-01-07 17:17:07 |
| Sip·V1 | siparis | 2.294 | 2025-01-04 15:11:06 |
| Rest·V2 | restoran | 3.335 | 2022-05-09 09:39:36 |
| Mezb·V3 | mezbaha | 2.591 | 2026-01-02 11:40:35 |
| Topt·V8 | toptan | 386 | 2024-01-02 15:46:52 |
| eTic·Adım | eticaret | 936 | 2026-01-06 00:01:25 |
| eTic·DBMob | eticaret | 460 | 2026-04-07 09:10:15 |
| Ürt·Elitra | uretim | 310 | 2026-01-05 08:10:31 |
| Ürt·Zelmira | uretim | 257 | 2026-01-05 11:05:33 |
| Ürt·Brango | uretim | 363 | 2026-01-05 10:46:27 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/FATURADT_DEL.md`</small>

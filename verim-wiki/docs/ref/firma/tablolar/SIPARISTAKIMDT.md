# SIPARISTAKIMDT

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sipariş / Teklif / Rezerv](../moduller/siparis.md) · **Belge durumu:** ✏️ taslak

> Takım ürün sipariş satırının bileşenleri. Veri yok.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `SiparisTakimDT_ID` 🔑 identity | int |  |  |  |  |  |  |  |  | **100.0** |  | **100.0** | **100.0** |  |
| 2 | `Siparis_FID` | int | ✓ | → [SIPARIS](../tablolar/SIPARIS.md) _(SQL kodundan)_ |  |  |  |  |  |  | **100.0** |  | **100.0** | **100.0** |  |
| 3 | `SiparisDT_FID` | int | ✓ | → [SIPARISDT](../tablolar/SIPARISDT.md) _(SQL kodundan)_ |  |  |  |  |  |  | **100.0** |  | **100.0** | **100.0** |  |
| 4 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  |  |  |  |  |  | **100.0** |  | **100.0** | **100.0** |  |
| 5 | `StokKart2_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  | **100.0** |  | **100.0** | **100.0** |  |
| 6 | `WebSiparisTakimDT_ID` | int | ✓ |  |  |  |  |  |  |  | 4.9 |  | **100.0** | · |  |
| 7 | `StokKodu` | varchar(30) | ✓ |  |  |  |  |  |  |  | **100.0** |  | **100.0** | **100.0** |  |
| 8 | `StokAdi` | varchar(100) | ✓ |  |  |  |  |  |  |  | **100.0** |  | **100.0** | **100.0** |  |
| 9 | `Miktar` | decimal(18,6) | ✓ |  |  |  |  |  |  |  | **100.0** |  | **100.0** | **100.0** |  |
| 10 | `ToplamMiktar` | decimal(18,6) | ✓ |  |  |  |  |  |  |  | **100.0** |  | **100.0** | **100.0** |  |
| 11 | `Birimi` | varchar(20) | ✓ |  |  |  |  |  |  |  | **100.0** |  | **100.0** | **100.0** |  |
| 12 | `Fiyat` | decimal(18,6) | ✓ |  |  |  |  |  |  |  | · |  | 1.1 | · |  |
| 13 | `ToplamFiyat` | decimal(18,6) | ✓ |  |  |  |  |  |  |  | · |  | 1.1 | · |  |
| 14 | `Satir` | varchar(8) | ✓ |  |  |  |  |  |  |  | 4.9 |  | **100.0** | · |  |
| 15 | `REFCARP` | decimal(18,6) | ✓ |  |  |  |  |  |  |  | · |  | · | · |  |
| 16 | `PARABIRIMI` | varchar(5) | ✓ |  |  |  |  |  |  |  | · |  | · | **100.0** |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Siparis_FID` → [SIPARIS](../tablolar/SIPARIS.md) _(SQL kodundan)_
- `SiparisDT_FID` → [SIPARISDT](../tablolar/SIPARISDT.md) _(SQL kodundan)_
- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_
- `StokKart2_FID` → [STOKKART](../tablolar/STOKKART.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (10):**

- [SEVKIYATBARKOD](../tablolar/SEVKIYATBARKOD.md).`SiparisTakimDT_FID`
- [SIPARISSTOKDETAY](../tablolar/SIPARISSTOKDETAY.md).`SiparisTakimDT_FID`
- [STOKFISIDT](../tablolar/STOKFISIDT.md).`SiparisTakimDT_FID`
- [__DEPOTRANSFERDT](../tablolar/__DEPOTRANSFERDT.md).`SiparisTakimDT_FID`
- [__DEPOTRANSFERONAYDT](../tablolar/__DEPOTRANSFERONAYDT.md).`SiparisTakimDT_FID`
- [__REZERVSTOK](../tablolar/__REZERVSTOK.md).`SiparisTakimDT_FID`
- [__REZERVSTOK_DEL](../tablolar/__REZERVSTOK_DEL.md).`SiparisTakimDT_FID`
- [__SIPARISREZERVLOKASYON](../tablolar/__SIPARISREZERVLOKASYON.md).`SiparisTakimDT_FID`
- [__SIPARISURETIM](../tablolar/__SIPARISURETIM.md).`SiparisTakimDT_FID`
- [__TOPLUURETIM](../tablolar/__TOPLUURETIM.md).`SiparisTakimDT_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["SIPARISTAKIMDT"] -->|Siparis_FID| n1["SIPARIS"]
    n0["SIPARISTAKIMDT"] -->|SiparisDT_FID| n2["SIPARISDT"]
    n0["SIPARISTAKIMDT"] -->|StokKart_FID| n3["STOKKART"]
    n0["SIPARISTAKIMDT"] -->|StokKart2_FID| n3["STOKKART"]
    n4["__DEPOTRANSFERDT"] -->|SiparisTakimDT_FID| n0["SIPARISTAKIMDT"]
    n5["__DEPOTRANSFERONAYDT"] -->|SiparisTakimDT_FID| n0["SIPARISTAKIMDT"]
    n6["__REZERVSTOK"] -->|SiparisTakimDT_FID| n0["SIPARISTAKIMDT"]
    n7["__REZERVSTOK_DEL"] -->|SiparisTakimDT_FID| n0["SIPARISTAKIMDT"]
    n8["__SIPARISREZERVLOKASYON"] -->|SiparisTakimDT_FID| n0["SIPARISTAKIMDT"]
    n9["__SIPARISURETIM"] -->|SiparisTakimDT_FID| n0["SIPARISTAKIMDT"]
    n10["__TOPLUURETIM"] -->|SiparisTakimDT_FID| n0["SIPARISTAKIMDT"]
    n11["SEVKIYATBARKOD"] -->|SiparisTakimDT_FID| n0["SIPARISTAKIMDT"]
    n12["SIPARISSTOKDETAY"] -->|SiparisTakimDT_FID| n0["SIPARISTAKIMDT"]
    n13["STOKFISIDT"] -->|SiparisTakimDT_FID| n0["SIPARISTAKIMDT"]
    style n0 fill:#f9d71c,color:#000
    ```

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [TGR_SIPARISTAKIMDT_After_Insert](../triggerlar/TGR_SIPARISTAKIMDT_After_Insert.md) | INSERT |  |

## Yerel geliştirmenin (`__`) bu çekirdek tabloya dokunduğu yerler

<small>Bu tablo Verim çekirdeğine ait; aşağıdaki `__` nesneleri sonradan eklenmiştir ve tablonun davranışını değiştirir.</small>

- **Tabloya eklenmiş `__` trigger'lar (0):** —
- **Tabloya yazan `__` SP/fonksiyonlar (2):** [__DigerTablolardaStokKoduVeAdiDegistir](../prosedurler/__DigerTablolardaStokKoduVeAdiDegistir.md), [__SiparisWebIslemleri](../prosedurler/__SiparisWebIslemleri.md)

## Bu tabloyu kullanan nesneler

**Yazanlar (4):** [TGR_SiparisDT_InsteadOf_Delete](../triggerlar/TGR_SiparisDT_InsteadOf_Delete.md), [TGR_SIPARISTAKIMDT_After_Insert](../triggerlar/TGR_SIPARISTAKIMDT_After_Insert.md), [__DigerTablolardaStokKoduVeAdiDegistir](../prosedurler/__DigerTablolardaStokKoduVeAdiDegistir.md), [__SiparisWebIslemleri](../prosedurler/__SiparisWebIslemleri.md)

**Okuyanlar (31):** [__AsamaSureTekil](../fonksiyonlar/__AsamaSureTekil.md), [__AsamaSureToplu](../fonksiyonlar/__AsamaSureToplu.md), [__AsamaSureTopluIcFiltre](../fonksiyonlar/__AsamaSureTopluIcFiltre.md), [__BUTIKTAKIMDELETE](../triggerlar/__BUTIKTAKIMDELETE.md), [__BUTIKTAKIMINSERT](../triggerlar/__BUTIKTAKIMINSERT.md), [__BUTIKTAKIMUPDATE](../triggerlar/__BUTIKTAKIMUPDATE.md), [__CikisStokFisiDTKaydet](../prosedurler/__CikisStokFisiDTKaydet.md), [__FASONDTCEKILENDELETE](../triggerlar/__FASONDTCEKILENDELETE.md), [__FASONDTCEKILENINSERT](../triggerlar/__FASONDTCEKILENINSERT.md), [__GirisStokFisiDTKaydet](../prosedurler/__GirisStokFisiDTKaydet.md), [__irsaliyeCikisStokFisiDTKaydet](../prosedurler/__irsaliyeCikisStokFisiDTKaydet.md), [__J_FATURADT_DELETE](../triggerlar/__J_FATURADT_DELETE.md), [__J_TAKIMLISIPARISDT](../viewler/__J_TAKIMLISIPARISDT.md), [__REZERVINSERT](../triggerlar/__REZERVINSERT.md), [__REZERVUPDATE](../triggerlar/__REZERVUPDATE.md), [__SevkiyatBarkodInsert](../prosedurler/__SevkiyatBarkodInsert.md), [__SevkiyatOnayiVer](../prosedurler/__SevkiyatOnayiVer.md), [__SIPARISDT_DEL](../triggerlar/__SIPARISDT_DEL.md), [__SiparisHazirMiktarGuncelleSevkiyatBarkodare](../prosedurler/__SiparisHazirMiktarGuncelleSevkiyatBarkodare.md), [__SiparisKoliAdetBul](../prosedurler/__SiparisKoliAdetBul.md), [__SiparisRezervKontrol](../prosedurler/__SiparisRezervKontrol.md), [__SiparisRezervKontrolUrunToplama](../prosedurler/__SiparisRezervKontrolUrunToplama.md), [__STOKFISIDT_DELETE](../triggerlar/__STOKFISIDT_DELETE.md), [__STOKFISIDT_INSERT](../triggerlar/__STOKFISIDT_INSERT.md), [__STOKFISIDT_UPDATE](../triggerlar/__STOKFISIDT_UPDATE.md), [__StokSil](../prosedurler/__StokSil.md), [__TakimIcinTopluSevkiyatBarkod](../prosedurler/__TakimIcinTopluSevkiyatBarkod.md), [__TekliCikisStokFisiDTKaydet](../prosedurler/__TekliCikisStokFisiDTKaydet.md), [__TGR_Uretim_InsteadOf_Delete](../triggerlar/__TGR_Uretim_InsteadOf_Delete.md), [__UretimeAitSiparisAdi](../fonksiyonlar/__UretimeAitSiparisAdi.md), [__UretimGirisCikisYap](../prosedurler/__UretimGirisCikisYap.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_SIPARISTAKIMDT | CLUSTERED | ✓ | ✓ | SiparisTakimDT_ID |  |
| PK__SIPARISTAKIMDT | CLUSTERED | ✓ | ✓ | SiparisTakimDT_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "SiparisTakimDT_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 5000 | min `74838` · max `191812` |
    | Ürt·Elitra | 100.0% | 5000 | min `55655` · max `71302` |
    | Ürt·Zelmira | 100.0% | 69 | min `58` · max `1297` |

??? abstract "Siparis_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 1003 | min `5673` · max `31198` |
    | Ürt·Elitra | 100.0% | 1147 | min `45157` · max `52410` |
    | Ürt·Zelmira | 100.0% | 3 | min `13` · max `1019` |

??? abstract "SiparisDT_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 1029 | min `11199` · max `42773` |
    | Ürt·Elitra | 100.0% | 1738 | min `77453` · max `94681` |
    | Ürt·Zelmira | 100.0% | 23 | min `71` · max `1168` |

??? abstract "StokKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 138 | min `25` · max `1245` |
    | Ürt·Elitra | 100.0% | 203 | min `2670` · max `17085` |
    | Ürt·Zelmira | 100.0% | 67 | min `835` · max `1005` |

??? abstract "StokKart2_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 152 | min `3` · max `1245` |
    | Ürt·Elitra | 100.0% | 222 | min `795` · max `17136` |
    | Ürt·Zelmira | 100.0% | 22 | min `370` · max `828` |

??? abstract "WebSiparisTakimDT_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 4.9% | 12 | min `19` · max `143` |
    | Ürt·Elitra | 100.0% | 3 | min `73` · max `79` |

??? abstract "StokKodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 139 | `151.04.001` (397); `150.10.007` (258); `150.03.028` (258); `150.03.027` (258); `153.25.011` (244); `151.05.003` (194); `151.03.002` (152); `150.11.001` (144) |
    | Ürt·Elitra | 100.0% | 203 | `S-006273` (320); `S-006495` (202); `S-005973` (184); `S-005968` (154); `S-006547` (137); `S-005999` (137); `S-006109` (133); `S-000757` (131) |
    | Ürt·Zelmira | 100.0% | 67 | `152.002.1.099` (2); `152.002.1.098` (2); `152.002.1.052` (1); `152.002.1.051` (1); `152.002.1.050` (1); `152.002.1.035` (1); `152.002.1.034` (1); `152.002.1.033` (1) |

??? abstract "StokAdi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 137 | `KOL KLAPA    AHŞAP` (397); `ASPİRİN NAYLON 105CM.` (258); `ŞERİT.` (258); `ŞERİT KANCASI` (258); `BÜYÜK EKMEKLİK BEYAZ PAKETLİ` (244); `SAFİR KOL  SİYAH` (194); `KIRLENT   ANTRASİT` (152); `120*65 KARTON` (144) |
    | Ürt·Elitra | 100.0% | 259 | `MABEL 3'LÜ KANEPE` (316); `MABEL BERJER DÖNER AYAKLI` (202); `LİVA 3'LÜ KANEPE` (185); `DİANA 3'LÜ KANEPE` (154); `LİVA KÖŞE MODÜLÜ (C)` (137); `DİANA TEKLİ` (137); `PRADA KÖŞE MODÜLÜ (C)` (133); `SİDE KANEPE 3'LÜ` (131) |
    | Ürt·Zelmira | 100.0% | 67 | `LİNEA ŞİFONYER 2 / 2` (2); `LİNEA ŞİFONYER 2 / 1` (2); `BELLA ŞİFONYER 3 / 3` (1); `BELLA ŞİFONYER 3 / 2` (1); `BELLA ŞİFONYER 3 / 1` (1); `BELLA 4 KAPAKLI DOLAP 4 / 4` (1); `BELLA 4 KAPAKLI DOLAP 4 / 3` (1); `BELLA 4 KAPAKLI DOLAP 4 / 2` (1) |

??? abstract "Miktar"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 12 | `1` (2130); `2` (942); `4` (493); `3` (426); `6` (269); `400` (257); `5` (224); `570` (142) |
    | Ürt·Elitra | 100.0% | 4 | `1` (3323); `2` (1616); `4` (51); `3` (10) |
    | Ürt·Zelmira | 100.0% | 1 | `1` (69) |

??? abstract "ToplamMiktar"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 28 | `1` (1974); `2` (1007); `4` (546); `3` (396); `6` (293); `400` (248); `5` (215); `570` (139) |
    | Ürt·Elitra | 100.0% | 14 | `1` (2922); `2` (1676); `4` (203); `3` (71); `8` (52); `6` (29); `10` (18); `5` (10) |
    | Ürt·Zelmira | 100.0% | 5 | `1` (52); `10` (7); `3` (4); `20` (3); `19` (3) |

??? abstract "Birimi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 6 | `Adet` (4482); `GRAM` (250); `CM` (250); `Gram` (8); `santimetre` (8); `Metre` (2) |
    | Ürt·Elitra | 100.0% | 1 | `ADET` (5000) |
    | Ürt·Zelmira | 100.0% | 1 | `Adet` (69) |

??? abstract "Fiyat"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 1.1% | 15 | `10721` (12); `4941` (7); `13530` (7); `5395` (6); `13550` (5); `4857` (3); `4750` (3); `9475` (3) |

??? abstract "ToplamFiyat"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 1.1% | 20 | `10721` (8); `9882` (6); `13530` (6); `10790` (5); `21442` (4); `13550` (4); `9714` (3); `9500` (3) |

??? abstract "Satir"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 4.9% | 70 | `1-0008` (11); `1-0007` (11); `1-0006` (11); `1-0005` (11); `1-0004` (11); `1-0003` (11); `1-0002` (11); `1-0001` (11) |
    | Ürt·Elitra | 100.0% | 143 | `1-0002` (1077); `1-0001` (1077); `1-0003` (645); `1-0004` (256); `2-0002` (215); `2-0001` (215); `3-0002` (122); `3-0001` (121) |

??? abstract "PARABIRIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Zelmira | 100.0% | 1 | `TL` (69) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 09:00:36 |
| Rest·Altın | restoran | 0 | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | 0 | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | 0 | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | 0 | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | 0 | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | 108.640 | 2026-01-06 00:00:02 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:54:10 |
| Ürt·Elitra | uretim | 5.313 | 2026-01-05 08:08:35 |
| Ürt·Zelmira | uretim | 69 | 2026-01-05 11:06:36 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:45:38 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SIPARISTAKIMDT.md`</small>

# SEVKIYATBARKOD

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sevkiyat / Ürün Toplama / Kargo / Rota](../moduller/sevkiyat.md) · **Belge durumu:** ✏️ taslak

> Sevkiyat (koli/paket) barkodları — sipariş satırının her kolisine üretilen etiket; okutularak ürün toplama ve sevkiyat yapılır. Barkod içinde miktar kodlanmış olabilir (13–19. karakter).

## Açıklama

Üretim: `__SevkiyatBarkodInsert`, `__NormalSiparisIcinTopluSevkiyatBarkod`, `__TakimIcinTopluSevkiyatBarkod`. Faturaya bağlanma: `__TABLOSEVKBARKOD` (TabloAdi='FATURA'). Sevkiyat: SPSEVKIYAT/DT.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `SevkiyatBarkod_ID` 🔑 identity | int |  |  |  |  |  |  |  | **100.0** | **100.0** |  | **100.0** |  | **100.0** |
| 2 | `Siparis_FID` | int | ✓ | → [SIPARIS](../tablolar/SIPARIS.md) _(SQL kodundan)_ |  |  |  |  |  | 12.9 | · |  | **66.6** |  | · |
| 3 | `SiparisDT_FID` | int | ✓ | Bağlı sipariş satırı. Sipariş karşılanınca NULL yapılır (barkod havuza döner).<br>→ [SIPARISDT](../tablolar/SIPARISDT.md) _(SQL kodundan)_ |  |  |  |  |  | 12.9 | · |  | **66.6** |  | · |
| 4 | `SiparisTakimDT_FID` | int | ✓ | → [SIPARISTAKIMDT](../tablolar/SIPARISTAKIMDT.md) _(SQL kodundan)_ |  |  |  |  |  | · | · |  | 45.9 |  | · |
| 5 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  |  |  |  |  | **100.0** | **100.0** |  | **100.0** |  | **100.0** |
| 6 | `Aciklama` | varchar(25) | ✓ | Koli/parça açıklaması (koli no, SOL/SAĞ parça). |  |  |  |  |  | **100.0** | · |  | 24.9 |  | · |
| 7 | `SevkBarkod` | varchar(50) | ✓ | Etiket barkodu ('&lt;16 hane&gt;.&lt;6 hane&gt;'). __SiparisHazirMiktarGuncelleSevkiyatBarkodare 13–19. karakterleri miktar olarak okur. |  |  |  |  |  | **100.0** | **100.0** |  | **100.0** |  | **100.0** |
| 8 | `SevkEdildi` | bit | ✓ | Sevk edildi. |  |  |  |  |  | 9.7 | · |  | **62.6** |  | · |
| 9 | `SECIM` | bit | ✓ |  |  |  |  |  |  | · | · |  | · |  | · |
| 10 | `MiktarTipi` | int | ✓ | Miktar tipi (1 = adet). |  |  |  |  |  | **87.1** | **100.0** |  | · |  | **100.0** |
| 11 | `PaketlemeAdedi` | smallint | ✓ | Bu barkoddaki paket sayısı. |  |  |  |  |  | **87.1** | · |  | **99.8** |  | **100.0** |
| 12 | `BOYUT1_FID` | int | ✓ |  |  |  |  |  |  | 12.9 | · |  | · |  | · |
| 13 | `BOYUT2_FID` | int | ✓ |  |  |  |  |  |  | · | · |  | · |  | · |
| 14 | `PaketSiraNo` | smallint | ✓ | Koli sıra no. |  |  |  |  |  | **87.1** | **100.0** |  | **99.8** |  | **100.0** |
| 15 | `EKALAN1` | varchar(25) | ✓ |  |  |  |  |  |  | 12.9 | · |  | · |  | · |
| 16 | `EKALAN2` | varchar(25) | ✓ |  |  |  |  |  |  | · | · |  | · |  | · |
| 17 | `EKALAN3` | varchar(25) | ✓ |  |  |  |  |  |  | 12.9 | · |  | · |  | · |
| 18 | `Fatura_FID` | int | ✓ | → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_ |  |  |  |  |  | · | · |  | · |  | · |
| 19 | `FaturaDT_FID` | int | ✓ | → [FATURADT](../tablolar/FATURADT.md) _(SQL kodundan)_ |  |  |  |  |  | · | · |  | · |  | · |
| 20 | `FaturaTakimDT_FID` | int | ✓ |  |  |  |  |  |  | · | · |  | · |  | · |
| 21 | `Depolar_FID` | int | ✓ | → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_ |  |  |  |  |  | **87.1** | **100.0** |  | **76.3** |  | · |
| 22 | `Tarih` | datetime | ✓ |  |  |  |  |  |  | 12.9 | · |  | · |  | · |
| 23 | `OZELKOD1` | varchar(50) | ✓ |  |  |  |  |  |  | · | · |  | · |  | · |
| 24 | `OZELKOD2` | varchar(50) | ✓ |  |  |  |  |  |  | · | · |  | · |  | · |
| 25 | `OZELKOD3` | varchar(50) | ✓ |  |  |  |  |  |  | · | · |  | · |  | · |
| 26 | `OZELKOD4` | varchar(50) | ✓ |  |  |  |  |  |  | · | · |  | · |  | · |
| 27 | `SAAT` | time | ✓ |  |  |  |  |  |  | 12.9 | · |  | · |  | · |
| 28 | `Irsaliye_FID` | int | ✓ | → [IRSALIYE](../tablolar/IRSALIYE.md) _(SQL kodundan)_ |  |  |  |  |  | · | · |  | · |  | · |
| 29 | `StokFisi_FID` | int | ✓ | → [STOKFISI](../tablolar/STOKFISI.md) _(SQL kodundan)_ |  |  |  |  |  | · | · |  | · |  | · |
| 30 | `StokFisiDT_FID` | int | ✓ | → [STOKFISIDT](../tablolar/STOKFISIDT.md) _(SQL kodundan)_ |  |  |  |  |  | · | · |  | · |  | · |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Siparis_FID` → [SIPARIS](../tablolar/SIPARIS.md) _(SQL kodundan)_
- `SiparisDT_FID` → [SIPARISDT](../tablolar/SIPARISDT.md) _(SQL kodundan)_
- `SiparisTakimDT_FID` → [SIPARISTAKIMDT](../tablolar/SIPARISTAKIMDT.md) _(SQL kodundan)_
- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_
- `BOYUT1_FID` → ❓ _hedef bulunamadı_
- `BOYUT2_FID` → ❓ _hedef bulunamadı_
- `Fatura_FID` → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_
- `FaturaDT_FID` → [FATURADT](../tablolar/FATURADT.md) _(SQL kodundan)_
- `FaturaTakimDT_FID` → ❓ _hedef bulunamadı_
- `Depolar_FID` → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_
- `Irsaliye_FID` → [IRSALIYE](../tablolar/IRSALIYE.md) _(SQL kodundan)_
- `StokFisi_FID` → [STOKFISI](../tablolar/STOKFISI.md) _(SQL kodundan)_
- `StokFisiDT_FID` → [STOKFISIDT](../tablolar/STOKFISIDT.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (9):**

- [SEVKIYATPLANI](../tablolar/SEVKIYATPLANI.md).`SevkiyatBarkod_FID`
- [SPSEVKIYATDT](../tablolar/SPSEVKIYATDT.md).`SevkiyatBarkod_FID`
- [__DEPOTRANSFERBARKODDT](../tablolar/__DEPOTRANSFERBARKODDT.md).`SevkiyatBarkod_FID`
- [__DEPOTRANSFERDT](../tablolar/__DEPOTRANSFERDT.md).`SevkiyatBarkod_FID`
- [__DEPOTRANSFERKABUL](../tablolar/__DEPOTRANSFERKABUL.md).`SevkiyatBarkod_FID`
- [__LOKASYONSEVKIYATBARKOD](../tablolar/__LOKASYONSEVKIYATBARKOD.md).`SevkiyatBarkod_FID`
- [__SEVKIYATURUNTOPLAMADETAY](../tablolar/__SEVKIYATURUNTOPLAMADETAY.md).`SevkiyatBarkod_FID`
- [__TABLOSEVKBARKOD](../tablolar/__TABLOSEVKBARKOD.md).`SevkiyatBarkod_FID`
- [__VERILENSIPARISKONTROL](../tablolar/__VERILENSIPARISKONTROL.md).`SevkiyatBarkod_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["SEVKIYATBARKOD"] -->|Siparis_FID| n1["SIPARIS"]
    n0["SEVKIYATBARKOD"] -->|SiparisDT_FID| n2["SIPARISDT"]
    n0["SEVKIYATBARKOD"] -->|SiparisTakimDT_FID| n3["SIPARISTAKIMDT"]
    n0["SEVKIYATBARKOD"] -->|StokKart_FID| n4["STOKKART"]
    n0["SEVKIYATBARKOD"] -->|Fatura_FID| n5["FATURA"]
    n0["SEVKIYATBARKOD"] -->|FaturaDT_FID| n6["FATURADT"]
    n0["SEVKIYATBARKOD"] -->|Depolar_FID| n7["DEPOLAR"]
    n0["SEVKIYATBARKOD"] -->|Irsaliye_FID| n8["IRSALIYE"]
    n0["SEVKIYATBARKOD"] -->|StokFisi_FID| n9["STOKFISI"]
    n0["SEVKIYATBARKOD"] -->|StokFisiDT_FID| n10["STOKFISIDT"]
    n11["__DEPOTRANSFERBARKODDT"] -->|SevkiyatBarkod_FID| n0["SEVKIYATBARKOD"]
    n12["__DEPOTRANSFERDT"] -->|SevkiyatBarkod_FID| n0["SEVKIYATBARKOD"]
    n13["__DEPOTRANSFERKABUL"] -->|SevkiyatBarkod_FID| n0["SEVKIYATBARKOD"]
    n14["__LOKASYONSEVKIYATBARKOD"] -->|SevkiyatBarkod_FID| n0["SEVKIYATBARKOD"]
    n15["__SEVKIYATURUNTOPLAMADETAY"] -->|SevkiyatBarkod_FID| n0["SEVKIYATBARKOD"]
    n16["__TABLOSEVKBARKOD"] -->|SevkiyatBarkod_FID| n0["SEVKIYATBARKOD"]
    n17["__VERILENSIPARISKONTROL"] -->|SevkiyatBarkod_FID| n0["SEVKIYATBARKOD"]
    n18["SEVKIYATPLANI"] -->|SevkiyatBarkod_FID| n0["SEVKIYATBARKOD"]
    n19["SPSEVKIYATDT"] -->|SevkiyatBarkod_FID| n0["SEVKIYATBARKOD"]
    style n0 fill:#f9d71c,color:#000
    ```

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [TGR_SevkiyatBarkod_After_Delete](../triggerlar/TGR_SevkiyatBarkod_After_Delete.md) | DELETE |  |
| [TGR_SevkiyatBarkod_After_Insert](../triggerlar/TGR_SevkiyatBarkod_After_Insert.md) | INSERT |  |
| [__SEVKIYATBARKOD_UPDATE](../triggerlar/__SEVKIYATBARKOD_UPDATE.md) | UPDATE |  |

## Yerel geliştirmenin (`__`) bu çekirdek tabloya dokunduğu yerler

<small>Bu tablo Verim çekirdeğine ait; aşağıdaki `__` nesneleri sonradan eklenmiştir ve tablonun davranışını değiştirir.</small>

- **Tabloya eklenmiş `__` trigger'lar (1):** [__SEVKIYATBARKOD_UPDATE](../triggerlar/__SEVKIYATBARKOD_UPDATE.md)
- **Tabloya yazan `__` SP/fonksiyonlar (5):** [__KarsilanmisSiparislerinSevkBarkodlari](../prosedurler/__KarsilanmisSiparislerinSevkBarkodlari.md), [__SevkiyatBarkodGuncelle](../prosedurler/__SevkiyatBarkodGuncelle.md), [__SevkiyatBarkodInsert](../prosedurler/__SevkiyatBarkodInsert.md), [__SevkiyatBarkodSilGuncelle](../prosedurler/__SevkiyatBarkodSilGuncelle.md), [__UrunToplamaOnayiVer](../prosedurler/__UrunToplamaOnayiVer.md)

## Bu tabloyu kullanan nesneler

**Yazanlar (10):** [TGR_SevkiyatPlaniDT_After_Delete](../triggerlar/TGR_SevkiyatPlaniDT_After_Delete.md), [TGR_SevkiyatPlaniDT_After_Insert](../triggerlar/TGR_SevkiyatPlaniDT_After_Insert.md), [TGR_SiparisDT_InsteadOf_Delete](../triggerlar/TGR_SiparisDT_InsteadOf_Delete.md), [__J_FATURADT_DELETE](../triggerlar/__J_FATURADT_DELETE.md), [__KarsilanmisSiparislerinSevkBarkodlari](../prosedurler/__KarsilanmisSiparislerinSevkBarkodlari.md), [__SevkiyatBarkodGuncelle](../prosedurler/__SevkiyatBarkodGuncelle.md), [__SevkiyatBarkodInsert](../prosedurler/__SevkiyatBarkodInsert.md), [__SevkiyatBarkodSilGuncelle](../prosedurler/__SevkiyatBarkodSilGuncelle.md), [__STOKFISI_DELETE](../triggerlar/__STOKFISI_DELETE.md), [__UrunToplamaOnayiVer](../prosedurler/__UrunToplamaOnayiVer.md)

**Okuyanlar (9):** [__CikisStokFisiDTKaydet](../prosedurler/__CikisStokFisiDTKaydet.md), [__irsaliyeCikisStokFisiDTKaydet](../prosedurler/__irsaliyeCikisStokFisiDTKaydet.md), [__J_TAKIMLISIPARISDT](../viewler/__J_TAKIMLISIPARISDT.md), [__SEVKIYATBARKOD_UPDATE](../triggerlar/__SEVKIYATBARKOD_UPDATE.md), [__SevkiyatOnayiVer](../prosedurler/__SevkiyatOnayiVer.md), [__SiparisHazirMiktarGuncelleSevkiyatBarkodare](../prosedurler/__SiparisHazirMiktarGuncelleSevkiyatBarkodare.md), [__StokSil](../prosedurler/__StokSil.md), [__TABLOSEVKIYATBARKOD_INSERT](../triggerlar/__TABLOSEVKIYATBARKOD_INSERT.md), [__UrunToplamaSevk](../prosedurler/__UrunToplamaSevk.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_SEVKIYATBARKOD | CLUSTERED | ✓ | ✓ | SevkiyatBarkod_ID |  |
| PK__SEVKIYATBARKOD | CLUSTERED | ✓ | ✓ | SevkiyatBarkod_ID |  |
| IX_SEVKIYATBARKOD_SiparisDT_FID5 | NONCLUSTERED |  |  | SiparisDT_FID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "SevkiyatBarkod_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 31 | min `2092` · max `2122` |
    | eTic·Adım | 100.0% | 5000 | min `97` · max `36956` |
    | Ürt·Elitra | 100.0% | 5000 | min `18` · max `117064` |
    | Ürt·Brango | 100.0% | 45 | min `709` · max `7968` |

??? abstract "Siparis_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 12.9% | 1 | min `4333` · max `4333` |
    | Ürt·Elitra | 66.6% | 637 | min `44961` · max `52334` |

??? abstract "SiparisDT_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 12.9% | 1 | min `5164` · max `5164` |
    | Ürt·Elitra | 66.6% | 1417 | min `76864` · max `94445` |

??? abstract "SiparisTakimDT_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 45.9% | 1692 | min `58078` · max `71046` |

??? abstract "StokKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | min `4394` · max `4394` |
    | eTic·Adım | 100.0% | 20 | min `115` · max `1242` |
    | Ürt·Elitra | 100.0% | 188 | min `69` · max `17007` |
    | Ürt·Brango | 100.0% | 3 | min `13164` · max `13715` |

??? abstract "Aciklama"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 31 | `96,89` (1); `145,78` (1); `22,89` (1); `125,89` (1); `88.650000` (1); `77.560000` (1); `89.654000` (1); `45.960000` (1) |
    | Ürt·Elitra | 24.9% | 29 | `AYAK PAKETİ` (293); `3 LÜ KANEPE` (243); `DİANA 3 LÜ AYAK PAKETİ` (131); `DİANA 3 LÜ KANEPE` (131); `TERRA AYAK PAKETİ` (61); `UZANMA` (58); `AYAK` (53); `TERRA 3 LÜ SPOR` (37) |

??? abstract "SevkBarkod"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 31 | `[16 hane].890004` (1); `[16 hane].780003` (1); `[16 hane].890002` (1); `[16 hane].890001` (1); `[16 hane].650027` (1); `[16 hane].560026` (1); `[16 hane].650025` (1); `[16 hane].960024` (1) |
    | eTic·Adım | 100.0% | 5000 | `1071.[9 hane]` (300); `1070.[9 hane]` (300); `1048.[9 hane]` (300); `946.[10 hane]` (300); `945.[10 hane]` (300); `943.[10 hane]` (300); `942.[10 hane]` (300); `941.[10 hane]` (300) |
    | Ürt·Elitra | 100.0% | 5000 | `[14 hane]` (4614); `[15 hane]` (386) |
    | Ürt·Brango | 100.0% | 45 | `[14 hane]` (44); `[15 hane]` (1) |

??? abstract "SevkEdildi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 9.7% | 1 | `1` (3) |
    | Ürt·Elitra | 62.6% | 1 | `1` (4380) |

??? abstract "MiktarTipi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 87.1% | 1 | `1` (27) |
    | eTic·Adım | 100.0% | 1 | `1` (5000) |
    | Ürt·Elitra | 0.0% | 0 | min `0` · max `1` |
    | Ürt·Brango | 100.0% | 2 | `2` (25); `1` (20) |

??? abstract "PaketlemeAdedi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 87.1% | 1 | `1` (27) |
    | Ürt·Elitra | 99.8% | 25 | `4` (931); `6` (922); `1` (538); `3` (526); `12` (359); `2` (320); `5` (289); `8` (264) |
    | Ürt·Brango | 100.0% | 4 | `20` (31); `95` (6); `80` (6); `276` (2) |

??? abstract "BOYUT1_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 12.9% | 1 | min `1` · max `1` |

??? abstract "PaketSiraNo"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 87.1% | 1 | `1` (27) |
    | eTic·Adım | 100.0% | 1 | `1` (5000) |
    | Ürt·Elitra | 99.8% | 54 | `1` (1427); `2` (889); `3` (730); `4` (552); `5` (317); `6` (260); `7` (109); `8` (106) |
    | Ürt·Brango | 100.0% | 28 | `6` (3); `5` (3); `4` (3); `3` (3); `2` (3); `1` (3); `11` (2); `10` (2) |

??? abstract "EKALAN1"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 12.9% | 1 | `1` (4) |

??? abstract "EKALAN3"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 12.9% | 4 | `-4` (1); `-3` (1); `-2` (1); `-1` (1) |

??? abstract "Depolar_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 87.1% | 1 | min `1` · max `1` |
    | eTic·Adım | 100.0% | 1 | min `1` · max `1` |
    | Ürt·Elitra | 76.3% | 1 | min `1` · max `1` |

??? abstract "Tarih"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 12.9% | 1 | min `2026-03-16T00:00:00` · max `2026-03-16T00:00:00` |

??? abstract "SAAT"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 12.9% | 2 | min `14:31:00` · max `14:32:00` |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:38:33 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:02:05 |
| Sip·V1 | siparis | 0 | 2026-10-13 12:32:26 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:32:48 |
| Mezb·V3 | mezbaha | 0 | 2026-11-13 08:52:12 |
| Topt·V8 | toptan | 31 | 2026-08-25 12:02:05 |
| eTic·Adım | eticaret | 36.860 | 2026-10-31 10:03:49 |
| eTic·DBMob | eticaret | 0 | 2026-08-24 13:41:24 |
| Ürt·Elitra | uretim | 17.823 | 2026-09-22 12:28:51 |
| Ürt·Zelmira | uretim | 0 | 2026-03-30 09:30:38 |
| Ürt·Brango | uretim | 45 | 2026-10-06 23:35:44 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SEVKIYATBARKOD.md`</small>

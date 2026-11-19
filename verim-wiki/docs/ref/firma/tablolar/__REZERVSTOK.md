# __REZERVSTOK

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Sipariş / Teklif / Rezerv](../moduller/siparis.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Sipariş satırı rezervi — stoktan mı üretimden mi karşılanacağı, sipariş/stok sevk/üretim sevk/sevk edilen miktarları; değişince SIPARISDT durumunu Hazır/Bekliyor yapar.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `RezervId` 🔑 identity | int |  |  |  |  |  |  |  | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 2 | `SiparisDT_FID` | int | ✓ | → [SIPARISDT](../tablolar/SIPARISDT.md) _(SQL kodundan)_ |  |  |  |  |  | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 3 | `SiparisTakimDT_FID` | int | ✓ | → [SIPARISTAKIMDT](../tablolar/SIPARISTAKIMDT.md) _(SQL kodundan)_ |  |  |  |  |  | · | **100.0** |  | **76.7** | – | · |
| 4 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  |  |  |  |  | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 5 | `Stoktan` | bit | ✓ |  |  |  |  |  |  | · | 0.7 |  | · | – | · |
| 6 | `Uretimden` | bit | ✓ |  |  |  |  |  |  | **100.0** | · |  | **97.8** | – | 18.8 |
| 7 | `Uretilecek` | bit | ✓ |  |  |  |  |  |  | **100.0** | **99.4** |  | **100.0** | – | **100.0** |
| 8 | `SiparisMiktari` | decimal(18,6) | ✓ |  |  |  |  |  |  | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 9 | `StokSevkMiktari` | decimal(18,6) | ✓ |  |  |  |  |  |  | · | 0.6 |  | 1.7 | – | 1.3 |
| 10 | `DepoSevkMiktari` | decimal(18,6) | ✓ |  |  |  |  |  |  | · | · |  | · | – | · |
| 11 | `BekleyenMiktar` | decimal(18,6) | ✓ |  |  |  |  |  |  | · | · |  | · | – | · |
| 12 | `UretimSevkMiktari` | decimal(18,6) | ✓ |  |  |  |  |  |  | **100.0** | · |  | 1.0 | – | 3.0 |
| 13 | `UretilecekMiktar` | decimal(18,6) | ✓ |  |  |  |  |  |  | · | **99.3** |  | 2.1 | – | 26.1 |
| 14 | `SevkEdilenMiktar` | decimal(18,6) | ✓ |  |  |  |  |  |  | **100.0** | · |  | **90.4** | – | 11.2 |
| 15 | `VerilenSiparis` | decimal(18,6) | ✓ |  |  |  |  |  |  | · | · |  | · | – | · |
| 15 | `Tamamlandi` | bit | ✓ |  |  |  |  |  |  | · | · |  | · | – | · |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `SiparisDT_FID` → [SIPARISDT](../tablolar/SIPARISDT.md) _(SQL kodundan)_
- `SiparisTakimDT_FID` → [SIPARISTAKIMDT](../tablolar/SIPARISTAKIMDT.md) _(SQL kodundan)_
- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["__REZERVSTOK"] -->|SiparisDT_FID| n1["SIPARISDT"]
    n0["__REZERVSTOK"] -->|SiparisTakimDT_FID| n2["SIPARISTAKIMDT"]
    n0["__REZERVSTOK"] -->|StokKart_FID| n3["STOKKART"]
    style n0 fill:#f9d71c,color:#000
    ```

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [__REZERVDELETE](../triggerlar/__REZERVDELETE.md) | DELETE |  |
| [__REZERVINSERT](../triggerlar/__REZERVINSERT.md) | INSERT |  |
| [__REZERVUPDATE](../triggerlar/__REZERVUPDATE.md) | UPDATE |  |

## Bu tabloyu kullanan nesneler

**Yazanlar (17):** [__BUTIKDELETE](../triggerlar/__BUTIKDELETE.md), [__BUTIKINSERT](../triggerlar/__BUTIKINSERT.md), [__BUTIKTAKIMDELETE](../triggerlar/__BUTIKTAKIMDELETE.md), [__BUTIKTAKIMINSERT](../triggerlar/__BUTIKTAKIMINSERT.md), [__BUTIKTAKIMUPDATE](../triggerlar/__BUTIKTAKIMUPDATE.md), [__BUTIKUPDATE](../triggerlar/__BUTIKUPDATE.md), [__CikisStokFisiDTKaydet](../prosedurler/__CikisStokFisiDTKaydet.md), [__FASONDTCEKILENDELETE](../triggerlar/__FASONDTCEKILENDELETE.md), [__FASONDTCEKILENINSERT](../triggerlar/__FASONDTCEKILENINSERT.md), [__faturaGirisCikislariniYap](../prosedurler/__faturaGirisCikislariniYap.md), [__irsaliyeCikisStokFisiDTKaydet](../prosedurler/__irsaliyeCikisStokFisiDTKaydet.md), [__irsaliyeGirisCikislariniYap](../prosedurler/__irsaliyeGirisCikislariniYap.md), [__J_FATURADT_DELETE](../triggerlar/__J_FATURADT_DELETE.md), [__SIPARISDT_DEL](../triggerlar/__SIPARISDT_DEL.md), [__STOKFISIDT_DELETE](../triggerlar/__STOKFISIDT_DELETE.md), [__STOKFISIDT_INSERT](../triggerlar/__STOKFISIDT_INSERT.md), [__STOKFISIDT_UPDATE](../triggerlar/__STOKFISIDT_UPDATE.md)

**Okuyanlar (10):** [__AsamaSureTekil](../fonksiyonlar/__AsamaSureTekil.md), [__AsamaSureToplu](../fonksiyonlar/__AsamaSureToplu.md), [__AsamaSureTopluIcFiltre](../fonksiyonlar/__AsamaSureTopluIcFiltre.md), [__J_TAKIMLISIPARISDT](../viewler/__J_TAKIMLISIPARISDT.md), [__REZERVDURUMLARI](../viewler/__REZERVDURUMLARI.md), [__REZERVINSERT](../triggerlar/__REZERVINSERT.md), [__REZERVUPDATE](../triggerlar/__REZERVUPDATE.md), [__SevkiyatOnayiVer](../prosedurler/__SevkiyatOnayiVer.md), [__SiparisRezervKontrol](../prosedurler/__SiparisRezervKontrol.md), [__SiparisRezervKontrolUrunToplama](../prosedurler/__SiparisRezervKontrolUrunToplama.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK___REZERVSTOK | CLUSTERED | ✓ | ✓ | RezervId |  |
| __RezervStok | NONCLUSTERED |  | ✓ | SiparisDT_FID,SiparisTakimDT_FID,StokKart_FID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "RezervId"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | min `1` · max `1` |
    | eTic·Adım | 100.0% | 5000 | min `2590` · max `19762` |
    | Ürt·Elitra | 100.0% | 5000 | min `10437` · max `81157` |
    | Ürt·Brango | 100.0% | 5000 | min `1102` · max `9757` |

??? abstract "SiparisDT_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | min `5164` · max `5164` |
    | eTic·Adım | 100.0% | 773 | min `3302` · max `6959` |
    | Ürt·Elitra | 100.0% | 2749 | min `26906` · max `94682` |
    | Ürt·Brango | 100.0% | 5000 | min `431` · max `6001` |

??? abstract "SiparisTakimDT_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 4999 | min `22874` · max `47872` |
    | Ürt·Elitra | 76.7% | 3460 | min `9954` · max `71302` |

??? abstract "StokKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | min `4394` · max `4394` |
    | eTic·Adım | 100.0% | 200 | min `115` · max `820` |
    | Ürt·Elitra | 100.0% | 253 | min `609` · max `17093` |
    | Ürt·Brango | 100.0% | 21 | min `6611` · max `13733` |

??? abstract "Stoktan"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 0.7% | 1 | `1` (20) |
    | Ürt·Brango | 0.0% | 1 | `1` (1) |

??? abstract "Uretimden"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | `1` (1) |
    | Ürt·Elitra | 97.8% | 1 | `1` (4447) |
    | Ürt·Brango | 18.8% | 1 | `1` (931) |

??? abstract "Uretilecek"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | `1` (1) |
    | eTic·Adım | 99.4% | 1 | `1` (4982) |
    | Ürt·Elitra | 100.0% | 1 | `1` (5000) |
    | Ürt·Brango | 100.0% | 1 | `1` (4999) |

??? abstract "SiparisMiktari"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | `5000` (1) |
    | eTic·Adım | 100.0% | 7 | `1` (2801); `2` (969); `4` (382); `5` (352); `6` (265); `3` (224); `8` (6) |
    | Ürt·Elitra | 100.0% | 18 | `1` (3155); `2` (1419); `4` (167); `3` (89); `8` (47); `5` (43); `6` (33); `10` (21) |
    | Ürt·Brango | 100.0% | 225 | `1` (623); `20` (574); `10` (495); `2` (294); `4` (182); `40` (180); `6` (175); `30` (172) |

??? abstract "StokSevkMiktari"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 0.6% | 1 | `1` (10) |
    | Ürt·Elitra | 1.7% | 6 | `1` (243); `2` (125); `3` (12); `4` (11); `6` (5); `8` (1) |
    | Ürt·Brango | 1.3% | 41 | `1` (7); `2` (4); `4` (3); `5` (2); `37` (2); `3` (2); `10` (2); `19` (2) |

??? abstract "BekleyenMiktar"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 0.0% | 0 | min `0` · max `3` |

??? abstract "UretimSevkMiktari"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | `5000` (1) |
    | Ürt·Elitra | 1.0% | 9 | `1` (141); `2` (94); `4` (11); `3` (8); `16` (3); `6` (2); `10` (2); `8` (1) |
    | Ürt·Brango | 3.0% | 53 | `1` (21); `2` (12); `9` (8); `100` (7); `10` (7); `16` (6); `3` (6); `6` (5) |

??? abstract "UretilecekMiktar"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 99.3% | 7 | `1` (2789); `2` (964); `4` (382); `5` (351); `6` (263); `3` (224); `8` (6) |
    | Ürt·Elitra | 2.1% | 11 | `1` (325); `2` (158); `5` (24); `4` (23); `6` (9); `10` (7); `3` (5); `12` (1) |
    | Ürt·Brango | 26.1% | 158 | `10` (160); `1` (146); `20` (121); `2` (70); `5` (47); `40` (44); `30` (44); `4` (41) |

??? abstract "SevkEdilenMiktar"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | `148.78` (1) |
    | Ürt·Elitra | 90.4% | 16 | `1` (2463); `2` (1048); `4` (119); `3` (67); `8` (46); `6` (18); `5` (18); `7` (11) |
    | Ürt·Brango | 11.2% | 149 | `20` (32); `1` (28); `10` (27); `-10` (25); `-20` (24); `-3` (20); `-1` (19); `5` (18) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:38:33 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:03:15 |
| Sip·V1 | siparis | 0 | 2026-10-13 12:32:26 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:32:48 |
| Mezb·V3 | mezbaha | 0 | 2026-11-13 08:52:12 |
| Topt·V8 | toptan | 1 | 2026-10-13 12:32:18 |
| eTic·Adım | eticaret | 9.059 | 2026-10-31 10:03:49 |
| eTic·DBMob | eticaret | 0 | 2026-08-24 13:41:24 |
| Ürt·Elitra | uretim | 29.164 | 2026-09-22 10:09:58 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 5.012 | 2026-11-11 10:37:04 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__REZERVSTOK.md`</small>

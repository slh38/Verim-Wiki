# __SiparisDTTakimRct

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Sipariş / Teklif / Rezerv](../moduller/siparis.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Takım sipariş satırı bileşenlerine özel reçete. Veri yok.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `SiparisDTTakimRct_ID` 🔑 identity | int |  |  |  |  |  |  |  |  | **100.0** |  | **100.0** | – |  |
| 2 | `SiparisDT_ID` | int | ✓ |  |  |  |  |  |  |  | **100.0** |  | **100.0** | – |  |
| 3 | `Rct_ID` | int | ✓ |  |  |  |  |  |  |  | **100.0** |  | **100.0** | – |  |
| 4 | `CariKart_FID` | int | ✓ | → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_ |  |  |  |  |  |  | · |  | · | – |  |
| 5 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  |  |  |  |  |  | · |  | · | – |  |
| 6 | `UstRct_ID` | int | ✓ |  |  |  |  |  |  |  | · |  | · | – |  |
| 7 | `AnaRct` | bit | ✓ |  |  |  |  |  |  |  | **100.0** |  | 19.3 | – |  |
| 8 | `Uretildi` | bit |  |  |  |  |  |  |  |  | · |  | 18.9 | – |  |
| 9 | `UretilenMiktar` | decimal(18,6) | ✓ |  |  |  |  |  |  |  | · |  | **84.2** | – |  |
| 10 | `Satir` | varchar(15) | ✓ |  |  |  |  |  |  |  | **100.0** |  | **100.0** | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `CariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_
- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["__SiparisDTTakimRct"] -->|CariKart_FID| n1["CARIKART"]
    n0["__SiparisDTTakimRct"] -->|StokKart_FID| n2["STOKKART"]
    style n0 fill:#f9d71c,color:#000
    ```

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [__BUTIKTAKIMDELETE](../triggerlar/__BUTIKTAKIMDELETE.md) | DELETE |  |
| [__BUTIKTAKIMINSERT](../triggerlar/__BUTIKTAKIMINSERT.md) | INSERT |  |
| [__BUTIKTAKIMUPDATE](../triggerlar/__BUTIKTAKIMUPDATE.md) | UPDATE |  |

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (7):** [__AsamaSureTekil](../fonksiyonlar/__AsamaSureTekil.md), [__AsamaSureToplu](../fonksiyonlar/__AsamaSureToplu.md), [__AsamaSureTopluIcFiltre](../fonksiyonlar/__AsamaSureTopluIcFiltre.md), [__J_TAKIMLISIPARISDT](../viewler/__J_TAKIMLISIPARISDT.md), [__STOKFISIDT_DELETE](../triggerlar/__STOKFISIDT_DELETE.md), [__STOKFISIDT_INSERT](../triggerlar/__STOKFISIDT_INSERT.md), [__STOKFISIDT_UPDATE](../triggerlar/__STOKFISIDT_UPDATE.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_SiparisDTTakimRct | CLUSTERED | ✓ | ✓ | SiparisDTTakimRct_ID |  |
| __sDTTakimRct | NONCLUSTERED |  |  | SiparisDT_ID,Rct_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "SiparisDTTakimRct_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 5000 | min `2583` · max `19606` |
    | Ürt·Elitra | 100.0% | 5000 | min `13952` · max `216960` |

??? abstract "SiparisDT_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 774 | min `3302` · max `6959` |
    | Ürt·Elitra | 100.0% | 324 | min `26906` · max `94681` |

??? abstract "Rct_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 197 | min `2` · max `252` |
    | Ürt·Elitra | 100.0% | 1895 | min `304` · max `127486` |

??? abstract "AnaRct"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 1 | `1` (5000) |
    | Ürt·Elitra | 19.3% | 1 | `1` (934) |

??? abstract "Uretildi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 18.9% | 1 | `1` (532) |

??? abstract "UretilenMiktar"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 84.2% | 10 | `-1` (3383); `1` (293); `2` (194); `4` (21); `3` (11); `6` (5); `16` (3); `8` (2) |

??? abstract "Satir"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 2856 | `459-0006` (3); `459-0005` (3); `459-0004` (3); `459-0001` (3); `458-0006` (3); `458-0005` (3); `458-0004` (3); `458-0001` (3) |
    | Ürt·Elitra | 100.0% | 79 | `1-0001` (996); `1-0002` (920); `1-0003` (553); `2-0001` (276); `1-0004` (255); `2-0002` (248); `3-0001` (177); `3-0002` (164) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:38:33 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:03:15 |
| Sip·V1 | siparis | 0 | 2026-10-13 12:32:26 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:32:47 |
| Mezb·V3 | mezbaha | 0 | 2026-11-13 08:52:12 |
| Topt·V8 | toptan | 0 | 2026-10-13 12:32:19 |
| eTic·Adım | eticaret | 9.004 | 2026-10-31 10:03:48 |
| eTic·DBMob | eticaret | 0 | 2026-08-24 13:41:23 |
| Ürt·Elitra | uretim | 115.939 | 2026-09-22 10:09:57 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-11-11 10:37:04 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__SiparisDTTakimRct.md`</small>

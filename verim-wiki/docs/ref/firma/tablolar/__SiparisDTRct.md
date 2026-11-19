# __SiparisDTRct

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Sipariş / Teklif / Rezerv](../moduller/siparis.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Sipariş satırına özel üretim reçetesi (butik/kişiye özel ürün). Değişince trigger'lar reçete toplamlarını günceller.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `SiparisDTRct_ID` 🔑 identity | int |  |  |  |  |  |  |  | **100.0** |  |  | **100.0** | – | **100.0** |
| 2 | `SiparisDT_ID` | int | ✓ |  |  |  |  |  |  | **100.0** |  |  | **100.0** | – | **100.0** |
| 3 | `Rct_ID` | int | ✓ |  |  |  |  |  |  | **100.0** |  |  | **100.0** | – | **100.0** |
| 4 | `CariKart_FID` | int | ✓ | → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_ |  |  |  |  |  | · |  |  | · | – | · |
| 5 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  |  |  |  |  | · |  |  | · | – | · |
| 6 | `UstRct_ID` | int | ✓ |  |  |  |  |  |  | · |  |  | · | – | · |
| 7 | `AnaRct` | bit | ✓ |  |  |  |  |  |  | **100.0** |  |  | 17.2 | – | 32.8 |
| 8 | `Uretildi` | bit |  |  |  |  |  |  |  | **100.0** |  |  | 16.7 | – | 6.1 |
| 9 | `UretilenMiktar` | decimal(18,6) | ✓ |  |  |  |  |  |  | **100.0** |  |  | **87.0** | – | 6.1 |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `CariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_
- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["__SiparisDTRct"] -->|CariKart_FID| n1["CARIKART"]
    n0["__SiparisDTRct"] -->|StokKart_FID| n2["STOKKART"]
    style n0 fill:#f9d71c,color:#000
    ```

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [__BUTIKDELETE](../triggerlar/__BUTIKDELETE.md) | DELETE |  |
| [__BUTIKINSERT](../triggerlar/__BUTIKINSERT.md) | INSERT |  |
| [__BUTIKUPDATE](../triggerlar/__BUTIKUPDATE.md) | UPDATE |  |

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (7):** [__AsamaSureTekil](../fonksiyonlar/__AsamaSureTekil.md), [__AsamaSureToplu](../fonksiyonlar/__AsamaSureToplu.md), [__AsamaSureTopluIcFiltre](../fonksiyonlar/__AsamaSureTopluIcFiltre.md), [__J_TAKIMLISIPARISDT](../viewler/__J_TAKIMLISIPARISDT.md), [__STOKFISIDT_DELETE](../triggerlar/__STOKFISIDT_DELETE.md), [__STOKFISIDT_INSERT](../triggerlar/__STOKFISIDT_INSERT.md), [__STOKFISIDT_UPDATE](../triggerlar/__STOKFISIDT_UPDATE.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_SiparisDTRct | CLUSTERED | ✓ | ✓ | SiparisDTRct_ID |  |
| __sDTRct | NONCLUSTERED |  |  | SiparisDT_ID,Rct_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "SiparisDTRct_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | min `1` · max `1` |
    | Ürt·Elitra | 100.0% | 5000 | min `7541` · max `84321` |
    | Ürt·Brango | 100.0% | 5000 | min `1330` · max `27915` |

??? abstract "SiparisDT_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | min `5164` · max `5164` |
    | Ürt·Elitra | 100.0% | 943 | min `31423` · max `94682` |
    | Ürt·Brango | 100.0% | 1636 | min `431` · max `6001` |

??? abstract "Rct_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | min `2` · max `2` |
    | Ürt·Elitra | 100.0% | 1952 | min `310` · max `127480` |
    | Ürt·Brango | 100.0% | 5000 | min `1451` · max `28058` |

??? abstract "AnaRct"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | `1` (1) |
    | Ürt·Elitra | 17.2% | 1 | `1` (941) |
    | Ürt·Brango | 32.8% | 1 | `1` (1636) |

??? abstract "Uretildi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | `1` (1) |
    | Ürt·Elitra | 16.7% | 1 | `1` (791) |
    | Ürt·Brango | 6.1% | 1 | `1` (475) |

??? abstract "UretilenMiktar"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | `5000` (1) |
    | Ürt·Elitra | 87.0% | 14 | `-1` (3429); `1` (593); `2` (124); `3` (27); `4` (22); `6` (7); `8` (6); `5` (4) |
    | Ürt·Brango | 6.1% | 96 | `1` (60); `20` (38); `10` (35); `4` (27); `6` (25); `2` (22); `3` (18); `14` (18) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:38:33 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:03:15 |
| Sip·V1 | siparis | 0 | 2026-10-13 12:32:26 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:32:47 |
| Mezb·V3 | mezbaha | 0 | 2026-11-13 08:52:12 |
| Topt·V8 | toptan | 1 | 2026-10-13 12:32:19 |
| eTic·Adım | eticaret | 0 | 2026-10-31 10:03:48 |
| eTic·DBMob | eticaret | 0 | 2026-08-24 13:41:23 |
| Ürt·Elitra | uretim | 39.627 | 2026-09-22 10:09:57 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 15.295 | 2026-11-11 10:37:04 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__SiparisDTRct.md`</small>

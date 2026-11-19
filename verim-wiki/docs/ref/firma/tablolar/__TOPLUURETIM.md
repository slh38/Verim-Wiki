# __TOPLUURETIM

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Toplu üretim partisi: sipariş (takım) satırı ↔ parti no. Elitra 6.765 ('8-3' hafta-sıra), Brango 449 ('27-HAFTA'). Emir silinince __TGR_Uretim_InsteadOf_Delete aynı stok + parti satırlarını siler.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `Id` 🔑 identity | int |  |  |  |  | **100.0** |  |  | **100.0** |  |  | **100.0** | – | **100.0** |
| 2 | `SiparisDT_FID` | int | ✓ | → [SIPARISDT](../tablolar/SIPARISDT.md) _(SQL kodundan)_ |  |  | **100.0** |  |  | **100.0** |  |  | **100.0** | – | **100.0** |
| 3 | `SiparisTakimDT_FID` | int | ✓ | → [SIPARISTAKIMDT](../tablolar/SIPARISTAKIMDT.md) _(SQL kodundan)_ |  |  | · |  |  | · |  |  | **70.7** | – | · |
| 4 | `PARTINO` | varchar(20) | ✓ |  |  |  | **100.0** |  |  | **100.0** |  |  | **100.0** | – | **100.0** |
| 5 | `VerilenSiparis_FID` | int | ✓ | → [SIPARIS](../tablolar/SIPARIS.md) _(ad kuralından tahmin)_ |  |  | · |  |  | · |  |  | · | – | · |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `SiparisDT_FID` → [SIPARISDT](../tablolar/SIPARISDT.md) _(SQL kodundan)_
- `SiparisTakimDT_FID` → [SIPARISTAKIMDT](../tablolar/SIPARISTAKIMDT.md) _(SQL kodundan)_
- `VerilenSiparis_FID` → [SIPARIS](../tablolar/SIPARIS.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["__TOPLUURETIM"] -->|SiparisDT_FID| n1["SIPARISDT"]
    n0["__TOPLUURETIM"] -->|SiparisTakimDT_FID| n2["SIPARISTAKIMDT"]
    n0["__TOPLUURETIM"] -->|VerilenSiparis_FID| n3["SIPARIS"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (2):** [__SIPARISDT_DEL](../triggerlar/__SIPARISDT_DEL.md), [__TGR_Uretim_InsteadOf_Delete](../triggerlar/__TGR_Uretim_InsteadOf_Delete.md)

**Okuyanlar (1):** [__J_TAKIMLISIPARISDT](../viewler/__J_TAKIMLISIPARISDT.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK___TOPLUURETIM | CLUSTERED | ✓ | ✓ | Id |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "Id"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 5 | min `7` · max `13` |
    | Topt·V8 | 100.0% | 1 | min `1` · max `1` |
    | Ürt·Elitra | 100.0% | 5000 | min `180` · max `13566` |
    | Ürt·Brango | 100.0% | 449 | min `4` · max `490` |

??? abstract "SiparisDT_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 5 | min `109400` · max `109405` |
    | Topt·V8 | 100.0% | 1 | min `5164` · max `5164` |
    | Ürt·Elitra | 100.0% | 2721 | min `77453` · max `94664` |
    | Ürt·Brango | 100.0% | 448 | min `4635` · max `5825` |

??? abstract "SiparisTakimDT_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 70.7% | 3482 | min `55655` · max `71182` |

??? abstract "PARTINO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 2 | `13-HAFTA` (4); `14-HAFTA` (1) |
    | Topt·V8 | 100.0% | 1 | `00001` (1) |
    | Ürt·Elitra | 100.0% | 56 | `8-3` (159); `10-5` (139); `9-7` (132); `8-4` (131); `10-2` (129); `5-2` (129); `9-5` (125); `6-4` (125) |
    | Ürt·Brango | 100.0% | 22 | `27-HAFTA` (44); `25-HAFTA` (44); `38-HAFTA` (43); `36-HAFTA` (34); `39-HAFTA` (29); `37-HAFTA` (29); `34-HAFTA` (29); `33-HAFTA` (26) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:38:26 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:02:02 |
| Sip·V1 | siparis | 5 | 2026-10-13 12:32:18 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:32:41 |
| Mezb·V3 | mezbaha | 0 | 2026-11-13 08:52:08 |
| Topt·V8 | toptan | 1 | 2026-08-25 12:02:00 |
| eTic·Adım | eticaret | 0 | 2026-10-31 10:03:35 |
| eTic·DBMob | eticaret | 0 | 2026-08-24 13:41:13 |
| Ürt·Elitra | uretim | 6.765 | 2026-09-22 10:09:19 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 449 | 2026-10-06 23:35:40 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__TOPLUURETIM.md`</small>

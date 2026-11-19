# __ASAMAURT

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 İş emrinin aşamaları (aşama adı, sıra, süre); emir açılınca reçetenin __ASAMAURTRCT satırlarından kopyalanır. Tamamlanınca __URETIM_INSERT/UPDATE her aşamayı __URETIMBITTI'ye yazar. Elitra 17.458, Brango 6.357.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `AsamaUrt_ID` 🔑 identity | int |  |  |  |  |  |  |  | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 2 | `ASAMAADI` | varchar(30) | ✓ |  |  |  |  |  |  | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 3 | `Aciklama` | varchar(50) | ✓ |  |  |  |  |  |  | · | · |  | · | – | · |
| 4 | `Uretim_FID` | int | ✓ | → [URETIM](../tablolar/URETIM.md) _(SQL kodundan)_ |  |  |  |  |  | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 5 | `UretimAsamaAdi_FID` | int | ✓ | → [URETIMASAMAADI](../tablolar/URETIMASAMAADI.md) _(ad kuralından tahmin)_ |  |  |  |  |  | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 6 | `UretimBandi` | varchar(50) | ✓ |  |  |  |  |  |  | · | · |  | · | – | · |
| 7 | `Sira` | int | ✓ |  |  |  |  |  |  | **100.0** | **100.0** |  | **100.0** | – | **100.0** |
| 8 | `SureSaat` | int | ✓ |  |  |  |  | – |  | · | · |  | · | – | · |
| 8 | `Sure` | decimal(18,6) | ✓ |  |  |  |  |  |  | · | · |  | · | – | 3.3 |
| 9 | `SureDakika` | int | ✓ |  |  |  |  | – |  | · | · |  | · | – | · |
| 9 | `KKSablon_FID` | int | ✓ |  |  |  |  |  |  | · | · |  | · | – | · |
| 10 | `SureSaniye` | int | ✓ |  |  |  |  | – |  | · | · |  | · | – | · |
| 10 | `KKZorunluluk` | bit | ✓ |  |  |  |  |  |  | · | · |  | · | – | · |
| 11 | `Uretim_UUID` | varchar(36) | ✓ |  |  | – |  | – |  | · | · |  | · | – | · |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Uretim_FID` → [URETIM](../tablolar/URETIM.md) _(SQL kodundan)_
- `UretimAsamaAdi_FID` → [URETIMASAMAADI](../tablolar/URETIMASAMAADI.md) _(ad kuralından tahmin)_
- `KKSablon_FID` → ❓ _hedef bulunamadı_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["__ASAMAURT"] -->|Uretim_FID| n1["URETIM"]
    n0["__ASAMAURT"] -->|UretimAsamaAdi_FID| n2["URETIMASAMAADI"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (1):** [__TGR_Uretim_InsteadOf_Delete](../triggerlar/__TGR_Uretim_InsteadOf_Delete.md)

**Okuyanlar (6):** [__CM](../fonksiyonlar/__CM.md), [__UretimDetayli](../fonksiyonlar/__UretimDetayli.md), [__UretimDetayliTumListe](../fonksiyonlar/__UretimDetayliTumListe.md), [__URETIM_INSERT](../triggerlar/__URETIM_INSERT.md), [__URETIM_UPDATE](../triggerlar/__URETIM_UPDATE.md), [__UrtAsamaHareketiKaydet](../prosedurler/__UrtAsamaHareketiKaydet.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__ASAMAURT__ID__ | CLUSTERED | ✓ | ✓ | AsamaUrt_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "AsamaUrt_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | min `1` · max `1` |
    | eTic·Adım | 100.0% | 47 | min `59` · max `239` |
    | Ürt·Elitra | 100.0% | 5000 | min `1` · max `17741` |
    | Ürt·Brango | 100.0% | 5000 | min `1` · max `6461` |

??? abstract "ASAMAADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | `BOBİN` (1) |
    | eTic·Adım | 100.0% | 4 | `HIRDAVAT PAKETLEME` (35); `TERZİHANE` (6); `BOYA` (5); `METAL` (1) |
    | Ürt·Elitra | 100.0% | 3 | `ÜRETİM` (1828); `KUMAŞ KESİM` (1828); `MALZEME KUTUSU` (1344) |
    | Ürt·Brango | 100.0% | 8 | `MONTAJ` (781); `BOYAHANE` (778); `MENTEŞE` (778); `KAYNAK` (778); `BÜKÜM` (777); `KESİM` (774); `PAKETLEME` (306); `KASA KAPLAMA` (28) |

??? abstract "Uretim_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | min `1` · max `1` |
    | eTic·Adım | 100.0% | 47 | min `62` · max `375` |
    | Ürt·Elitra | 100.0% | 3172 | min `127806` · max `162198` |
    | Ürt·Brango | 100.0% | 1084 | min `1` · max `1513` |

??? abstract "UretimAsamaAdi_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | min `1` · max `1` |
    | eTic·Adım | 100.0% | 4 | min `1` · max `5` |
    | Ürt·Elitra | 100.0% | 3 | min `1` · max `11` |
    | Ürt·Brango | 100.0% | 8 | min `1` · max `8` |

??? abstract "Sira"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | `1` (1) |
    | eTic·Adım | 100.0% | 1 | `1` (47) |
    | Ürt·Elitra | 100.0% | 2 | `1` (3172); `2` (1828) |
    | Ürt·Brango | 100.0% | 6 | `2` (1083); `1` (1083); `4` (778); `3` (778); `5` (775); `6` (503) |

??? abstract "Sure"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Brango | 3.3% | 50 | `18.6` (19); `7.44` (16); `37.2` (13); `2.7` (8); `16.2` (5); `540` (5); `11.1` (5); `22.2` (5) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:38:16 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:02:01 |
| Sip·V1 | siparis | 0 | 2026-10-13 12:32:14 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:32:37 |
| Mezb·V3 | mezbaha | 0 | 2026-11-13 08:52:06 |
| Topt·V8 | toptan | 1 | 2026-08-25 12:01:56 |
| eTic·Adım | eticaret | 47 | 2026-10-31 10:03:28 |
| eTic·DBMob | eticaret | 0 | 2026-08-24 13:41:07 |
| Ürt·Elitra | uretim | 17.458 | 2026-09-22 10:08:52 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 6.357 | 2026-10-06 23:35:36 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__ASAMAURT.md`</small>

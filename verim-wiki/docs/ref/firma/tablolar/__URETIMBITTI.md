# __URETIMBITTI

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Tamamlanan emir × aşama (Uretim_FID, Asama_FID). __URETIM_INSERT/UPDATE yazar (sevkiyat türü 'Tartılı Sevkiyat' değilse ve gerçekleşen ≥ planlanan). Elitra 16.861.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `Id` 🔑 identity | int |  |  |  |  | **100.0** |  |  |  | **100.0** |  | **100.0** | – | **100.0** |
| 2 | `Uretim_FID` | int | ✓ | → [URETIM](../tablolar/URETIM.md) _(SQL kodundan)_ |  |  | **100.0** |  |  |  | **100.0** |  | **100.0** | – | **100.0** |
| 3 | `Asama_FID` | int | ✓ |  |  |  | **100.0** |  |  |  | **100.0** |  | **100.0** | – | **100.0** |
| 4 | `Bant` | varchar(50) | ✓ |  |  |  | · |  |  |  | · |  | · | – | · |
| 5 | `Manuel` | bit |  |  |  |  | · |  |  |  | · |  | · | – | · |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Uretim_FID` → [URETIM](../tablolar/URETIM.md) _(SQL kodundan)_
- `Asama_FID` → ❓ _hedef bulunamadı_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["__URETIMBITTI"] -->|Uretim_FID| n1["URETIM"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (2):** [__URETIM_INSERT](../triggerlar/__URETIM_INSERT.md), [__URETIM_UPDATE](../triggerlar/__URETIM_UPDATE.md)

**Okuyanlar (2):** [__REZERVDURUMLARI](../viewler/__REZERVDURUMLARI.md), [__UretimDetayliTumListe](../fonksiyonlar/__UretimDetayliTumListe.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK___URETIMBITTI | CLUSTERED | ✓ | ✓ | Id |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "Id"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 5 | min `1` · max `5` |
    | eTic·Adım | 100.0% | 40 | min `1` · max `40` |
    | Ürt·Elitra | 100.0% | 5000 | min `1` · max `17859` |
    | Ürt·Brango | 100.0% | 30 | min `1` · max `30` |

??? abstract "Uretim_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 2 | min `4` · max `9` |
    | eTic·Adım | 100.0% | 40 | min `255` · max `375` |
    | Ürt·Elitra | 100.0% | 3184 | min `127806` · max `161254` |
    | Ürt·Brango | 100.0% | 6 | min `1072` · max `1415` |

??? abstract "Asama_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 5 | min `1` · max `6` |
    | eTic·Adım | 100.0% | 3 | min `1` · max `5` |
    | Ürt·Elitra | 100.0% | 3 | min `1` · max `11` |
    | Ürt·Brango | 100.0% | 5 | min `1` · max `7` |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 09:09:09 |
| Rest·Altın | restoran | 0 | 2023-02-04 17:01:49 |
| Sip·V1 | siparis | 5 | 2025-01-04 15:13:21 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:40:18 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:40:36 |
| Topt·V8 | toptan | 0 | 2026-03-13 14:43:33 |
| eTic·Adım | eticaret | 40 | 2026-01-06 00:01:32 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:58:45 |
| Ürt·Elitra | uretim | 16.861 | 2026-01-05 08:10:34 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 30 | 2026-01-05 10:46:32 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__URETIMBITTI.md`</small>

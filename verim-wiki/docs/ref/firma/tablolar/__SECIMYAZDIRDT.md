# __SECIMYAZDIRDT

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Restoran / POS / Yazarkasa](../moduller/restoran.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Toplu yazdırma işinin sipariş satırları (SiparisDT_FID).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `SecimYazdirDT_ID` 🔑 identity | int |  |  |  |  | **100.0** |  | **100.0** |  |  |  | **100.0** | – | **100.0** |
| 2 | `SecimYazdir_FID` | int | ✓ |  |  |  | **100.0** |  | **100.0** |  |  |  | **100.0** | – | **100.0** |
| 3 | `SiparisDT_FID` | int | ✓ | → [SIPARISDT](../tablolar/SIPARISDT.md) _(SQL kodundan)_ |  |  | **100.0** |  | **100.0** |  |  |  | **100.0** | – | **100.0** |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `SecimYazdir_FID` → ❓ _hedef bulunamadı_
- `SiparisDT_FID` → [SIPARISDT](../tablolar/SIPARISDT.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["__SECIMYAZDIRDT"] -->|SiparisDT_FID| n1["SIPARISDT"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK___SECIMYAZDIRDT | CLUSTERED | ✓ | ✓ | SecimYazdirDT_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "SecimYazdirDT_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | min `1` · max `1` |
    | Mezb·V3 | 100.0% | 90 | min `1` · max `1041` |
    | Ürt·Elitra | 100.0% | 3 | min `1` · max `3` |
    | Ürt·Brango | 100.0% | 5 | min `1` · max `5` |

??? abstract "SecimYazdir_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | min `1` · max `1` |
    | Mezb·V3 | 100.0% | 6 | min `1` · max `1003` |
    | Ürt·Elitra | 100.0% | 1 | min `1` · max `1` |
    | Ürt·Brango | 100.0% | 1 | min `1` · max `1` |

??? abstract "SiparisDT_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | min `67683` · max `67683` |
    | Mezb·V3 | 100.0% | 21 | min `16504` · max `17668` |
    | Ürt·Elitra | 100.0% | 3 | min `92134` · max `92972` |
    | Ürt·Brango | 100.0% | 5 | min `3458` · max `3462` |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 09:08:59 |
| Rest·Altın | restoran | 0 | 2023-02-04 17:01:47 |
| Sip·V1 | siparis | 1 | 2025-01-04 15:13:20 |
| Rest·V2 | restoran | 0 | 2023-05-01 14:42:30 |
| Mezb·V3 | mezbaha | 90 | 2026-01-02 11:40:36 |
| Topt·V8 | toptan | 0 | 2026-03-13 14:43:31 |
| eTic·Adım | eticaret | 0 | 2026-01-06 00:01:29 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:58:43 |
| Ürt·Elitra | uretim | 3 | 2026-01-05 08:10:33 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 5 | 2026-01-05 10:46:29 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__SECIMYAZDIRDT.md`</small>

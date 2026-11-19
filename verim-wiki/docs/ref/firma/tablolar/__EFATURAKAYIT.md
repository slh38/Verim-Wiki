# __EFATURAKAYIT

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [e-Fatura / e-Arşiv / e-İrsaliye](../moduller/efatura.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Hangi faturanın hangi uygulamadan e-belgeye gönderildiği/kaydedildiği ('GeraPOS').

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `FaturaKayit_ID` 🔑 identity | int |  |  |  | **100.0** |  | **100.0** |  | **100.0** |  |  |  | – |  |
| 2 | `FaturaId` | int | ✓ |  |  | **100.0** |  | **100.0** |  | **100.0** |  |  |  | – |  |
| 3 | `Uygulama` | varchar(50) | ✓ |  |  | **100.0** |  | **100.0** |  | **100.0** |  |  |  | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

—

**Bu tabloya referans veren tablolar (0):**

—

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK___EFATURAKAYIT | CLUSTERED | ✓ | ✓ | FaturaKayit_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "FaturaKayit_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 3 | min `1` · max `3` |
    | Rest·V2 | 100.0% | 94 | min `1` · max `6088` |
    | Topt·V8 | 100.0% | 1 | min `1` · max `1` |

??? abstract "FaturaId"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 3 | `19132` (1); `17688` (1); `9291` (1) |
    | Rest·V2 | 100.0% | 90 | `184161` (2); `183857` (2); `175796` (2); `166248` (2); `226820` (1); `202604` (1); `202455` (1); `202368` (1) |
    | Topt·V8 | 100.0% | 1 | `8707` (1) |

??? abstract "Uygulama"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 1 | `GeraPOS` (3) |
    | Rest·V2 | 100.0% | 1 | `GeraPOS` (94) |
    | Topt·V8 | 100.0% | 1 | `GeraPOS` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 09:08:42 |
| Rest·Altın | restoran | 3 | 2023-01-16 11:49:33 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:13:16 |
| Rest·V2 | restoran | 94 | 2022-05-09 09:40:15 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:40:34 |
| Topt·V8 | toptan | 1 | 2026-03-13 14:43:29 |
| eTic·Adım | eticaret | 0 | 2026-01-06 00:01:23 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:58:39 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:10:30 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:46:26 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__EFATURAKAYIT.md`</small>

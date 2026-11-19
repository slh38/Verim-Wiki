# __PAVOSECENEKLER

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Restoran / POS / Yazarkasa](../moduller/restoran.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Pavo (Android ÖKC / yazarkasa POS) entegrasyon ayarları.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `Id` 🔑 identity | int |  |  |  | **100.0** | **100.0** |  |  |  |  |  |  | – |  |
| 2 | `ApiKey` | varchar(100) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 3 | `AppToken` | varchar(100) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 4 | `MerchantId` | varchar(100) | ✓ |  |  | · | · |  |  |  |  |  |  | – |  |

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
| PK___PAVOSECENEKLER | CLUSTERED | ✓ | ✓ | Id |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "Id"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 2 | min `4` · max `5` |
    | Sip·V1 | 100.0% | 1 | min `1` · max `1` |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:38:22 |
| Rest·Altın | restoran | 2 | 2026-09-08 15:20:07 |
| Sip·V1 | siparis | 1 | 2026-08-13 12:10:59 |
| Rest·V2 | restoran | 0 | 2026-08-25 11:59:25 |
| Mezb·V3 | mezbaha | 0 | 2026-08-25 11:59:46 |
| Topt·V8 | toptan | 0 | 2026-08-25 12:00:05 |
| eTic·Adım | eticaret | 0 | 2026-09-11 22:20:55 |
| eTic·DBMob | eticaret | 0 | 2026-08-24 13:41:11 |
| Ürt·Elitra | uretim | 0 | 2026-09-22 10:09:05 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-10-06 23:34:32 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__PAVOSECENEKLER.md`</small>

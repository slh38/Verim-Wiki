# __FATURASTOKDETAYSABLONDT

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Restoran / POS / Yazarkasa](../moduller/restoran.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Opsiyon şablonunun seçenekleri ('Soğansız', 'Acılı', 'Kaşarlı'…) ve varsayılan ek fiyatları.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `FaturaStokDetaySablonDT_ID` 🔑 identity | int |  |  |  | **100.0** |  | **100.0** |  |  |  |  |  | – |  |
| 2 | `FaturaStokDetaySablonu_FID` | int |  |  |  | **100.0** |  | **100.0** |  |  |  |  |  | – |  |
| 3 | `FaturaStokDetaySablonDTAdi` | varchar(50) |  |  |  | **100.0** |  | **100.0** |  |  |  |  |  | – |  |
| 4 | `FaturaStokDetaySablonDTFiyat` | decimal(18,6) | ✓ |  |  | 2.4 |  | 6.2 |  |  |  |  |  | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `FaturaStokDetaySablonu_FID` → ❓ _hedef bulunamadı_

**Bu tabloya referans veren tablolar (0):**

—

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (3):** [__FaturaWebIslemleri](../prosedurler/__FaturaWebIslemleri.md), [__GETIRALTOZELLIK](../viewler/__GETIRALTOZELLIK.md), [__YEMEKSEPETIOZELLIKALTOZELLIK](../viewler/__YEMEKSEPETIOZELLIKALTOZELLIK.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK___FaturaStokDetaySablonDT | CLUSTERED | ✓ | ✓ | FaturaStokDetaySablonDT_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "FaturaStokDetaySablonDT_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 84 | min `1` · max `87` |
    | Rest·V2 | 100.0% | 16 | min `1` · max `16` |

??? abstract "FaturaStokDetaySablonu_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 27 | min `1` · max `27` |
    | Rest·V2 | 100.0% | 16 | min `1` · max `16` |

??? abstract "FaturaStokDetaySablonDTAdi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 71 | `Soğansız` (3); `Acılı` (3); `Kaşarlı` (2); `Sarımsaklı` (2); `DOUBLE` (2); `Sade Et Ekmek` (2); `Tereyağsız` (2); `Sossuz` (2) |
    | Rest·V2 | 100.0% | 16 | `İCE TEA MANGO` (1); `İCE TEA LİMON` (1); `FANTA` (1); `COLA` (1); `SÜTLAÇ` (1); `EKMEK KADAYIFI` (1); `GÜLLAÇ` (1); `YAYLA ÇORBASI` (1) |

??? abstract "FaturaStokDetaySablonDTFiyat"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 2.4% | 2 | `25` (1); `10` (1) |
    | Rest·V2 | 6.2% | 1 | `-5` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 09:08:47 |
| Rest·Altın | restoran | 84 | 2023-02-04 17:01:45 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:13:17 |
| Rest·V2 | restoran | 16 | 2022-05-09 09:40:15 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:40:35 |
| Topt·V8 | toptan | 0 | 2026-03-13 14:43:29 |
| eTic·Adım | eticaret | 0 | 2026-01-06 00:01:24 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:58:40 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:10:30 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:46:27 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__FATURASTOKDETAYSABLONDT.md`</small>

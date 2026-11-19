# __FATURASTOKDETAYSABLONU

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Restoran / POS / Yazarkasa](../moduller/restoran.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Ürün opsiyon şablonları (ör. 'Yemek Arkası', 'Kaşarlı', 'Kilo', içecek seçimi).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `FaturaStokDetaySablonu_ID` 🔑 identity | int |  |  |  | **100.0** |  | **100.0** |  |  |  |  |  | – |  |
| 2 | `FaturaStokDetaySablonAdi` | varchar(50) |  |  |  | **100.0** |  | **100.0** |  |  |  |  |  | – |  |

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
| PK___FaturaStokDetaySablonu | CLUSTERED | ✓ | ✓ | FaturaStokDetaySablonu_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "FaturaStokDetaySablonu_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 27 | min `1` · max `27` |
    | Rest·V2 | 100.0% | 16 | min `1` · max `16` |

??? abstract "FaturaStokDetaySablonAdi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 27 | `Yemek Arkası` (1); `Kaşarlı` (1); `Kilo` (1); `Sarımsaklı` (1); `Kaşarsız` (1); `  SOĞANSIZ` (1); `ASKI` (1); `Acılı` (1) |
    | Rest·V2 | 100.0% | 16 | `İCE TEA MANGO` (1); `İCE TEA LİMON` (1); `FANTA` (1); `COLA` (1); `SÜTLAÇ` (1); `EKMEK KADAYIFI` (1); `GÜLLAÇ` (1); `YAYLA ÇORBASI` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 09:08:47 |
| Rest·Altın | restoran | 27 | 2023-02-04 17:01:45 |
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
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__FATURASTOKDETAYSABLONU.md`</small>

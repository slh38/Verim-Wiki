# TMP

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Geçici / Teknik Tablolar](../moduller/gecici.md) · **Belge durumu:** ✏️ taslak

> Sayaç tablosu: 🟧 __FaturaIslemleri ve __BAKIMONARIMFATURALANDIR yeni belge için 'INSERT INTO TMP (Belge)' yapıp SCOPE_IDENTITY() ile benzersiz bir numara alıyor. Satırlar hiç silinmiyor (Altın 849.208, V2 518.308).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `TMP_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `Belge` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

—

**Bu tabloya referans veren tablolar (0):**

—

## Yerel geliştirmenin (`__`) bu çekirdek tabloya dokunduğu yerler

<small>Bu tablo Verim çekirdeğine ait; aşağıdaki `__` nesneleri sonradan eklenmiştir ve tablonun davranışını değiştirir.</small>

- **Tabloya eklenmiş `__` trigger'lar (0):** —
- **Tabloya yazan `__` SP/fonksiyonlar (2):** [__BAKIMONARIMFATURALANDIR](../prosedurler/__BAKIMONARIMFATURALANDIR.md), [__FaturaIslemleri](../prosedurler/__FaturaIslemleri.md)

## Bu tabloyu kullanan nesneler

**Yazanlar (2):** [__BAKIMONARIMFATURALANDIR](../prosedurler/__BAKIMONARIMFATURALANDIR.md), [__FaturaIslemleri](../prosedurler/__FaturaIslemleri.md)

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__TMP | CLUSTERED | ✓ | ✓ | TMP_ID |  |
| PK_TMP | CLUSTERED | ✓ | ✓ | TMP_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 174.763 | 2026-01-01 08:59:41 |
| Rest·Altın | restoran | 849.208 | 2020-08-21 13:36:16 |
| Sip·V1 | siparis | 26.070 | 2025-01-04 15:11:06 |
| Rest·V2 | restoran | 518.308 | 2022-05-09 09:39:36 |
| Mezb·V3 | mezbaha | 60 | 2026-01-02 11:35:15 |
| Topt·V8 | toptan | 396 | 2024-01-02 15:46:52 |
| eTic·Adım | eticaret | 43.646 | 2026-01-05 23:59:13 |
| eTic·DBMob | eticaret | 43.094 | 2026-01-01 10:52:58 |
| Ürt·Elitra | uretim | 213 | 2026-01-05 08:07:53 |
| Ürt·Zelmira | uretim | 4.684 | 2026-01-05 11:05:45 |
| Ürt·Brango | uretim | 1.030 | 2026-01-05 10:45:05 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/TMP.md`</small>

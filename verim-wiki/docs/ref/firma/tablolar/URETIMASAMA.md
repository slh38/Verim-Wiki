# URETIMASAMA

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

> Çekirdek: üretim aşama hareketi. Boş; yerine 🟧 __URETIMASAMA.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `UretimAsama_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `Uretim_FID` | int | ✓ | → [URETIM](../tablolar/URETIM.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `ISLEMTIPI` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `AsamaSirasi` | smallint | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `OncekiAsama` | smallint | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `TARIH` | datetime | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `SAAT` | time | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `MIKTAR` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 9 | `GIREN` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 10 | `CIKAN` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 11 | `ACIKLAMA` | varchar(100) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 12 | `ISLEMKODU` | varchar(25) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 13 | `UretimAsamaAdi_FID` | int | ✓ | → [URETIMASAMAADI](../tablolar/URETIMASAMAADI.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 14 | `UretimBandi` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 15 | `OncekiZaman` | datetime | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 16 | `Zaman` | datetime | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Uretim_FID` → [URETIM](../tablolar/URETIM.md) _(SQL kodundan)_
- `UretimAsamaAdi_FID` → [URETIMASAMAADI](../tablolar/URETIMASAMAADI.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (1):**

- [__KALITEKONTROLSONUC](../tablolar/__KALITEKONTROLSONUC.md).`UretimAsama_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["URETIMASAMA"] -->|Uretim_FID| n1["URETIM"]
    n0["URETIMASAMA"] -->|UretimAsamaAdi_FID| n2["URETIMASAMAADI"]
    n3["__KALITEKONTROLSONUC"] -->|UretimAsama_FID| n0["URETIMASAMA"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (2):** [View_URETIMASAMAOZET](../viewler/View_URETIMASAMAOZET.md), [View_URETIMSURELERI](../viewler/View_URETIMSURELERI.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__URETIMASAMA | CLUSTERED | ✓ | ✓ | UretimAsama_ID |  |
| primary key | NONCLUSTERED |  | ✓ | UretimAsama_ID |  |
| PK__URTASAMA__8A62CFB34D2A7347 | CLUSTERED | ✓ | ✓ | UretimAsama_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:34:53 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:03:15 |
| Sip·V1 | siparis | 0 | 2026-10-13 12:28:44 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:29:51 |
| Mezb·V3 | mezbaha | 0 | 2026-10-13 12:31:03 |
| Topt·V8 | toptan | 0 | 2026-10-13 12:32:18 |
| eTic·Adım | eticaret | 0 | 2026-10-17 12:37:53 |
| eTic·DBMob | eticaret | 0 | 2026-03-11 14:57:42 |
| Ürt·Elitra | uretim | 0 | 2026-02-19 09:13:18 |
| Ürt·Zelmira | uretim | 0 | 2026-03-30 09:30:38 |
| Ürt·Brango | uretim | 0 | 2026-11-11 10:37:03 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/URETIMASAMA.md`</small>

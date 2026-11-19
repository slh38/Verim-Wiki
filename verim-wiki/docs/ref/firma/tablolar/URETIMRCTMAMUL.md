# URETIMRCTMAMUL

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

> Çekirdek: reçetenin yan ürünleri. Boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `UretimRctMamul_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `STOKKODU` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `STOKADI` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `MIKTAR` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `BIRIMI` | varchar(10) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `REFCARP` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `MALIYET` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 9 | `TOPLAMMALIYET` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 10 | `MALIYETORANI` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 11 | `UretimRct_FID` | int | ✓ | → [URETIMRCT](../tablolar/URETIMRCT.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 12 | `Depolar_FID` | int | ✓ | → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 13 | `URETIMCARPANI` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_
- `UretimRct_FID` → [URETIMRCT](../tablolar/URETIMRCT.md) _(SQL kodundan)_
- `Depolar_FID` → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["URETIMRCTMAMUL"] -->|StokKart_FID| n1["STOKKART"]
    n0["URETIMRCTMAMUL"] -->|UretimRct_FID| n2["URETIMRCT"]
    n0["URETIMRCTMAMUL"] -->|Depolar_FID| n3["DEPOLAR"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (1):** [__StokSil](../prosedurler/__StokSil.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_URETIMRCTMAMUL | CLUSTERED | ✓ | ✓ | UretimRctMamul_ID |  |
| primary key | NONCLUSTERED |  | ✓ | UretimRctMamul_ID |  |
| PK__RCTMAMUL__8A62CFB37FEAFD3E | CLUSTERED | ✓ | ✓ | UretimRctMamul_ID |  |
| PK__URETIMRCTMAMUL | CLUSTERED | ✓ | ✓ | UretimRctMamul_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:34:53 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:03:15 |
| Sip·V1 | siparis | 0 | 2026-10-13 12:28:45 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:29:52 |
| Mezb·V3 | mezbaha | 0 | 2026-10-13 12:31:02 |
| Topt·V8 | toptan | 0 | 2026-10-13 12:32:18 |
| eTic·Adım | eticaret | 0 | 2026-10-17 12:37:52 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:54:04 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:08:31 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:06:34 |
| Ürt·Brango | uretim | 0 | 2026-11-11 10:37:03 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/URETIMRCTMAMUL.md`</small>

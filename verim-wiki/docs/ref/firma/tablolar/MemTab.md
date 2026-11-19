# MemTab

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Geçici / Teknik Tablolar](../moduller/gecici.md) · **Belge durumu:** ✏️ taslak

> Geçici ızgara tablosu. Boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `MemTab_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `Kimlik_FID` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `SATIR` | varchar(8) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `TURU` | varchar(10) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `MIKTARI` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `BIRIMFIYAT` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `TOPLAM` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `IND` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 9 | `IND2` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 10 | `IND3` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 11 | `IND4` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 12 | `ALTIND` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 13 | `TEVKIFAT` | bit | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 14 | `TEVKIFAT_KDVSI` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 15 | `KDVTL` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 16 | `OTVTUTARI` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 17 | `BIRIMI` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 18 | `SATIRTUTARI` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 19 | `TOPLAMMALIYET` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 20 | `GIRENMIKTAR` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 21 | `CIKANMIKTAR` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 22 | `EkVergiler` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 23 | `KDVSIZTOPLAM` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 24 | `INDTL` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 25 | `SATICIPRIMI` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 26 | `KDV` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 27 | `OTV` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 28 | `KdvFarki` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 29 | `FiyatBagla_FID` | int | ✓ | → [FIYATBAGLA](../tablolar/FIYATBAGLA.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 30 | `MatrahEkVergi` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 31 | `MFIndirim` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Kimlik_FID` → ❓ _hedef bulunamadı_
- `FiyatBagla_FID` → [FIYATBAGLA](../tablolar/FIYATBAGLA.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["MemTab"] -->|FiyatBagla_FID| n1["FIYATBAGLA"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__MemTab | CLUSTERED | ✓ | ✓ | MemTab_ID |  |
| PK_MemTab | CLUSTERED | ✓ | ✓ | MemTab_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-02-10 17:07:08 |
| Rest·Altın | restoran | 0 | 2026-06-05 10:30:39 |
| Sip·V1 | siparis | 0 | 2026-02-03 09:32:01 |
| Rest·V2 | restoran | 0 | 2026-04-04 15:51:57 |
| Mezb·V3 | mezbaha | 0 | 2026-02-24 23:07:34 |
| Topt·V8 | toptan | 0 | 2026-02-11 08:24:11 |
| eTic·Adım | eticaret | 0 | 2026-01-25 22:03:16 |
| eTic·DBMob | eticaret | 0 | 2026-03-11 14:55:36 |
| Ürt·Elitra | uretim | 0 | 2026-02-18 16:47:55 |
| Ürt·Zelmira | uretim | 0 | 2026-03-30 09:30:00 |
| Ürt·Brango | uretim | 0 | 2026-10-06 23:32:45 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/MemTab.md`</small>

# URETIMPLANDT

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

> Çekirdek: üretim planı satırları. Boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `UretimPlanDT_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `UretimPlan_FID` | int | ✓ | → [URETIMPLAN](../tablolar/URETIMPLAN.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `SATIRTURU` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `HAMMDADI` | varchar(100) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `BIRIMMIKTARI` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `MIKTARI` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `BIRIMI` | varchar(10) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 9 | `BIRIMFIYATI` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 10 | `KDV` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 11 | `TOPLAMFIYATI` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 12 | `KDVTL` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 13 | `Depolar_FID` | smallint | ✓ | → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 14 | `HAMMDKODU` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 15 | `IndMasHiz_FID` | int | ✓ | → [INDMASHIZ](../tablolar/INDMASHIZ.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 16 | `BIRIMFIREMIKTARI` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 17 | `TOPLAMFIRE` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 18 | `REFCARP` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 19 | `REFBIRIMI` | varchar(10) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 20 | `PARABIRIMI` | varchar(5) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 21 | `STOKDOVIZI` | varchar(5) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 22 | `ISLEMKODU` | varchar(25) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 23 | `UretimRct_FID` | int | ✓ | → [URETIMRCT](../tablolar/URETIMRCT.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 24 | `TMP_Serino` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 25 | `URETIMCARPANI` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 26 | `MIKTARTIPI` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 27 | `RECETEMIKTARI` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 28 | `ACIKLAMA` | varchar(100) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 29 | `ORAN` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 30 | `URETICIKODU` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 31 | `Inisiyatif` | bit | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 32 | `PLANLANANMIKTAR` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 33 | `RECETESATIRI` | varchar(1) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 34 | `TOLERANS` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 35 | `RECETEREFCARPAN` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 36 | `ISLEMTARIHI` | datetime | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 37 | `DVZBIRIMFIYAT` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 38 | `LOKASYON` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 39 | `SATIR` | varchar(8) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 40 | `CikisOnayi` | varchar(1) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 41 | `BARKOD` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 42 | `Seviye` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 43 | `OZELKOD` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 44 | `FireYansit` | bit | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 45 | `DurumKodu` | varchar(25) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 46 | `HarcananMiktar` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `UretimPlan_FID` → [URETIMPLAN](../tablolar/URETIMPLAN.md) _(ad kuralından tahmin)_
- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_
- `Depolar_FID` → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_
- `IndMasHiz_FID` → [INDMASHIZ](../tablolar/INDMASHIZ.md) _(ad kuralından tahmin)_
- `UretimRct_FID` → [URETIMRCT](../tablolar/URETIMRCT.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["URETIMPLANDT"] -->|UretimPlan_FID| n1["URETIMPLAN"]
    n0["URETIMPLANDT"] -->|StokKart_FID| n2["STOKKART"]
    n0["URETIMPLANDT"] -->|Depolar_FID| n3["DEPOLAR"]
    n0["URETIMPLANDT"] -->|IndMasHiz_FID| n4["INDMASHIZ"]
    n0["URETIMPLANDT"] -->|UretimRct_FID| n5["URETIMRCT"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__URETIMPLANDT | CLUSTERED | ✓ | ✓ | UretimPlanDT_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-17 15:45:15 |
| Rest·Altın | restoran | 0 | 2025-12-20 16:12:14 |
| Sip·V1 | siparis | 0 | 2026-02-03 09:32:11 |
| Rest·V2 | restoran | 0 | 2026-04-04 15:52:06 |
| Mezb·V3 | mezbaha | 0 | 2026-02-24 23:07:44 |
| Topt·V8 | toptan | 0 | 2026-01-19 22:46:28 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:59:31 |
| eTic·DBMob | eticaret | 0 | 2026-03-11 14:56:03 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:08:14 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:06:05 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:45:17 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/URETIMPLANDT.md`</small>

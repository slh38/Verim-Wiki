# HESAPSABLONUDT

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Muhasebe / e-Defter / Bilanço](../moduller/muhasebe.md) · **Belge durumu:** ✏️ taslak

> Hesap şablonu satırı: hangi hesap (MUHASEBEKODU) borç/alacak (HESAPDURUMU) tarafında, indeks ve uygunluk koşulu. Boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `HesapSablonuDT_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `HesapSablonu_FID` | int | ✓ | → [HESAPSABLONU](../tablolar/HESAPSABLONU.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `ACIKLAMA` | varchar(100) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `HESAPDURUMU` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `INDEKSI` | smallint | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `MUHASEBEKODU` | varchar(25) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `Turu` | varchar(25) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `Uygunluk` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `HesapSablonu_FID` → [HESAPSABLONU](../tablolar/HESAPSABLONU.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["HESAPSABLONUDT"] -->|HesapSablonu_FID| n1["HESAPSABLONU"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_HESAPSABLONUDT | CLUSTERED | ✓ | ✓ | HesapSablonuDT_ID |  |
| PK_STOKMUHKODUDT | CLUSTERED | ✓ | ✓ | HesapSablonuDT_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 09:01:09 |
| Rest·Altın | restoran | 0 | 2020-08-21 13:36:16 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:06 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:39:36 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:35:54 |
| Topt·V8 | toptan | 0 | 2024-01-02 15:46:52 |
| eTic·Adım | eticaret | 0 | 2026-01-06 00:00:15 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:54:20 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:08:49 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:06:24 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:45:48 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/HESAPSABLONUDT.md`</small>

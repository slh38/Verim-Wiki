# HESAPSABLONU

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Muhasebe / e-Defter / Bilanço](../moduller/muhasebe.md) · **Belge durumu:** ✏️ taslak

> Muhasebe hesap şablonu başlığı (kod, açıklama, tür) — belge türüne göre otomatik muhasebeleştirme şablonu. Tüm DB'lerde boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `HesapSablonu_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `Kodu` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `Aciklama` | varchar(100) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `Turu` | varchar(25) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

—

**Bu tabloya referans veren tablolar (3):**

- [BANKAKART](../tablolar/BANKAKART.md).`HesapSablonu_FID`
- [HESAPSABLONUDT](../tablolar/HESAPSABLONUDT.md).`HesapSablonu_FID`
- [STOKKART](../tablolar/STOKKART.md).`HesapSablonu_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["BANKAKART"] -->|HesapSablonu_FID| n1["HESAPSABLONU"]
    n2["HESAPSABLONUDT"] -->|HesapSablonu_FID| n1["HESAPSABLONU"]
    n3["STOKKART"] -->|HesapSablonu_FID| n1["HESAPSABLONU"]
    style n1 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (1):** [View_STOKKART](../viewler/View_STOKKART.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_HESAPSABLONU | CLUSTERED | ✓ | ✓ | HesapSablonu_ID |  |
| PK_STOKMUHKODU | CLUSTERED | ✓ | ✓ | HesapSablonu_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 09:01:09 |
| Rest·Altın | restoran | 0 | 2020-08-21 13:36:16 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:06 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:39:36 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:35:54 |
| Topt·V8 | toptan | 0 | 2024-01-02 15:46:52 |
| eTic·Adım | eticaret | 0 | 2026-01-06 00:00:14 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:54:16 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:08:48 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:06:24 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:45:45 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/HESAPSABLONU.md`</small>

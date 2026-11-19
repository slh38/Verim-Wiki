# SHOWROOM

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sistem / Ayar / Yetki / Bakım SP'leri / Genel Araçlar](../moduller/sistem.md) · **Belge durumu:** ✏️ taslak

> Showroom (teşhir yeri) tanımı. Boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `ShowRoom_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `ShowRoomAdi` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `Aciklama` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

—

**Bu tabloya referans veren tablolar (2):**

- [DEPOSAY](../tablolar/DEPOSAY.md).`ShowRoom_FID`
- [SHOWROOMDURUM](../tablolar/SHOWROOMDURUM.md).`ShowRoom_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["DEPOSAY"] -->|ShowRoom_FID| n1["SHOWROOM"]
    n2["SHOWROOMDURUM"] -->|ShowRoom_FID| n1["SHOWROOM"]
    style n1 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__SHOWROOM | CLUSTERED | ✓ | ✓ | ShowRoom_ID |  |
| PK_SHOWROOM | CLUSTERED | ✓ | ✓ | ShowRoom_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 08:59:37 |
| Rest·Altın | restoran | 0 | 2025-02-24 13:09:28 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:07 |
| Rest·V2 | restoran | 0 | 2025-11-20 16:07:32 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:35:11 |
| Topt·V8 | toptan | 0 | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:59:10 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:52:52 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:07:50 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:42 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:45:02 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SHOWROOM.md`</small>

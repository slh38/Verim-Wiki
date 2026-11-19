# URETIMLOTHAREKET

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

> Çekirdek: üretimde kullanılan lotlar; trigger'ları LOT/LOTHAREKET'i günceller. Boş (lot takibi hiçbir müşteride yok).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `UretimLotHareket_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `Lot_FID` | int | ✓ | → [LOT](../tablolar/LOT.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `Lot` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `UretimDT_FID` | int | ✓ | → [URETIMDT](../tablolar/URETIMDT.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `Uretim_FID` | int | ✓ | → [URETIM](../tablolar/URETIM.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `Adedi` | decimal(18,6) / int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `Olcusu` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 9 | `ISLEMKODU` | varchar(25) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 10 | `Depolar_FID` | int | ✓ | → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 11 | `LOKASYON` | varchar(25) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 12 | `GirenAdet` | nchar(1) / nchar(10) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 13 | `CikanAdet` | nchar(1) / nchar(10) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 14 | `UretimMamul_FID` | int | ✓ | → [URETIMMAMUL](../tablolar/URETIMMAMUL.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 15 | `Kalite` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 16 | `Turu` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 17 | `IslemTarihi` | datetime | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 18 | `REFCARP` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 19 | `SonKullanmaTarihi` | datetime | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Lot_FID` → [LOT](../tablolar/LOT.md) _(ad kuralından tahmin)_
- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_
- `UretimDT_FID` → [URETIMDT](../tablolar/URETIMDT.md) _(ad kuralından tahmin)_
- `Uretim_FID` → [URETIM](../tablolar/URETIM.md) _(SQL kodundan)_
- `Depolar_FID` → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_
- `UretimMamul_FID` → [URETIMMAMUL](../tablolar/URETIMMAMUL.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (1):**

- [LOTHAREKET](../tablolar/LOTHAREKET.md).`UretimLotHareket_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["URETIMLOTHAREKET"] -->|Lot_FID| n1["LOT"]
    n0["URETIMLOTHAREKET"] -->|StokKart_FID| n2["STOKKART"]
    n0["URETIMLOTHAREKET"] -->|UretimDT_FID| n3["URETIMDT"]
    n0["URETIMLOTHAREKET"] -->|Uretim_FID| n4["URETIM"]
    n0["URETIMLOTHAREKET"] -->|Depolar_FID| n5["DEPOLAR"]
    n0["URETIMLOTHAREKET"] -->|UretimMamul_FID| n6["URETIMMAMUL"]
    n7["LOTHAREKET"] -->|UretimLotHareket_FID| n0["URETIMLOTHAREKET"]
    style n0 fill:#f9d71c,color:#000
    ```

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [TGR_URETIMLOTHAREKET_After_Delete](../triggerlar/TGR_URETIMLOTHAREKET_After_Delete.md) | DELETE |  |
| [TGR_URETIMLOTHAREKET_After_Insert](../triggerlar/TGR_URETIMLOTHAREKET_After_Insert.md) | INSERT |  |

## Bu tabloyu kullanan nesneler

**Yazanlar (5):** [TGR_URETIMDT_InsteadOf_Delete](../triggerlar/TGR_URETIMDT_InsteadOf_Delete.md), [TGR_URETIMLOTHAREKET_After_Insert](../triggerlar/TGR_URETIMLOTHAREKET_After_Insert.md), [TGR_Uretim_InsteadOf_Delete](../triggerlar/TGR_Uretim_InsteadOf_Delete.md), [__TGR_URETIMDT_InsteadOf_Delete](../triggerlar/__TGR_URETIMDT_InsteadOf_Delete.md), [__TGR_Uretim_InsteadOf_Delete](../triggerlar/__TGR_Uretim_InsteadOf_Delete.md)

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__URETIMLOTHAREKET | CLUSTERED | ✓ | ✓ | UretimLotHareket_ID |  |
| PK_URETIMLOTHAREKET | CLUSTERED | ✓ | ✓ | UretimLotHareket_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:34:52 |
| Rest·Altın | restoran | 0 | 2026-11-04 15:32:28 |
| Sip·V1 | siparis | 0 | 2026-10-05 18:19:58 |
| Rest·V2 | restoran | 0 | 2026-10-05 18:22:18 |
| Mezb·V3 | mezbaha | 0 | 2026-11-09 16:12:15 |
| Topt·V8 | toptan | 0 | 2026-10-05 18:25:00 |
| eTic·Adım | eticaret | 0 | 2026-10-17 12:37:47 |
| eTic·DBMob | eticaret | 0 | 2026-07-07 15:18:47 |
| Ürt·Elitra | uretim | 0 | 2026-09-22 10:04:41 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:06:13 |
| Ürt·Brango | uretim | 0 | 2026-10-06 23:33:05 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/URETIMLOTHAREKET.md`</small>

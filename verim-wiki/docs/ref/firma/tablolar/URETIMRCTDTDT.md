# URETIMRCTDTDT

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

> Çekirdek: reçete satırının alt satırları. Boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `UretimRctDTDT_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `HAMSTOKKODU` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `HAMSTOKADI` | varchar(100) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `HamStokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `BIRIMI` | varchar(10) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `MIKTARI` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `Depolar_FID` | int | ✓ | → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `UretimRctDT_FID` | int | ✓ | → [URETIMRCTDT](../tablolar/URETIMRCTDT.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 9 | `UretimRct_FID` | int | ✓ | → [URETIMRCT](../tablolar/URETIMRCT.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 10 | `BARKODU` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 11 | `ACIKLAMA` | varchar(100) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 12 | `ORAN` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 13 | `BARKODADI` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 14 | `Uretim_UUID` | varchar(36) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `HamStokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(ad kuralından tahmin)_
- `Depolar_FID` → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_
- `UretimRctDT_FID` → [URETIMRCTDT](../tablolar/URETIMRCTDT.md) _(SQL kodundan)_
- `UretimRct_FID` → [URETIMRCT](../tablolar/URETIMRCT.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["URETIMRCTDTDT"] -->|HamStokKart_FID| n1["STOKKART"]
    n0["URETIMRCTDTDT"] -->|Depolar_FID| n2["DEPOLAR"]
    n0["URETIMRCTDTDT"] -->|UretimRctDT_FID| n3["URETIMRCTDT"]
    n0["URETIMRCTDTDT"] -->|UretimRct_FID| n4["URETIMRCT"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (3):** [SP$BakimStokKoduUpdateTek](../prosedurler/SP$BakimStokKoduUpdateTek.md), [SP$StokKoduVeyaAdiDegistir](../prosedurler/SP$StokKoduVeyaAdiDegistir.md), [TGR_URETIMRCTDT_InsteadOf_Delete](../triggerlar/TGR_URETIMRCTDT_InsteadOf_Delete.md)

**Okuyanlar (2):** [View_Siparis_UretimRecete](../viewler/View_Siparis_UretimRecete.md), [__StokSil](../prosedurler/__StokSil.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_URETIMRCTDTDT | CLUSTERED | ✓ | ✓ | UretimRctDTDT_ID |  |
| PK_URETIMRCTDTDT2 | CLUSTERED | ✓ | ✓ | UretimRctDTDT_ID |  |
| PK__URETIMRCTDTDT | CLUSTERED | ✓ | ✓ | UretimRctDTDT_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 09:00:31 |
| Rest·Altın | restoran | 0 | 2025-02-24 13:09:28 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:07 |
| Rest·V2 | restoran | 0 | 2025-11-20 16:07:54 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:35:17 |
| Topt·V8 | toptan | 0 | 2024-11-04 13:53:14 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:59:58 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:54:03 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:08:31 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:06:34 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:45:35 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/URETIMRCTDTDT.md`</small>

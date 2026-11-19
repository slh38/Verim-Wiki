# BAGLIPROJEDT

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Proje](../moduller/proje.md) · **Belge durumu:** ✏️ taslak

> Çekirdek: belgenin projelere oran/tutar dağılımı (borç/alacak, TL). Finans ve fatura trigger'ları güncel tutar; boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `BagliProjeDT_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `BagliProje_FID` | int | ✓ | → [BAGLIPROJE](../tablolar/BAGLIPROJE.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `Proje_FID` | int | ✓ | → [PROJE](../tablolar/PROJE.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `Belge_FID` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `IslemKodu` | varchar(25) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `Oran` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `Tutar` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `ParaBirimi` | varchar(5) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 9 | `Borc` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 10 | `Alacak` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 11 | `TLBorc` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 12 | `TLAlacak` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `BagliProje_FID` → [BAGLIPROJE](../tablolar/BAGLIPROJE.md) _(ad kuralından tahmin)_
- `Proje_FID` → [PROJE](../tablolar/PROJE.md) _(ad kuralından tahmin)_
- `Belge_FID` → ❓ _hedef bulunamadı_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["BAGLIPROJEDT"] -->|BagliProje_FID| n1["BAGLIPROJE"]
    n0["BAGLIPROJEDT"] -->|Proje_FID| n2["PROJE"]
    style n0 fill:#f9d71c,color:#000
    ```

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [TGR_BAGLIPROJEDT_After_Delete](../triggerlar/TGR_BAGLIPROJEDT_After_Delete.md) | DELETE |  |
| [TGR_BAGLIPROJEDT_After_Insert](../triggerlar/TGR_BAGLIPROJEDT_After_Insert.md) | INSERT |  |
| [TGR_BAGLIPROJEDT_After_Update](../triggerlar/TGR_BAGLIPROJEDT_After_Update.md) | UPDATE |  |

## Bu tabloyu kullanan nesneler

**Yazanlar (9):** [TGR_BANKAISLEM_After_Delete](../triggerlar/TGR_BANKAISLEM_After_Delete.md), [TGR_BANKAISLEM_After_Update](../triggerlar/TGR_BANKAISLEM_After_Update.md), [TGR_CEKBORDRO_After_Delete](../triggerlar/TGR_CEKBORDRO_After_Delete.md), [TGR_CEKBORDRO_After_Update](../triggerlar/TGR_CEKBORDRO_After_Update.md), [TGR_DEKONTISL_After_Update](../triggerlar/TGR_DEKONTISL_After_Update.md), [TGR_Fatura_After_Delete](../triggerlar/TGR_Fatura_After_Delete.md), [TGR_Fatura_After_Update](../triggerlar/TGR_Fatura_After_Update.md), [TGR_KASAISLEM_After_Delete](../triggerlar/TGR_KASAISLEM_After_Delete.md), [TGR_KASAISLEM_After_Update](../triggerlar/TGR_KASAISLEM_After_Update.md)

**Okuyanlar (5):** [SP$BakimProjeToplamlari](../prosedurler/SP$BakimProjeToplamlari.md), [TGR_BAGLIPROJEDT_After_Delete](../triggerlar/TGR_BAGLIPROJEDT_After_Delete.md), [TGR_BAGLIPROJEDT_After_Insert](../triggerlar/TGR_BAGLIPROJEDT_After_Insert.md), [TGR_BAGLIPROJEDT_After_Update](../triggerlar/TGR_BAGLIPROJEDT_After_Update.md), [View_BAGLIPROJEDT](../viewler/View_BAGLIPROJEDT.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__BAGLIPROJEDT | CLUSTERED | ✓ | ✓ | BagliProjeDT_ID |  |
| PK_BAGLIPROJE | CLUSTERED | ✓ | ✓ | BagliProjeDT_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 09:00:17 |
| Rest·Altın | restoran | 0 | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | 0 | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | 0 | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | 0 | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | 0 | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:59:40 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:53:47 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:08:21 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:06:12 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:45:24 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/BAGLIPROJEDT.md`</small>

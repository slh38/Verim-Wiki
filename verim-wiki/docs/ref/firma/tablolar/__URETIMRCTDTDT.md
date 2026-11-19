# __URETIMRCTDTDT

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Reçete satırının alt satırları. Boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `UretimRctDTDT_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  | – |  |
| 2 | `HAMSTOKKODU` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 3 | `HAMSTOKADI` | varchar(100) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 4 | `HamStokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  | – |  |
| 5 | `BIRIMI` | varchar(10) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 6 | `MIKTARI` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 7 | `Depolar_FID` | int | ✓ | → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  | – |  |
| 8 | `UretimRctDT_FID` | int | ✓ | → [URETIMRCTDT](../tablolar/URETIMRCTDT.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  | – |  |
| 9 | `UretimRct_FID` | int | ✓ | → [URETIMRCT](../tablolar/URETIMRCT.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  | – |  |
| 10 | `BARKODU` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 11 | `ACIKLAMA` | varchar(100) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 12 | `ORAN` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 13 | `BARKODADI` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 14 | `Uretim_UUID` | varchar(36) | ✓ |  |  | – |  | – |  |  |  |  |  | – |  |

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
    n0["__URETIMRCTDTDT"] -->|HamStokKart_FID| n1["STOKKART"]
    n0["__URETIMRCTDTDT"] -->|Depolar_FID| n2["DEPOLAR"]
    n0["__URETIMRCTDTDT"] -->|UretimRctDT_FID| n3["URETIMRCTDT"]
    n0["__URETIMRCTDTDT"] -->|UretimRct_FID| n4["URETIMRCT"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (1):** [__TGR_URETIMRCTDT_InsteadOf_Delete](../triggerlar/__TGR_URETIMRCTDT_InsteadOf_Delete.md)

**Okuyanlar (1):** [__StokSil](../prosedurler/__StokSil.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_URETIMRCTDTDT2__ID__ | CLUSTERED | ✓ | ✓ | UretimRctDTDT_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 09:09:15 |
| Rest·Altın | restoran | 0 | 2023-02-04 17:01:50 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:13:23 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:40:18 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:40:37 |
| Topt·V8 | toptan | 0 | 2026-03-13 14:43:34 |
| eTic·Adım | eticaret | 0 | 2026-01-06 00:01:34 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:58:46 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:10:36 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:46:33 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__URETIMRCTDTDT.md`</small>

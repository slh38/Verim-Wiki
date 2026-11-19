# __DEPOTRANSFERBARKODDT

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Depo / Lokasyon / Sayım / Transfer / Lot / Seri](../moduller/depo.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Transferde okutulan sevkiyat koli barkodları (araç plaka, konteyner no). Boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `DepoTransferBarkodDT_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  | – |  |
| 2 | `Depolar_FID` | int | ✓ | → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  | – |  |
| 3 | `SevkiyatBarkod_FID` | int | ✓ | → [SEVKIYATBARKOD](../tablolar/SEVKIYATBARKOD.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  | – |  |
| 4 | `SevkBarkod` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 5 | `Aciklama` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 6 | `DepoTransferId` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 7 | `SevkiyatAracPlaka` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 8 | `SevkiyatKonteynerNo` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Depolar_FID` → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_
- `SevkiyatBarkod_FID` → [SEVKIYATBARKOD](../tablolar/SEVKIYATBARKOD.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["__DEPOTRANSFERBARKODDT"] -->|Depolar_FID| n1["DEPOLAR"]
    n0["__DEPOTRANSFERBARKODDT"] -->|SevkiyatBarkod_FID| n2["SEVKIYATBARKOD"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK___DEPOTRANSFERBARKODDT | CLUSTERED | ✓ | ✓ | DepoTransferBarkodDT_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 09:08:41 |
| Rest·Altın | restoran | 0 | 2026-06-05 10:31:06 |
| Sip·V1 | siparis | 0 | 2025-12-27 16:47:51 |
| Rest·V2 | restoran | 0 | 2025-11-20 16:06:43 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:40:34 |
| Topt·V8 | toptan | 0 | 2026-03-13 14:43:28 |
| eTic·Adım | eticaret | 0 | 2026-01-06 00:01:22 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:58:39 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:10:30 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:46:25 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__DEPOTRANSFERBARKODDT.md`</small>

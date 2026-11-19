# __DEPOTRANSFER

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Depo / Lokasyon / Sayım / Transfer / Lot / Seri](../moduller/depo.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Mobil/sevkiyat depo transferi başlığı (çıkan/giren depo, cari). Çıkış ve giriş ayrı stok fişleridir (ST_SairCikis → CikisFisi_FID, ST_SairGiris → GirisFisi_FID); fiş silinince __STOKFISI_DELETE bağı NULL yapar. Tüm veritabanlarında boş (V8'de 'Mobil Sair Çıkış' fişleri var ama başlık kalmamış).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `DepoTransfer_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  | – |  |
| 2 | `CariKart_FID` | int | ✓ | → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  | – |  |
| 3 | `Aciklama` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 4 | `CikanDepo_FID` | int | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 5 | `GirenDepo_FID` | int | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 6 | `Tarih` | datetime | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 7 | `GirisFisi_FID` | int | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 8 | `CikisFisi_FID` | int | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `CariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_
- `CikanDepo_FID` → ❓ _hedef bulunamadı_
- `GirenDepo_FID` → ❓ _hedef bulunamadı_
- `GirisFisi_FID` → ❓ _hedef bulunamadı_
- `CikisFisi_FID` → ❓ _hedef bulunamadı_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["__DEPOTRANSFER"] -->|CariKart_FID| n1["CARIKART"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (1):** [__STOKFISI_DELETE](../triggerlar/__STOKFISI_DELETE.md)

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK___DEPOTRANSFER | CLUSTERED | ✓ | ✓ | DepoTransfer_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 09:08:41 |
| Rest·Altın | restoran | 0 | 2023-02-04 17:01:42 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:13:16 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:40:15 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:40:34 |
| Topt·V8 | toptan | 0 | 2026-03-13 14:43:28 |
| eTic·Adım | eticaret | 0 | 2026-01-06 00:01:22 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:58:39 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:10:30 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:46:25 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__DEPOTRANSFER.md`</small>

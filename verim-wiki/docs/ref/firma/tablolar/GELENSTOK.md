# GELENSTOK

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

> Çekirdek web'den gelen stok kartı aktarımı. Kullanılmıyor.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `GelenStok_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `CariKart_FID` | int | ✓ | → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `Kodu` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `Adi` | varchar(100) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `Fiyat` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `Miktar` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `CariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_
- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (1):**

- [GELENRESIM](../tablolar/GELENRESIM.md).`GelenStok_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["GELENSTOK"] -->|CariKart_FID| n1["CARIKART"]
    n0["GELENSTOK"] -->|StokKart_FID| n2["STOKKART"]
    n3["GELENRESIM"] -->|GelenStok_FID| n0["GELENSTOK"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (1):** [View_TedarikciStoklar](../viewler/View_TedarikciStoklar.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__GELENSTOK | CLUSTERED | ✓ | ✓ | GelenStok_ID |  |
| PK_GELENSTOK | CLUSTERED | ✓ | ✓ | GelenStok_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 08:59:26 |
| Rest·Altın | restoran | 0 | 2025-02-24 13:09:27 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:06 |
| Rest·V2 | restoran | 0 | 2025-11-20 16:07:30 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:35:01 |
| Topt·V8 | toptan | 0 | 2024-11-04 13:53:14 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:59:02 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:52:33 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:07:43 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:35 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:44:54 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/GELENSTOK.md`</small>

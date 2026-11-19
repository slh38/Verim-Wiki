# GELENRESIM

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

> Verim çekirdek web siparişi aktarımı — gelen ürün görseli. Hiçbir veritabanında kullanılmıyor (pazar yeri entegrasyonu 🟧 __ tablolarla ve doğrudan SIPARIS/FATURA'ya yazıyor).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `GelenResim_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `GelenStok_FID` | int | ✓ | → [GELENSTOK](../tablolar/GELENSTOK.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `Resim` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `Cekildi` | bit | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `GelenStok_FID` → [GELENSTOK](../tablolar/GELENSTOK.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["GELENRESIM"] -->|GelenStok_FID| n1["GELENSTOK"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (1):** [View_TedarikciStoklar](../viewler/View_TedarikciStoklar.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__GELENRESIM | CLUSTERED | ✓ | ✓ | GelenResim_ID |  |
| PK_GELENRESIM | CLUSTERED | ✓ | ✓ | GelenResim_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 08:59:25 |
| Rest·Altın | restoran | 0 | 2025-12-20 16:11:16 |
| Sip·V1 | siparis | 0 | 2025-08-16 15:37:46 |
| Rest·V2 | restoran | 0 | 2025-11-20 16:07:30 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:35:00 |
| Topt·V8 | toptan | 0 | 2025-09-24 10:00:38 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:59:01 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:52:32 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:07:42 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:34 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:44:54 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/GELENRESIM.md`</small>

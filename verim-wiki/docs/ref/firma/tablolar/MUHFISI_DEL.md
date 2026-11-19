# MUHFISI_DEL

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Log / Silinen / Gölge Tablolar](../moduller/log.md) · **Belge durumu:** ✏️ taslak

> Silinen muhasebe fişi başlıkları arşivi (boş).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `MuhFisi_ID` | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `ISLEMKODU` | varchar(25) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `FISNO` | varchar(10) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `TARIH` | datetime | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `BELGENO` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `YEVMIYENO` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `OzelKod_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `BORC` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 9 | `ALACAK` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 10 | `SERINO` | varchar(10) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 11 | `ACIKLAMA` | varchar(100) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `OzelKod_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["MUHFISI_DEL"] -->|OzelKod_FID| n1["OZELLIST"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (1):** [TGR_MuhFisi_After_Delete](../triggerlar/TGR_MuhFisi_After_Delete.md)

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__MUHFISI_DEL | CLUSTERED | ✓ | ✓ | MuhFisi_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 08:59:31 |
| Rest·Altın | restoran | 0 | 2020-08-21 14:02:46 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:05 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:39:36 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:35:06 |
| Topt·V8 | toptan | 0 | 2024-01-02 15:46:52 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:59:06 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:52:42 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:07:46 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:38 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:44:58 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/MUHFISI_DEL.md`</small>

# KALITEKONTROL

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

> Çekirdek: kalite kontrol kaydı. Boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `KaliteKontrol_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `KaliteHataGrubu` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `KaliteHata_FID` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `Siparis_FID` | int | ✓ | → [SIPARIS](../tablolar/SIPARIS.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `SiparisDT_FID` | int | ✓ | → [SIPARISDT](../tablolar/SIPARISDT.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `FaturaDT_FID` | int | ✓ | → [FATURADT](../tablolar/FATURADT.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `Fatura_FID` | int | ✓ | → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `Irsaliye_FID` | int | ✓ | → [IRSALIYE](../tablolar/IRSALIYE.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 9 | `Aciklama` | varchar(250) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 10 | `Red` | bit | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 11 | `Kabul` | bit | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 12 | `SartliKabul` | bit | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 13 | `KismiRed` | bit | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 14 | `RedMiktari` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 15 | `KontrolMiktari` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 16 | `HataSayisi` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 17 | `KontrolEdildi` hesaplanan | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 18 | `SiparisMiktari` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 19 | `Kullanici_FID` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 20 | `KontrolTarihi` | datetime | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `KaliteHata_FID` → ❓ _hedef bulunamadı_
- `Siparis_FID` → [SIPARIS](../tablolar/SIPARIS.md) _(SQL kodundan)_
- `SiparisDT_FID` → [SIPARISDT](../tablolar/SIPARISDT.md) _(SQL kodundan)_
- `FaturaDT_FID` → [FATURADT](../tablolar/FATURADT.md) _(SQL kodundan)_
- `Fatura_FID` → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_
- `Irsaliye_FID` → [IRSALIYE](../tablolar/IRSALIYE.md) _(SQL kodundan)_
- `Kullanici_FID` → ❓ _hedef bulunamadı_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["KALITEKONTROL"] -->|Siparis_FID| n1["SIPARIS"]
    n0["KALITEKONTROL"] -->|SiparisDT_FID| n2["SIPARISDT"]
    n0["KALITEKONTROL"] -->|FaturaDT_FID| n3["FATURADT"]
    n0["KALITEKONTROL"] -->|Fatura_FID| n4["FATURA"]
    n0["KALITEKONTROL"] -->|Irsaliye_FID| n5["IRSALIYE"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (2):** [KALITEKONTROL](../tablolar/KALITEKONTROL.md), [View_IRSALIYE](../viewler/View_IRSALIYE.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__KALITEKONTROL | CLUSTERED | ✓ | ✓ | KaliteKontrol_ID |  |
| PK_KALITEKONTROL | CLUSTERED | ✓ | ✓ | KaliteKontrol_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-17 15:45:14 |
| Rest·Altın | restoran | 0 | 2025-12-20 16:12:13 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:06 |
| Rest·V2 | restoran | 0 | 2026-04-04 15:52:06 |
| Mezb·V3 | mezbaha | 0 | 2026-02-24 23:07:43 |
| Topt·V8 | toptan | 0 | 2025-01-02 13:36:44 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:59:31 |
| eTic·DBMob | eticaret | 0 | 2026-03-11 14:56:03 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:08:13 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:06:05 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:45:17 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/KALITEKONTROL.md`</small>

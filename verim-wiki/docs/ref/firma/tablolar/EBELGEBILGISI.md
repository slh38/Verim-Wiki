# EBELGEBILGISI

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [e-Fatura / e-Arşiv / e-İrsaliye](../moduller/efatura.md) · **Belge durumu:** ✏️ taslak

> Belgeye özel e-belge alıcı bilgisi (cari kartından farklı ünvan, VKN, adres, e-posta, e-fatura posta kutusu) — perakende/tek seferlik alıcılar için. Veri yok.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `EBelgeBilgisi_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  | – |  |
| 2 | `Fatura_FID` | int | ✓ | → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  | – |  |
| 3 | `Siparis_FID` | int | ✓ | → [SIPARIS](../tablolar/SIPARIS.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  | – |  |
| 4 | `Irsaliye_FID` | int | ✓ | → [IRSALIYE](../tablolar/IRSALIYE.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  | – |  |
| 5 | `Fatura_UUID` | varchar(36) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 6 | `Siparis_UUID` | varchar(36) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 7 | `Irsaliye_UUID` | varchar(36) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 8 | `VergiNo` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 9 | `VergiDairesi` | varchar(36) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 10 | `Unvanı` | varchar(75) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 11 | `IlgiliAdi` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 12 | `Adres` | varchar(200) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 13 | `Ili` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 14 | `Ilcesi` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 15 | `Email` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 17 | `Telefon` | varchar(20) | ✓ |  | – |  | – | – | – | – | – | – | – | – |  |
| 18 | `CariBilgisiKullan` | bit | ✓ |  | – |  | – | – | – | – | – | – | – | – |  |
| 19 | `EFTipi` | varchar(10) | ✓ |  | – |  | – | – | – | – | – | – | – | – |  |
| 20 | `EFaturaPK` | varchar(50) | ✓ |  | – |  | – | – | – | – | – | – | – | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Fatura_FID` → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_
- `Siparis_FID` → [SIPARIS](../tablolar/SIPARIS.md) _(SQL kodundan)_
- `Irsaliye_FID` → [IRSALIYE](../tablolar/IRSALIYE.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["EBELGEBILGISI"] -->|Fatura_FID| n1["FATURA"]
    n0["EBELGEBILGISI"] -->|Siparis_FID| n2["SIPARIS"]
    n0["EBELGEBILGISI"] -->|Irsaliye_FID| n3["IRSALIYE"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__EBELGEBILGISI | CLUSTERED | ✓ | ✓ | EBelgeBilgisi_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:34:38 |
| Rest·Altın | restoran | 0 | 2026-11-04 15:32:05 |
| Sip·V1 | siparis | 0 | 2026-08-25 12:10:59 |
| Rest·V2 | restoran | 0 | 2026-10-05 18:21:41 |
| Mezb·V3 | mezbaha | 0 | 2026-08-17 15:52:02 |
| Topt·V8 | toptan | 0 | 2026-08-17 15:52:21 |
| eTic·Adım | eticaret | 0 | 2026-09-11 16:50:08 |
| eTic·DBMob | eticaret | 0 | 2026-08-24 14:50:57 |
| Ürt·Elitra | uretim | 0 | 2026-09-22 10:04:00 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-11-11 10:36:42 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/EBELGEBILGISI.md`</small>

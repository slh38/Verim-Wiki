# ODEMEPLANIDT

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sipariş / Teklif / Rezerv](../moduller/siparis.md) · **Belge durumu:** ✏️ taslak

> Ödeme planı taksitleri. Veri yok.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `OdemePlaniDT_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `OdemePlani_FID` | int | ✓ | → [ODEMEPLANI](../tablolar/ODEMEPLANI.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `ACIKLAMA` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `VADE` | smallint | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `TARIH` | datetime | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `ISLEMTIPI` | varchar(25) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `TUTARI` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `KALAN` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 9 | `BELGEADI` | varchar(25) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 10 | `Siparis_FID` | int | ✓ | → [SIPARIS](../tablolar/SIPARIS.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 11 | `ISLEMKODU` | varchar(25) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 12 | `Fatura_FID` | int | ✓ | → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 13 | `BELGETARIHI` | datetime | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `OdemePlani_FID` → [ODEMEPLANI](../tablolar/ODEMEPLANI.md) _(ad kuralından tahmin)_
- `Siparis_FID` → [SIPARIS](../tablolar/SIPARIS.md) _(SQL kodundan)_
- `Fatura_FID` → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["ODEMEPLANIDT"] -->|OdemePlani_FID| n1["ODEMEPLANI"]
    n0["ODEMEPLANIDT"] -->|Siparis_FID| n2["SIPARIS"]
    n0["ODEMEPLANIDT"] -->|Fatura_FID| n3["FATURA"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__ODEMEPLANIDT | CLUSTERED | ✓ | ✓ | OdemePlaniDT_ID |  |
| primary key | NONCLUSTERED |  | ✓ | OdemePlaniDT_ID |  |
| PK__ODEMEDTY__8A62CFB35224328E | CLUSTERED | ✓ | ✓ | OdemePlaniDT_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:34:54 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:03:15 |
| Sip·V1 | siparis | 0 | 2026-10-13 12:28:44 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:29:51 |
| Mezb·V3 | mezbaha | 0 | 2026-10-13 12:31:03 |
| Topt·V8 | toptan | 0 | 2026-10-13 12:32:17 |
| eTic·Adım | eticaret | 0 | 2026-10-17 12:37:48 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:52:44 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:07:47 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:39 |
| Ürt·Brango | uretim | 0 | 2026-11-11 10:37:03 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/ODEMEPLANIDT.md`</small>

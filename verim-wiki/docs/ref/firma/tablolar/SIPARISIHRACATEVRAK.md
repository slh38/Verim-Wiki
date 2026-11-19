# SIPARISIHRACATEVRAK

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sipariş / Teklif / Rezerv](../moduller/siparis.md) · **Belge durumu:** ✏️ taslak

> İhracat siparişinin evrak bilgileri. Veri yok.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `SiparisIhracatEvrak_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `Siparis_FID` | int | ✓ | → [SIPARIS](../tablolar/SIPARIS.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `IBAN_Swift` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `OdemeAciklama` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `OdemeSekli` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `OdemeKanali` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `TeslimAdresi` | varchar(150) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `UlkeAdi` | varchar(25) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 9 | `TeslimSarti` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 10 | `GonderimSekli` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 11 | `TasimaBelgeNo` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 12 | `ToplamKg` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 13 | `ToplamHacim` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 14 | `ToplamMiktar` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 15 | `GTIPNo` | varchar(25) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 16 | `KapCinsi` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 17 | `KapMarkasi` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 18 | `KapIDNo` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 19 | `KapMiktari` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Siparis_FID` → [SIPARIS](../tablolar/SIPARIS.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["SIPARISIHRACATEVRAK"] -->|Siparis_FID| n1["SIPARIS"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__SIPARISIHRACATEVRAK | CLUSTERED | ✓ | ✓ | SiparisIhracatEvrak_ID |  |
| PK_SIPARISIHRACATEVRAK | CLUSTERED | ✓ | ✓ | SiparisIhracatEvrak_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 08:59:37 |
| Rest·Altın | restoran | 0 | 2023-06-09 10:10:16 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:08 |
| Rest·V2 | restoran | 0 | 2025-11-20 16:07:33 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:35:12 |
| Topt·V8 | toptan | 0 | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:59:11 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:52:53 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:07:51 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:43 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:45:02 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SIPARISIHRACATEVRAK.md`</small>

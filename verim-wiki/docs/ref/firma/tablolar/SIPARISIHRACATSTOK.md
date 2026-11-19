# SIPARISIHRACATSTOK

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sipariş / Teklif / Rezerv](../moduller/siparis.md) · **Belge durumu:** ✏️ taslak

> İhracat siparişinin stok/gümrük bilgileri. Veri yok.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `SiparisIhracatStok_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `Siparis_FID` | int | ✓ | → [SIPARIS](../tablolar/SIPARIS.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `SiparisDT_FID` | int | ✓ | → [SIPARISDT](../tablolar/SIPARISDT.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `GTIPNo` | varchar(25) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `UrunKabinCinsi` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `UrunKabinMarkasi` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `KapIDNo` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `KapMiktari` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 9 | `UrunTakipNo` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 10 | `GonderimSekli` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 11 | `TeslimAdresi` | varchar(150) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 12 | `UlkeAdi` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 13 | `TeslimSarti` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 14 | `TasimaBelgeNo` | varchar(25) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 15 | `Ili` | varchar(25) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 16 | `Ilcesi` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 17 | `BrutKg` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 18 | `NetKg` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 19 | `NavlunBedeli` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 20 | `SigortaBedeli` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Siparis_FID` → [SIPARIS](../tablolar/SIPARIS.md) _(SQL kodundan)_
- `SiparisDT_FID` → [SIPARISDT](../tablolar/SIPARISDT.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["SIPARISIHRACATSTOK"] -->|Siparis_FID| n1["SIPARIS"]
    n0["SIPARISIHRACATSTOK"] -->|SiparisDT_FID| n2["SIPARISDT"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__SIPARISIHRACATSTOK | CLUSTERED | ✓ | ✓ | SiparisIhracatStok_ID |  |
| PK_SIPARISIHRACATSTOK | CLUSTERED | ✓ | ✓ | SiparisIhracatStok_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 08:59:38 |
| Rest·Altın | restoran | 0 | 2023-06-09 10:10:16 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:08 |
| Rest·V2 | restoran | 0 | 2025-11-20 16:07:33 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:35:12 |
| Topt·V8 | toptan | 0 | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:59:11 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:52:53 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:07:51 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:43 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:45:03 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SIPARISIHRACATSTOK.md`</small>

# GELENSIPARISDT

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

> Çekirdek web siparişi aktarım satırları. Kullanılmıyor.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `GelenSiparisDT_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `GelenSiparis_FID` | int | ✓ | → [GELENSIPARIS](../tablolar/GELENSIPARIS.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `StokKodu` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `Barkodu` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `Miktari` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `Birimi` | varchar(10) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `BirimFiyat` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 9 | `ToplamFiyat` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 10 | `SiparisDT_FID` | int | ✓ | → [SIPARISDT](../tablolar/SIPARISDT.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 11 | `KdvOrani` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 12 | `KdvTutari` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 13 | `UreticiKodu` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 14 | `Renk` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 15 | `Olcu` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 16 | `MFMiktari` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 17 | `Ind` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 18 | `Ind2` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 19 | `EkAciklama` | varchar(120) | ✓ |  |  |  |  |  |  |  |  | – |  | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `GelenSiparis_FID` → [GELENSIPARIS](../tablolar/GELENSIPARIS.md) _(ad kuralından tahmin)_
- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_
- `SiparisDT_FID` → [SIPARISDT](../tablolar/SIPARISDT.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["GELENSIPARISDT"] -->|GelenSiparis_FID| n1["GELENSIPARIS"]
    n0["GELENSIPARISDT"] -->|StokKart_FID| n2["STOKKART"]
    n0["GELENSIPARISDT"] -->|SiparisDT_FID| n3["SIPARISDT"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__GELENSIPARISDT | CLUSTERED | ✓ | ✓ | GelenSiparisDT_ID |  |
| PK_GELENSIPARISDT | CLUSTERED | ✓ | ✓ | GelenSiparisDT_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:34:42 |
| Rest·Altın | restoran | 0 | 2026-11-04 15:32:07 |
| Sip·V1 | siparis | 0 | 2026-10-05 18:18:20 |
| Rest·V2 | restoran | 0 | 2026-10-05 18:21:50 |
| Mezb·V3 | mezbaha | 0 | 2026-10-05 18:23:09 |
| Topt·V8 | toptan | 0 | 2026-10-05 18:24:34 |
| eTic·Adım | eticaret | 0 | 2026-09-11 16:50:20 |
| eTic·DBMob | eticaret | 0 | 2026-04-07 09:02:23 |
| Ürt·Elitra | uretim | 0 | 2026-09-22 10:04:11 |
| Ürt·Zelmira | uretim | 0 | 2026-03-30 09:29:59 |
| Ürt·Brango | uretim | 0 | 2026-10-06 23:32:43 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/GELENSIPARISDT.md`</small>

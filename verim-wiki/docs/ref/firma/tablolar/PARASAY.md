# PARASAY

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

> Kasa para sayımı başlığı (gün sonu sayım). Boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `ParaSay_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `Tarih` | datetime | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `Saat` | time | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `Gönderilen` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `Aciklama` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `Toplam` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `TeslimEden` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `TeslimAlan` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

—

**Bu tabloya referans veren tablolar (1):**

- [PARASAYDT](../tablolar/PARASAYDT.md).`ParaSay_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["PARASAYDT"] -->|ParaSay_FID| n1["PARASAY"]
    style n1 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__PARASAY | CLUSTERED | ✓ | ✓ | ParaSay_ID |  |
| PK_PARASAY | CLUSTERED | ✓ | ✓ | ParaSay_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-17 15:47:07 |
| Rest·Altın | restoran | 0 | 2020-08-21 13:36:17 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:05 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:39:36 |
| Mezb·V3 | mezbaha | 0 | 2026-02-24 23:08:42 |
| Topt·V8 | toptan | 0 | 2024-01-02 15:46:52 |
| eTic·Adım | eticaret | 0 | 2026-01-08 17:01:32 |
| eTic·DBMob | eticaret | 0 | 2026-03-11 14:57:42 |
| Ürt·Elitra | uretim | 0 | 2026-02-19 09:13:18 |
| Ürt·Zelmira | uretim | 0 | 2026-03-30 09:30:38 |
| Ürt·Brango | uretim | 0 | 2026-01-13 10:29:00 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/PARASAY.md`</small>

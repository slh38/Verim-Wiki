# MUSTAHSILPM

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Mezbaha / Hayvan](../moduller/mezbaha.md) · **Belge durumu:** ✏️ taslak

> Çekirdek: müstahsil makbuzu kişi kaydı (TC no, baba adı, doğum yeri/tarihi, cins, miktar, stopaj/borsa/Bağ-Kur kesintileri). Bütün kaynaklarda boş. Kişisel veri kolonları içerir.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `MustahsilPM_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `CariKart_FID` | int | ✓ | → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `HesapKodu` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `HesapAdi` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `SeriNo` | varchar(10) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `Tarih` | datetime | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `Cinsi` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `Miktar` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 9 | `BirimFiyat` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 10 | `ToplamFiyat` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 11 | `KesilenAdi` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 12 | `Adresi` | varchar(100) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 13 | `BabaAdi` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 14 | `DogumYeri` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 15 | `DogumTarihi` | datetime | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 16 | `TCNo` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 17 | `StopajOrani` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 18 | `BorsaOrani` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 19 | `BagKurOrani` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 20 | `Stopaj` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 21 | `Borsa` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 22 | `BagKur` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 23 | `Kesintiler` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 24 | `GenelToplam` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 25 | `Muafiyet` | bit | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 26 | `CARIDOVIZI` | varchar(5) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `CariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["MUSTAHSILPM"] -->|CariKart_FID| n1["CARIKART"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__MUSTAHSILPM | CLUSTERED | ✓ | ✓ | MustahsilPM_ID |  |
| PK_MUSTAHSIL2 | CLUSTERED | ✓ | ✓ | MustahsilPM_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 08:59:32 |
| Rest·Altın | restoran | 0 | 2020-08-21 13:36:16 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:06 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:39:36 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:35:06 |
| Topt·V8 | toptan | 0 | 2024-01-02 15:46:52 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:59:06 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:52:43 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:07:47 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:39 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:44:58 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/MUSTAHSILPM.md`</small>

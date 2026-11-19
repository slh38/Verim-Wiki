# AVANTAJLIURUN

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Avantajlı ürün kampanya senaryoları (X alana Y indirim). Veri yok.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `AvantajliUrun_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `Senaryo` | varchar(16) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `Verilen_StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `Verilen_Miktar` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `Verilen_Indirim_Yuzdesi` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `Verilen_Indirim_Tutari` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `Verilen_Stok_Birim_Fiyati` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `Verilen_BirimTanim_FID` | int | ✓ | → [BIRIMTANIM](../tablolar/BIRIMTANIM.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 9 | `Verilen_BirimTanimDT_FID` | int | ✓ | → [BIRIMTANIMDT](../tablolar/BIRIMTANIMDT.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 10 | `Verilen_ReferansBirimDT_FID` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 11 | `Verilen_BirimTanimDT_CARPAN` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 12 | `Verilen_ReferansBirim_CARPAN` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 13 | `Verilen_BirimTanimDT_TANIM` | varchar(64) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 14 | `Verilen_ReferansBirim_TANIM` | varchar(64) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 15 | `Alinan_StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 16 | `Alinan_Miktar` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 17 | `Alinan_BirimTanim_FID` | int | ✓ | → [BIRIMTANIM](../tablolar/BIRIMTANIM.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 18 | `Alinan_BirimTanimDT_FID` | int | ✓ | → [BIRIMTANIMDT](../tablolar/BIRIMTANIMDT.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 19 | `Alinan_ReferansBirimDT_FID` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 20 | `Alinan_BirimTanimDT_CARPAN` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 21 | `Alinan_ReferansBirim_CARPAN` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 22 | `Alinan_BirimTanimDT_TANIM` | varchar(64) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 23 | `Alinan_ReferansBirim_TANIM` | varchar(64) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 24 | `Kategori_Tutar_Icin_StokKategori_FID` | int | ✓ | → [STOKKATEGORI](../tablolar/STOKKATEGORI.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 25 | `Kategori_Tutar_Icin_StokKategori_Tutar` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 26 | `Kategori_Tutar_Icin_Marka_OzelList_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 27 | `Marka_Tutar_Icin_OzelList_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 28 | `Marka_Tutar_Icin_Tutar` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 29 | `Sepet_Tutar_Icin_Alinan_Sepet_Tutar` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 30 | `Hepsi_Icin_CariKart_FID` | int | ✓ | → [CARIKART](../tablolar/CARIKART.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 31 | `Hepsi_Icin_CariGrubu_FID` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Verilen_StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(ad kuralından tahmin)_
- `Verilen_BirimTanim_FID` → [BIRIMTANIM](../tablolar/BIRIMTANIM.md) _(ad kuralından tahmin)_
- `Verilen_BirimTanimDT_FID` → [BIRIMTANIMDT](../tablolar/BIRIMTANIMDT.md) _(ad kuralından tahmin)_
- `Verilen_ReferansBirimDT_FID` → ❓ _hedef bulunamadı_
- `Alinan_StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(ad kuralından tahmin)_
- `Alinan_BirimTanim_FID` → [BIRIMTANIM](../tablolar/BIRIMTANIM.md) _(ad kuralından tahmin)_
- `Alinan_BirimTanimDT_FID` → [BIRIMTANIMDT](../tablolar/BIRIMTANIMDT.md) _(ad kuralından tahmin)_
- `Alinan_ReferansBirimDT_FID` → ❓ _hedef bulunamadı_
- `Kategori_Tutar_Icin_StokKategori_FID` → [STOKKATEGORI](../tablolar/STOKKATEGORI.md) _(ad kuralından tahmin)_
- `Kategori_Tutar_Icin_Marka_OzelList_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(ad kuralından tahmin)_
- `Marka_Tutar_Icin_OzelList_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(ad kuralından tahmin)_
- `Hepsi_Icin_CariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(ad kuralından tahmin)_
- `Hepsi_Icin_CariGrubu_FID` → ❓ _hedef bulunamadı_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["AVANTAJLIURUN"] -->|Verilen_StokKart_FID| n1["STOKKART"]
    n0["AVANTAJLIURUN"] -->|Verilen_BirimTanim_FID| n2["BIRIMTANIM"]
    n0["AVANTAJLIURUN"] -->|Verilen_BirimTanimDT_FID| n3["BIRIMTANIMDT"]
    n0["AVANTAJLIURUN"] -->|Alinan_StokKart_FID| n1["STOKKART"]
    n0["AVANTAJLIURUN"] -->|Alinan_BirimTanim_FID| n2["BIRIMTANIM"]
    n0["AVANTAJLIURUN"] -->|Alinan_BirimTanimDT_FID| n3["BIRIMTANIMDT"]
    n0["AVANTAJLIURUN"] -->|Kategori_Tutar_Icin_StokKategori_FID| n4["STOKKATEGORI"]
    n0["AVANTAJLIURUN"] -->|Kategori_Tutar_Icin_Marka_OzelList_FID| n5["OZELLIST"]
    n0["AVANTAJLIURUN"] -->|Marka_Tutar_Icin_OzelList_FID| n5["OZELLIST"]
    n0["AVANTAJLIURUN"] -->|Hepsi_Icin_CariKart_FID| n6["CARIKART"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (1):** [__StokSil](../prosedurler/__StokSil.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__AVANTAJLIURUN | CLUSTERED | ✓ | ✓ | AvantajliUrun_ID |  |
| PK__AVANTAJL__697D9C8B4E3F5E68 | CLUSTERED | ✓ | ✓ | AvantajliUrun_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 08:59:16 |
| Rest·Altın | restoran | 0 | 2020-08-21 13:36:17 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:08 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:39:37 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:34:52 |
| Topt·V8 | toptan | 0 | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:58:54 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:52:16 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:07:36 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:27 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:44:47 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/AVANTAJLIURUN.md`</small>

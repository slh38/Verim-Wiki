# HEDIYEURUN

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Hediye ürün kampanya senaryoları. Veri yok.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `HediyeUrun_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `Senaryo` | varchar(16) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `Verilen_StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `Verilen_Miktar` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `Verilen_BirimTanim_FID` | int | ✓ | → [BIRIMTANIM](../tablolar/BIRIMTANIM.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `Verilen_BirimTanimDT_FID` | int | ✓ | → [BIRIMTANIMDT](../tablolar/BIRIMTANIMDT.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `Verilen_ReferansBirimDT_FID` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `Verilen_BirimTanimDT_CARPAN` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 9 | `Verilen_ReferansBirim_CARPAN` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 10 | `Verilen_BirimTanimDT_TANIM` | varchar(64) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 11 | `Verilen_ReferansBirim_TANIM` | varchar(64) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 12 | `Verilen_AltStokBoyut1_FID` | int | ✓ | → [STOKBOYUT](../tablolar/STOKBOYUT.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 13 | `Verilen_AltStokBoyut2_FID` | int | ✓ | → [STOKBOYUT](../tablolar/STOKBOYUT.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 14 | `Alinan_StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 15 | `Alinan_Miktar` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 16 | `Alinan_BirimTanim_FID` | int | ✓ | → [BIRIMTANIM](../tablolar/BIRIMTANIM.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 17 | `Alinan_BirimTanimDT_FID` | int | ✓ | → [BIRIMTANIMDT](../tablolar/BIRIMTANIMDT.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 18 | `Alinan_ReferansBirimDT_FID` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 19 | `Alinan_BirimTanimDT_CARPAN` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 20 | `Alinan_ReferansBirim_CARPAN` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 21 | `Alinan_BirimTanimDT_TANIM` | varchar(64) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 22 | `Alinan_ReferansBirim_TANIM` | varchar(64) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 23 | `Kategori_Tutar_Icin_StokKategori_FID` | int | ✓ | → [STOKKATEGORI](../tablolar/STOKKATEGORI.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 24 | `Kategori_Tutar_Icin_StokKategori_Tutar` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 25 | `Kategori_Tutar_Icin_Marka_OzelList_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 26 | `Marka_Tutar_Icin_OzelList_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 27 | `Marka_Tutar_Icin_Tutar` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 28 | `Sepet_Tutar_Icin_Alinan_Sepet_Tutar` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 29 | `Hepsi_Icin_CariKart_FID` | int | ✓ | → [CARIKART](../tablolar/CARIKART.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 30 | `Hepsi_Icin_CariGrubu_FID` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Verilen_StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(ad kuralından tahmin)_
- `Verilen_BirimTanim_FID` → [BIRIMTANIM](../tablolar/BIRIMTANIM.md) _(ad kuralından tahmin)_
- `Verilen_BirimTanimDT_FID` → [BIRIMTANIMDT](../tablolar/BIRIMTANIMDT.md) _(ad kuralından tahmin)_
- `Verilen_ReferansBirimDT_FID` → ❓ _hedef bulunamadı_
- `Verilen_AltStokBoyut1_FID` → [STOKBOYUT](../tablolar/STOKBOYUT.md) _(ad kuralından tahmin)_
- `Verilen_AltStokBoyut2_FID` → [STOKBOYUT](../tablolar/STOKBOYUT.md) _(ad kuralından tahmin)_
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
    n0["HEDIYEURUN"] -->|Verilen_StokKart_FID| n1["STOKKART"]
    n0["HEDIYEURUN"] -->|Verilen_BirimTanim_FID| n2["BIRIMTANIM"]
    n0["HEDIYEURUN"] -->|Verilen_BirimTanimDT_FID| n3["BIRIMTANIMDT"]
    n0["HEDIYEURUN"] -->|Verilen_AltStokBoyut1_FID| n4["STOKBOYUT"]
    n0["HEDIYEURUN"] -->|Verilen_AltStokBoyut2_FID| n4["STOKBOYUT"]
    n0["HEDIYEURUN"] -->|Alinan_StokKart_FID| n1["STOKKART"]
    n0["HEDIYEURUN"] -->|Alinan_BirimTanim_FID| n2["BIRIMTANIM"]
    n0["HEDIYEURUN"] -->|Alinan_BirimTanimDT_FID| n3["BIRIMTANIMDT"]
    n0["HEDIYEURUN"] -->|Kategori_Tutar_Icin_StokKategori_FID| n5["STOKKATEGORI"]
    n0["HEDIYEURUN"] -->|Kategori_Tutar_Icin_Marka_OzelList_FID| n6["OZELLIST"]
    n0["HEDIYEURUN"] -->|Marka_Tutar_Icin_OzelList_FID| n6["OZELLIST"]
    n0["HEDIYEURUN"] -->|Hepsi_Icin_CariKart_FID| n7["CARIKART"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__HEDIYEURUN | CLUSTERED | ✓ | ✓ | HediyeUrun_ID |  |
| PK__HEDIYEUR__ECCDF7D254EC5BF7 | CLUSTERED | ✓ | ✓ | HediyeUrun_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 08:59:27 |
| Rest·Altın | restoran | 0 | 2020-08-21 13:36:16 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:06 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:39:36 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:35:02 |
| Topt·V8 | toptan | 0 | 2024-01-02 15:46:52 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:59:02 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:52:34 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:07:43 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:35 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:44:55 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/HEDIYEURUN.md`</small>

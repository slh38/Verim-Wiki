# rpr_ALTSTOKTOPLAMLARIWITHSIPARIS2

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> rpr_ALTSTOKTOPLAMLARI2'nin bekleyen sipariş düşülmüş sürümü.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `AltStokToplamlariWithSiparis2_ID` 🔑 identity | bigint |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `AltStokSablonu_FID` | int | ✓ | → [ALTSTOKSABLONU](../tablolar/ALTSTOKSABLONU.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `AltStokBoyut1_FID` | int | ✓ | → [STOKBOYUT](../tablolar/STOKBOYUT.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `AltStokBoyut2_FID` | int | ✓ | → [STOKBOYUT](../tablolar/STOKBOYUT.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `MEVCUT` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `BIRIMI` | varchar(10) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `BirimTanim_FID` | int | ✓ | → [BIRIMTANIM](../tablolar/BIRIMTANIM.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 9 | `BirimTanimDT_FID` | int | ✓ | → [BIRIMTANIMDT](../tablolar/BIRIMTANIMDT.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 10 | `isSentToWeb` | bit | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_
- `AltStokSablonu_FID` → [ALTSTOKSABLONU](../tablolar/ALTSTOKSABLONU.md) _(SQL kodundan)_
- `AltStokBoyut1_FID` → [STOKBOYUT](../tablolar/STOKBOYUT.md) _(ad kuralından tahmin)_
- `AltStokBoyut2_FID` → [STOKBOYUT](../tablolar/STOKBOYUT.md) _(ad kuralından tahmin)_
- `BirimTanim_FID` → [BIRIMTANIM](../tablolar/BIRIMTANIM.md) _(SQL kodundan)_
- `BirimTanimDT_FID` → [BIRIMTANIMDT](../tablolar/BIRIMTANIMDT.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["rpr_ALTSTOKTOPLAMLARIWITHSIPARIS2"] -->|StokKart_FID| n1["STOKKART"]
    n0["rpr_ALTSTOKTOPLAMLARIWITHSIPARIS2"] -->|AltStokSablonu_FID| n2["ALTSTOKSABLONU"]
    n0["rpr_ALTSTOKTOPLAMLARIWITHSIPARIS2"] -->|AltStokBoyut1_FID| n3["STOKBOYUT"]
    n0["rpr_ALTSTOKTOPLAMLARIWITHSIPARIS2"] -->|AltStokBoyut2_FID| n3["STOKBOYUT"]
    n0["rpr_ALTSTOKTOPLAMLARIWITHSIPARIS2"] -->|BirimTanim_FID| n4["BIRIMTANIM"]
    n0["rpr_ALTSTOKTOPLAMLARIWITHSIPARIS2"] -->|BirimTanimDT_FID| n5["BIRIMTANIMDT"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (1):** [SP$AltStokToplamlariniHesaplaWithSiparis2](../prosedurler/SP$AltStokToplamlariniHesaplaWithSiparis2.md)

**Okuyanlar (1):** [View_BasitFiyatliAltStokluStokListesi](../viewler/View_BasitFiyatliAltStokluStokListesi.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__rpr_ALTSTOKTOPLAMLARIWITHSIPARIS2 | CLUSTERED | ✓ | ✓ | AltStokToplamlariWithSiparis2_ID |  |
| PK_rpr_ALTSTOKTOPLAMLARIWITHSIPARIS2 | CLUSTERED | ✓ | ✓ | AltStokToplamlariWithSiparis2_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 08:59:36 |
| Rest·Altın | restoran | 0 | 2020-08-21 13:36:17 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:07 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:39:36 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:35:10 |
| Topt·V8 | toptan | 0 | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:59:09 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:52:50 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:07:50 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:42 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:45:01 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/rpr_ALTSTOKTOPLAMLARIWITHSIPARIS2.md`</small>

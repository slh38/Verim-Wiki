# rpr_ALTSTOKTOPLAMLARI

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Varyant mevcutlarının matris raporu (satır = boyut1, Y01..Yn = boyut2) — SP$AltStokToplamlariniHesapla doldurur.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `AltStokToplamlari_ID` 🔑 identity | bigint |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `AltStokSablonu_FID` | int | ✓ | → [ALTSTOKSABLONU](../tablolar/ALTSTOKSABLONU.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `AltStokBoyut1_FID` | int | ✓ | → [STOKBOYUT](../tablolar/STOKBOYUT.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `AltStokBoyut2_FID` | int | ✓ | → [STOKBOYUT](../tablolar/STOKBOYUT.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `Y01` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `Y02` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `Y03` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 9 | `Y04` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 10 | `Y05` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 11 | `Y06` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 12 | `Y07` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 13 | `Y08` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 14 | `Y09` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 15 | `Y10` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 16 | `Y11` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 17 | `Y12` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 18 | `Y13` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 19 | `Y14` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 20 | `Y15` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 21 | `Y16` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 22 | `Y17` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 23 | `Y18` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 24 | `Y19` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 25 | `Y20` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 26 | `Y21` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 27 | `Y22` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 28 | `Y23` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 29 | `Y24` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 30 | `Y25` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 31 | `Y26` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 32 | `Y27` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 33 | `Y28` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 34 | `Y29` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 35 | `Y30` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 36 | `isSentToWeb` | bit | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 37 | `AnaBirim` | varchar(10) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `AltStokSablonu_FID` → [ALTSTOKSABLONU](../tablolar/ALTSTOKSABLONU.md) _(SQL kodundan)_
- `AltStokBoyut1_FID` → [STOKBOYUT](../tablolar/STOKBOYUT.md) _(ad kuralından tahmin)_
- `AltStokBoyut2_FID` → [STOKBOYUT](../tablolar/STOKBOYUT.md) _(ad kuralından tahmin)_
- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["rpr_ALTSTOKTOPLAMLARI"] -->|AltStokSablonu_FID| n1["ALTSTOKSABLONU"]
    n0["rpr_ALTSTOKTOPLAMLARI"] -->|AltStokBoyut1_FID| n2["STOKBOYUT"]
    n0["rpr_ALTSTOKTOPLAMLARI"] -->|AltStokBoyut2_FID| n2["STOKBOYUT"]
    n0["rpr_ALTSTOKTOPLAMLARI"] -->|StokKart_FID| n3["STOKKART"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (1):** [SP$AltStokToplamlariniHesapla](../prosedurler/SP$AltStokToplamlariniHesapla.md)

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__rpr_ALTSTOKTOPLAMLARI | CLUSTERED | ✓ | ✓ | AltStokToplamlari_ID |  |
| PK_ALTSTOKTOPLAMLARI | CLUSTERED | ✓ | ✓ | AltStokToplamlari_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 08:59:35 |
| Rest·Altın | restoran | 0 | 2020-08-21 13:36:17 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:08 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:39:36 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:35:09 |
| Topt·V8 | toptan | 0 | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:59:09 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:52:49 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:07:49 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:41 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:45:01 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/rpr_ALTSTOKTOPLAMLARI.md`</small>

# STOKBOYUT

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Stoğun fiziksel ölçüleri (en, boy, yükseklik, ağırlık, alan, hacim, birim) — toptanda ebatlı ürünler, kargo/desi hesabı.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `StokBoyut_ID` 🔑 identity | int |  |  | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** |  | **100.0** |
| 2 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **98.3** |  | **100.0** |
| 3 | `EN` | decimal(18,6) | ✓ |  | · |  | · |  | · | 0.4 | · |  | · |  | · |
| 4 | `BOY` | decimal(18,6) | ✓ |  | · |  | · |  | · | · | · |  | · |  | · |
| 5 | `YUKSEKLIK` | decimal(18,6) | ✓ |  | · |  | · |  | · | · | · |  | · |  | · |
| 6 | `AGIRLIK` | decimal(18,6) | ✓ |  | · |  | · |  | · | 0.4 | · |  | · |  | · |
| 7 | `ALAN` | decimal(18,6) | ✓ |  | · |  | · |  | · | · | · |  | · |  | · |
| 8 | `HACIM` | decimal(18,6) | ✓ |  | · |  | · |  | · | · | · |  | · |  | · |
| 9 | `BIRIM` | varchar(20) | ✓ |  | **100.0** |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** |  | **100.0** |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (12):**

- [HEDIYEURUN](../tablolar/HEDIYEURUN.md).`Verilen_AltStokBoyut1_FID`
- [HEDIYEURUN](../tablolar/HEDIYEURUN.md).`Verilen_AltStokBoyut2_FID`
- [rpr_ALTSTOKTOPLAMLARI](../tablolar/rpr_ALTSTOKTOPLAMLARI.md).`AltStokBoyut1_FID`
- [rpr_ALTSTOKTOPLAMLARI](../tablolar/rpr_ALTSTOKTOPLAMLARI.md).`AltStokBoyut2_FID`
- [rpr_ALTSTOKTOPLAMLARI2](../tablolar/rpr_ALTSTOKTOPLAMLARI2.md).`AltStokBoyut1_FID`
- [rpr_ALTSTOKTOPLAMLARI2](../tablolar/rpr_ALTSTOKTOPLAMLARI2.md).`AltStokBoyut2_FID`
- [rpr_ALTSTOKTOPLAMLARIWITHSIPARIS](../tablolar/rpr_ALTSTOKTOPLAMLARIWITHSIPARIS.md).`AltStokBoyut1_FID`
- [rpr_ALTSTOKTOPLAMLARIWITHSIPARIS](../tablolar/rpr_ALTSTOKTOPLAMLARIWITHSIPARIS.md).`AltStokBoyut2_FID`
- [rpr_ALTSTOKTOPLAMLARIWITHSIPARIS2](../tablolar/rpr_ALTSTOKTOPLAMLARIWITHSIPARIS2.md).`AltStokBoyut1_FID`
- [rpr_ALTSTOKTOPLAMLARIWITHSIPARIS2](../tablolar/rpr_ALTSTOKTOPLAMLARIWITHSIPARIS2.md).`AltStokBoyut2_FID`
- [__GG_VARIANTS](../tablolar/__GG_VARIANTS.md).`AltStokBoyut_FID`
- [__TY_ATTRIBUTE](../tablolar/__TY_ATTRIBUTE.md).`AltStokBoyut_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["STOKBOYUT"] -->|StokKart_FID| n1["STOKKART"]
    n2["__TY_ATTRIBUTE"] -->|AltStokBoyut_FID| n0["STOKBOYUT"]
    n3["HEDIYEURUN"] -->|Verilen_AltStokBoyut1_FID| n0["STOKBOYUT"]
    n3["HEDIYEURUN"] -->|Verilen_AltStokBoyut2_FID| n0["STOKBOYUT"]
    n4["rpr_ALTSTOKTOPLAMLARI"] -->|AltStokBoyut1_FID| n0["STOKBOYUT"]
    n4["rpr_ALTSTOKTOPLAMLARI"] -->|AltStokBoyut2_FID| n0["STOKBOYUT"]
    n5["rpr_ALTSTOKTOPLAMLARI2"] -->|AltStokBoyut1_FID| n0["STOKBOYUT"]
    n5["rpr_ALTSTOKTOPLAMLARI2"] -->|AltStokBoyut2_FID| n0["STOKBOYUT"]
    n6["rpr_ALTSTOKTOPLAMLARIWITHSIPARIS"] -->|AltStokBoyut1_FID| n0["STOKBOYUT"]
    n6["rpr_ALTSTOKTOPLAMLARIWITHSIPARIS"] -->|AltStokBoyut2_FID| n0["STOKBOYUT"]
    n7["rpr_ALTSTOKTOPLAMLARIWITHSIPARIS2"] -->|AltStokBoyut1_FID| n0["STOKBOYUT"]
    n7["rpr_ALTSTOKTOPLAMLARIWITHSIPARIS2"] -->|AltStokBoyut2_FID| n0["STOKBOYUT"]
    n8["__GG_VARIANTS"] -->|AltStokBoyut_FID| n0["STOKBOYUT"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (1):** [TGR_STOKKART_InsteadOf_Delete](../triggerlar/TGR_STOKKART_InsteadOf_Delete.md)

**Okuyanlar (1):** [__StokSil](../prosedurler/__StokSil.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_STOKBOYUT | CLUSTERED | ✓ | ✓ | StokBoyut_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "StokBoyut_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | min `1` · max `1` |
    | Sip·V1 | 100.0% | 7 | min `4` · max `10` |
    | Mezb·V3 | 100.0% | 3 | min `1` · max `3` |
    | Topt·V8 | 100.0% | 241 | min `1` · max `7238` |
    | eTic·Adım | 100.0% | 31 | min `1` · max `32` |
    | Ürt·Elitra | 100.0% | 58 | min `1` · max `1058` |
    | Ürt·Brango | 100.0% | 71 | min `1` · max `74` |

??? abstract "StokKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | min `301847` · max `301847` |
    | Sip·V1 | 100.0% | 7 | min `1971` · max `5442` |
    | Mezb·V3 | 100.0% | 3 | min `1032` · max `5102` |
    | Topt·V8 | 100.0% | 237 | min `98` · max `13951` |
    | eTic·Adım | 100.0% | 31 | min `828` · max `1331` |
    | Ürt·Elitra | 98.3% | 54 | min `1412` · max `16144` |
    | Ürt·Brango | 100.0% | 71 | min `5` · max `15678` |

??? abstract "EN"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 0.4% | 1 | `1` (1) |

??? abstract "AGIRLIK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 0.4% | 1 | `3.33` (1) |

??? abstract "BIRIM"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `KG` (1) |
    | Sip·V1 | 100.0% | 3 | `KG` (4); `ADET` (2); `KOLİ` (1) |
    | Mezb·V3 | 100.0% | 1 | `Adet` (3) |
    | Topt·V8 | 100.0% | 6 | `Adet` (216); `Mt` (10); `Kg` (7); `M2` (5); `PIECE` (2); `PCS` (1) |
    | eTic·Adım | 100.0% | 6 | `M2` (10); `Adet` (9); `Metre` (6); `Kg` (4); `ADET(UNIT)` (1); `KM` (1) |
    | Ürt·Elitra | 100.0% | 9 | `ADET` (25); `TAKIM` (10); `MT` (9); `KG` (6); `M3` (4); `BLOK` (1); `TOP` (1); `TNK` (1) |
    | Ürt·Brango | 100.0% | 7 | `Kg` (24); `Takım` (19); `Adet` (9); `Metre` (8); `Metre Küp` (5); `M2` (4); `KİLOGRAM` (2) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 1 | 2026-01-01 09:00:23 |
| Rest·Altın | restoran | 0 | 2020-08-21 13:36:17 |
| Sip·V1 | siparis | 7 | 2025-01-04 15:11:08 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:39:36 |
| Mezb·V3 | mezbaha | 3 | 2026-01-02 11:35:38 |
| Topt·V8 | toptan | 241 | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | 31 | 2026-01-05 23:59:52 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:53:57 |
| Ürt·Elitra | uretim | 58 | 2026-01-05 08:08:26 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:06:31 |
| Ürt·Brango | uretim | 71 | 2026-01-05 10:45:32 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/STOKBOYUT.md`</small>

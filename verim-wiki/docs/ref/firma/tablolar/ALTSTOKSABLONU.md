# ALTSTOKSABLONU

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Varyant şablonu (ör. 'Renk-Beden', marka-sezon beden seti); STOKKART.AltStokSablonu_FID buraya bakar, boyut değerleri ALTSTOKBOYUT1/2'de.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `AltStokSablonu_ID` 🔑 identity | int |  |  | **100.0** |  | **100.0** |  |  |  |  |  |  |  |  |
| 2 | `Tanim` | varchar(30) |  |  | **100.0** |  | **100.0** |  |  |  |  |  |  |  |  |
| 3 | `Aciklama` | varchar(100) | ✓ |  | **99.8** |  | **100.0** |  |  |  |  |  |  |  |  |
| 4 | `Upt_Flg` | smallint | ✓ |  | **100.0** |  | **100.0** |  |  |  |  |  |  |  |  |
| 5 | `TMP_Serino` | int | ✓ |  | · |  | · |  |  |  |  |  |  |  |  |
| 6 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ | · |  | · |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (17):**

- [ALTSTOK](../tablolar/ALTSTOK.md).`AltStokSablonu_FID`
- [ALTSTOKBOYUT1](../tablolar/ALTSTOKBOYUT1.md).`AltStokSablonu_FID`
- [ALTSTOKBOYUT2](../tablolar/ALTSTOKBOYUT2.md).`AltStokSablonu_FID`
- [ALTSTOKDEPOTALEP](../tablolar/ALTSTOKDEPOTALEP.md).`AltStokSablonu_FID`
- [ALTSTOKMAMUL](../tablolar/ALTSTOKMAMUL.md).`AltStokSablonu_FID`
- [ALTSTOKRECETE](../tablolar/ALTSTOKRECETE.md).`AltStokSablonu_FID`
- [ALTSTOKSIPARIS](../tablolar/ALTSTOKSIPARIS.md).`AltStokSablonu_FID`
- [ALTSTOKURETIM](../tablolar/ALTSTOKURETIM.md).`AltStokSablonu_FID`
- [ASORTI](../tablolar/ASORTI.md).`AltStokSablonu_FID`
- [ASORTIDT](../tablolar/ASORTIDT.md).`AltStokSablonu_FID`
- [rpr_ALTSTOKTOPLAMLARI](../tablolar/rpr_ALTSTOKTOPLAMLARI.md).`AltStokSablonu_FID`
- [rpr_ALTSTOKTOPLAMLARI2](../tablolar/rpr_ALTSTOKTOPLAMLARI2.md).`AltStokSablonu_FID`
- [rpr_ALTSTOKTOPLAMLARIWITHSIPARIS](../tablolar/rpr_ALTSTOKTOPLAMLARIWITHSIPARIS.md).`AltStokSablonu_FID`
- [rpr_ALTSTOKTOPLAMLARIWITHSIPARIS2](../tablolar/rpr_ALTSTOKTOPLAMLARIWITHSIPARIS2.md).`AltStokSablonu_FID`
- [STOKKART](../tablolar/STOKKART.md).`AltStokSablonu_FID`
- [STOKRESIM](../tablolar/STOKRESIM.md).`AltStokSablonu_FID`
- [__GG_VARIANTS](../tablolar/__GG_VARIANTS.md).`Altstoksablonu_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["ALTSTOKSABLONU"] -->|StokKart_FID| n1["STOKKART"]
    n2["ALTSTOK"] -->|AltStokSablonu_FID| n0["ALTSTOKSABLONU"]
    n3["ALTSTOKBOYUT1"] -->|AltStokSablonu_FID| n0["ALTSTOKSABLONU"]
    n4["ALTSTOKBOYUT2"] -->|AltStokSablonu_FID| n0["ALTSTOKSABLONU"]
    n5["ALTSTOKDEPOTALEP"] -->|AltStokSablonu_FID| n0["ALTSTOKSABLONU"]
    n6["ALTSTOKMAMUL"] -->|AltStokSablonu_FID| n0["ALTSTOKSABLONU"]
    n7["ALTSTOKRECETE"] -->|AltStokSablonu_FID| n0["ALTSTOKSABLONU"]
    n8["ALTSTOKSIPARIS"] -->|AltStokSablonu_FID| n0["ALTSTOKSABLONU"]
    n9["ALTSTOKURETIM"] -->|AltStokSablonu_FID| n0["ALTSTOKSABLONU"]
    n10["ASORTI"] -->|AltStokSablonu_FID| n0["ALTSTOKSABLONU"]
    n11["ASORTIDT"] -->|AltStokSablonu_FID| n0["ALTSTOKSABLONU"]
    n12["rpr_ALTSTOKTOPLAMLARI"] -->|AltStokSablonu_FID| n0["ALTSTOKSABLONU"]
    n13["rpr_ALTSTOKTOPLAMLARI2"] -->|AltStokSablonu_FID| n0["ALTSTOKSABLONU"]
    n14["rpr_ALTSTOKTOPLAMLARIWITHSIPARIS"] -->|AltStokSablonu_FID| n0["ALTSTOKSABLONU"]
    n15["rpr_ALTSTOKTOPLAMLARIWITHSIPARIS2"] -->|AltStokSablonu_FID| n0["ALTSTOKSABLONU"]
    n1["STOKKART"] -->|AltStokSablonu_FID| n0["ALTSTOKSABLONU"]
    n16["STOKRESIM"] -->|AltStokSablonu_FID| n0["ALTSTOKSABLONU"]
    n17["__GG_VARIANTS"] -->|Altstoksablonu_FID| n0["ALTSTOKSABLONU"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (11):** [FN$AltStokToplamlariniGetir](../fonksiyonlar/FN$AltStokToplamlariniGetir.md), [SP$AltStokToplamlariniHesapla](../prosedurler/SP$AltStokToplamlariniHesapla.md), [SP$AltStokToplamlariniHesapla2](../prosedurler/SP$AltStokToplamlariniHesapla2.md), [SP$AltStokToplamlariniHesaplaWithSiparis](../prosedurler/SP$AltStokToplamlariniHesaplaWithSiparis.md), [SP$AltStokToplamlariniHesaplaWithSiparis2](../prosedurler/SP$AltStokToplamlariniHesaplaWithSiparis2.md), [TGR_ASORTI_After_Insert](../triggerlar/TGR_ASORTI_After_Insert.md), [__AltStokMiktarHesapla](../prosedurler/__AltStokMiktarHesapla.md), [__ProductSizeOptions](../viewler/__ProductSizeOptions.md), [__ProductSizeOptionsValues](../viewler/__ProductSizeOptionsValues.md), [__ProductSizes](../viewler/__ProductSizes.md), [__TICIMAXALTSTOK](../viewler/__TICIMAXALTSTOK.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_ALTSTOKSABLONU | CLUSTERED | ✓ | ✓ | AltStokSablonu_ID |  |
| PK__ALTSTOKSABLONU | CLUSTERED | ✓ | ✓ | AltStokSablonu_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "AltStokSablonu_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 532 | min `4` · max `26504` |
    | Sip·V1 | 100.0% | 1 | min `1` · max `1` |

??? abstract "Tanim"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 518 | `NK KİDS 9-4` (2); `Mayoral 18-4` (2); `Loco Loco 9-10 14-15` (2); `Andywawa 0-1 6-9` (2); `Vicco 31-38` (2); `Andywawa 0-1 24-36` (2); `Disney 2_8 Yaş` (2); `Bebetto 6_36` (2) |
    | Sip·V1 | 100.0% | 1 | `Renk-Beden` (1) |

??? abstract "Aciklama"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 99.8% | 75 | `Beden` (217); `Bedenn` (94); `BEDEN` (56); `BEDENN` (16); `BEDENn` (13); `Renkk` (9); `Ay` (9); `Bedennn` (8) |
    | Sip·V1 | 100.0% | 1 | `Renk-Beden` (1) |

??? abstract "Upt_Flg"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `1` (532) |
    | Sip·V1 | 100.0% | 1 | `1` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 532 | 2026-10-20 07:36:05 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:03:36 |
| Sip·V1 | siparis | 1 | 2026-10-13 12:28:51 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:29:58 |
| Mezb·V3 | mezbaha | 0 | 2026-10-13 12:31:09 |
| Topt·V8 | toptan | 0 | 2026-10-13 12:32:26 |
| eTic·Adım | eticaret | 0 | 2026-10-17 12:38:07 |
| eTic·DBMob | eticaret | 0 | 2026-08-24 14:51:54 |
| Ürt·Elitra | uretim | 0 | 2026-09-22 10:06:09 |
| Ürt·Zelmira | uretim | 0 | 2026-03-30 09:30:21 |
| Ürt·Brango | uretim | 0 | 2026-11-11 10:37:23 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/ALTSTOKSABLONU.md`</small>

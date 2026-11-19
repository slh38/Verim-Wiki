# ALTSTOKBOYUT2

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Varyant şablonunun 2. boyut değerleri; ALTSTOK/BARKOD.BOYUT2_FID buraya bakar.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `AltStokBoyut2_ID` 🔑 identity | int |  |  | **100.0** |  | **100.0** |  |  |  |  |  |  |  |  |
| 2 | `AltStokSablonu_FID` | int |  | → [ALTSTOKSABLONU](../tablolar/ALTSTOKSABLONU.md) _(SQL kodundan)_ | **100.0** |  | **100.0** |  |  |  |  |  |  |  |  |
| 3 | `Tanim` | varchar(30) |  |  | **100.0** |  | **100.0** |  |  |  |  |  |  |  |  |
| 4 | `Aciklama` | varchar(50) | ✓ |  | 2.1 |  | · |  |  |  |  |  |  |  |  |
| 5 | `Upt_Flg` | smallint | ✓ |  | **100.0** |  | **100.0** |  |  |  |  |  |  |  |  |
| 6 | `Inactive` | bit | ✓ |  | 2.5 |  | · |  |  |  |  |  |  |  |  |

## İlişkiler

**Tanımlı foreign key'ler:**

- `AltStokSablonu_FID` → [ALTSTOKSABLONU](../tablolar/ALTSTOKSABLONU.md).`AltStokSablonu_ID` (CASCADE)

**Bu tablodan çıkan referanslar (`_FID`):**

- `AltStokSablonu_FID` → [ALTSTOKSABLONU](../tablolar/ALTSTOKSABLONU.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["ALTSTOKBOYUT2"] -->|AltStokSablonu_FID| n1["ALTSTOKSABLONU"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (16):** [FN$AltStokHareketleri](../fonksiyonlar/FN$AltStokHareketleri.md), [FN$AltStokToplamlariniGetir](../fonksiyonlar/FN$AltStokToplamlariniGetir.md), [FN$VaryantToplamlari](../fonksiyonlar/FN$VaryantToplamlari.md), [SP$AltStokToplamlariniHesapla](../prosedurler/SP$AltStokToplamlariniHesapla.md), [SP$AltStokToplamlariniHesapla2](../prosedurler/SP$AltStokToplamlariniHesapla2.md), [SP$AltStokToplamlariniHesaplaWithSiparis](../prosedurler/SP$AltStokToplamlariniHesaplaWithSiparis.md), [SP$AltStokToplamlariniHesaplaWithSiparis2](../prosedurler/SP$AltStokToplamlariniHesaplaWithSiparis2.md), [View_AltStokToplamlari](../viewler/View_AltStokToplamlari.md), [__AltStokMevcutlariniGetir](../fonksiyonlar/__AltStokMevcutlariniGetir.md), [__AltStokMiktarHesapla](../prosedurler/__AltStokMiktarHesapla.md), [__BarkodAltStokEslesmesiKontrol](../prosedurler/__BarkodAltStokEslesmesiKontrol.md), [__HbExcelYapisiOlustur](../prosedurler/__HbExcelYapisiOlustur.md), [__ProductSizeOptionsValues](../viewler/__ProductSizeOptionsValues.md), [__ProductSizes](../viewler/__ProductSizes.md), [__TICIMAXALTSTOK](../viewler/__TICIMAXALTSTOK.md), [__TrendyolBarkodUret](../prosedurler/__TrendyolBarkodUret.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_ALTSTOKBOYUT2 | CLUSTERED | ✓ | ✓ | AltStokBoyut2_ID |  |
| PK__ALTSTOKBOYUT2 | CLUSTERED | ✓ | ✓ | AltStokBoyut2_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "AltStokBoyut2_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 2436 | min `5` · max `30299` |
    | Sip·V1 | 100.0% | 3 | min `1` · max `3` |

??? abstract "AltStokSablonu_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 531 | min `4` · max `26504` |
    | Sip·V1 | 100.0% | 1 | min `1` · max `1` |

??? abstract "Tanim"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 570 | `6_9 Ay` (49); `3_6 Ay` (46); `9_12 Ay` (42); `12_18 Ay` (39); `18_24 Ay` (31); `4 YAŞ` (26); `1_3 Ay` (24); `5 YAŞ` (23) |
    | Sip·V1 | 100.0% | 3 | `36` (1); `34` (1); `32` (1) |

??? abstract "Aciklama"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 2.1% | 42 | `[13 hane]` (5); `5 YAŞ` (2); `4 YAŞ` (2); `3 YAŞ` (2); `2 YAŞ` (2); `4` (2); `3` (2); `2` (2) |

??? abstract "Upt_Flg"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `1` (2436) |
    | Sip·V1 | 100.0% | 1 | `1` (3) |

??? abstract "Inactive"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 2.5% | 1 | `1` (61) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 2.436 | 2026-10-20 07:36:05 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:03:36 |
| Sip·V1 | siparis | 3 | 2026-10-13 12:28:51 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:29:58 |
| Mezb·V3 | mezbaha | 0 | 2026-10-13 12:31:09 |
| Topt·V8 | toptan | 0 | 2026-10-13 12:32:26 |
| eTic·Adım | eticaret | 0 | 2026-10-17 12:38:07 |
| eTic·DBMob | eticaret | 0 | 2026-08-24 14:51:54 |
| Ürt·Elitra | uretim | 0 | 2026-09-22 10:06:09 |
| Ürt·Zelmira | uretim | 0 | 2026-03-30 09:30:21 |
| Ürt·Brango | uretim | 0 | 2026-11-11 10:37:23 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/ALTSTOKBOYUT2.md`</small>

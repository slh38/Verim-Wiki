# ALTSTOKBOYUT1

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Varyant şablonunun 1. boyut değerleri (ör. beden ya da renk listesi); ALTSTOK/BARKOD.BOYUT1_FID buraya bakar.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `AltStokBoyut1_ID` 🔑 identity | int |  |  | **100.0** |  | **100.0** |  |  |  |  |  |  |  |  |
| 2 | `AltStokSablonu_FID` | int |  | → [ALTSTOKSABLONU](../tablolar/ALTSTOKSABLONU.md) _(SQL kodundan)_ | **100.0** |  | **100.0** |  |  |  |  |  |  |  |  |
| 3 | `Tanim` | varchar(30) |  |  | **100.0** |  | **100.0** |  |  |  |  |  |  |  |  |
| 4 | `Aciklama` | varchar(50) | ✓ |  | 0.7 |  | · |  |  |  |  |  |  |  |  |
| 5 | `Upt_Flg` | smallint | ✓ |  | **100.0** |  | **100.0** |  |  |  |  |  |  |  |  |
| 6 | `Inactive` | bit | ✓ |  | 4.3 |  | · |  |  |  |  |  |  |  |  |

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
    n0["ALTSTOKBOYUT1"] -->|AltStokSablonu_FID| n1["ALTSTOKSABLONU"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (16):** [FN$AltStokHareketleri](../fonksiyonlar/FN$AltStokHareketleri.md), [FN$AltStokToplamlariniGetir](../fonksiyonlar/FN$AltStokToplamlariniGetir.md), [FN$VaryantToplamlari](../fonksiyonlar/FN$VaryantToplamlari.md), [SP$AltStokToplamlariniHesapla](../prosedurler/SP$AltStokToplamlariniHesapla.md), [SP$AltStokToplamlariniHesapla2](../prosedurler/SP$AltStokToplamlariniHesapla2.md), [SP$AltStokToplamlariniHesaplaWithSiparis](../prosedurler/SP$AltStokToplamlariniHesaplaWithSiparis.md), [SP$AltStokToplamlariniHesaplaWithSiparis2](../prosedurler/SP$AltStokToplamlariniHesaplaWithSiparis2.md), [View_AltStokToplamlari](../viewler/View_AltStokToplamlari.md), [__AltStokMevcutlariniGetir](../fonksiyonlar/__AltStokMevcutlariniGetir.md), [__AltStokMiktarHesapla](../prosedurler/__AltStokMiktarHesapla.md), [__BarkodAltStokEslesmesiKontrol](../prosedurler/__BarkodAltStokEslesmesiKontrol.md), [__HbExcelYapisiOlustur](../prosedurler/__HbExcelYapisiOlustur.md), [__ProductSizeOptionsValues](../viewler/__ProductSizeOptionsValues.md), [__ProductSizes](../viewler/__ProductSizes.md), [__TICIMAXALTSTOK](../viewler/__TICIMAXALTSTOK.md), [__TrendyolBarkodUret](../prosedurler/__TrendyolBarkodUret.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_ALTSTOKBOYUT1 | CLUSTERED | ✓ | ✓ | AltStokBoyut1_ID |  |
| PK__ALTSTOKBOYUT1 | CLUSTERED | ✓ | ✓ | AltStokBoyut1_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "AltStokBoyut1_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 601 | min `6` · max `26574` |
    | Sip·V1 | 100.0% | 2 | min `1` · max `2` |

??? abstract "AltStokSablonu_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 531 | min `4` · max `26504` |
    | Sip·V1 | 100.0% | 1 | min `1` · max `1` |

??? abstract "Tanim"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 55 | `Beden` (344); `BEDEN` (109); `Renk` (20); `Pembe` (7); `MAVİ` (7); `Numara` (6); `BEYAZ` (6); `PEMBE` (6) |
    | Sip·V1 | 100.0% | 2 | `Pembe` (1); `Kırmızı` (1) |

??? abstract "Aciklama"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 0.7% | 4 | `Renk_G_E_S` (1); `11` (1); `31-35` (1); `1` (1) |

??? abstract "Upt_Flg"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `1` (601) |
    | Sip·V1 | 100.0% | 1 | `1` (2) |

??? abstract "Inactive"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 4.3% | 1 | `1` (26) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 601 | 2026-10-20 07:36:04 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:03:36 |
| Sip·V1 | siparis | 2 | 2026-10-13 12:28:51 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:29:57 |
| Mezb·V3 | mezbaha | 0 | 2026-10-13 12:31:09 |
| Topt·V8 | toptan | 0 | 2026-10-13 12:32:25 |
| eTic·Adım | eticaret | 0 | 2026-10-17 12:38:07 |
| eTic·DBMob | eticaret | 0 | 2026-08-24 14:51:53 |
| Ürt·Elitra | uretim | 0 | 2026-09-22 10:06:06 |
| Ürt·Zelmira | uretim | 0 | 2026-03-30 09:30:21 |
| Ürt·Brango | uretim | 0 | 2026-11-11 10:37:22 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/ALTSTOKBOYUT1.md`</small>

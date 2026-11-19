# BIRIMTANIM

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Birim seti başlığı (ör. 'Adet', 'Kg', 'Koli-Adet') — bir stoğun kullanabileceği birimlerin grubu; birimler ve çarpanları BIRIMTANIMDT'de.

## Açıklama

STOKKART.BirimTanim_FID ile bağlanır. Set özeti: `FN$BirimSeti`, `FN$BirimSetiOzeti`; stoğun birimleri: `FN$StokBirimGetir(@stok)`, `View_STOKBIRIMLERI`.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `BirimTanim_ID` 🔑 identity | int |  |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 2 | `BirimTanimKodu` | varchar(10) | ✓ | Set kodu. | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 3 | `BirimTanimAdi` | varchar(30) | ✓ | Set adı. | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 4 | `Upt_Flg` | smallint | ✓ |  | **88.9** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **53.3** | 33.3 | **100.0** | 8.3 | 43.5 |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

—

**Bu tabloya referans veren tablolar (16):**

- [AVANTAJLIURUN](../tablolar/AVANTAJLIURUN.md).`Alinan_BirimTanim_FID`
- [AVANTAJLIURUN](../tablolar/AVANTAJLIURUN.md).`Verilen_BirimTanim_FID`
- [BIRIMTANIMDT](../tablolar/BIRIMTANIMDT.md).`BirimTanim_FID`
- [EFAKTARAYAR](../tablolar/EFAKTARAYAR.md).`BirimTanim_FID`
- [EFATURADT](../tablolar/EFATURADT.md).`BirimTanim_FID`
- [FIYAT](../tablolar/FIYAT.md).`BirimTanim_FID`
- [FIYAT_DEL](../tablolar/FIYAT_DEL.md).`BirimTanim_FID`
- [FIYAT_UPT](../tablolar/FIYAT_UPT.md).`BirimTanim_FID`
- [HEDIYEURUN](../tablolar/HEDIYEURUN.md).`Alinan_BirimTanim_FID`
- [HEDIYEURUN](../tablolar/HEDIYEURUN.md).`Verilen_BirimTanim_FID`
- [rpr_ALTSTOKTOPLAMLARI2](../tablolar/rpr_ALTSTOKTOPLAMLARI2.md).`BirimTanim_FID`
- [rpr_ALTSTOKTOPLAMLARIWITHSIPARIS2](../tablolar/rpr_ALTSTOKTOPLAMLARIWITHSIPARIS2.md).`BirimTanim_FID`
- [SECENEK](../tablolar/SECENEK.md).`VarsayilanBirimTanim_FID`
- [STOKKART](../tablolar/STOKKART.md).`BirimTanim_FID`
- [TAKIMURUN](../tablolar/TAKIMURUN.md).`BirimTanim_FID`
- [YENIFIYAT](../tablolar/YENIFIYAT.md).`BirimTanim_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["AVANTAJLIURUN"] -->|Verilen_BirimTanim_FID| n1["BIRIMTANIM"]
    n0["AVANTAJLIURUN"] -->|Alinan_BirimTanim_FID| n1["BIRIMTANIM"]
    n2["BIRIMTANIMDT"] -->|BirimTanim_FID| n1["BIRIMTANIM"]
    n3["EFAKTARAYAR"] -->|BirimTanim_FID| n1["BIRIMTANIM"]
    n4["EFATURADT"] -->|BirimTanim_FID| n1["BIRIMTANIM"]
    n5["FIYAT"] -->|BirimTanim_FID| n1["BIRIMTANIM"]
    n6["FIYAT_DEL"] -->|BirimTanim_FID| n1["BIRIMTANIM"]
    n7["FIYAT_UPT"] -->|BirimTanim_FID| n1["BIRIMTANIM"]
    n8["HEDIYEURUN"] -->|Verilen_BirimTanim_FID| n1["BIRIMTANIM"]
    n8["HEDIYEURUN"] -->|Alinan_BirimTanim_FID| n1["BIRIMTANIM"]
    n9["rpr_ALTSTOKTOPLAMLARI2"] -->|BirimTanim_FID| n1["BIRIMTANIM"]
    n10["rpr_ALTSTOKTOPLAMLARIWITHSIPARIS2"] -->|BirimTanim_FID| n1["BIRIMTANIM"]
    n11["SECENEK"] -->|VarsayilanBirimTanim_FID| n1["BIRIMTANIM"]
    n12["STOKKART"] -->|BirimTanim_FID| n1["BIRIMTANIM"]
    n13["TAKIMURUN"] -->|BirimTanim_FID| n1["BIRIMTANIM"]
    n14["YENIFIYAT"] -->|BirimTanim_FID| n1["BIRIMTANIM"]
    style n1 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (5):** [FN$BirimSetiOzeti](../fonksiyonlar/FN$BirimSetiOzeti.md), [FN$StokBirimGetir](../fonksiyonlar/FN$StokBirimGetir.md), [SP$AltStokToplamlariniHesapla2](../prosedurler/SP$AltStokToplamlariniHesapla2.md), [SP$AltStokToplamlariniHesaplaWithSiparis2](../prosedurler/SP$AltStokToplamlariniHesaplaWithSiparis2.md), [__ProductUnits_FytBrmLst](../viewler/__ProductUnits_FytBrmLst.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_BIRIMTANIM | CLUSTERED | ✓ | ✓ | BirimTanim_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "BirimTanim_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 9 | min `1` · max `9` |
    | Rest·Altın | 100.0% | 2 | min `1` · max `2` |
    | Sip·V1 | 100.0% | 4 | min `1` · max `4` |
    | Rest·V2 | 100.0% | 2 | min `1` · max `2` |
    | Mezb·V3 | 100.0% | 3 | min `1` · max `3` |
    | Topt·V8 | 100.0% | 7 | min `1` · max `8` |
    | eTic·Adım | 100.0% | 15 | min `1` · max `20` |
    | eTic·DBMob | 100.0% | 6 | min `1` · max `7` |
    | Ürt·Elitra | 100.0% | 11 | min `1` · max `14` |
    | Ürt·Zelmira | 100.0% | 12 | min `1` · max `12` |
    | Ürt·Brango | 100.0% | 23 | min `1` · max `1021` |

??? abstract "BirimTanimKodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 9 | `09` (1); `01` (1); `2'li` (1); `5` (1); `4` (1); `3` (1); `2` (1); `1` (1) |
    | Rest·Altın | 100.0% | 2 | `02` (1); `01` (1) |
    | Sip·V1 | 100.0% | 4 | `KG` (1); `PALET` (1); `2` (1); `01` (1) |
    | Rest·V2 | 100.0% | 2 | `02` (1); `01` (1) |
    | Mezb·V3 | 100.0% | 3 | `03` (1); `test` (1); `Kg` (1) |
    | Topt·V8 | 100.0% | 7 | `07` (1); `06` (1); `05` (1); `04` (1); `03` (1); `02` (1); `01` (1) |
    | eTic·Adım | 100.0% | 15 | `153` (1); `16` (1); `santimetre` (1); `15` (1); `13` (1); `11` (1); `10` (1); `9` (1) |
    | eTic·DBMob | 100.0% | 6 | `6` (1); `5` (1); `4` (1); `3` (1); `2` (1); `01` (1) |
    | Ürt·Elitra | 100.0% | 11 | `BLOK` (1); `Bobin` (1); `TNK` (1); `PKT` (1); `TOP` (1); `KOLİ` (1); `MT` (1); `TAKIM` (1) |
    | Ürt·Zelmira | 100.0% | 12 | `11` (1); `10` (1); `9` (1); `8` (1); `7` (1); `6` (1); `5` (1); `4` (1) |
    | Ürt·Brango | 100.0% | 23 | `23` (1); `22` (1); `21` (1); `20` (1); `19` (1); `18` (1); `17` (1); `16` (1) |

??? abstract "BirimTanimAdi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 9 | `KG` (1); `ADET(UNIT)` (1); `2'li` (1); `PAKET-1` (1); `TAKIM` (1); `Paket` (1); `ÇİFT` (1); `Birim Set - 1` (1) |
    | Rest·Altın | 100.0% | 2 | `Kg` (1); `Adet` (1) |
    | Sip·V1 | 100.0% | 4 | `KG` (1); `PALET` (1); `KOLİ` (1); `ADET` (1) |
    | Rest·V2 | 100.0% | 2 | `Kg` (1); `Adet` (1) |
    | Mezb·V3 | 100.0% | 3 | `Adet` (1); `test` (1); `Kg` (1) |
    | Topt·V8 | 100.0% | 7 | `PCS` (1); `PIECE` (1); `Mt` (1); `M2` (1); `Lt` (1); `Kg` (1); `Adet` (1) |
    | eTic·Adım | 100.0% | 15 | `PAKET` (1); `YOL` (1); `santimetre` (1); `KOLİ` (1); `EA` (1); `METRE KÜP` (1); `METRE KARE` (1); `KİLOGRAM` (1) |
    | eTic·DBMob | 100.0% | 6 | `Paket` (1); `AD` (1); `KİLOWATT SAAT` (1); `EA` (1); `ADET(UNIT)` (1); `ADET` (1) |
    | Ürt·Elitra | 100.0% | 11 | `BLOK` (1); `Bobin` (1); `TNK` (1); `PKT` (1); `TOP` (1); `KOLİ` (1); `MT` (1); `TAKIM` (1) |
    | Ürt·Zelmira | 100.0% | 12 | `Birim Set - 11` (1); `Birim Set - 10` (1); `Birim Set - 9` (1); `Birim Set - 8` (1); `Birim Set - 7` (1); `Birim Set - 6` (1); `Birim Set - 5` (1); `Birim Set - 4` (1) |
    | Ürt·Brango | 100.0% | 23 | `28` (1); `LİTRE` (1); `TK` (1); `KOLİ` (1); `METRE KÜP` (1); `METRE KARE` (1); `11` (1); `NMP` (1) |

??? abstract "Upt_Flg"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 88.9% | 2 | `1` (6); `2` (2) |
    | Rest·Altın | 100.0% | 1 | `1` (2) |
    | Sip·V1 | 100.0% | 1 | `1` (4) |
    | Rest·V2 | 100.0% | 1 | `1` (2) |
    | Mezb·V3 | 100.0% | 1 | `1` (3) |
    | Topt·V8 | 100.0% | 1 | `1` (7) |
    | eTic·Adım | 53.3% | 1 | `1` (8) |
    | eTic·DBMob | 33.3% | 1 | `1` (2) |
    | Ürt·Elitra | 100.0% | 2 | `2` (6); `1` (5) |
    | Ürt·Zelmira | 8.3% | 1 | `1` (1) |
    | Ürt·Brango | 43.5% | 1 | `1` (10) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 9 | 2026-10-20 07:36:02 |
| Rest·Altın | restoran | 2 | 2026-11-04 17:03:37 |
| Sip·V1 | siparis | 4 | 2026-10-13 12:28:50 |
| Rest·V2 | restoran | 2 | 2026-10-13 12:29:56 |
| Mezb·V3 | mezbaha | 3 | 2026-10-13 12:31:08 |
| Topt·V8 | toptan | 7 | 2026-10-13 12:32:24 |
| eTic·Adım | eticaret | 15 | 2026-10-17 12:38:00 |
| eTic·DBMob | eticaret | 6 | 2026-08-24 14:51:45 |
| Ürt·Elitra | uretim | 11 | 2026-09-22 10:05:42 |
| Ürt·Zelmira | uretim | 12 | 2026-03-30 09:30:20 |
| Ürt·Brango | uretim | 23 | 2026-11-11 10:37:22 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/BIRIMTANIM.md`</small>

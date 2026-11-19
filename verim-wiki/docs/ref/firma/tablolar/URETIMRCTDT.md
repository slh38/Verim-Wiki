# URETIMRCTDT

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

> Çekirdek reçete satırları. Yalnız Elitra'da 334 satır.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `UretimRctDT_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  | **100.0** |  |  |
| 2 | `UretimRct_FID` | int | ✓ | → [URETIMRCT](../tablolar/URETIMRCT.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  | **100.0** |  |  |
| 3 | `UretimRct_FID2` | int | ✓ | → [URETIMRCT](../tablolar/URETIMRCT.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  | · |  |  |
| 4 | `Depolar_FID` | int | ✓ | → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  | · |  |  |
| 5 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  | **100.0** |  |  |
| 6 | `IndMasHiz_FID` | int | ✓ | → [INDMASHIZ](../tablolar/INDMASHIZ.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  | · |  |  |
| 7 | `SATIRTURU` | varchar(10) | ✓ |  |  |  |  |  |  |  |  |  | **100.0** |  |  |
| 8 | `MIKTARI` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  | **100.0** |  |  |
| 9 | `TOPLAMFIYAT` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  | · |  |  |
| 10 | `HAMSTOKKODU` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  | **100.0** |  |  |
| 11 | `HAMSTOKADI` | varchar(100) | ✓ |  |  |  |  |  |  |  |  |  | **100.0** |  |  |
| 12 | `BIRIMI` | varchar(10) | ✓ |  |  |  |  |  |  |  |  |  | **100.0** |  |  |
| 13 | `BIRIMFIYAT` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  | · |  |  |
| 14 | `DVZBIRIMFIYAT` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  | · |  |  |
| 15 | `KDV` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  | **84.4** |  |  |
| 16 | `KDVTL` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  | · |  |  |
| 17 | `BIRIMFIREMIKTARI` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  | · |  |  |
| 18 | `REFCARP` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  | **100.0** |  |  |
| 19 | `REFBIRIMI` | varchar(10) | ✓ |  |  |  |  |  |  |  |  |  | **99.7** |  |  |
| 20 | `PARABIRIMI` | varchar(5) | ✓ |  |  |  |  |  |  |  |  |  | **100.0** |  |  |
| 21 | `STOKDOVIZI` | varchar(5) | ✓ |  |  |  |  |  |  |  |  |  | **100.0** |  |  |
| 22 | `TMP_Serino` | int | ✓ |  |  |  |  |  |  |  |  |  | · |  |  |
| 23 | `DetaySatir` | varchar(1) | ✓ |  |  |  |  |  |  |  |  |  | · |  |  |
| 24 | `URETIMCARPANI` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  | **100.0** |  |  |
| 25 | `MIKTARTIPI` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  | · |  |  |
| 26 | `ACIKLAMA` | varchar(100) | ✓ |  |  |  |  |  |  |  |  |  | · |  |  |
| 27 | `ORAN` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  | · |  |  |
| 28 | `Inisiyatif` | bit | ✓ |  |  |  |  |  |  |  |  |  | · |  |  |
| 29 | `TOLERANS` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  | · |  |  |
| 30 | `SATIR` | varchar(8) | ✓ |  |  |  |  |  |  |  |  |  | **100.0** |  |  |
| 31 | `BARKOD` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  | · |  |  |
| 32 | `OZELKOD` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  | · |  |  |
| 33 | `FireYansit` | bit | ✓ |  |  |  |  |  |  |  |  |  | · |  |  |
| 34 | `DVZBIRIMFIYAT1` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  | · |  |  |
| 35 | `HarcananMiktar` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  | · |  |  |
| 36 | `ReferansMiktar` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  | · |  |  |
| 37 | `MaliyetDurum` | int | ✓ |  |  |  |  |  |  |  |  |  | · |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `UretimRct_FID` → [URETIMRCT](../tablolar/URETIMRCT.md) _(SQL kodundan)_
- `UretimRct_FID2` → [URETIMRCT](../tablolar/URETIMRCT.md) _(ad kuralından tahmin)_
- `Depolar_FID` → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_
- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_
- `IndMasHiz_FID` → [INDMASHIZ](../tablolar/INDMASHIZ.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (3):**

- [ALTSTOKRECETE](../tablolar/ALTSTOKRECETE.md).`UretimRctDT_FID`
- [URETIMRCTDTDT](../tablolar/URETIMRCTDTDT.md).`UretimRctDT_FID`
- [__URETIMRCTDTDT](../tablolar/__URETIMRCTDTDT.md).`UretimRctDT_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["URETIMRCTDT"] -->|UretimRct_FID| n1["URETIMRCT"]
    n0["URETIMRCTDT"] -->|UretimRct_FID2| n1["URETIMRCT"]
    n0["URETIMRCTDT"] -->|Depolar_FID| n2["DEPOLAR"]
    n0["URETIMRCTDT"] -->|StokKart_FID| n3["STOKKART"]
    n0["URETIMRCTDT"] -->|IndMasHiz_FID| n4["INDMASHIZ"]
    n5["__URETIMRCTDTDT"] -->|UretimRctDT_FID| n0["URETIMRCTDT"]
    n6["ALTSTOKRECETE"] -->|UretimRctDT_FID| n0["URETIMRCTDT"]
    n7["URETIMRCTDTDT"] -->|UretimRctDT_FID| n0["URETIMRCTDT"]
    style n0 fill:#f9d71c,color:#000
    ```

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [TGR_URETIMRCTDT_InsteadOf_Delete](../triggerlar/TGR_URETIMRCTDT_InsteadOf_Delete.md) | DELETE | ✓ |

## Bu tabloyu kullanan nesneler

**Yazanlar (5):** [SP$BakimDigerKartKoduUpdateTek](../prosedurler/SP$BakimDigerKartKoduUpdateTek.md), [SP$BakimStokKoduUpdateTek](../prosedurler/SP$BakimStokKoduUpdateTek.md), [SP$StokKoduVeyaAdiDegistir](../prosedurler/SP$StokKoduVeyaAdiDegistir.md), [TGR_URETIMRCTDT_InsteadOf_Delete](../triggerlar/TGR_URETIMRCTDT_InsteadOf_Delete.md), [TGR_UretimRct_InsteadOf_Delete](../triggerlar/TGR_UretimRct_InsteadOf_Delete.md)

**Okuyanlar (5):** [FN$AltReceteListesi](../fonksiyonlar/FN$AltReceteListesi.md), [FN$UretimAltReceteler](../fonksiyonlar/FN$UretimAltReceteler.md), [TGR_ALTSTOKRECETE_After_Insert](../triggerlar/TGR_ALTSTOKRECETE_After_Insert.md), [View_Siparis_UretimRecete](../viewler/View_Siparis_UretimRecete.md), [__StokSil](../prosedurler/__StokSil.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_URETIMRCTDT | CLUSTERED | ✓ | ✓ | UretimRctDT_ID |  |
| PK_URETIMRCTDT_UretimRct_FID | NONCLUSTERED |  |  | UretimRct_FID |  |
| primary key | NONCLUSTERED |  | ✓ | UretimRctDT_ID |  |
| PK__HAMLIST__8A62CFB30C85DE4D | CLUSTERED | ✓ | ✓ | UretimRctDT_ID |  |
| PK__URETIMRCTDT | CLUSTERED | ✓ | ✓ | UretimRctDT_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "UretimRctDT_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 100.0% | 334 | min `4` · max `365` |

??? abstract "UretimRct_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 100.0% | 308 | min `3` · max `313` |

??? abstract "StokKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 100.0% | 44 | min `1` · max `1282` |

??? abstract "SATIRTURU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 100.0% | 1 | `Stok` (334) |

??? abstract "MIKTARI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 100.0% | 9 | `1` (319); `2` (4); `4` (3); `8` (2); `18` (2); `9` (1); `23` (1); `20` (1) |

??? abstract "HAMSTOKKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 100.0% | 44 | `S-000002` (255); `S-000004` (5); `S-000808` (4); `S-000810` (4); `S-000809` (4); `S-000005` (4); `S-000861` (3); `S-001111` (3) |

??? abstract "HAMSTOKADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 100.0% | 46 | `SÜNGER 14 DNS STD` (255); `SÜNGER 18 DNS STD` (5); `SÜNGER 14 DNS STD 240*140*1,5` (4); `SÜNGER 14 DNS STD 240*140*0,8` (4); `SÜNGER 14 DNS STD 120*60*0,8` (4); `SÜNGER 22 DNS SERT` (4); `SÜNGER 18 DNS STD 105*55*7` (3); `SÜNGER 28 DNS SOFT 100*182*12` (3) |

??? abstract "BIRIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 100.0% | 7 | `M3` (306); `ADET` (17); `MT` (6); `KG` (2); `METRE` (1); `TAKIM` (1); `AD` (1) |

??? abstract "KDV"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 84.4% | 1 | `18` (282) |

??? abstract "REFCARP"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 100.0% | 2 | `1` (333); `0.0576` (1) |

??? abstract "REFBIRIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 99.7% | 5 | `M3` (308); `ADET` (16); `MT` (6); `KG` (2); `AD` (1) |

??? abstract "PARABIRIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 100.0% | 2 | `TL` (333); `$` (1) |

??? abstract "STOKDOVIZI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 100.0% | 1 | `TL` (334) |

??? abstract "URETIMCARPANI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 100.0% | 1 | `1` (334) |

??? abstract "SATIR"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 100.0% | 7 | `0-00001` (307); `0-00002` (12); `0-00003` (6); `0-00004` (5); `0-00005` (2); `0-00007` (1); `0-00006` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:34:53 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:03:15 |
| Sip·V1 | siparis | 0 | 2026-10-13 12:28:45 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:29:52 |
| Mezb·V3 | mezbaha | 0 | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | 0 | 2026-10-13 12:32:18 |
| eTic·Adım | eticaret | 0 | 2026-10-17 12:37:52 |
| eTic·DBMob | eticaret | 0 | 2026-03-11 14:56:01 |
| Ürt·Elitra | uretim | 334 | 2026-02-18 16:48:07 |
| Ürt·Zelmira | uretim | 0 | 2026-03-30 09:30:09 |
| Ürt·Brango | uretim | 0 | 2026-11-11 10:37:03 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/URETIMRCTDT.md`</small>

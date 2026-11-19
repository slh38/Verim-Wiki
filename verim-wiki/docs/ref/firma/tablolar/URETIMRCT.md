# URETIMRCT

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

> Çekirdek üretim reçetesi. Yalnız Elitra'da 308 satır (eski kullanım); asıl reçeteler 🟧 __URETIMRCT'de.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `UretimRct_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  | **100.0** |  |  |
| 2 | `RCTKODU` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  | **100.0** |  |  |
| 3 | `RCTADI` | varchar(100) | ✓ |  |  |  |  |  |  |  |  |  | **100.0** |  |  |
| 4 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  | **100.0** |  |  |
| 5 | `ANAMAMULKODU` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  | **100.0** |  |  |
| 6 | `MAMULBARKODU` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  | · |  |  |
| 7 | `ANAMAMULADI` | varchar(100) | ✓ |  |  |  |  |  |  |  |  |  | **100.0** |  |  |
| 8 | `OZELKOD` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  | · |  |  |
| 9 | `ACIKLAMA` | varchar(100) | ✓ |  |  |  |  |  |  |  |  |  | · |  |  |
| 10 | `MIKTAR` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  | **100.0** |  |  |
| 11 | `BIRIMI` | varchar(10) | ✓ |  |  |  |  |  |  |  |  |  | **99.0** |  |  |
| 12 | `KDVDAHIL` | varchar(10) | ✓ |  |  |  |  |  |  |  |  |  | · |  |  |
| 13 | `TOPLAM` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  | · |  |  |
| 14 | `KDV` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  | · |  |  |
| 15 | `NETTUTAR` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  | · |  |  |
| 16 | `TOPLAMMIKTAR` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  | **100.0** |  |  |
| 17 | `MASRAF` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  | · |  |  |
| 18 | `Depolar_FID` | int | ✓ | → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  | **100.0** |  |  |
| 19 | `FIREMIKTARI` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  | · |  |  |
| 20 | `CARPANFIRESI` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  | · |  |  |
| 21 | `FIREYUVARLA` | bit | ✓ |  |  |  |  |  |  |  |  |  | · |  |  |
| 22 | `EN` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  | 0.3 |  |  |
| 23 | `BOY` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  | 0.3 |  |  |
| 24 | `YUKSEKLIK` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  | 0.3 |  |  |
| 25 | `AGIRLIK` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  | · |  |  |
| 26 | `N_MAMUL` | bit | ✓ |  |  |  |  |  |  |  |  |  | · |  |  |
| 27 | `PARABIRIMI` | varchar(5) | ✓ |  |  |  |  |  |  |  |  |  | **100.0** |  |  |
| 28 | `KdvDurumKodu` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  | **100.0** |  |  |
| 29 | `OzelKod_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  | · |  |  |
| 30 | `ONAY` | varchar(1) | ✓ |  |  |  |  |  |  |  |  |  | · |  |  |
| 31 | `UretimSureci_FID` | int | ✓ | → [URETIMSURECI](../tablolar/URETIMSURECI.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  | 0.6 |  |  |
| 32 | `ISLEMKODU` | varchar(25) | ✓ |  |  |  |  |  |  |  |  |  | · |  |  |
| 33 | `DurumKodu` | varchar(25) | ✓ |  |  |  |  |  |  |  |  |  | **100.0** |  |  |
| 34 | `REFCARPAN` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  | **99.0** |  |  |
| 35 | `SECIM` | bit | ✓ |  |  |  |  |  |  |  |  |  | · |  |  |
| 36 | `Adet` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  | · |  |  |
| 37 | `SureSaat` | int | ✓ |  |  |  |  |  |  |  |  |  | · |  |  |
| 38 | `SureDakika` | int | ✓ |  |  |  |  |  |  |  |  |  | · |  |  |
| 39 | `SureSaniye` | int | ✓ |  |  |  |  |  |  |  |  |  | · |  |  |
| 40 | `Talimatlar` | text | ✓ |  |  |  |  |  |  |  |  |  | · |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_
- `Depolar_FID` → [DEPOLAR](../tablolar/DEPOLAR.md) _(ad kuralından tahmin)_
- `OzelKod_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `UretimSureci_FID` → [URETIMSURECI](../tablolar/URETIMSURECI.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (18):**

- [ALTSTOKRECETE](../tablolar/ALTSTOKRECETE.md).`UretimRct_FID`
- [ASAMARCT](../tablolar/ASAMARCT.md).`UretimRct_FID`
- [URETIM](../tablolar/URETIM.md).`UretimRct_FID`
- [URETIMDT](../tablolar/URETIMDT.md).`UretimRct_FID`
- [URETIMPLAN](../tablolar/URETIMPLAN.md).`UretimRct_FID`
- [URETIMPLANDT](../tablolar/URETIMPLANDT.md).`UretimRct_FID`
- [URETIMRCTDT](../tablolar/URETIMRCTDT.md).`UretimRct_FID`
- [URETIMRCTDT](../tablolar/URETIMRCTDT.md).`UretimRct_FID2`
- [URETIMRCTDTDT](../tablolar/URETIMRCTDTDT.md).`UretimRct_FID`
- [URETIMRCTMAMUL](../tablolar/URETIMRCTMAMUL.md).`UretimRct_FID`
- [URETIMRCTSURECLER](../tablolar/URETIMRCTSURECLER.md).`UretimRct_FID`
- [__ASAMAURTRCT](../tablolar/__ASAMAURTRCT.md).`UretimRct_FID`
- [__URETIM](../tablolar/__URETIM.md).`UretimRct_FID`
- [__URETIMDT](../tablolar/__URETIMDT.md).`UretimRct_FID`
- [__URETIMRCTDT](../tablolar/__URETIMRCTDT.md).`UretimRct_FID`
- [__URETIMRCTDT](../tablolar/__URETIMRCTDT.md).`UretimRct_FID2`
- [__URETIMRCTDTDT](../tablolar/__URETIMRCTDTDT.md).`UretimRct_FID`
- [__URETIMRCTSURECLER](../tablolar/__URETIMRCTSURECLER.md).`UretimRct_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["URETIMRCT"] -->|StokKart_FID| n1["STOKKART"]
    n0["URETIMRCT"] -->|Depolar_FID| n2["DEPOLAR"]
    n0["URETIMRCT"] -->|OzelKod_FID| n3["OZELLIST"]
    n0["URETIMRCT"] -->|UretimSureci_FID| n4["URETIMSURECI"]
    n5["__ASAMAURTRCT"] -->|UretimRct_FID| n0["URETIMRCT"]
    n6["__URETIM"] -->|UretimRct_FID| n0["URETIMRCT"]
    n7["__URETIMDT"] -->|UretimRct_FID| n0["URETIMRCT"]
    n8["__URETIMRCTDT"] -->|UretimRct_FID| n0["URETIMRCT"]
    n8["__URETIMRCTDT"] -->|UretimRct_FID2| n0["URETIMRCT"]
    n9["__URETIMRCTDTDT"] -->|UretimRct_FID| n0["URETIMRCT"]
    n10["__URETIMRCTSURECLER"] -->|UretimRct_FID| n0["URETIMRCT"]
    n11["ALTSTOKRECETE"] -->|UretimRct_FID| n0["URETIMRCT"]
    n12["ASAMARCT"] -->|UretimRct_FID| n0["URETIMRCT"]
    n13["URETIM"] -->|UretimRct_FID| n0["URETIMRCT"]
    n14["URETIMDT"] -->|UretimRct_FID| n0["URETIMRCT"]
    n15["URETIMPLAN"] -->|UretimRct_FID| n0["URETIMRCT"]
    n16["URETIMPLANDT"] -->|UretimRct_FID| n0["URETIMRCT"]
    n17["URETIMRCTDT"] -->|UretimRct_FID| n0["URETIMRCT"]
    n17["URETIMRCTDT"] -->|UretimRct_FID2| n0["URETIMRCT"]
    n18["URETIMRCTDTDT"] -->|UretimRct_FID| n0["URETIMRCT"]
    n19["URETIMRCTMAMUL"] -->|UretimRct_FID| n0["URETIMRCT"]
    n20["URETIMRCTSURECLER"] -->|UretimRct_FID| n0["URETIMRCT"]
    style n0 fill:#f9d71c,color:#000
    ```

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [TGR_UretimRct_InsteadOf_Delete](../triggerlar/TGR_UretimRct_InsteadOf_Delete.md) | DELETE | ✓ |

## Bu tabloyu kullanan nesneler

**Yazanlar (3):** [SP$BakimStokKoduUpdateTek](../prosedurler/SP$BakimStokKoduUpdateTek.md), [SP$StokKoduVeyaAdiDegistir](../prosedurler/SP$StokKoduVeyaAdiDegistir.md), [TGR_UretimRct_InsteadOf_Delete](../triggerlar/TGR_UretimRct_InsteadOf_Delete.md)

**Okuyanlar (5):** [FN$AltReceteListesi](../fonksiyonlar/FN$AltReceteListesi.md), [FN$UretimAltReceteler](../fonksiyonlar/FN$UretimAltReceteler.md), [View_Siparis_UretimRecete](../viewler/View_Siparis_UretimRecete.md), [View_URETIMRCT](../viewler/View_URETIMRCT.md), [__StokSil](../prosedurler/__StokSil.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_URETIMRCT | CLUSTERED | ✓ | ✓ | UretimRct_ID |  |
| primary key | NONCLUSTERED |  | ✓ | UretimRct_ID |  |
| PK__URETRCT__8A62CFB34959E263 | CLUSTERED | ✓ | ✓ | UretimRct_ID |  |
| PK__URETIMRCT | CLUSTERED | ✓ | ✓ | UretimRct_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "UretimRct_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 100.0% | 308 | min `3` · max `313` |

??? abstract "RCTKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 100.0% | 308 | `00312` (1); `00311` (1); `00310` (1); `00309` (1); `00308` (1); `00307` (1); `00306` (1); `00305` (1) |

??? abstract "RCTADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 100.0% | 308 | `Adonis Sofa 160 cm` (1); `Nepal Kanepex` (1); `Viyana Köşe Takımı (3+2+Köşe)` (1); `Viyana Koltuk (33BB)s` (1); `Sofya Koltuk (33BB)` (1); `Roma Koltuk (33BB)` (1); `Platin Koltuk (33BB)` (1); `Polo Kanepe 3'lü` (1) |

??? abstract "StokKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 100.0% | 290 | min `12` · max `1466` |

??? abstract "ANAMAMULKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 100.0% | 291 | `S-000602` (3); `S-001170` (3); `S-001238` (3); `S-001038` (2); `S-000606` (2); `S-001102` (2); `S-001104` (2); `S-001101` (2) |

??? abstract "ANAMAMULADI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 100.0% | 300 | `D.LİZBON KOLTUK 3 LÜ` (3); `Nepal Kanepe` (2); `Viyana Koltuk (33BB)` (2); `Lidya Kanepe 3'lü` (2); `Eylül Kanepe` (2); `Kırlent` (2); `Dora Delüks Takımı` (2); `Adonis Sofa 160 cm` (1) |

??? abstract "MIKTAR"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 100.0% | 1 | `1` (308) |

??? abstract "BIRIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 99.0% | 6 | `ADET` (190); `TAKIM` (106); `MT` (3); `Adet` (2); `Takım` (2); `takım` (2) |

??? abstract "TOPLAMMIKTAR"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 100.0% | 9 | `1` (296); `4` (3); `2` (3); `46` (1); `14` (1); `24` (1); `23` (1); `22` (1) |

??? abstract "Depolar_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 100.0% | 1 | min `1` · max `1` |

??? abstract "EN"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 0.3% | 1 | `108` (1) |

??? abstract "BOY"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 0.3% | 1 | `4.7` (1) |

??? abstract "YUKSEKLIK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 0.3% | 1 | `176` (1) |

??? abstract "PARABIRIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 100.0% | 2 | `TL` (307); `$` (1) |

??? abstract "KdvDurumKodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 100.0% | 1 | `Kdv_Haric` (308) |

??? abstract "UretimSureci_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 0.6% | 1 | min `1` · max `1` |

??? abstract "DurumKodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 100.0% | 1 | `Aktif` (308) |

??? abstract "REFCARPAN"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 99.0% | 1 | `1` (305) |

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
| eTic·DBMob | eticaret | 0 | 2026-03-11 14:56:03 |
| Ürt·Elitra | uretim | 308 | 2026-01-05 08:08:30 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:06:33 |
| Ürt·Brango | uretim | 0 | 2026-11-11 10:37:03 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/URETIMRCT.md`</small>

# DEKONTFISI_DEL

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Log / Silinen / Gölge Tablolar](../moduller/log.md) · **Belge durumu:** ✏️ taslak

> Silinen toplu dekont fişi başlıkları arşivi.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `DekontFisi_ID` | int |  |  |  | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 2 | `ISLEMTIPI` | varchar(20) | ✓ |  |  | · | · |  | · | · | · |  | · | · | · |
| 3 | `SERINO` | varchar(20) | ✓ |  |  | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 4 | `TARIH` | datetime | ✓ |  |  | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 5 | `BELGENO` | varchar(10) | ✓ |  |  | · | · |  | · | · | · |  | · | · | · |
| 6 | `OZELKOD` | varchar(20) | ✓ |  |  | · | · |  | · | · | · |  | · | · | · |
| 7 | `BORC` | decimal(18,6) | ✓ |  |  | **100.0** | **91.3** |  | **93.3** | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 8 | `ALACAK` | decimal(18,6) | ✓ |  |  | **100.0** | **91.3** |  | **93.3** | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 9 | `PARABIRIMI` | varchar(5) | ✓ |  |  | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 10 | `ISLEMKURU` | decimal(18,6) | ✓ |  |  | · | · |  | · | · | · |  | · | · | · |
| 11 | `SATIRTUTARI` | decimal(18,6) | ✓ |  |  | · | · |  | · | · | · |  | · | · | · |
| 12 | `SATIRACIKLAMASI` | varchar(100) | ✓ |  |  | · | · |  | · | · | · |  | · | · | · |
| 13 | `ACIKLAMA` | varchar(100) | ✓ |  |  | · | · |  | 6.7 | · | · |  | · | · | **100.0** |
| 14 | `ISLEMKODU` | varchar(25) | ✓ |  |  | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |  | **100.0** | **100.0** | **100.0** |
| 15 | `Plasiyer_FID` | int | ✓ | → [PLASIYER](../tablolar/PLASIYER.md) _(SQL kodundan)_ |  | · | · |  | · | · | · |  | · | · | · |
| 16 | `SATICIADI` | varchar(30) | ✓ |  |  | · | · |  | · | · | · |  | · | · | · |
| 17 | `OzelKod_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ |  | · | 8.7 |  | · | · | · |  | · | · | · |
| 18 | `CARIDOVIZI` | varchar(5) | ✓ |  |  | · | · |  | · | · | · |  | · | · | · |
| 19 | `CARIKURU` | decimal(18,6) | ✓ |  |  | · | · |  | · | · | · |  | · | · | · |
| 20 | `Sube_FID` | int | ✓ | → [SUBE](../tablolar/SUBE.md) _(ad kuralından tahmin)_ |  | · | · |  | · | · | · |  | · | · | · |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Plasiyer_FID` → [PLASIYER](../tablolar/PLASIYER.md) _(SQL kodundan)_
- `OzelKod_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `Sube_FID` → [SUBE](../tablolar/SUBE.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["DEKONTFISI_DEL"] -->|Plasiyer_FID| n1["PLASIYER"]
    n0["DEKONTFISI_DEL"] -->|OzelKod_FID| n2["OZELLIST"]
    n0["DEKONTFISI_DEL"] -->|Sube_FID| n3["SUBE"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (1):** [TGR_DEKONTFISI_After_Delete](../triggerlar/TGR_DEKONTFISI_After_Delete.md)

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__DEKONTFISI_DEL | CLUSTERED | ✓ | ✓ | DekontFisi_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "DekontFisi_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 1 | min `1` · max `1` |
    | Sip·V1 | 100.0% | 23 | min `15` · max `272` |
    | Mezb·V3 | 100.0% | 15 | min `1` · max `15` |
    | Topt·V8 | 100.0% | 3 | min `1` · max `9` |
    | eTic·Adım | 100.0% | 33 | min `2` · max `1447` |
    | Ürt·Elitra | 100.0% | 5 | min `55` · max `650` |
    | Ürt·Zelmira | 100.0% | 3 | min `22` · max `1287` |
    | Ürt·Brango | 100.0% | 3 | min `33` · max `82` |

??? abstract "SERINO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 1 | `G-AK/00001` (1) |
    | Sip·V1 | 100.0% | 17 | `FİŞ00015` (5); `FİŞ00132` (2); `FİŞ00152` (2); `FİŞ00037` (1); `FİŞ00120` (1); `FİŞ00005` (1); `FİŞ00149` (1); `FİŞ00151` (1) |
    | Mezb·V3 | 100.0% | 2 | `00001` (13); `00002` (2) |
    | Topt·V8 | 100.0% | 2 | `00008` (2); `00001` (1) |
    | eTic·Adım | 100.0% | 32 | `FİS[7 hane]/00450` (2); `FİS[7 hane]/01428` (1); `FİS[7 hane]/01407` (1); `FİS[7 hane]/01307` (1); `FİS[7 hane]/01222` (1); `FİS[7 hane]/01167` (1); `FİS[7 hane]/01066` (1); `FİS[7 hane]/01047` (1) |
    | Ürt·Elitra | 100.0% | 4 | `ELT-013-00/00052` (2); `ELT-013-00/00612` (1); `ELT-013-00/00587` (1); `ELT-013-00/00349` (1) |
    | Ürt·Zelmira | 100.0% | 3 | `00287` (1); `00131` (1); `00022` (1) |
    | Ürt·Brango | 100.0% | 3 | `FİS[7 hane]/00080` (1); `FİS[7 hane]/00073` (1); `FİS[7 hane]/00032` (1) |

??? abstract "TARIH"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 1 | min `2021-03-15T00:00:00` · max `2021-03-15T00:00:00` |
    | Sip·V1 | 100.0% | 15 | min `2025-01-14T00:00:00` · max `2025-04-25T00:00:00` |
    | Mezb·V3 | 100.0% | 1 | min `2026-11-09T00:00:00` · max `2026-11-09T00:00:00` |
    | Topt·V8 | 100.0% | 3 | min `2024-01-04T00:00:00` · max `2024-01-31T00:00:00` |
    | eTic·Adım | 100.0% | 30 | min `2026-01-16T00:00:00` · max `2026-11-02T00:00:00` |
    | Ürt·Elitra | 100.0% | 5 | min `2026-01-24T00:00:00` · max `2026-10-03T00:00:00` |
    | Ürt·Zelmira | 100.0% | 3 | min `2026-01-17T00:00:00` · max `2026-07-17T00:00:00` |
    | Ürt·Brango | 100.0% | 3 | min `2026-04-27T00:00:00` · max `2026-08-25T00:00:00` |

??? abstract "BORC"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 1 | `12.2` (1) |
    | Sip·V1 | 91.3% | 19 | `1000000` (2); `99500` (2); `500000` (1); `361446` (1); `205000` (1); `198842` (1); `43837` (1); `161168` (1) |
    | Mezb·V3 | 93.3% | 4 | `100` (5); `1` (4); `1000` (4); `41` (1) |
    | Topt·V8 | 100.0% | 2 | `5500` (2); `3847.98` (1) |
    | eTic·Adım | 100.0% | 26 | `20000` (4); `15000` (4); `10000` (2); `14000` (1); `75000` (1); `16200` (1); `12000` (1); `11000` (1) |
    | Ürt·Elitra | 100.0% | 5 | `125000` (1); `75000` (1); `349.53` (1); `92000` (1); `100000` (1) |
    | Ürt·Zelmira | 100.0% | 3 | `5800` (1); `48000` (1); `36300` (1) |
    | Ürt·Brango | 100.0% | 3 | `2000000` (1); `81308.36` (1); `120` (1) |

??? abstract "ALACAK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 1 | `12.52` (1) |
    | Sip·V1 | 91.3% | 19 | `1000000` (2); `99500` (2); `500000` (1); `11574` (1); `361446` (1); `205000` (1); `198842` (1); `43837` (1) |
    | Mezb·V3 | 93.3% | 4 | `100` (5); `1` (4); `1000` (4); `41` (1) |
    | Topt·V8 | 100.0% | 2 | `5500` (2); `3847.98` (1) |
    | eTic·Adım | 100.0% | 26 | `20000` (4); `15000` (4); `10000` (2); `14000` (1); `75000` (1); `16200` (1); `12000` (1); `11000` (1) |
    | Ürt·Elitra | 100.0% | 5 | `125000` (1); `75000` (1); `349.53` (1); `92000` (1); `100000` (1) |
    | Ürt·Zelmira | 100.0% | 3 | `5800` (1); `48000` (1); `36300` (1) |
    | Ürt·Brango | 100.0% | 3 | `2000000` (1); `81308.36` (1); `120` (1) |

??? abstract "PARABIRIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 1 | `TL` (1) |
    | Sip·V1 | 100.0% | 1 | `TL` (23) |
    | Mezb·V3 | 100.0% | 1 | `TL` (15) |
    | Topt·V8 | 100.0% | 1 | `TL` (3) |
    | eTic·Adım | 100.0% | 1 | `TL` (33) |
    | Ürt·Elitra | 100.0% | 1 | `TL` (5) |
    | Ürt·Zelmira | 100.0% | 1 | `TL` (3) |
    | Ürt·Brango | 100.0% | 1 | `TL` (3) |

??? abstract "ACIKLAMA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Mezb·V3 | 6.7% | 1 | `ana açıklama` (1) |
    | Ürt·Brango | 100.0% | 3 | `06 ACP 637 PLAKALI BMW MARKALI ARAÇ SATIN ALINDI` (1); `HESAPLAR ARASI VİRMAN` (1); `MACUN MEHMET GÜRYAP ALMIS ÜCRET ÖDEMİŞ` (1) |

??? abstract "ISLEMKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 1 | `CR_AcilisKarti` (1) |
    | Sip·V1 | 100.0% | 3 | `CR_CariVirmanIslemi` (19); `CR_AlacakDekontu` (2); `CR_BorcDekontu` (2) |
    | Mezb·V3 | 100.0% | 1 | `CR_CariVirmanIslemi` (15) |
    | Topt·V8 | 100.0% | 1 | `CR_CariVirmanIslemi` (3) |
    | eTic·Adım | 100.0% | 1 | `CR_CariVirmanIslemi` (33) |
    | Ürt·Elitra | 100.0% | 1 | `CR_CariVirmanIslemi` (5) |
    | Ürt·Zelmira | 100.0% | 1 | `CR_CariVirmanIslemi` (3) |
    | Ürt·Brango | 100.0% | 1 | `CR_CariVirmanIslemi` (3) |

??? abstract "OzelKod_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 8.7% | 1 | min `266` · max `266` |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 08:59:20 |
| Rest·Altın | restoran | 1 | 2020-08-21 13:36:15 |
| Sip·V1 | siparis | 23 | 2025-01-04 15:11:09 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:39:37 |
| Mezb·V3 | mezbaha | 15 | 2026-01-02 11:34:56 |
| Topt·V8 | toptan | 3 | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | 33 | 2026-01-05 23:58:57 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:52:22 |
| Ürt·Elitra | uretim | 5 | 2026-01-05 08:07:38 |
| Ürt·Zelmira | uretim | 3 | 2026-01-05 11:05:30 |
| Ürt·Brango | uretim | 3 | 2026-01-05 10:44:50 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/DEKONTFISI_DEL.md`</small>

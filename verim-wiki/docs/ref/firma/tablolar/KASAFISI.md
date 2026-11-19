# KASAFISI

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Kasa / Banka / Çek-Senet / Dekont / Taksit / POS Tahsilat / Kur](../moduller/finans.md) · **Belge durumu:** ✏️ taslak

> Toplu kasa fişi başlığı (KS_TahsilFisi / KS_OdemeFisi; açıklamalar maaş/prim ödemesi). Yalnız V1'de (47).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `KasaFisi_ID` 🔑 identity | int |  |  |  |  | **100.0** |  |  |  |  |  | **100.0** |  |  |
| 2 | `KasaKart_FID` | int | ✓ | → [KASAKART](../tablolar/KASAKART.md) _(ad kuralından tahmin)_ |  |  | **100.0** |  |  |  |  |  | **100.0** |  |  |
| 3 | `ISLEMTIPI` | varchar(20) | ✓ |  |  |  | · |  |  |  |  |  | · |  |  |
| 4 | `SERINO` | varchar(20) | ✓ |  |  |  | **100.0** |  |  |  |  |  | **100.0** |  |  |
| 5 | `TARIHI` | datetime | ✓ |  |  |  | **100.0** |  |  |  |  |  | **100.0** |  |  |
| 6 | `BELGENO` | varchar(10) | ✓ |  |  |  | · |  |  |  |  |  | · |  |  |
| 7 | `OZELKOD` | varchar(20) | ✓ |  |  |  | · |  |  |  |  |  | · |  |  |
| 8 | `ACIKLAMA` | varchar(50) | ✓ |  |  |  | 6.4 |  |  |  |  |  | 8.3 |  |  |
| 9 | `BORC` | decimal(18,6) | ✓ |  |  |  | 10.6 |  |  |  |  |  | 4.2 |  |  |
| 10 | `ALACAK` | decimal(18,6) | ✓ |  |  |  | **89.4** |  |  |  |  |  | **95.8** |  |  |
| 11 | `ISLEMNO` | int | ✓ |  |  |  | · |  |  |  |  |  | · |  |  |
| 12 | `SAAT` | time | ✓ |  |  |  | **100.0** |  |  |  |  |  | **100.0** |  |  |
| 13 | `PARABIRIMI` | varchar(5) | ✓ |  |  |  | **100.0** |  |  |  |  |  | **100.0** |  |  |
| 14 | `ISLEMKURU` | decimal(18,6) | ✓ |  |  |  | · |  |  |  |  |  | 4.2 |  |  |
| 15 | `MasrafCariKart_FID` | int | ✓ | → [CARIKART](../tablolar/CARIKART.md) _(ad kuralından tahmin)_ |  |  | · |  |  |  |  |  | · |  |  |
| 16 | `MASRAFCARIKODU` | varchar(30) | ✓ |  |  |  | · |  |  |  |  |  | · |  |  |
| 17 | `MASRAFCARIADI` | varchar(75) | ✓ |  |  |  | · |  |  |  |  |  | · |  |  |
| 18 | `MASRAFCARIDOVIZI` | varchar(5) | ✓ |  |  |  | · |  |  |  |  |  | · |  |  |
| 19 | `ISLEMKODU` | varchar(25) | ✓ |  |  |  | **100.0** |  |  |  |  |  | **100.0** |  |  |
| 20 | `Plasiyer_FID` | int | ✓ | → [PLASIYER](../tablolar/PLASIYER.md) _(SQL kodundan)_ |  |  | · |  |  |  |  |  | · |  |  |
| 21 | `SATICIADI` | varchar(30) | ✓ |  |  |  | · |  |  |  |  |  | · |  |  |
| 22 | `OzelKod_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ |  |  | **95.7** |  |  |  |  |  | · |  |  |
| 23 | `CARIDOVIZI` | varchar(5) | ✓ |  |  |  | · |  |  |  |  |  | · |  |  |
| 24 | `CARIKURU` | decimal(18,6) | ✓ |  |  |  | · |  |  |  |  |  | · |  |  |
| 25 | `SATIRACIKLAMASI` | varchar(100) | ✓ |  |  |  | · |  |  |  |  |  | · |  |  |
| 26 | `SATIRTUTARI` | decimal(18,6) | ✓ |  |  |  | · |  |  |  |  |  | · |  |  |
| 27 | `Sube_FID` | int | ✓ | → [SUBE](../tablolar/SUBE.md) _(ad kuralından tahmin)_ |  |  | · |  |  |  |  |  | · |  |  |

## İlişkiler

**Tanımlı foreign key'ler:**

- `KasaKart_FID` → [KASAKART](../tablolar/KASAKART.md).`KasaKart_ID` (NO_ACTION)

**Bu tablodan çıkan referanslar (`_FID`):**

- `KasaKart_FID` → [KASAKART](../tablolar/KASAKART.md) _(ad kuralından tahmin)_
- `MasrafCariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(ad kuralından tahmin)_
- `Plasiyer_FID` → [PLASIYER](../tablolar/PLASIYER.md) _(SQL kodundan)_
- `OzelKod_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `Sube_FID` → [SUBE](../tablolar/SUBE.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (2):**

- [KASAISLEM](../tablolar/KASAISLEM.md).`KasaFisi_FID`
- [KASAISLEM_DEL](../tablolar/KASAISLEM_DEL.md).`KasaFisi_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["KASAFISI"] -->|KasaKart_FID| n1["KASAKART"]
    n0["KASAFISI"] -->|MasrafCariKart_FID| n2["CARIKART"]
    n0["KASAFISI"] -->|Plasiyer_FID| n3["PLASIYER"]
    n0["KASAFISI"] -->|OzelKod_FID| n4["OZELLIST"]
    n0["KASAFISI"] -->|Sube_FID| n5["SUBE"]
    n6["KASAISLEM"] -->|KasaFisi_FID| n0["KASAFISI"]
    n7["KASAISLEM_DEL"] -->|KasaFisi_FID| n0["KASAFISI"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (2):** [__CariSil](../prosedurler/__CariSil.md), [__KasaKartSil](../prosedurler/__KasaKartSil.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__KASAFISI | CLUSTERED | ✓ | ✓ | KasaFisi_ID |  |
| PK__KSFISLER__8A62CFB32B0A656D | CLUSTERED | ✓ | ✓ | KasaFisi_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "KasaFisi_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 47 | min `1` · max `47` |
    | Ürt·Elitra | 100.0% | 24 | min `1` · max `24` |

??? abstract "KasaKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | min `1` · max `1` |
    | Ürt·Elitra | 100.0% | 2 | min `1` · max `4` |

??? abstract "SERINO"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 46 | `FİŞ00151` (2); `FİŞ00267` (1); `FİŞ00266` (1); `FİŞ00265` (1); `FİŞ00263` (1); `FİŞ00262` (1); `FİŞ00252` (1); `FİŞ00250` (1) |
    | Ürt·Elitra | 100.0% | 23 | `ELT-013-00/00057` (2); `ELT-013-00/00195` (1); `ELT-013-00/00182` (1); `ELT-013-00/00167` (1); `ELT-013-00/00159` (1); `ELT-013-00/00141` (1); `ELT-013-00/00138` (1); `ELT-013-00/00131` (1) |

??? abstract "TARIHI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 20 | min `2025-01-06T00:00:00` · max `2025-05-01T00:00:00` |
    | Ürt·Elitra | 100.0% | 24 | min `2026-01-09T00:00:00` · max `2026-11-10T00:00:00` |

??? abstract "ACIKLAMA"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 6.4% | 3 | `MART PRİM ÖDEMESİ` (1); `KAYSERİ LTD OCAK MAAŞ FARKI` (1); `KAYSERİ OCAK MAAŞ FARKI` (1) |
    | Ürt·Elitra | 8.3% | 2 | `sağlık raporu için ödenen` (1); `ocak ayı avans` (1) |

??? abstract "BORC"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 10.6% | 5 | `13148` (1); `59500` (1); `94770` (1); `155000` (1); `30805` (1) |
    | Ürt·Elitra | 4.2% | 1 | `4500` (1) |

??? abstract "ALACAK"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 89.4% | 41 | `15500` (2); `41060` (1); `33830` (1); `306545` (1); `379525` (1); `4040` (1); `1087000` (1); `5400` (1) |
    | Ürt·Elitra | 95.8% | 23 | `659300` (1); `262000` (1); `497990` (1); `324650` (1); `579555` (1); `18000` (1); `272000` (1); `641568` (1) |

??? abstract "SAAT"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 47 | min `08:52:18` · max `17:16:05` |
    | Ürt·Elitra | 100.0% | 24 | min `08:17:31` · max `17:38:03` |

??? abstract "PARABIRIMI"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `TL` (47) |
    | Ürt·Elitra | 100.0% | 2 | `TL` (23); `€` (1) |

??? abstract "ISLEMKURU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 4.2% | 1 | `55.5241` (1) |

??? abstract "ISLEMKODU"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 2 | `KS_OdemeFisi` (42); `KS_TahsilFisi` (5) |
    | Ürt·Elitra | 100.0% | 2 | `KS_OdemeFisi` (23); `KS_TahsilFisi` (1) |

??? abstract "OzelKod_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 95.7% | 1 | min `267` · max `267` |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:35:51 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:03:38 |
| Sip·V1 | siparis | 47 | 2026-10-13 12:29:10 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:30:02 |
| Mezb·V3 | mezbaha | 0 | 2026-10-13 12:31:17 |
| Topt·V8 | toptan | 0 | 2026-10-13 12:32:25 |
| eTic·Adım | eticaret | 0 | 2026-10-17 12:38:22 |
| eTic·DBMob | eticaret | 0 | 2026-08-24 14:52:15 |
| Ürt·Elitra | uretim | 24 | 2026-09-22 10:06:50 |
| Ürt·Zelmira | uretim | 0 | 2026-03-30 09:30:38 |
| Ürt·Brango | uretim | 0 | 2026-11-11 10:37:33 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/KASAFISI.md`</small>

# BELGEKURU

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Fatura](../moduller/fatura.md) · **Belge durumu:** ✏️ taslak

> Bir belgede (fatura, irsaliye, sipariş, stok fişi, üretim) kullanılan döviz kurlarını döviz türü bazında saklar — çok dövizli belgeler için.

## Açıklama

Kolonlar: `Fatura_FID`, `Irsaliye_FID`, `Siparis_FID`, `StokFisi_FID`, `Uretim_FID` (biri dolu), `DovizTuru`, `DovizKuru`. En çok V8'de (ihracat/dövizli fatura) kullanılıyor.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `BelgeKuru_ID` 🔑 identity | int |  |  | **100.0** | **100.0** |  |  |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 2 | `Fatura_FID` | int | ✓ | → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_ | **100.0** | · |  |  |  | 8.8 | **98.7** | **91.6** | **61.6** | **100.0** | **100.0** |
| 3 | `Irsaliye_FID` | int | ✓ | → [IRSALIYE](../tablolar/IRSALIYE.md) _(SQL kodundan)_ | · | · |  |  |  | · | · | · | 14.6 | · | · |
| 4 | `Siparis_FID` | int | ✓ | → [SIPARIS](../tablolar/SIPARIS.md) _(SQL kodundan)_ | · | · |  |  |  | **91.2** | · | · | 23.8 | · | · |
| 5 | `StokFisi_FID` | int | ✓ | → [STOKFISI](../tablolar/STOKFISI.md) _(SQL kodundan)_ | · | 16.7 |  |  |  | · | · | 8.4 | · | · | · |
| 6 | `DovizTuru` | varchar(10) | ✓ |  | **100.0** | **100.0** |  |  |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 7 | `DovizKuru` | decimal(16,6) | ✓ |  | **100.0** | **100.0** |  |  |  | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** | **100.0** |
| 8 | `Uretim_FID` | int | ✓ | → [URETIM](../tablolar/URETIM.md) _(SQL kodundan)_ | · | · |  |  |  | · | · | · | · | · | · |

## İlişkiler

**Tanımlı foreign key'ler:**

- `Fatura_FID` → [FATURA](../tablolar/FATURA.md).`Fatura_ID` (CASCADE)
- `Irsaliye_FID` → [IRSALIYE](../tablolar/IRSALIYE.md).`Irsaliye_ID` (CASCADE)
- `Siparis_FID` → [SIPARIS](../tablolar/SIPARIS.md).`Siparis_ID` (CASCADE)

**Bu tablodan çıkan referanslar (`_FID`):**

- `Fatura_FID` → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_
- `Irsaliye_FID` → [IRSALIYE](../tablolar/IRSALIYE.md) _(SQL kodundan)_
- `Siparis_FID` → [SIPARIS](../tablolar/SIPARIS.md) _(SQL kodundan)_
- `StokFisi_FID` → [STOKFISI](../tablolar/STOKFISI.md) _(SQL kodundan)_
- `Uretim_FID` → [URETIM](../tablolar/URETIM.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["BELGEKURU"] -->|Fatura_FID| n1["FATURA"]
    n0["BELGEKURU"] -->|Irsaliye_FID| n2["IRSALIYE"]
    n0["BELGEKURU"] -->|Siparis_FID| n3["SIPARIS"]
    n0["BELGEKURU"] -->|StokFisi_FID| n4["STOKFISI"]
    n0["BELGEKURU"] -->|Uretim_FID| n5["URETIM"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__BELGEKURU | CLUSTERED | ✓ | ✓ | BelgeKuru_ID |  |
| PK_BELGEKURU | CLUSTERED | ✓ | ✓ | BelgeKuru_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "BelgeKuru_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 2 | min `1` · max `2` |
    | Rest·Altın | 100.0% | 6 | min `23` · max `28` |
    | Topt·V8 | 100.0% | 34 | min `1` · max `36` |
    | eTic·Adım | 100.0% | 154 | min `11` · max `437` |
    | eTic·DBMob | 100.0% | 5000 | min `1` · max `36962` |
    | Ürt·Elitra | 100.0% | 1435 | min `1` · max `1479` |
    | Ürt·Zelmira | 100.0% | 24 | min `1` · max `25` |
    | Ürt·Brango | 100.0% | 189 | min `1` · max `228` |

??? abstract "Fatura_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 2 | min `61133` · max `67906` |
    | Topt·V8 | 8.8% | 3 | min `4165` · max `5759` |
    | eTic·Adım | 98.7% | 152 | min `363` · max `21219` |
    | eTic·DBMob | 91.6% | 4580 | min `1` · max `36261` |
    | Ürt·Elitra | 61.6% | 877 | min `1` · max `4316` |
    | Ürt·Zelmira | 100.0% | 24 | min `15` · max `4721` |
    | Ürt·Brango | 100.0% | 189 | min `31` · max `6204` |

??? abstract "Irsaliye_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 14.6% | 207 | min `1` · max `4103` |

??? abstract "Siparis_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 91.2% | 31 | min `1088` · max `4332` |
    | Ürt·Elitra | 23.8% | 342 | min `50169` · max `52374` |

??? abstract "StokFisi_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 16.7% | 1 | min `3` · max `3` |
    | eTic·DBMob | 8.4% | 168 | min `8` · max `8895` |

??? abstract "DovizTuru"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 1 | `$` (2) |
    | Rest·Altın | 100.0% | 1 | `$` (6) |
    | Topt·V8 | 100.0% | 3 | `£` (23); `$` (8); `€` (3) |
    | eTic·Adım | 100.0% | 4 | `$` (99); `TL` (43); `€` (10); `£` (2) |
    | eTic·DBMob | 100.0% | 2 | `$` (4999); `€` (1) |
    | Ürt·Elitra | 100.0% | 2 | `$` (1174); `€` (261) |
    | Ürt·Zelmira | 100.0% | 2 | `$` (14); `€` (10) |
    | Ürt·Brango | 100.0% | 2 | `$` (161); `€` (28) |

??? abstract "DovizKuru"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·V21 | 100.0% | 2 | `48.4336` (1); `48.6218` (1) |
    | Rest·Altın | 100.0% | 1 | `7.3841` (6) |
    | Topt·V8 | 100.0% | 29 | `45.3246` (2); `41.8534` (2); `40.4488` (2); `30.3497` (2); `32.8281` (2); `44.2412` (1); `44.1524` (1); `44.0917` (1) |
    | eTic·Adım | 100.0% | 93 | `1` (43); `48.6654` (4); `46.3293` (4); `49.3929` (3); `48.1157` (3); `56.2524` (2); `49.216` (2); `48.2943` (2) |
    | eTic·DBMob | 100.0% | 63 | `49.4463` (232); `50.0724` (204); `48.1598` (192); `48.5178` (180); `49.7892` (177); `48.878` (165); `49.216` (164); `50.283` (150) |
    | Ürt·Elitra | 100.0% | 400 | `49.7892` (25); `49.6015` (16); `43.9926` (15); `46.9966` (14); `49.0582` (14); `49.3929` (13); `48.3195` (13); `44.8908` (13) |
    | Ürt·Zelmira | 100.0% | 24 | `50` (1); `56.182` (1); `49.6` (1); `45.5` (1); `43.1` (1); `55.56` (1); `49.2` (1); `49.3` (1) |
    | Ürt·Brango | 100.0% | 132 | `47.0517` (7); `47.9662` (4); `43.2814` (4); `49.7892` (3); `55.7542` (3); `49.4463` (3); `49.4204` (3); `47.9329` (3) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 2 | 2026-10-20 07:35:46 |
| Rest·Altın | restoran | 6 | 2026-11-04 17:03:21 |
| Sip·V1 | siparis | 0 | 2026-10-13 12:29:08 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:29:56 |
| Mezb·V3 | mezbaha | 0 | 2026-10-13 12:31:15 |
| Topt·V8 | toptan | 34 | 2026-10-13 12:32:25 |
| eTic·Adım | eticaret | 154 | 2026-10-17 12:38:21 |
| eTic·DBMob | eticaret | 22.186 | 2026-08-24 14:52:13 |
| Ürt·Elitra | uretim | 1.435 | 2026-09-22 10:06:47 |
| Ürt·Zelmira | uretim | 24 | 2026-03-30 09:30:23 |
| Ürt·Brango | uretim | 189 | 2026-11-11 10:37:31 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/BELGEKURU.md`</small>

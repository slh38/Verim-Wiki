# DEGISENSATIR

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Log / Silinen / Gölge Tablolar](../moduller/log.md) · **Belge durumu:** ✏️ taslak

> Değişen/silinen hareket satırları kuyruğu — StokFisiDTAfter* trigger'ları yazar; stok toplamlarının sonradan yeniden hesaplanması için.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `DegisenSatir_ID` 🔑 identity | int |  |  |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  |  |  | **100.0** |  |
| 2 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  | **100.0** |  | **100.0** | **100.0** | **100.0** |  |  |  | **100.0** |  |
| 3 | `FaturaDT_FID` | int | ✓ | → [FATURADT](../tablolar/FATURADT.md) _(SQL kodundan)_ |  | **100.0** |  | **100.0** | **100.0** | · |  |  |  | · |  |
| 4 | `Fatura_FID` | int | ✓ | → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_ |  | **100.0** |  | **100.0** | · | · |  |  |  | · |  |
| 5 | `Irsaliye_FID` | int | ✓ | → [IRSALIYE](../tablolar/IRSALIYE.md) _(SQL kodundan)_ |  | **100.0** |  | **98.9** | **100.0** | · |  |  |  | · |  |
| 6 | `SiparisDT_FID` | int | ✓ | → [SIPARISDT](../tablolar/SIPARISDT.md) _(SQL kodundan)_ |  | · |  | · | · | · |  |  |  | · |  |
| 7 | `SiparisDT_FID2` | int | ✓ | → [SIPARISDT](../tablolar/SIPARISDT.md) _(ad kuralından tahmin)_ |  | · |  | · | · | · |  |  |  | · |  |
| 8 | `FaturaDT_Is_Irsaliyeden` | bit | ✓ |  |  | · |  | · | **100.0** | · |  |  |  | · |  |
| 9 | `StokFisi_FID` | int | ✓ | → [STOKFISI](../tablolar/STOKFISI.md) _(SQL kodundan)_ |  | · |  | · | · | **100.0** |  |  |  | **100.0** |  |
| 10 | `StokFisiDT_FID` | int | ✓ | → [STOKFISIDT](../tablolar/STOKFISIDT.md) _(SQL kodundan)_ |  | · |  | · | · | **100.0** |  |  |  | **100.0** |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_
- `FaturaDT_FID` → [FATURADT](../tablolar/FATURADT.md) _(SQL kodundan)_
- `Fatura_FID` → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_
- `Irsaliye_FID` → [IRSALIYE](../tablolar/IRSALIYE.md) _(SQL kodundan)_
- `SiparisDT_FID` → [SIPARISDT](../tablolar/SIPARISDT.md) _(SQL kodundan)_
- `SiparisDT_FID2` → [SIPARISDT](../tablolar/SIPARISDT.md) _(ad kuralından tahmin)_
- `StokFisi_FID` → [STOKFISI](../tablolar/STOKFISI.md) _(SQL kodundan)_
- `StokFisiDT_FID` → [STOKFISIDT](../tablolar/STOKFISIDT.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["DEGISENSATIR"] -->|StokKart_FID| n1["STOKKART"]
    n0["DEGISENSATIR"] -->|FaturaDT_FID| n2["FATURADT"]
    n0["DEGISENSATIR"] -->|Fatura_FID| n3["FATURA"]
    n0["DEGISENSATIR"] -->|Irsaliye_FID| n4["IRSALIYE"]
    n0["DEGISENSATIR"] -->|SiparisDT_FID| n5["SIPARISDT"]
    n0["DEGISENSATIR"] -->|SiparisDT_FID2| n5["SIPARISDT"]
    n0["DEGISENSATIR"] -->|StokFisi_FID| n6["STOKFISI"]
    n0["DEGISENSATIR"] -->|StokFisiDT_FID| n7["STOKFISIDT"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (7):** [FaturaDTAfterDelete](../triggerlar/FaturaDTAfterDelete.md), [FaturaDTAfterUpdate](../triggerlar/FaturaDTAfterUpdate.md), [SP$DegisenFaturaStokToplamlari](../prosedurler/SP$DegisenFaturaStokToplamlari.md), [SP$DegisenStokFisiStokToplamlari](../prosedurler/SP$DegisenStokFisiStokToplamlari.md), [SP$DegisenStokToplamlari](../prosedurler/SP$DegisenStokToplamlari.md), [StokFisiDTAfterDelete](../triggerlar/StokFisiDTAfterDelete.md), [StokFisiDTAfterUpdate](../triggerlar/StokFisiDTAfterUpdate.md)

**Okuyanlar (1):** [SP$FisStokToplamlari](../prosedurler/SP$FisStokToplamlari.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__DEGISENSATIR | CLUSTERED | ✓ | ✓ | DegisenSatir_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "DegisenSatir_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 1 | min `13646` · max `13646` |
    | Rest·V2 | 100.0% | 94 | min `1` · max `1089` |
    | Mezb·V3 | 100.0% | 2 | min `7348` · max `7349` |
    | Topt·V8 | 100.0% | 157 | min `1` · max `157` |
    | Ürt·Zelmira | 100.0% | 518 | min `1` · max `518` |

??? abstract "StokKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 1 | min `3` · max `3` |
    | Rest·V2 | 100.0% | 35 | min `4` · max `3231` |
    | Mezb·V3 | 100.0% | 2 | min `1027` · max `5103` |
    | Topt·V8 | 100.0% | 141 | min `32` · max `12716` |
    | Ürt·Zelmira | 100.0% | 158 | min `372` · max `2359` |

??? abstract "FaturaDT_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 1 | min `1254572` · max `1254572` |
    | Rest·V2 | 100.0% | 94 | min `595029` · max `678267` |
    | Mezb·V3 | 100.0% | 2 | min `26890` · max `26891` |

??? abstract "Fatura_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 1 | min `225605` · max `225605` |
    | Rest·V2 | 100.0% | 53 | min `202961` · max `225537` |

??? abstract "Irsaliye_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Rest·Altın | 100.0% | 1 | min `223300` · max `223300` |
    | Rest·V2 | 98.9% | 52 | min `202959` · max `224605` |
    | Mezb·V3 | 100.0% | 1 | min `4976` · max `4976` |

??? abstract "FaturaDT_Is_Irsaliyeden"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Mezb·V3 | 100.0% | 1 | `1` (2) |

??? abstract "StokFisi_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 15 | min `1` · max `16` |
    | Ürt·Zelmira | 100.0% | 302 | min `48` · max `5934` |

??? abstract "StokFisiDT_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 157 | min `2` · max `159` |
    | Ürt·Zelmira | 100.0% | 512 | min `700` · max `11520` |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 08:59:20 |
| Rest·Altın | restoran | 1 | 2025-12-20 16:11:06 |
| Sip·V1 | siparis | 0 | 2025-08-16 15:37:41 |
| Rest·V2 | restoran | 94 | 2025-11-20 16:07:28 |
| Mezb·V3 | mezbaha | 2 | 2026-01-02 11:34:56 |
| Topt·V8 | toptan | 157 | 2025-09-24 10:00:31 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:58:57 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:52:22 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:07:38 |
| Ürt·Zelmira | uretim | 518 | 2026-01-05 11:05:30 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:44:50 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/DEGISENSATIR.md`</small>

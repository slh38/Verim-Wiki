# SPSEVKIYAT

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sevkiyat / Ürün Toplama / Kargo / Rota](../moduller/sevkiyat.md) · **Belge durumu:** ✏️ taslak

> Sevkiyat başlığı — bir cariye yapılan toplu sevk (tarih, açıklama 'Mobil' / 'Urun Toplamadan Oluşturuldu'), oluşturulan fatura/irsaliye/stok fişi.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `SPSevkiyat_ID` 🔑 identity | int |  |  |  |  |  |  |  | **100.0** |  |  | **100.0** |  |  |
| 2 | `CariKart_FID` | int | ✓ | → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_ |  |  |  |  |  | **100.0** |  |  | **100.0** |  |  |
| 3 | `Tarih` | datetime | ✓ |  |  |  |  |  |  | **100.0** |  |  | **100.0** |  |  |
| 4 | `Aciklama` | varchar(150) | ✓ |  |  |  |  |  |  | **100.0** |  |  | · |  |  |
| 5 | `Fatura_FID` | int | ✓ | → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_ |  |  |  |  |  | **100.0** |  |  | · |  |  |
| 6 | `Irsaliye_FID` | int | ✓ | → [IRSALIYE](../tablolar/IRSALIYE.md) _(SQL kodundan)_ |  |  |  |  |  | **100.0** |  |  | **99.9** |  |  |
| 7 | `OzelKod_1` | varchar(50) | ✓ |  |  |  |  |  |  | · |  |  | · |  |  |
| 8 | `OzelKod_2` | varchar(50) | ✓ |  |  |  |  |  |  | · |  |  | · |  |  |
| 9 | `OzelKod_3` | varchar(50) | ✓ |  |  |  |  |  |  | · |  |  | · |  |  |
| 10 | `StokFisi_FID` | int | ✓ | → [STOKFISI](../tablolar/STOKFISI.md) _(SQL kodundan)_ |  |  |  |  |  | **100.0** |  |  | · |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `CariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_
- `Fatura_FID` → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_
- `Irsaliye_FID` → [IRSALIYE](../tablolar/IRSALIYE.md) _(SQL kodundan)_
- `StokFisi_FID` → [STOKFISI](../tablolar/STOKFISI.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (1):**

- [SPSEVKIYATDT](../tablolar/SPSEVKIYATDT.md).`SPSevkiyat_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["SPSEVKIYAT"] -->|CariKart_FID| n1["CARIKART"]
    n0["SPSEVKIYAT"] -->|Fatura_FID| n2["FATURA"]
    n0["SPSEVKIYAT"] -->|Irsaliye_FID| n3["IRSALIYE"]
    n0["SPSEVKIYAT"] -->|StokFisi_FID| n4["STOKFISI"]
    n5["SPSEVKIYATDT"] -->|SPSevkiyat_FID| n0["SPSEVKIYAT"]
    style n0 fill:#f9d71c,color:#000
    ```

## Yerel geliştirmenin (`__`) bu çekirdek tabloya dokunduğu yerler

<small>Bu tablo Verim çekirdeğine ait; aşağıdaki `__` nesneleri sonradan eklenmiştir ve tablonun davranışını değiştirir.</small>

- **Tabloya eklenmiş `__` trigger'lar (0):** —
- **Tabloya yazan `__` SP/fonksiyonlar (2):** [__SevkiyatPlanlamaGuncelleme](../prosedurler/__SevkiyatPlanlamaGuncelleme.md), [__UrunToplamaSevk](../prosedurler/__UrunToplamaSevk.md)

## Bu tabloyu kullanan nesneler

**Yazanlar (4):** [TGR_Fatura_InsteadOf_Delete](../triggerlar/TGR_Fatura_InsteadOf_Delete.md), [TGR_Irsaliye_InsteadOf_Delete](../triggerlar/TGR_Irsaliye_InsteadOf_Delete.md), [__SevkiyatPlanlamaGuncelleme](../prosedurler/__SevkiyatPlanlamaGuncelleme.md), [__UrunToplamaSevk](../prosedurler/__UrunToplamaSevk.md)

**Okuyanlar (6):** [View_SEVKIYAT](../viewler/View_SEVKIYAT.md), [__CariSil](../prosedurler/__CariSil.md), [__CikisStokFisiDTKaydet](../prosedurler/__CikisStokFisiDTKaydet.md), [__faturaGirisCikislariniYap](../prosedurler/__faturaGirisCikislariniYap.md), [__irsaliyeCikisStokFisiDTKaydet](../prosedurler/__irsaliyeCikisStokFisiDTKaydet.md), [__irsaliyeGirisCikislariniYap](../prosedurler/__irsaliyeGirisCikislariniYap.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_SPSEVKIYAT | CLUSTERED | ✓ | ✓ | SPSevkiyat_ID |  |
| PK_SEVKIYATPLANI_1 | CLUSTERED | ✓ | ✓ | SPSevkiyat_ID |  |
| PK__SPSEVKIYAT | CLUSTERED | ✓ | ✓ | SPSevkiyat_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "SPSevkiyat_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 3 | min `17` · max `19` |
    | Ürt·Elitra | 100.0% | 1080 | min `15122` · max `16207` |

??? abstract "CariKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | min `-1` · max `-1` |
    | Ürt·Elitra | 100.0% | 191 | min `114` · max `13862` |

??? abstract "Tarih"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | min `2026-03-23T00:00:00` · max `2026-03-23T00:00:00` |
    | Ürt·Elitra | 100.0% | 214 | min `2026-01-05T00:00:00` · max `2026-11-17T00:00:00` |

??? abstract "Aciklama"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | `Mobil` (3) |

??? abstract "Fatura_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | min `-1` · max `-1` |

??? abstract "Irsaliye_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | min `-1` · max `-1` |
    | Ürt·Elitra | 99.9% | 1069 | min `1` · max `4112` |

??? abstract "StokFisi_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 3 | min `15` · max `18` |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-04-06 23:29:04 |
| Rest·Altın | restoran | 0 | 2026-06-05 10:30:44 |
| Sip·V1 | siparis | 0 | 2026-03-04 14:52:33 |
| Rest·V2 | restoran | 0 | 2026-04-04 15:52:00 |
| Mezb·V3 | mezbaha | 0 | 2026-03-18 11:23:30 |
| Topt·V8 | toptan | 3 | 2026-03-12 14:45:26 |
| eTic·Adım | eticaret | 0 | 2026-03-23 15:24:27 |
| eTic·DBMob | eticaret | 0 | 2026-03-11 14:55:48 |
| Ürt·Elitra | uretim | 1.080 | 2026-09-22 10:04:20 |
| Ürt·Zelmira | uretim | 0 | 2026-03-30 09:30:04 |
| Ürt·Brango | uretim | 0 | 2026-10-06 23:32:50 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SPSEVKIYAT.md`</small>

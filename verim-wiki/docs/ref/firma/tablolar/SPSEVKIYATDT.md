# SPSEVKIYATDT

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sevkiyat / Ürün Toplama / Kargo / Rota](../moduller/sevkiyat.md) · **Belge durumu:** ✏️ taslak

> Sevkiyat satırları — okutulan sevkiyat barkodu, sipariş satırı, stok, kullanıcı, paket adedi.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `SPSevkiyatDT_ID` 🔑 identity | int |  |  |  |  |  |  |  | **100.0** |  |  | **100.0** |  |  |
| 2 | `SPSevkiyat_FID` | int | ✓ | → [SPSEVKIYAT](../tablolar/SPSEVKIYAT.md) _(ad kuralından tahmin)_ |  |  |  |  |  | **100.0** |  |  | **100.0** |  |  |
| 3 | `SevkiyatBarkod_FID` | int | ✓ | → [SEVKIYATBARKOD](../tablolar/SEVKIYATBARKOD.md) _(SQL kodundan)_ |  |  |  |  |  | **100.0** |  |  | **100.0** |  |  |
| 4 | `SiparisDT_FID` | int |  | → [SIPARISDT](../tablolar/SIPARISDT.md) _(SQL kodundan)_ |  |  |  |  |  | **100.0** |  |  | **100.0** |  |  |
| 5 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  |  |  |  |  | **100.0** |  |  | **100.0** |  |  |
| 6 | `Kullanici_ID` | int | ✓ |  |  |  |  |  |  | **100.0** |  |  | **100.0** |  |  |
| 7 | `SevkBarkod` | varchar(50) | ✓ |  |  |  |  |  |  | **100.0** |  |  | **100.0** |  |  |
| 8 | `Tarih` | datetime | ✓ |  |  |  |  |  |  | **100.0** |  |  | **100.0** |  |  |
| 9 | `BOYUT1_FID` | int | ✓ |  |  |  |  |  |  | · |  |  | · |  |  |
| 10 | `BOYUT2_FID` | int | ✓ |  |  |  |  |  |  | · |  |  | · |  |  |
| 11 | `PaketlemeAdedi` | smallint | ✓ |  |  |  |  |  |  | **100.0** |  |  | · |  |  |
| 12 | `OzelKodlar` | varchar(60) | ✓ |  |  |  |  |  |  | · |  |  | **100.0** |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `SPSevkiyat_FID` → [SPSEVKIYAT](../tablolar/SPSEVKIYAT.md) _(ad kuralından tahmin)_
- `SevkiyatBarkod_FID` → [SEVKIYATBARKOD](../tablolar/SEVKIYATBARKOD.md) _(SQL kodundan)_
- `SiparisDT_FID` → [SIPARISDT](../tablolar/SIPARISDT.md) _(SQL kodundan)_
- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_
- `BOYUT1_FID` → ❓ _hedef bulunamadı_
- `BOYUT2_FID` → ❓ _hedef bulunamadı_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["SPSEVKIYATDT"] -->|SPSevkiyat_FID| n1["SPSEVKIYAT"]
    n0["SPSEVKIYATDT"] -->|SevkiyatBarkod_FID| n2["SEVKIYATBARKOD"]
    n0["SPSEVKIYATDT"] -->|SiparisDT_FID| n3["SIPARISDT"]
    n0["SPSEVKIYATDT"] -->|StokKart_FID| n4["STOKKART"]
    style n0 fill:#f9d71c,color:#000
    ```

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [TGR_SevkiyatPlaniDT_After_Delete](../triggerlar/TGR_SevkiyatPlaniDT_After_Delete.md) | DELETE |  |
| [TGR_SevkiyatPlaniDT_After_Insert](../triggerlar/TGR_SevkiyatPlaniDT_After_Insert.md) | INSERT |  |

## Yerel geliştirmenin (`__`) bu çekirdek tabloya dokunduğu yerler

<small>Bu tablo Verim çekirdeğine ait; aşağıdaki `__` nesneleri sonradan eklenmiştir ve tablonun davranışını değiştirir.</small>

- **Tabloya eklenmiş `__` trigger'lar (0):** —
- **Tabloya yazan `__` SP/fonksiyonlar (2):** [__SPSevkiyatDtInsert](../prosedurler/__SPSevkiyatDtInsert.md), [__UrunToplamaSevk](../prosedurler/__UrunToplamaSevk.md)

## Bu tabloyu kullanan nesneler

**Yazanlar (3):** [TGR_SiparisDT_InsteadOf_Delete](../triggerlar/TGR_SiparisDT_InsteadOf_Delete.md), [__SPSevkiyatDtInsert](../prosedurler/__SPSevkiyatDtInsert.md), [__UrunToplamaSevk](../prosedurler/__UrunToplamaSevk.md)

**Okuyanlar (7):** [TGR_SevkiyatPlaniDT_After_Insert](../triggerlar/TGR_SevkiyatPlaniDT_After_Insert.md), [View_SEVKIYATDT](../viewler/View_SEVKIYATDT.md), [__CikisStokFisiDTKaydet](../prosedurler/__CikisStokFisiDTKaydet.md), [__irsaliyeCikisStokFisiDTKaydet](../prosedurler/__irsaliyeCikisStokFisiDTKaydet.md), [__SevkiyatBarkodGuncelle](../prosedurler/__SevkiyatBarkodGuncelle.md), [__SiparisHazirMiktarGuncelleSevkiyatBarkodare](../prosedurler/__SiparisHazirMiktarGuncelleSevkiyatBarkodare.md), [__StokSil](../prosedurler/__StokSil.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_SPSEVKIYATDT | CLUSTERED | ✓ | ✓ | SPSevkiyatDT_ID |  |
| PK__SPSEVKIYATDT | CLUSTERED | ✓ | ✓ | SPSevkiyatDT_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "SPSevkiyatDT_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 3 | min `13` · max `15` |
    | Ürt·Elitra | 100.0% | 5000 | min `56151` · max `67918` |

??? abstract "SPSevkiyat_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 3 | min `17` · max `19` |
    | Ürt·Elitra | 100.0% | 461 | min `15076` · max `16207` |

??? abstract "SevkiyatBarkod_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 3 | min `2092` · max `2094` |
    | Ürt·Elitra | 100.0% | 5000 | min `92150` · max `117064` |

??? abstract "SiparisDT_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | min `-1` · max `-1` |
    | Ürt·Elitra | 100.0% | 1411 | min `79473` · max `94399` |

??? abstract "StokKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | min `4394` · max `4394` |
    | Ürt·Elitra | 100.0% | 182 | min `2670` · max `16956` |

??? abstract "Kullanici_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | min `1` · max `1` |
    | Ürt·Elitra | 100.0% | 1 | min `2` · max `2` |

??? abstract "SevkBarkod"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 3 | `[16 hane].000002` (1); `[16 hane].200001` (1); `[16 hane].360003` (1) |
    | Ürt·Elitra | 100.0% | 5000 | `[14 hane]` (4612); `[15 hane]` (388) |

??? abstract "Tarih"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | min `2026-03-23T00:00:00` · max `2026-03-23T00:00:00` |
    | Ürt·Elitra | 100.0% | 95 | min `2025-12-17T00:00:00` · max `2026-11-17T00:00:00` |

??? abstract "PaketlemeAdedi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Topt·V8 | 100.0% | 1 | `1` (3) |

??? abstract "OzelKodlar"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 100.0% | 1 | `0` (5000) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 09:00:38 |
| Rest·Altın | restoran | 0 | 2026-08-01 22:34:14 |
| Sip·V1 | siparis | 0 | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | 0 | 2025-12-12 16:17:23 |
| Mezb·V3 | mezbaha | 0 | 2026-11-09 16:12:15 |
| Topt·V8 | toptan | 3 | 2024-01-02 15:46:54 |
| eTic·Adım | eticaret | 0 | 2026-01-06 00:00:03 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:54:11 |
| Ürt·Elitra | uretim | 11.154 | 2026-01-05 08:08:36 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:06:37 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:45:39 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SPSEVKIYATDT.md`</small>

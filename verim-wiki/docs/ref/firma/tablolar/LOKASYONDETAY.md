# LOKASYONDETAY

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Depo / Lokasyon / Sayım / Transfer / Lot / Seri](../moduller/depo.md) · **Belge durumu:** ✏️ taslak

> Lokasyon özellik satırları (Konu, Aciklama). 🟧 __URETIMGIRISCIKISYAP reçete lokasyonu açınca reçetenin ilk 10 hammaddesini yazar. Tüm veritabanlarında boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `LokasyonDetay_ID` 🔑 identity | int |  |  |  |  |  |  |  |  | **100.0** |  | **100.0** |  |  |
| 2 | `Lokasyon_FID` | int | ✓ | → [LOKASYON](../tablolar/LOKASYON.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  | **100.0** |  | **100.0** |  |  |
| 3 | `Konu` | varchar(50) | ✓ |  |  |  |  |  |  |  | · |  | 43.4 |  |  |
| 4 | `Aciklama` | varchar(300) | ✓ |  |  |  |  |  |  |  | **100.0** |  | **100.0** |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Lokasyon_FID` → [LOKASYON](../tablolar/LOKASYON.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["LOKASYONDETAY"] -->|Lokasyon_FID| n1["LOKASYON"]
    style n0 fill:#f9d71c,color:#000
    ```

## Yerel geliştirmenin (`__`) bu çekirdek tabloya dokunduğu yerler

<small>Bu tablo Verim çekirdeğine ait; aşağıdaki `__` nesneleri sonradan eklenmiştir ve tablonun davranışını değiştirir.</small>

- **Tabloya eklenmiş `__` trigger'lar (0):** —
- **Tabloya yazan `__` SP/fonksiyonlar (1):** [__UretimGirisCikisYap](../prosedurler/__UretimGirisCikisYap.md)

## Bu tabloyu kullanan nesneler

**Yazanlar (1):** [__UretimGirisCikisYap](../prosedurler/__UretimGirisCikisYap.md)

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_LOKASYONDETAY | CLUSTERED | ✓ | ✓ | LokasyonDetay_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "LokasyonDetay_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 1 | min `1` · max `1` |
    | Ürt·Elitra | 100.0% | 5000 | min `1` · max `148643` |

??? abstract "Lokasyon_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 1 | min `15` · max `15` |
    | Ürt·Elitra | 100.0% | 1780 | min `15239` · max `95651` |

??? abstract "Konu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Ürt·Elitra | 43.4% | 19 | `GİZLİ AYAK` (69); `ÖN AYAK` (58); `AYAK` (51); `SAC AYAK MONTAJ` (41); `AYAK KASA MONTAJ` (41); `MONTAJ SACI` (41); `KÖŞE SEHPALI İSE KONULACAK` (18); `VİDA` (17) |

??? abstract "Aciklama"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | eTic·Adım | 100.0% | 1 | `20*20 TAPA` (1) |
    | Ürt·Elitra | 100.0% | 109 | `SUNTA VİDASI 5*50` (1321); `AYARLI GİZLİ M8 AYAK (13,5-18) RENK: SİYAH` (510); `AYARLI GİZLİ M8 AYAK (13,5-18) BOYALI RENK: CEVİZ` (447); `SUNTA VİDASI 5*30` (282); `AZERO AYAK 6MM 15 CM SİYAH` (208); `SUNTA VİDASI 4*30` (144); `SAC TABLA 8*8` (144); `SUNTA VİDASI 5*70` (128) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 09:01:25 |
| Rest·Altın | restoran | 0 | 2020-08-21 14:02:46 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:05 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:39:36 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:35:37 |
| Topt·V8 | toptan | 0 | 2024-01-02 15:46:52 |
| eTic·Adım | eticaret | 1 | 2026-01-05 23:59:51 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:53:55 |
| Ürt·Elitra | uretim | 125.343 | 2026-01-05 08:08:25 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:06:30 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:45:31 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/LOKASYONDETAY.md`</small>

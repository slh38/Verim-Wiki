# SIPARISSTOKDETAY

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Sipariş / Teklif / Rezerv](../moduller/siparis.md) · **Belge durumu:** ✏️ taslak

> Sipariş satırına özel teknik seçimler (konu/açıklama — ör. Ayak=Krom, Renk=…) — mobilya gibi kişiye özel ürünler için.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `SiparisStokDetay_ID` 🔑 identity | int |  |  |  |  | **100.0** |  |  |  |  |  |  |  |  |
| 2 | `Siparis_FID` | int | ✓ | → [SIPARIS](../tablolar/SIPARIS.md) _(SQL kodundan)_ |  |  | **100.0** |  |  |  |  |  |  |  |  |
| 3 | `SiparisDT_FID` | int | ✓ | → [SIPARISDT](../tablolar/SIPARISDT.md) _(SQL kodundan)_ |  |  | **100.0** |  |  |  |  |  |  |  |  |
| 4 | `SiparisTakimDT_FID` | int | ✓ | → [SIPARISTAKIMDT](../tablolar/SIPARISTAKIMDT.md) _(SQL kodundan)_ |  |  | · |  |  |  |  |  |  |  |  |
| 5 | `Konu` | varchar(25) | ✓ |  |  |  | **100.0** |  |  |  |  |  |  |  |  |
| 6 | `Aciklama` | varchar(100) | ✓ |  |  |  | **100.0** |  |  |  |  |  |  |  |  |
| 7 | `SevkOnay` | bit | ✓ |  |  |  | · |  |  |  |  |  |  |  |  |
| 8 | `UrunToplamaOnay` | bit | ✓ |  |  |  | · |  |  |  |  |  |  |  |  |
| 9 | `SiparisDT_UUID` | varchar(36) | ✓ |  |  |  | · |  |  |  |  |  |  | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Siparis_FID` → [SIPARIS](../tablolar/SIPARIS.md) _(SQL kodundan)_
- `SiparisDT_FID` → [SIPARISDT](../tablolar/SIPARISDT.md) _(SQL kodundan)_
- `SiparisTakimDT_FID` → [SIPARISTAKIMDT](../tablolar/SIPARISTAKIMDT.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["SIPARISSTOKDETAY"] -->|Siparis_FID| n1["SIPARIS"]
    n0["SIPARISSTOKDETAY"] -->|SiparisDT_FID| n2["SIPARISDT"]
    n0["SIPARISSTOKDETAY"] -->|SiparisTakimDT_FID| n3["SIPARISTAKIMDT"]
    style n0 fill:#f9d71c,color:#000
    ```

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [TGR_SIPARISSTOKDETAY_After_Insert](../triggerlar/TGR_SIPARISSTOKDETAY_After_Insert.md) | INSERT |  |

## Yerel geliştirmenin (`__`) bu çekirdek tabloya dokunduğu yerler

<small>Bu tablo Verim çekirdeğine ait; aşağıdaki `__` nesneleri sonradan eklenmiştir ve tablonun davranışını değiştirir.</small>

- **Tabloya eklenmiş `__` trigger'lar (0):** —
- **Tabloya yazan `__` SP/fonksiyonlar (1):** [__SiparisWebIslemleri](../prosedurler/__SiparisWebIslemleri.md)

## Bu tabloyu kullanan nesneler

**Yazanlar (3):** [TGR_SiparisDT_InsteadOf_Delete](../triggerlar/TGR_SiparisDT_InsteadOf_Delete.md), [TGR_SIPARISSTOKDETAY_After_Insert](../triggerlar/TGR_SIPARISSTOKDETAY_After_Insert.md), [__SiparisWebIslemleri](../prosedurler/__SiparisWebIslemleri.md)

**Okuyanlar (1):** [__J_TAKIMLISIPARISDT](../viewler/__J_TAKIMLISIPARISDT.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_SIPARISSTOKDETAY | CLUSTERED | ✓ | ✓ | SiparisStokDetay_ID |  |
| PK__SIPARISSTOKDETAY | CLUSTERED | ✓ | ✓ | SiparisStokDetay_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "SiparisStokDetay_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 59 | min `6` · max `64` |

??? abstract "Siparis_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 11 | min `33612` · max `33630` |

??? abstract "SiparisDT_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 12 | min `2735` · max `109423` |

??? abstract "Konu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 9 | `Ayak` (11); `Renk` (11); `Yükseklik` (11); `Boy` (11); `En` (11); `AYAKLIK` (1); `KOL` (1); `SIRT YASTIK RENGİ` (1) |

??? abstract "Aciklama"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 22 | `45` (8); `Krom` (6); `80` (6); `Kırmızı` (6); `180` (5); `181` (4); `Kıpkırmızı` (3); `Pembe` (2) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:34:52 |
| Rest·Altın | restoran | 0 | 2026-08-07 17:33:35 |
| Sip·V1 | siparis | 59 | 2026-09-14 13:49:09 |
| Rest·V2 | restoran | 0 | 2026-08-08 15:35:35 |
| Mezb·V3 | mezbaha | 0 | 2026-11-09 16:12:14 |
| Topt·V8 | toptan | 0 | 2026-08-08 15:37:50 |
| eTic·Adım | eticaret | 0 | 2026-09-11 16:50:42 |
| eTic·DBMob | eticaret | 0 | 2026-08-24 14:51:38 |
| Ürt·Elitra | uretim | 0 | 2026-09-22 10:04:40 |
| Ürt·Zelmira | uretim | 0 | 2026-03-30 09:30:04 |
| Ürt·Brango | uretim | 0 | 2026-10-06 23:33:05 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/SIPARISSTOKDETAY.md`</small>

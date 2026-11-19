# DEPOTALEP

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Depo / Lokasyon / Sayım / Transfer / Lot / Seri](../moduller/depo.md) · **Belge durumu:** ✏️ taslak

> Depolar arası malzeme talebi başlığı (çıkan depo → giren depo). Talep, onay ve gerçekleşen toplamları satır trigger'larıyla tutulur; gerçekleşme ST_DepoTransferi stok fişinin DepoTalepDT_FID'li satırlarıyla olur.

## Açıklama

## Akış

```mermaid
flowchart LR
  T[DEPOTALEP + DEPOTALEPDT<br>TalepMiktari] -->|onay| O[OnayMiktari]
  O -->|transfer fişi| S[STOKFISI ST_DepoTransferi<br>'Depo Talep Transferi']
  S -->|STOKFISIDT.DepoTalepDT_FID<br>TGR_STOKFISIDT_After_Insert| G[DEPOTALEPDT.Gerceklesen]
  G -->|TGR_DEPOTALEPDT_After_Update| H[DEPOTALEP toplamları]
```

Kullanım: V1 (sipariş) ve V8 (toptan). V8'de transfer fişlerinin açıklaması 'Depo Talep Transferi'.

## Bilinen sorunlar

1. Başlık toplamları **artımlı** tutulur ve DEPOTALEPDT'de DELETE trigger'ı yok → satır silinirse başlık toplamı düşmez.
2. Trigger'lar tek satır varsayar (`WHERE DepoTalep_ID = (SELECT DepoTalep_FID FROM inserted)` çok satırda hata verir).
3. Başlıkta `Gerceklesen` decimal(18,0), satırda decimal(18,6) → kesirli (Kg) miktarlar başlıkta yuvarlanır.

## Açık sorular

- V8'de DepoTalep.Kalan negatif (-3): talepten fazla transfer bilerek mi yapılıyor, yoksa hata mı?

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `DepoTalep_ID` 🔑 identity | int |  | Birincil anahtar. |  |  | **100.0** |  |  | **100.0** |  |  |  |  |  |
| 2 | `TalepNo` | varchar(20) | ✓ | Talep numarası ('00001'…). |  |  | **100.0** |  |  | **100.0** |  |  |  |  |  |
| 3 | `Tarih` | datetime | ✓ | Talep tarihi. |  |  | **100.0** |  |  | **100.0** |  |  |  |  |  |
| 4 | `CikanDepolar_FID` | int | ✓ | Malın çıkacağı depo.<br>→ [DEPOLAR](../tablolar/DEPOLAR.md) _(SQL kodundan)_ |  |  | **100.0** |  |  | **100.0** |  |  |  |  |  |
| 5 | `GirenDepolar_FID` | int | ✓ | Malın gireceği (talep eden) depo.<br>→ [DEPOLAR](../tablolar/DEPOLAR.md) _(SQL kodundan)_ |  |  | **100.0** |  |  | **100.0** |  |  |  |  |  |
| 6 | `OzelKod` | varchar(30) | ✓ |  |  |  | · |  |  | · |  |  |  |  |  |
| 7 | `Aciklama` | varchar(100) | ✓ |  |  |  | · |  |  | · |  |  |  |  |  |
| 8 | `Plasiyer_FID` | int | ✓ | Talep eden plasiyer. Boş.<br>→ [PLASIYER](../tablolar/PLASIYER.md) _(SQL kodundan)_ |  |  | · |  |  | · |  |  |  |  |  |
| 9 | `Onaylama` | bit | ✓ | Depo onayı bayrağı (View_DEPOTALEP 'DepoONAY'). Hiçbir veritabanında dolu değil. |  |  | · |  |  | · |  |  |  |  |  |
| 10 | `StokFisi_FID` | int | ✓ | Talebi karşılayan transfer fişi (View_DEPOTALEP 'SUBEONAY'). Hiçbir veritabanında dolu değil — bağ satır düzeyinde (STOKFISIDT.DepoTalepDT_FID).<br>→ [STOKFISI](../tablolar/STOKFISI.md) _(SQL kodundan)_ |  |  | · |  |  | · |  |  |  |  |  |
| 11 | `GirisOnayi` | bit | ✓ | Giren depo onayı. Boş. |  |  | · |  |  | · |  |  |  |  |  |
| 12 | `KONTROL` | varchar(30) | ✓ |  |  |  | · |  |  | · |  |  |  |  |  |
| 13 | `TalepMiktari` | decimal(18,6) | ✓ | Satırların talep toplamı — TGR_DEPOTALEPDT_After_Insert/Update artımlı yazar. |  |  | **100.0** |  |  | **100.0** |  |  |  |  |  |
| 14 | `OnayMiktari` | decimal(18,6) | ✓ | Satırların onay toplamı (trigger). |  |  | **50.0** |  |  | 40.0 |  |  |  |  |  |
| 15 | `Gerceklesen` | decimal(18,0) | ✓ | Satırların gerçekleşen toplamı (trigger). decimal(18,0): kesirli miktar yuvarlanır. |  |  | **50.0** |  |  | **90.0** |  |  |  |  |  |
| 16 | `Kalan` hesaplanan | decimal(25,6) | ✓ | Kalan miktar (talep − gerçekleşen). Trigger'lar yazmıyor; uygulama yazıyor (V1 %100, V8 yalnız %20 dolu) → güncel olmayabilir, API'de TalepMiktari − Gerceklesen hesaplayın. V8'de negatif değer var (-3): talepten fazla transfer. |  |  | **100.0** |  |  | 20.0 |  |  |  |  |  |
| 17 | `DepoTalep_UUID` | varchar(36) | ✓ | İç benzersiz kimlik (V1'de dolu, V8'de boş). |  |  | **100.0** |  |  | · |  |  |  | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `CikanDepolar_FID` → [DEPOLAR](../tablolar/DEPOLAR.md) _(SQL kodundan)_
- `GirenDepolar_FID` → [DEPOLAR](../tablolar/DEPOLAR.md) _(SQL kodundan)_
- `Plasiyer_FID` → [PLASIYER](../tablolar/PLASIYER.md) _(SQL kodundan)_
- `StokFisi_FID` → [STOKFISI](../tablolar/STOKFISI.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (3):**

- [ALTSTOKDEPOTALEP](../tablolar/ALTSTOKDEPOTALEP.md).`DepoTalep_FID`
- [DEPOTALEPDT](../tablolar/DEPOTALEPDT.md).`DepoTalep_FID`
- [STOKFISI](../tablolar/STOKFISI.md).`DepoTalep_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["DEPOTALEP"] -->|CikanDepolar_FID| n1["DEPOLAR"]
    n0["DEPOTALEP"] -->|GirenDepolar_FID| n1["DEPOLAR"]
    n0["DEPOTALEP"] -->|Plasiyer_FID| n2["PLASIYER"]
    n0["DEPOTALEP"] -->|StokFisi_FID| n3["STOKFISI"]
    n4["ALTSTOKDEPOTALEP"] -->|DepoTalep_FID| n0["DEPOTALEP"]
    n5["DEPOTALEPDT"] -->|DepoTalep_FID| n0["DEPOTALEP"]
    n3["STOKFISI"] -->|DepoTalep_FID| n0["DEPOTALEP"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (2):** [TGR_DEPOTALEPDT_After_Insert](../triggerlar/TGR_DEPOTALEPDT_After_Insert.md), [TGR_DEPOTALEPDT_After_Update](../triggerlar/TGR_DEPOTALEPDT_After_Update.md)

**Okuyanlar (2):** [DEPOTALEP](../tablolar/DEPOTALEP.md), [View_DEPOTALEP](../viewler/View_DEPOTALEP.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__DEPOTALEP | CLUSTERED | ✓ | ✓ | DepoTalep_ID |  |
| PK_DEPOTALEP | CLUSTERED | ✓ | ✓ | DepoTalep_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "DepoTalep_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 2 | min `2` · max `3` |
    | Topt·V8 | 100.0% | 10 | min `3` · max `13` |

??? abstract "TalepNo"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 2 | `00002` (1); `00001` (1) |
    | Topt·V8 | 100.0% | 10 | `00013` (1); `00012` (1); `00011` (1); `00010` (1); `00009` (1); `00008` (1); `00007` (1); `00006` (1) |

??? abstract "Tarih"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | min `2026-08-13T00:00:00` · max `2026-08-13T00:00:00` |
    | Topt·V8 | 100.0% | 2 | min `2026-03-24T00:00:00` · max `2026-03-25T00:00:00` |

??? abstract "CikanDepolar_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 2 | min `1` · max `4` |
    | Topt·V8 | 100.0% | 2 | min `1` · max `2` |

??? abstract "GirenDepolar_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | min `3` · max `3` |
    | Topt·V8 | 100.0% | 2 | min `2` · max `3` |

??? abstract "TalepMiktari"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 2 | `81` (1); `50` (1) |
    | Topt·V8 | 100.0% | 8 | `7` (2); `2` (2); `13` (1); `9` (1); `3` (1); `10` (1); `5` (1); `18` (1) |

??? abstract "OnayMiktari"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 50.0% | 1 | `12` (1) |
    | Topt·V8 | 40.0% | 4 | `13` (1); `9` (1); `2` (1); `12` (1) |

??? abstract "Gerceklesen"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 50.0% | 1 | `20` (1) |
    | Topt·V8 | 90.0% | 8 | `10` (2); `13` (1); `9` (1); `3` (1); `2` (1); `7` (1); `5` (1); `18` (1) |

??? abstract "Kalan"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 2 | `81` (1); `30` (1) |
    | Topt·V8 | 20.0% | 2 | `-3` (1); `2` (1) |

??? abstract "DepoTalep_UUID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 2 | `E9C73523-F41E-43F9-BD17-44E2150CCBD0` (1); `FC237755-F347-4A57-8DD0-5750E61C8C68` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:36:15 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:03:39 |
| Sip·V1 | siparis | 2 | 2026-10-13 12:29:06 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:30:01 |
| Mezb·V3 | mezbaha | 0 | 2026-10-13 12:31:23 |
| Topt·V8 | toptan | 10 | 2026-10-13 12:32:33 |
| eTic·Adım | eticaret | 0 | 2026-10-17 12:38:31 |
| eTic·DBMob | eticaret | 0 | 2026-08-24 14:51:40 |
| Ürt·Elitra | uretim | 0 | 2026-09-22 10:05:01 |
| Ürt·Zelmira | uretim | 0 | 2026-03-30 09:30:31 |
| Ürt·Brango | uretim | 0 | 2026-11-11 10:37:10 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/DEPOTALEP.md`</small>

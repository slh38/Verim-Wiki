# DEPOTALEPDT

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Depo / Lokasyon / Sayım / Transfer / Lot / Seri](../moduller/depo.md) · **Belge durumu:** ✏️ taslak

> Depo talep satırları — stok başına talep, onay ve gerçekleşen miktar. Gerceklesen, transfer fişi satırı (STOKFISIDT.DepoTalepDT_FID) yazılınca stok fişi trigger'ı tarafından güncellenir; değişiklik başlığa trigger'la yansır.

## Açıklama

## Yan etkiler

| Olay | Trigger | Etki |
|---|---|---|
| INSERT | `TGR_DEPOTALEPDT_After_Insert` 🟦 | DEPOTALEP Talep/Onay/Gerçekleşen toplamlarına ekler |
| UPDATE | `TGR_DEPOTALEPDT_After_Update` 🟦 | Farkı başlığa yansıtır |
| DELETE | — | **Trigger yok** → başlık toplamı güncellenmez |

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `DepoTalepDT_ID` 🔑 identity | int |  | Birincil anahtar. STOKFISIDT.DepoTalepDT_FID buraya bakar. |  |  | **100.0** |  |  | **100.0** |  |  |  |  |  |
| 2 | `DepoTalep_FID` | int | ✓ | Başlık → DEPOTALEP.<br>→ [DEPOTALEP](../tablolar/DEPOTALEP.md) _(ad kuralından tahmin)_ |  |  | **100.0** |  |  | **100.0** |  |  |  |  |  |
| 3 | `CikanDepolar_FID` | int | ✓ | Çıkan depo (başlıktan).<br>→ [DEPOLAR](../tablolar/DEPOLAR.md) _(SQL kodundan)_ |  |  | **100.0** |  |  | **100.0** |  |  |  |  |  |
| 4 | `GirenDepolar_FID` | int | ✓ | Giren depo (başlıktan).<br>→ [DEPOLAR](../tablolar/DEPOLAR.md) _(SQL kodundan)_ |  |  | **100.0** |  |  | **100.0** |  |  |  |  |  |
| 5 | `StokKart_FID` | int | ✓ | Stok.<br>→ [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  |  | **100.0** |  |  | **100.0** |  |  |  |  |  |
| 6 | `Kodu` | varchar(30) | ✓ | Stok kodu (kopya). |  |  | **100.0** |  |  | **100.0** |  |  |  |  |  |
| 7 | `Aciklama` | varchar(100) | ✓ | Stok adı (kopya). |  |  | **100.0** |  |  | **100.0** |  |  |  |  |  |
| 8 | `TalepMiktari` | decimal(18,6) | ✓ | Talep edilen miktar. |  |  | **100.0** |  |  | **100.0** |  |  |  |  |  |
| 9 | `OnayMiktari` | decimal(18,6) | ✓ | Onaylanan miktar (V8 %47, V1 %17). |  |  | 16.7 |  |  | 46.7 |  |  |  |  |  |
| 10 | `DepoMevcudu` | decimal(18,6) | ✓ |  |  |  | · |  |  | · |  |  |  |  |  |
| 11 | `Birimi` | varchar(10) | ✓ | Birim ('ADET', 'Adet', 'Kg'). |  |  | **100.0** |  |  | **100.0** |  |  |  |  |  |
| 12 | `Barkod` | varchar(30) | ✓ |  |  |  | · |  |  | · |  |  |  |  |  |
| 13 | `KONTROL` | varchar(30) | ✓ |  |  |  | · |  |  | · |  |  |  |  |  |
| 14 | `Gerceklesen` | decimal(18,6) | ✓ | Transfer edilen miktar — TGR_STOKFISIDT_After_Insert/Update/Delete bağlı STOKFISIDT satırlarından yeniden hesaplar. |  |  | 16.7 |  |  | **93.3** |  |  |  |  |  |
| 15 | `DepoTalepDT_UUID` | varchar(36) | ✓ |  |  |  | · |  |  | · |  |  |  | – |  |
| 16 | `TakimiBozma` | bit | ✓ |  |  |  | · |  |  | · |  |  |  | – |  |
| 17 | `DepoTalep_UUID` | varchar(36) | ✓ | Başlığın UUID'si (kopya). |  |  | **100.0** |  |  | · |  |  |  | – |  |

## İlişkiler

**Tanımlı foreign key'ler:**

- `DepoTalep_FID` → [DEPOTALEP](../tablolar/DEPOTALEP.md).`DepoTalep_ID` (CASCADE)

**Bu tablodan çıkan referanslar (`_FID`):**

- `DepoTalep_FID` → [DEPOTALEP](../tablolar/DEPOTALEP.md) _(ad kuralından tahmin)_
- `CikanDepolar_FID` → [DEPOLAR](../tablolar/DEPOLAR.md) _(SQL kodundan)_
- `GirenDepolar_FID` → [DEPOLAR](../tablolar/DEPOLAR.md) _(SQL kodundan)_
- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (2):**

- [ALTSTOKDEPOTALEP](../tablolar/ALTSTOKDEPOTALEP.md).`DepoTalepDT_FID`
- [STOKFISIDT](../tablolar/STOKFISIDT.md).`DepoTalepDT_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["DEPOTALEPDT"] -->|DepoTalep_FID| n1["DEPOTALEP"]
    n0["DEPOTALEPDT"] -->|CikanDepolar_FID| n2["DEPOLAR"]
    n0["DEPOTALEPDT"] -->|GirenDepolar_FID| n2["DEPOLAR"]
    n0["DEPOTALEPDT"] -->|StokKart_FID| n3["STOKKART"]
    n4["ALTSTOKDEPOTALEP"] -->|DepoTalepDT_FID| n0["DEPOTALEPDT"]
    n5["STOKFISIDT"] -->|DepoTalepDT_FID| n0["DEPOTALEPDT"]
    style n0 fill:#f9d71c,color:#000
    ```

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [TGR_DEPOTALEPDT_After_Insert](../triggerlar/TGR_DEPOTALEPDT_After_Insert.md) | INSERT |  |
| [TGR_DEPOTALEPDT_After_Update](../triggerlar/TGR_DEPOTALEPDT_After_Update.md) | UPDATE |  |

## Bu tabloyu kullanan nesneler

**Yazanlar (3):** [TGR_STOKFISIDT_After_Delete](../triggerlar/TGR_STOKFISIDT_After_Delete.md), [TGR_STOKFISIDT_After_Insert](../triggerlar/TGR_STOKFISIDT_After_Insert.md), [TGR_STOKFISIDT_After_Update](../triggerlar/TGR_STOKFISIDT_After_Update.md)

**Okuyanlar (1):** [__StokSil](../prosedurler/__StokSil.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__DEPOTALEPDT | CLUSTERED | ✓ | ✓ | DepoTalepDT_ID |  |
| PK_DEPOTALEPDT | CLUSTERED | ✓ | ✓ | DepoTalepDT_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "DepoTalepDT_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 12 | min `1002` · max `1013` |
    | Topt·V8 | 100.0% | 15 | min `5` · max `20` |

??? abstract "DepoTalep_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 2 | min `2` · max `3` |
    | Topt·V8 | 100.0% | 10 | min `3` · max `13` |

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

??? abstract "StokKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 11 | min `1985` · max `2001` |
    | Topt·V8 | 100.0% | 12 | min `3240` · max `13898` |

??? abstract "Kodu"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 11 | `ALT025` (2); `ALT036` (1); `ALT035` (1); `ALT030` (1); `ALT029` (1); `ALT028` (1); `ALT027` (1); `ALT026` (1) |
    | Topt·V8 | 100.0% | 12 | `580` (3); `MPK76305` (2); `CHPETEK18` (1); `TRK60121` (1); `PLS30100` (1); `ŞN30/10` (1); `MAY8585` (1); `PLS7713` (1) |

??? abstract "Aciklama"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 11 | `ALTUS ALK 484 N 630 lt KOMBİ NO FROST, A+ ENERJİ B` (2); `ALTUS AL 9120 X 9 KG KROM XL KAPAK INVERTER 1200 D` (1); `ALTUS AL 8120 X 8 KG KROM XL KAPAK INVERTER  1200` (1); `ALTUS AL 7100 D 7 KG 1000 DEVİR  A+++ ÇAMAŞIR MAKİ` (1); `ALTUS AL 7100 ML 7 KG 1000 DEVİR  A+++  ÇAMAŞIR MA` (1); `ALTUS AL 6100 L 6 KG 1000 DEVİR  A+++  ÇAMAŞIR MAK` (1); `ALTUS AL 5600 L 5 KG 600 DEVİR    A++ ÇAMAŞIR MAKİ` (1); `ALTUS ALK 484 NIX 630 lt KOMBİ NO FROST, A+ ENERJİ` (1) |
    | Topt·V8 | 100.0% | 12 | ` Door Inner Panel` (3); ` SİLİNDİR ROLİK  76X305 MM` (2); `PETEK PANEL 1000X1000X18 MM` (1); `KARTON KÖŞEBENT 40x40x1000x4 MM` (1); `30X30X1000X2,5 MM KARTON KÖŞEBENT` (1); `30X30X1000X2,5 MM` (1); `KARTON BORU Ø85X5X85 MM` (1); ` Ø77 CM 130 MM KARTON ROLİK` (1) |

??? abstract "TalepMiktari"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 5 | `10` (6); `12` (3); `9` (1); `11` (1); `15` (1) |
    | Topt·V8 | 100.0% | 8 | `2` (5); `6` (3); `3` (2); `11` (1); `9` (1); `10` (1); `7` (1); `5` (1) |

??? abstract "OnayMiktari"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 16.7% | 2 | `10` (1); `2` (1) |
    | Topt·V8 | 46.7% | 6 | `2` (2); `11` (1); `9` (1); `6` (1); `5` (1); `1` (1) |

??? abstract "Birimi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 1 | `ADET` (12) |
    | Topt·V8 | 100.0% | 2 | `Adet` (13); `Kg` (2) |

??? abstract "Gerceklesen"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 16.7% | 1 | `10` (2) |
    | Topt·V8 | 93.3% | 8 | `2` (4); `6` (4); `11` (1); `9` (1); `3` (1); `10` (1); `7` (1); `5` (1) |

??? abstract "DepoTalep_UUID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 2 | `E9C73523-F41E-43F9-BD17-44E2150CCBD0` (7); `FC237755-F347-4A57-8DD0-5750E61C8C68` (5) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:36:15 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:03:39 |
| Sip·V1 | siparis | 12 | 2026-10-13 12:29:06 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:30:02 |
| Mezb·V3 | mezbaha | 0 | 2026-11-09 16:12:15 |
| Topt·V8 | toptan | 15 | 2026-10-13 12:32:48 |
| eTic·Adım | eticaret | 0 | 2026-10-17 12:38:31 |
| eTic·DBMob | eticaret | 0 | 2026-08-24 14:52:14 |
| Ürt·Elitra | uretim | 0 | 2026-09-22 10:05:04 |
| Ürt·Zelmira | uretim | 0 | 2026-03-30 09:30:31 |
| Ürt·Brango | uretim | 0 | 2026-11-11 10:37:10 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/DEPOTALEPDT.md`</small>

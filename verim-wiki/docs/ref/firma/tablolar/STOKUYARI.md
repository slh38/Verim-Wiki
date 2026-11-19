# STOKUYARI

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Stok seçildiğinde gösterilecek uyarı mesajları.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `StokUyari_ID` 🔑 identity | int |  |  |  |  | **100.0** |  |  |  |  |  |  |  |  |
| 2 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  |  | **100.0** |  |  |  |  |  |  |  |  |
| 3 | `Tipi` | varchar(20) | ✓ |  |  |  | **100.0** |  |  |  |  |  |  |  |  |
| 4 | `Mesaj` | varchar(200) | ✓ |  |  |  | **100.0** |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["STOKUYARI"] -->|StokKart_FID| n1["STOKKART"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__STOKUYARI | CLUSTERED | ✓ | ✓ | StokUyari_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "StokUyari_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 5 | min `1` · max `5` |

??? abstract "StokKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 3 | min `1969` · max `5419` |

??? abstract "Tipi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 2 | `Siparis` (3); `Fatura` (2) |

??? abstract "Mesaj"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 5 | `satmaaaa` (1); `SİPARİŞ FATURA` (1); `SİPARİŞ STOK` (1); `KDVSİZ FATURA KES` (1); `BU ÜRÜNDE 3 + 1 KAMPANYASI VAR BİLGİ VER` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 08:59:40 |
| Rest·Altın | restoran | 0 | 2025-12-20 16:11:07 |
| Sip·V1 | siparis | 5 | 2026-02-03 09:31:51 |
| Rest·V2 | restoran | 0 | 2025-11-20 16:07:34 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:35:14 |
| Topt·V8 | toptan | 0 | 2025-09-24 10:00:32 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:59:12 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:52:57 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:07:53 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:45 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:45:04 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/STOKUYARI.md`</small>

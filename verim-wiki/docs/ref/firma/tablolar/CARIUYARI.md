# CARIUYARI

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Cari Hesap / Adres / Plasiyer / Risk](../moduller/cari.md) · **Belge durumu:** ✏️ taslak

> Cari seçildiğinde ekranda gösterilecek uyarı mesajları (Tipi, Mesaj).

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `CariUyari_ID` 🔑 identity | int |  |  |  |  | **100.0** |  |  |  |  |  |  |  |  |
| 2 | `CariKart_FID` | int | ✓ | → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_ |  |  | **100.0** |  |  |  |  |  |  |  |  |
| 3 | `Tipi` | varchar(20) | ✓ |  |  |  | **100.0** |  |  |  |  |  |  |  |  |
| 4 | `Mesaj` | varchar(200) | ✓ |  |  |  | **100.0** |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `CariKart_FID` → [CARIKART](../tablolar/CARIKART.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["CARIUYARI"] -->|CariKart_FID| n1["CARIKART"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__CARIUYARI | CLUSTERED | ✓ | ✓ | CariUyari_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "CariUyari_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 6 | min `1` · max `6` |

??? abstract "CariKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 3 | min `2` · max `1641` |

??? abstract "Tipi"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 3 | `Fatura` (3); `Sipariş` (2); `Siparis` (1) |

??? abstract "Mesaj"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 6 | `SİAPRİŞ UYARISI` (1); `FATURA UYARISI` (1); `ÖDEME BİLGİSİ OLMADAN MAL ÇIKMASIN` (1); `ÖDEME ALMADAN İŞLEM YAPMA` (1); `FATURA KONTROL UYARISI` (1); `SİPARİŞİ KONTROL UYARISI 2` (1) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 08:59:18 |
| Rest·Altın | restoran | 0 | 2025-12-20 16:11:06 |
| Sip·V1 | siparis | 6 | 2026-02-03 09:31:51 |
| Rest·V2 | restoran | 0 | 2025-11-20 16:07:28 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:34:54 |
| Topt·V8 | toptan | 0 | 2025-09-24 10:00:30 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:58:56 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:52:19 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:07:37 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:28 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:44:48 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/CARIUYARI.md`</small>

# PROMOSYON

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Promosyon tanımları (şart miktarı/tutarı, hediye ürün, N al M öde, n. ürün indirimi). Veri yok.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `Promosyon_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `PromosyonAdi` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `Aciklama` | varchar(150) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `CariGrubu_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `StokGrubu_FID` | int | ✓ | → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `StokMarkasi_FID` | int | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `HediyeStokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 9 | `SartMiktari` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 10 | `SartTutari` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 11 | `HediyeIndirimYuzde` | decimal(3,2) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 12 | `HediyeTutar` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 13 | `NadetSatisDurumu` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 14 | `XadetIskonto` | decimal(3,2) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 15 | `YnciAdet` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |
| 16 | `YnciAdetIndirimYuzde` | decimal(3,2) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `CariGrubu_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_
- `StokGrubu_FID` → [OZELLIST](../tablolar/OZELLIST.md) _(SQL kodundan)_
- `StokMarkasi_FID` → ❓ _hedef bulunamadı_
- `HediyeStokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["PROMOSYON"] -->|CariGrubu_FID| n1["OZELLIST"]
    n0["PROMOSYON"] -->|StokKart_FID| n2["STOKKART"]
    n0["PROMOSYON"] -->|StokGrubu_FID| n1["OZELLIST"]
    n0["PROMOSYON"] -->|HediyeStokKart_FID| n2["STOKKART"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (1):** [__StokSil](../prosedurler/__StokSil.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__PROMOSYON | CLUSTERED | ✓ | ✓ | Promosyon_ID |  |
| PK_PROMOSYON | CLUSTERED | ✓ | ✓ | Promosyon_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 08:59:35 |
| Rest·Altın | restoran | 0 | 2020-08-21 13:36:15 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:08 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:39:36 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:35:09 |
| Topt·V8 | toptan | 0 | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:59:08 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:52:48 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:07:49 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:41 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:45:00 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/PROMOSYON.md`</small>

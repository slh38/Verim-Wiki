# BAGLIPROJE

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Proje](../moduller/proje.md) · **Belge durumu:** ✏️ taslak

> Çekirdek: bir belgenin (kasa, banka, dekont, fatura, irsaliye, sipariş, stok fişi, çek) bağlı olduğu proje. Boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `BagliProje_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  |  |  |
| 2 | `KasaIslem_FID` | int | ✓ | → [KASAISLEM](../tablolar/KASAISLEM.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 3 | `BankaIslem_FID` | int | ✓ | → [BANKAISLEM](../tablolar/BANKAISLEM.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 4 | `DekontIsl_FID` | int | ✓ | → [DEKONTISL](../tablolar/DEKONTISL.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 5 | `Fatura_FID` | int | ✓ | → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 6 | `Irsaliye_FID` | int | ✓ | → [IRSALIYE](../tablolar/IRSALIYE.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 7 | `Siparis_FID` | int | ✓ | → [SIPARIS](../tablolar/SIPARIS.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 8 | `StokFisi_FID` | int | ✓ | → [STOKFISI](../tablolar/STOKFISI.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  |  |  |
| 9 | `CekBordro_FID` | int | ✓ | → [CEKBORDRO](../tablolar/CEKBORDRO.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 10 | `CekKart_FID` | int | ✓ | → [CEKKART](../tablolar/CEKKART.md) _(ad kuralından tahmin)_ |  |  |  |  |  |  |  |  |  |  |  |
| 11 | `ProjeKodu` | varchar(100) | ✓ |  |  |  |  |  |  |  |  |  |  |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `KasaIslem_FID` → [KASAISLEM](../tablolar/KASAISLEM.md) _(SQL kodundan)_
- `BankaIslem_FID` → [BANKAISLEM](../tablolar/BANKAISLEM.md) _(ad kuralından tahmin)_
- `DekontIsl_FID` → [DEKONTISL](../tablolar/DEKONTISL.md) _(ad kuralından tahmin)_
- `Fatura_FID` → [FATURA](../tablolar/FATURA.md) _(SQL kodundan)_
- `Irsaliye_FID` → [IRSALIYE](../tablolar/IRSALIYE.md) _(SQL kodundan)_
- `Siparis_FID` → [SIPARIS](../tablolar/SIPARIS.md) _(SQL kodundan)_
- `StokFisi_FID` → [STOKFISI](../tablolar/STOKFISI.md) _(SQL kodundan)_
- `CekBordro_FID` → [CEKBORDRO](../tablolar/CEKBORDRO.md) _(ad kuralından tahmin)_
- `CekKart_FID` → [CEKKART](../tablolar/CEKKART.md) _(ad kuralından tahmin)_

**Bu tabloya referans veren tablolar (1):**

- [BAGLIPROJEDT](../tablolar/BAGLIPROJEDT.md).`BagliProje_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["BAGLIPROJE"] -->|KasaIslem_FID| n1["KASAISLEM"]
    n0["BAGLIPROJE"] -->|BankaIslem_FID| n2["BANKAISLEM"]
    n0["BAGLIPROJE"] -->|DekontIsl_FID| n3["DEKONTISL"]
    n0["BAGLIPROJE"] -->|Fatura_FID| n4["FATURA"]
    n0["BAGLIPROJE"] -->|Irsaliye_FID| n5["IRSALIYE"]
    n0["BAGLIPROJE"] -->|Siparis_FID| n6["SIPARIS"]
    n0["BAGLIPROJE"] -->|StokFisi_FID| n7["STOKFISI"]
    n0["BAGLIPROJE"] -->|CekBordro_FID| n8["CEKBORDRO"]
    n0["BAGLIPROJE"] -->|CekKart_FID| n9["CEKKART"]
    n10["BAGLIPROJEDT"] -->|BagliProje_FID| n0["BAGLIPROJE"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK__BAGLIPROJE | CLUSTERED | ✓ | ✓ | BagliProje_ID |  |
| PK_BAGLIPROJE_1 | CLUSTERED | ✓ | ✓ | BagliProje_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 08:59:17 |
| Rest·Altın | restoran | 0 | 2020-08-21 13:36:16 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:11:08 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:39:37 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:34:52 |
| Topt·V8 | toptan | 0 | 2024-01-02 15:46:53 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:58:54 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:52:16 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:07:36 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:05:27 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:44:47 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/BAGLIPROJE.md`</small>

# STOKKOLI

**Tür:** Tablo · **Köken:** 🟦 Verim çekirdek · **Modül:** [Stok Kartı / Varyant / Barkod / Fiyat / Kategori](../moduller/stok.md) · **Belge durumu:** ✏️ taslak

> Stoğun koli/paket parçaları (ör. mobilyada SOL/SAĞ parça) ve ölçüleri — sevkiyatta koli barkodu için.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `StokKoli_ID` 🔑 identity | int |  |  |  |  | **100.0** |  |  |  |  |  | **100.0** |  |  |
| 2 | `StokKart_FID` | int |  | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  |  | **100.0** |  |  |  |  |  | **100.0** |  |  |
| 3 | `Aciklama` | varchar(25) | ✓ |  |  |  | **100.0** |  |  |  |  |  | **98.3** |  |  |
| 4 | `En` | decimal(18,6) | ✓ |  |  |  | · |  |  |  |  |  | · |  |  |
| 5 | `Boy` | decimal(18,6) | ✓ |  |  |  | · |  |  |  |  |  | · |  |  |
| 6 | `Yukseklik` | decimal(18,6) | ✓ |  |  |  | · |  |  |  |  |  | · |  |  |
| 7 | `Agirlik` | decimal(18,6) | ✓ |  |  |  | · |  |  |  |  |  | · |  |  |
| 8 | `Alan` | decimal(18,6) | ✓ |  |  |  | · |  |  |  |  |  | · |  |  |
| 9 | `Hacim` | decimal(18,6) | ✓ |  |  |  | · |  |  |  |  |  | · |  |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (2):**

- [__STOKKOLIDETAY](../tablolar/__STOKKOLIDETAY.md).`StokKoli_FID`
- [__STOKKOLI_PAKETLEME](../tablolar/__STOKKOLI_PAKETLEME.md).`StokKoli_FID`

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["STOKKOLI"] -->|StokKart_FID| n1["STOKKART"]
    n2["__STOKKOLI_PAKETLEME"] -->|StokKoli_FID| n0["STOKKOLI"]
    n3["__STOKKOLIDETAY"] -->|StokKoli_FID| n0["STOKKOLI"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (9):** [__CikisStokFisiDTKaydet](../prosedurler/__CikisStokFisiDTKaydet.md), [__irsaliyeCikisStokFisiDTKaydet](../prosedurler/__irsaliyeCikisStokFisiDTKaydet.md), [__NormalSiparisIcinTopluSevkiyatBarkod](../prosedurler/__NormalSiparisIcinTopluSevkiyatBarkod.md), [__SevkiyatBarkodInsert](../prosedurler/__SevkiyatBarkodInsert.md), [__SevkiyatOnayiVer](../prosedurler/__SevkiyatOnayiVer.md), [__SiparisHazirMiktarGuncelleSevkiyatBarkodare](../prosedurler/__SiparisHazirMiktarGuncelleSevkiyatBarkodare.md), [__SiparisKoliAdetBul](../prosedurler/__SiparisKoliAdetBul.md), [__StokSil](../prosedurler/__StokSil.md), [__TakimIcinTopluSevkiyatBarkod](../prosedurler/__TakimIcinTopluSevkiyatBarkod.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK_STOKKOLI | CLUSTERED | ✓ | ✓ | StokKoli_ID |  |

## Değer örnekleri (sektöre göre)

<small>Her veritabanında en yeni 5.000 kayıttan en sık değerler. Kişisel veriler maskelenmiştir.</small>

??? abstract "StokKoli_ID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 564 | min `1` · max `568` |
    | Ürt·Elitra | 100.0% | 471 | min `2` · max `1653` |

??? abstract "StokKart_FID"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 279 | min `2187` · max `4347` |
    | Ürt·Elitra | 100.0% | 177 | min `68` · max `17111` |

??? abstract "Aciklama"

    | Kaynak | Dolu | Farklı (örneklem) | Değerler |
    |---|---:|---:|---|
    | Sip·V1 | 100.0% | 9 | `SOL` (267); `SAĞ` (267); `MOTOR` (7); `KAFES` (6); `DIŞ` (5); `İÇ` (5); `BORU` (3); `AYAK` (3) |
    | Ürt·Elitra | 98.3% | 194 | `KOL` (46); `GÖVDE` (35); `AYAK PAKETİ` (23); `UZANMA` (16); `KÖŞE` (13); `3 LÜ KANEPE` (11); `KOL KOLİSİ` (8); `2 Lİ KANEPE` (8) |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 09:00:21 |
| Rest·Altın | restoran | 0 | 2020-08-21 14:02:46 |
| Sip·V1 | siparis | 564 | 2025-01-04 15:11:07 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:39:36 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:35:38 |
| Topt·V8 | toptan | 0 | 2024-01-02 15:46:52 |
| eTic·Adım | eticaret | 0 | 2026-01-05 23:59:52 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:53:56 |
| Ürt·Elitra | uretim | 471 | 2026-01-05 08:08:26 |
| Ürt·Zelmira | uretim | 0 | 2026-01-05 11:06:30 |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:45:32 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/STOKKOLI.md`</small>

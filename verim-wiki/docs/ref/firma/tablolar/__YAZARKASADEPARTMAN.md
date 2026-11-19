# __YAZARKASADEPARTMAN

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Restoran / POS / Yazarkasa](../moduller/restoran.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Ürünlerin yazarkasa departman ve PLU eşleşmesi (__GeraPOSStokGetir döndürür). Veri yok.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `Departman_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  | – |  |
| 2 | `DepartmanID` | int | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 3 | `DepartmanAdi` | nvarchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 4 | `DepartmanVatID` | int | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 5 | `DepartmanDegeri` | decimal(8,2) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 6 | `Tartili` | bit | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 7 | `Limit` | decimal(8,2) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 8 | `StokKategori_FID` | int | ✓ | → [STOKKATEGORI](../tablolar/STOKKATEGORI.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `StokKategori_FID` → [STOKKATEGORI](../tablolar/STOKKATEGORI.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["__YAZARKASADEPARTMAN"] -->|StokKategori_FID| n1["STOKKATEGORI"]
    style n0 fill:#f9d71c,color:#000
    ```

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (2):** [__GeraPOSStokGetir](../prosedurler/__GeraPOSStokGetir.md), [__GeraPOSStokGetirAlisFiyati](../prosedurler/__GeraPOSStokGetirAlisFiyati.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK___YazarKasaDepartman | CLUSTERED | ✓ | ✓ | Departman_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 09:09:19 |
| Rest·Altın | restoran | 0 | 2023-01-16 11:55:34 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:13:23 |
| Rest·V2 | restoran | 0 | 2022-05-09 09:40:19 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:40:37 |
| Topt·V8 | toptan | 0 | 2026-03-13 14:43:34 |
| eTic·Adım | eticaret | 0 | 2026-01-06 00:01:36 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:58:47 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:10:37 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:46:34 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__YAZARKASADEPARTMAN.md`</small>

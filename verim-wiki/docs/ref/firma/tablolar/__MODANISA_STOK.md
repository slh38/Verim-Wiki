# __MODANISA_STOK

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Modanisa ürün eşleştirmesi (marka, kategori, menşe ülke, sezon). Boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `Aktif` | bit | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 2 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  | – |  |
| 3 | `brand_id` | int | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 4 | `brand_name` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 5 | `category_id` | int | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 6 | `category_name` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 7 | `origin_country_id` | int | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 8 | `season_id` | int | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["__MODANISA_STOK"] -->|StokKart_FID| n1["STOKKART"]
    style n0 fill:#f9d71c,color:#000
    ```

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [__MN_STOKKART_UPDATE](../triggerlar/__MN_STOKKART_UPDATE.md) | UPDATE |  |
| [__NN_STOKKART_INSERT](../triggerlar/__NN_STOKKART_INSERT.md) | INSERT |  |

## Bu tabloyu kullanan nesneler

**Yazanlar (1):** [__STOKKART_Delete](../triggerlar/__STOKKART_Delete.md)

**Okuyanlar (4):** [__FIYAT_Update](../triggerlar/__FIYAT_Update.md), [__MODANISA](../viewler/__MODANISA.md), [__StokAktarimKontrol](../prosedurler/__StokAktarimKontrol.md), [__STOKKART_Update](../triggerlar/__STOKKART_Update.md)

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:38:33 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:02:05 |
| Sip·V1 | siparis | 0 | 2026-10-13 12:32:26 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:32:48 |
| Mezb·V3 | mezbaha | 0 | 2026-11-13 08:52:12 |
| Topt·V8 | toptan | 0 | 2026-08-25 12:02:05 |
| eTic·Adım | eticaret | 0 | 2026-10-31 10:03:49 |
| eTic·DBMob | eticaret | 0 | 2026-08-24 13:41:24 |
| Ürt·Elitra | uretim | 0 | 2026-09-22 10:09:58 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-10-06 23:35:44 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__MODANISA_STOK.md`</small>

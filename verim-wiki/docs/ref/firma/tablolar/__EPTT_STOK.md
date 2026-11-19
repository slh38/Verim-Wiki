# __EPTT_STOK

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Pazar Yeri / E-Ticaret Entegrasyonları](../moduller/pazaryeri.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 PTT AVM ürün bilgisi (kategori, ölçüler, desi, garanti, KDV'li/KDV'siz fiyat, mevcut, açıklamalar). Boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  | – |  |
| 2 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  | – |  |
| 3 | `UrunDurumu` | bit | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 4 | `SatisMiktari` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 5 | `UstKategori_FID` | int | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 6 | `AltKategori_FID` | int | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 7 | `StokDurum` | bit | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 8 | `Aciklama` | varchar(100) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 9 | `Agirlik` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 10 | `BoyX` | int | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 11 | `BoyY` | int | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 12 | `BoyZ` | int | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 13 | `Desi` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 14 | `GarantiSuresi` | int | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 15 | `GarantiVerenFirma` | varchar(100) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 16 | `Iskonto` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 17 | `KDVliFiyat` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 18 | `KDVsizFiyat` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 19 | `Mevcut` | bit | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 20 | `Tag` | varchar(100) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 21 | `UzunAciklama` | varchar(100) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_
- `UstKategori_FID` → ❓ _hedef bulunamadı_
- `AltKategori_FID` → ❓ _hedef bulunamadı_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["__EPTT_STOK"] -->|StokKart_FID| n1["STOKKART"]
    style n0 fill:#f9d71c,color:#000
    ```

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [__EPTT_STOK_INSERT](../triggerlar/__EPTT_STOK_INSERT.md) | INSERT |  |
| [__EPTT_STOK_UPDATE](../triggerlar/__EPTT_STOK_UPDATE.md) | UPDATE |  |

## Bu tabloyu kullanan nesneler

**Yazanlar (1):** [__STOKKART_Delete](../triggerlar/__STOKKART_Delete.md)

**Okuyanlar (4):** [__FIYAT_Update](../triggerlar/__FIYAT_Update.md), [__StokAktarimKontrol](../prosedurler/__StokAktarimKontrol.md), [__STOKKART_Update](../triggerlar/__STOKKART_Update.md), [__StokSil](../prosedurler/__StokSil.md)

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK___E_PTT_STOK | CLUSTERED | ✓ | ✓ | ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:38:34 |
| Rest·Altın | restoran | 0 | 2026-11-04 17:02:06 |
| Sip·V1 | siparis | 0 | 2026-10-13 12:32:27 |
| Rest·V2 | restoran | 0 | 2026-10-13 12:32:48 |
| Mezb·V3 | mezbaha | 0 | 2026-11-13 08:52:13 |
| Topt·V8 | toptan | 0 | 2026-08-25 12:02:06 |
| eTic·Adım | eticaret | 0 | 2026-10-31 10:03:50 |
| eTic·DBMob | eticaret | 0 | 2026-08-24 13:41:25 |
| Ürt·Elitra | uretim | 0 | 2026-09-22 10:09:59 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-10-06 23:35:45 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__EPTT_STOK.md`</small>

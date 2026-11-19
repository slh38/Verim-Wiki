# __SEPETDETAY

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Restoran / POS / Yazarkasa](../moduller/restoran.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Sepet satırının seçilen opsiyonları (StokDetay_FID → __STOKFATURASABLONU / __FATURASTOKDETAYSABLONDT, opsiyon fiyatı). Silinince __SEPETDETAY_DEL'e taşınır.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `SepetDetay_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  | – |  |
| 2 | `Sepet_FID` | int |  |  |  |  |  |  |  |  |  |  |  | – |  |
| 3 | `StokDetay_FID` | int |  |  |  |  |  |  |  |  |  |  |  | – |  |
| 4 | `StokDetayFiyat` | decimal(18,6) |  |  |  |  |  |  |  |  |  |  |  | – |  |
| 5 | `StokKart_FID` | int | ✓ | → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_ |  |  |  |  |  |  |  |  |  | – |  |
| 6 | `StokKodu` | varchar(30) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 7 | `StokAdi` | varchar(100) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 8 | `Miktar` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 9 | `ToplamMiktar` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 10 | `Birimi` | varchar(20) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 11 | `Fiyat` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 12 | `ToplamFiyat` | decimal(18,6) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `Sepet_FID` → ❓ _hedef bulunamadı_
- `StokDetay_FID` → ❓ _hedef bulunamadı_
- `StokKart_FID` → [STOKKART](../tablolar/STOKKART.md) _(SQL kodundan)_

**Bu tabloya referans veren tablolar (0):**

—

??? info "İlişki diyagramı"

    ```mermaid
    graph LR
    n0["__SEPETDETAY"] -->|StokKart_FID| n1["STOKKART"]
    style n0 fill:#f9d71c,color:#000
    ```

## Trigger'lar

| Trigger | Olaylar | INSTEAD OF |
|---|---|---|
| [__SEPETDETAY_DELETE](../triggerlar/__SEPETDETAY_DELETE.md) | DELETE |  |

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK___SEPETDETAY | CLUSTERED | ✓ | ✓ | SepetDetay_ID |  |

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
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__SEPETDETAY.md`</small>

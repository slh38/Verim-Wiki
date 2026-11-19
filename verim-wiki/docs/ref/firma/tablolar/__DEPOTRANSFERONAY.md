# __DEPOTRANSFERONAY

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Depo / Lokasyon / Sayım / Transfer / Lot / Seri](../moduller/depo.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Depo transferi onay başlığı (çıkış/giriş depo, araç plaka, konteyner). Boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `DepoTransferOnay_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  | – |  |
| 2 | `DepoTransferOnayTarihi` | datetime | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 3 | `CikisDepo_FID` | int | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 4 | `GirisDepo_FID` | int | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 5 | `SevkiyatAracPlaka` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 6 | `SevkiyatKonteynerNo` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

- `CikisDepo_FID` → ❓ _hedef bulunamadı_
- `GirisDepo_FID` → ❓ _hedef bulunamadı_

**Bu tabloya referans veren tablolar (0):**

—

## Bu tabloyu kullanan nesneler

**Yazanlar (1):** [__DEPOTRANSFERONAYDT_DELETE](../triggerlar/__DEPOTRANSFERONAYDT_DELETE.md)

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK___DEPOTRANSFERONAY | CLUSTERED | ✓ | ✓ | DepoTransferOnay_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 09:08:41 |
| Rest·Altın | restoran | 0 | 2026-06-05 10:31:06 |
| Sip·V1 | siparis | 0 | 2025-12-27 16:47:52 |
| Rest·V2 | restoran | 0 | 2025-11-20 16:06:43 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:40:34 |
| Topt·V8 | toptan | 0 | 2026-03-13 14:43:28 |
| eTic·Adım | eticaret | 0 | 2026-01-06 00:01:23 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:58:39 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:10:30 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:46:25 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__DEPOTRANSFERONAY.md`</small>

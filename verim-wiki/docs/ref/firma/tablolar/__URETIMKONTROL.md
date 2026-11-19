# __URETIMKONTROL

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Üretim / Reçete / Fason / Kalite](../moduller/uretim.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> 🟧 Üretim kontrol kaydı. Boş.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `UretimKontrol_ID` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  | – |  |
| 2 | `Tarih` | date | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 3 | `Saat` | time | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |

## İlişkiler

**Bu tablodan çıkan referanslar (`_FID`):**

—

**Bu tabloya referans veren tablolar (0):**

—

## Bu tabloyu kullanan nesneler

**Yazanlar (0):** —

**Okuyanlar (0):** —

## İndeksler

| İndeks | Tür | PK | Unique | Kolonlar | Include |
|---|---|---|---|---|---|
| PK___URETIMKONTROL | CLUSTERED | ✓ | ✓ | UretimKontrol_ID |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-01-01 09:09:10 |
| Rest·Altın | restoran | 0 | 2023-06-09 10:20:34 |
| Sip·V1 | siparis | 0 | 2025-01-04 15:13:22 |
| Rest·V2 | restoran | 0 | 2023-05-01 14:42:31 |
| Mezb·V3 | mezbaha | 0 | 2026-01-02 11:40:37 |
| Topt·V8 | toptan | 0 | 2026-03-13 14:43:33 |
| eTic·Adım | eticaret | 0 | 2026-01-06 00:01:32 |
| eTic·DBMob | eticaret | 0 | 2026-01-01 10:58:45 |
| Ürt·Elitra | uretim | 0 | 2026-01-05 08:10:34 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-01-05 10:46:32 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__URETIMKONTROL.md`</small>

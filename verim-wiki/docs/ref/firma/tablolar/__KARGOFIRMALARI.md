# __KARGOFIRMALARI

**Tür:** Tablo · **Köken:** 🟧 Yerel geliştirme (`__`) · **Modül:** [Sevkiyat / Ürün Toplama / Kargo / Rota](../moduller/sevkiyat.md) · **Belge durumu:** ✏️ taslak

!!! note "Yerel geliştirme (`__`)"
    Bu nesne Verim ERP'nin standart parçası değil; yerel yazılımcı tarafından eklenmiştir. Çekirdek nesnelere göre daha az test edilmiş olabilir ve başka nesneleri tetikleyerek yan etki üretebilir.

> Kargo firmaları listesi. Veri yok.

## Kolonlar

<small>Sağdaki sütunlar: o veritabanında kolonun **dolu** olduğu kayıt yüzdesi (metin: boş değil, sayı: sıfır değil, bit: 1). `–` = kolon yok, boş = tablo boş.</small>

| # | Kolon | Tip | Null | Açıklama | eTic·V21 | Rest·Altın | Sip·V1 | Rest·V2 | Mezb·V3 | Topt·V8 | eTic·Adım | eTic·DBMob | Ürt·Elitra | Ürt·Zelmira | Ürt·Brango |
|---|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| 1 | `KargoFirmaId` 🔑 identity | int |  |  |  |  |  |  |  |  |  |  |  | – |  |
| 2 | `KargoFirmaAdi` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 3 | `KullaniciAdi` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 4 | `Parola` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 5 | `Kontrol` | varchar(200) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 6 | `Aktif` | bit | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 7 | `KoliBasi` | bit | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 8 | `BaslangicBarkod` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 9 | `BitisBarkod` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |
| 10 | `AnlikBarkod` | varchar(50) | ✓ |  |  |  |  |  |  |  |  |  |  | – |  |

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
| PK___KARGOFIRMALARI | CLUSTERED | ✓ | ✓ | KargoFirmaId |  |

## Veritabanlarındaki durumu

| Kaynak | Sektör | Satır | Son değişiklik |
|---|---|---|---|
| eTic·V21 | eticaret | 0 | 2026-10-20 07:38:21 |
| Rest·Altın | restoran | 0 | 2026-09-08 15:20:07 |
| Sip·V1 | siparis | 0 | 2026-08-25 11:58:28 |
| Rest·V2 | restoran | 0 | 2026-08-25 11:59:25 |
| Mezb·V3 | mezbaha | 0 | 2026-08-25 11:59:46 |
| Topt·V8 | toptan | 0 | 2026-08-25 12:00:05 |
| eTic·Adım | eticaret | 0 | 2026-09-11 22:20:54 |
| eTic·DBMob | eticaret | 0 | 2026-08-24 13:41:10 |
| Ürt·Elitra | uretim | 0 | 2026-09-22 10:09:01 |
| Ürt·Zelmira | uretim | **yok** | |
| Ürt·Brango | uretim | 0 | 2026-10-06 23:34:32 |

---
<small>Otomatik üretildi: `tools/build_wiki.py`. Açıklama eklemek için: `notes/firma/__KARGOFIRMALARI.md`</small>
